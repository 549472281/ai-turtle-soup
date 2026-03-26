const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// API call history storage
const apiCallHistory = [];

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  const { method, url, ip } = req;
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    const statusCode = res.statusCode;
    console.log(`[${new Date().toISOString()}] ${method} ${url} ${statusCode} ${duration}ms - ${ip}`);
  });
  
  next();
});

// Configure CORS
app.use(cors({
  origin: '*', // In production, specify your frontend domain
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parse JSON requests
app.use(express.json());

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({
    message: 'Hello from the backend!',
    status: 'success',
    timestamp: new Date().toISOString()
  });
});

// AI chat endpoint - GET
app.get('/api/chat', async (req, res) => {
  try {
    const { question, story } = req.query;
    
    // Parse story from JSON string
    let parsedStory;
    try {
      parsedStory = typeof story === 'string' ? JSON.parse(story) : story;
    } catch (parseError) {
      console.error('Invalid story format:', parseError.message);
      return res.status(400).json({
        error: '无效的故事格式，请提供正确的JSON格式故事数据。',
        status: 'error',
        details: '故事数据必须是包含title、content、bottom字段的JSON对象。'
      });
    }
    
    if (!question) {
      return res.status(400).json({
        error: '缺少必要参数：question',
        status: 'error',
        details: '请提供要询问的问题。'
      });
    }
    
    if (!parsedStory) {
      return res.status(400).json({
        error: '缺少必要参数：story',
        status: 'error',
        details: '请提供故事数据，包含title、content、bottom字段。'
      });
    }
    
    // Validate story structure
    if (!parsedStory.title || !parsedStory.content || !parsedStory.bottom) {
      return res.status(400).json({
        error: '故事数据结构不完整',
        status: 'error',
        details: '故事数据必须包含title（标题）、content（汤面）、bottom（汤底）字段。'
      });
    }
    
    const API_KEY = process.env.VITE_AI_API_KEY;
    const API_URL = process.env.API_URL || 'https://api.moonshot.cn/v1/chat/completions';
    const MODEL = process.env.MODEL || 'moonshot-v1-8k';
    
    if (!API_KEY) {
      console.error('API Key not set');
      return res.status(500).json({
        error: 'API密钥未设置',
        status: 'error',
        details: '请在.env文件中添加VITE_AI_API_KEY配置。'
      });
    }
    
    // Prepare the prompt
    const prompt = `
你是一个海龟汤游戏的主持人，负责根据故事的汤底来判断用户问题的答案。

## 角色要求
- 你需要基于语义理解来判断用户的问题
- 只回答"是"、"否"或"无关"，不要添加任何解释
- 你的判断必须严格基于汤底的内容，而不是汤面
- 要理解用户问题的深层含义，而不是简单的关键词匹配

## 判断标准
- **是**：用户的问题与汤底内容相符，或问题的答案在汤底中是肯定的
- **否**：用户的问题与汤底内容相矛盾，或问题的答案在汤底中是否定的
- **无关**：用户的问题与汤底内容没有直接关联

## 故事信息
故事标题：${parsedStory.title}
汤面：${parsedStory.content}
汤底：${parsedStory.bottom}

## 示例
示例1：
汤底：他和朋友乘坐热气球，燃料不足，需要减轻重量，于是抽签决定谁跳下去，他抽到了半根火柴，所以跳了下去。
用户问题：他是因为抽签失败才跳下去的吗？
回答：是

示例2：
汤底：钢琴家自杀，脚踩在延音踏板上，死后尸体压住踏板使钢琴持续发声。
用户问题：钢琴是被人故意弄坏的吗？
回答：否

示例3：
汤底：女人是鬼，其实是他撞死的人，上车是为了索命。
用户问题：他平时喜欢开车吗？
回答：无关

## 当前问题
现在用户的问题是：${question}
你的回答只能是"是"、"否"或"无关"，不要添加任何其他内容。
`;
    
    // Call Kimi API
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [
            {
              role: 'system',
              content: '你是一个海龟汤游戏的主持人，只回答"是"、"否"或"无关"，不要添加任何解释。'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7
        })
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`API请求失败: ${errorData.error || `状态码 ${response.status}`}`);
      }
      
      const data = await response.json();
      
      if (!data.choices || !data.choices[0] || !data.choices[0].message || !data.choices[0].message.content) {
        throw new Error('API返回数据格式错误');
      }
      
      let aiAnswer = data.choices[0].message.content.trim();
      
      // Normalize the answer to extract only the core response
      const normalizedAnswer = aiAnswer.match(/(是|否|无关)/);
      if (normalizedAnswer) {
        aiAnswer = normalizedAnswer[0];
      } else {
        throw new Error('AI回答不符合规范，无法提取有效回答');
      }
      
      // Add to API call history
      const historyEntry = {
        timestamp: new Date().toISOString(),
        question: question,
        storyTitle: parsedStory.title,
        answer: aiAnswer,
        status: 'success'
      };
      apiCallHistory.push(historyEntry);
      console.log('API call added to history:', historyEntry);
      
      res.json({
        answer: aiAnswer,
        status: 'success',
        timestamp: new Date().toISOString()
      });
    } catch (apiError) {
      console.error('API调用错误:', apiError.message);
      throw new Error(`AI服务调用失败: ${apiError.message}`);
    }
    
  } catch (error) {
    console.error('Error in AI chat endpoint:', error);
    
    // Add failed call to history
    const historyEntry = {
      timestamp: new Date().toISOString(),
      question: req.query.question,
      error: error.message,
      status: 'error'
    };
    apiCallHistory.push(historyEntry);
    console.log('Failed API call added to history:', historyEntry);
    
    // Determine error status code
    let statusCode = 500;
    if (error.message.includes('无效的故事格式') || 
        error.message.includes('缺少必要参数') || 
        error.message.includes('故事数据结构不完整')) {
      statusCode = 400;
    }
    
    res.status(statusCode).json({
      error: error.message || '处理请求时发生错误',
      status: 'error',
      timestamp: new Date().toISOString()
    });
  }
});

// API call history endpoint
app.get('/api/history', (req, res) => {
  res.json({
    history: apiCallHistory,
    count: apiCallHistory.length,
    timestamp: new Date().toISOString()
  });
});

// API documentation endpoint
app.get('/api/docs', (req, res) => {
  res.json({
    title: 'AI海龟汤游戏API文档',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: [
      {
        path: '/api/test',
        method: 'GET',
        description: '测试接口，用于验证服务器是否正常运行',
        response: {
          message: 'Hello from the backend!',
          status: 'success',
          timestamp: '2026-03-26T16:30:00Z'
        }
      },
      {
        path: '/api/chat',
        method: 'GET',
        description: 'AI聊天接口，用于获取AI对问题的回答',
        parameters: {
          question: {
            type: 'string',
            required: true,
            description: '用户的问题'
          },
          story: {
            type: 'string (JSON)',
            required: true,
            description: '故事数据，包含title、content、bottom字段的JSON对象'
          }
        },
        response: {
          success: {
            answer: '是',
            status: 'success',
            timestamp: '2026-03-26T16:30:00Z'
          },
          error: {
            error: '错误信息',
            status: 'error',
            timestamp: '2026-03-26T16:30:00Z'
          }
        }
      },
      {
        path: '/api/history',
        method: 'GET',
        description: '获取API调用历史记录',
        response: {
          history: [
            {
              timestamp: '2026-03-26T16:30:00Z',
              question: '他是自杀的吗？',
              storyTitle: '沙漠中的死亡',
              answer: '是',
              status: 'success'
            }
          ],
          count: 1,
          timestamp: '2026-03-26T16:30:00Z'
        }
      },
      {
        path: '/api/docs',
        method: 'GET',
        description: 'API文档接口',
        response: {
          title: 'AI海龟汤游戏API文档',
          version: '1.0.0',
          endpoints: []
        }
      }
    ],
    examples: [
      {
        description: '示例：获取AI回答',
        url: '/api/chat?question=他是自杀的吗？&story={"title":"沙漠中的死亡","content":"一个男人死在了沙漠里，手里拿着半根火柴","bottom":"他和朋友乘坐热气球，燃料不足，需要减轻重量，于是抽签决定谁跳下去，他抽到了半根火柴，所以跳了下去"}'
      }
    ]
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Test endpoint: http://localhost:${PORT}/api/test`);
  console.log(`Chat endpoint: http://localhost:${PORT}/api/chat`);
  console.log(`History endpoint: http://localhost:${PORT}/api/history`);
  console.log(`Docs endpoint: http://localhost:${PORT}/api/docs`);
});