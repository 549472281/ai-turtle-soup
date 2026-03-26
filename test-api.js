import fetch from 'node-fetch';

// Test script for AI API
const API_KEY = 'sk-sk-JgezdH3xhEC7BN52yd25xzxgmaRf02Efv4IjPW1RX5KBRJ2J';
const API_URL = 'https://api.moonshot.cn/v1/chat/completions';

const testStory = {
  id: '1',
  title: '弹震症',
  difficulty: 'easy',
  surface: '一个男人走进酒吧，向酒保要了一杯水。酒保突然拿出一把枪指着他。男人说"谢谢"，然后离开了。',
  bottom: '男人打嗝，酒保用枪吓他治好打嗝。',
  tags: ['搞笑', '经典', '酒吧', '医疗']
};

const testQuestion = '这个男人是不是生病了？';

const prompt = `你是一个海龟汤游戏的主持人。

当前故事的汤面是：${testStory.surface}
故事的汤底是：${testStory.bottom}

玩家会向你提问，你只能回答以下三种之一：
1."是"：玩家的猜测与汤底一致
2."否"：玩家的猜测与汤底矛盾
3."无关"：玩家的猜测与汤底无关，无法判断

注意：
1.严格根据汤底判断，不要额外推理
2.只回答"是"、"否"、"无关"，不要解释
3.保持神秘感，不要透露汤底

示例：
玩家问：这个人是不是死了？
请回答：是

玩家问：这个人是被谋杀的吗？
请回答：否

玩家问：今天天气好吗？
请回答：无关

玩家问：${testQuestion}
请回答：`;

async function testAPI() {
  try {
    console.log('Testing AI API...');
    console.log('API Key:', API_KEY ? 'Set' : 'Not Set');
    console.log('API URL:', API_URL);
    
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: 'kimi',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.1,
        max_tokens: 10
      })
    });

    console.log('Response status:', response.status);
    console.log('Response headers:', response.headers.raw());
    
    const data = await response.json();
    console.log('Response data:', JSON.stringify(data, null, 2));
    
    if (data.choices && data.choices[0] && data.choices[0].message) {
      console.log('AI Answer:', data.choices[0].message.content);
    } else {
      console.log('No answer found in response');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

testAPI();