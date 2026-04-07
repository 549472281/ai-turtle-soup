import { Story } from '../data/stories';

const BACKEND_URL = '/api/chat';

// 进度判断类型
export type ProgressStatus = '未触及' | '部分触及' | '完全猜中';

// 改进的规则系统，根据汤面和汤底判断玩家问题
const getFallbackAnswer = (question: string, story: Story, messages: { sender: 'user' | 'ai'; text: string }[]): { answer: string; progress: ProgressStatus } => {
  const lowerQuestion = question.toLowerCase();
  const lowerSurface = story.surface.toLowerCase();
  const lowerBottom = story.bottom.toLowerCase();
  
  // 提取关键词
  const extractKeywords = (text: string): string[] => {
    return text.match(/[\u4e00-\u9fa5]+/g) || [];
  };
  
  const questionKeywords = extractKeywords(lowerQuestion);
  const surfaceKeywords = extractKeywords(lowerSurface);
  const bottomKeywords = extractKeywords(lowerBottom);
  
  // 检查问题是否与故事相关
  const hasRelatedKeywords = questionKeywords.some(keyword => 
    surfaceKeywords.includes(keyword) || bottomKeywords.includes(keyword)
  );
  
  // 收集所有用户问题
  const userMessages = messages.filter(msg => msg.sender === 'user').map(msg => msg.text.toLowerCase());
  const allUserInput = [...userMessages, lowerQuestion].join(' ');
  
  // 分析进度
  const analyzeProgress = (): ProgressStatus => {
    // 提取汤底中的关键元素
    const getKeyElements = (storyId: string): string[] => {
      switch (storyId) {
        case '1': // 弹震症
          return ['打嗝', '枪', '吓', '治好'];
        case '2': // 午夜的钢琴声
          return ['自杀', '踏板', '尸体', '持续发声'];
        case '3': // 雨夜归人
          return ['鬼', '撞死', '索命'];
        case '4': // 最后一通电话
          return ['逃犯', '警察', '抓捕'];
        case '5': // 完美的早餐
          return ['左撇子', '刀叉', '摆放', '替换'];
        case '6': // 电梯里的镜子
          return ['单向玻璃', '偷窥'];
        case '7': // 最后一课
          return ['死', '自杀', '作业', '生命'];
        case '8': // 雪地上的脚印
          return ['倒着走', '脚印', '密室', '假象'];
        // 新增故事的关键元素
        case '9': // 红色高跟鞋
          return ['谋杀', '血迹', '原主人', '凶手'];
        case '10': // 消失的乘客
          return ['幻觉', '精神疾病', '司机', '监控'];
        case '11': // 生日蛋糕
          return ['母亲', '遗物', '戒指', '去世'];
        case '12': // 图书馆的书
          return ['穿越', '时间', '50年', '名字'];
        case '13': // 镜子中的人
          return ['平行世界', '通道', '另一个', '秘密'];
        case '14': // 电话亭
          return ['时间旅行', '警告', '未来', '死亡'];
        case '15': // 神秘的钥匙
          return ['丢失', '好心人', '公园', '自己的'];
        case '16': // 深夜的敲门声
          return ['警告', '凶手', '谋杀', '陌生男人'];
        case '17': // 照片中的女人
          return ['母亲', '去世', '记忆', '忘记'];
        case '18': // 消失的影子
          return ['死亡', '鬼魂', '意识', '医生'];
        default:
          return [];
      }
    };
    
    const keyElements = getKeyElements(story.id);
    const mentionedElements = keyElements.filter(element => 
      allUserInput.includes(element)
    );
    
    // 检查是否完全猜中
    if (mentionedElements.length === keyElements.length) {
      // 检查是否形成完整逻辑
      const completeLogicKeywords: Record<string, string[]> = {
        '1': ['打嗝', '枪', '吓'],
        '2': ['自杀', '踏板', '发声'],
        '3': ['鬼', '撞死', '索命'],
        '4': ['逃犯', '警察', '抓捕'],
        '5': ['左撇子', '刀叉', '摆放', '替换'],
        '6': ['单向玻璃', '偷窥'],
        '7': ['死', '自杀', '作业'],
        '8': ['倒着走', '脚印', '密室'],
        // 新增故事的完整逻辑关键词
        '9': ['红色高跟鞋', '谋杀', '血迹', '原主人'],
        '10': ['消失的乘客', '幻觉', '精神疾病', '司机'],
        '11': ['生日蛋糕', '母亲', '遗物', '戒指'],
        '12': ['图书馆的书', '穿越', '50年', '名字'],
        '13': ['镜子中的人', '平行世界', '通道', '另一个'],
        '14': ['电话亭', '时间旅行', '警告', '死亡'],
        '15': ['神秘的钥匙', '丢失', '好心人', '自己的'],
        '16': ['深夜的敲门声', '警告', '凶手', '谋杀'],
        '17': ['照片中的女人', '母亲', '去世', '记忆'],
        '18': ['消失的影子', '死亡', '鬼魂', '意识']
      };
      
      const requiredKeywords = completeLogicKeywords[story.id] || [];
      const hasAllRequiredKeywords = requiredKeywords.every((keyword: string) => 
        allUserInput.includes(keyword)
      );
      
      if (hasAllRequiredKeywords) {
        return '完全猜中';
      }
    }
    
    // 检查是否部分触及
    if (mentionedElements.length > 0) {
      return '部分触及';
    }
    
    // 未触及
    return '未触及';
  };
  
  // 确定回答
  let answer = '无关';
  
  // 如果没有相关关键词，返回"无关"
  if (hasRelatedKeywords) {
    // 针对每个故事的具体规则
    switch (story.id) {
      case '1': // 弹震症
        if (lowerQuestion.includes('打嗝') || lowerQuestion.includes('枪') || lowerQuestion.includes('吓')) {
          answer = '是';
        } else if (lowerQuestion.includes('酒') || lowerQuestion.includes('酒吧') || lowerQuestion.includes('水')) {
          answer = '是';
        }
        break;
      
      case '2': // 午夜的钢琴声
        if (lowerQuestion.includes('自杀') || lowerQuestion.includes('踏板') || lowerQuestion.includes('尸体')) {
          answer = '是';
        } else if (lowerQuestion.includes('钢琴') || lowerQuestion.includes('演奏') || lowerQuestion.includes('邻居')) {
          answer = '是';
        }
        break;
      
      case '3': // 雨夜归人
        if (lowerQuestion.includes('鬼') || lowerQuestion.includes('撞死') || lowerQuestion.includes('索命')) {
          answer = '是';
        } else if (lowerQuestion.includes('雨夜') || lowerQuestion.includes('女人') || lowerQuestion.includes('后座')) {
          answer = '是';
        }
        break;
      
      case '4': // 最后一通电话
        if (lowerQuestion.includes('逃犯') || lowerQuestion.includes('警察') || lowerQuestion.includes('抓捕')) {
          answer = '是';
        } else if (lowerQuestion.includes('电话') || lowerQuestion.includes('深夜') || lowerQuestion.includes('死亡')) {
          answer = '是';
        }
        break;
      
      case '5': // 完美的早餐
        if (lowerQuestion.includes('左撇子') || lowerQuestion.includes('刀叉') || lowerQuestion.includes('摆放')) {
          answer = '是';
        } else if (lowerQuestion.includes('早餐') || lowerQuestion.includes('妻子') || lowerQuestion.includes('失踪')) {
          answer = '是';
        }
        break;
      
      case '6': // 电梯里的镜子
        if (lowerQuestion.includes('单向玻璃') || lowerQuestion.includes('偷窥') || lowerQuestion.includes('镜子')) {
          answer = '是';
        } else if (lowerQuestion.includes('电梯') || lowerQuestion.includes('女人') || lowerQuestion.includes('尖叫')) {
          answer = '是';
        }
        break;
      
      case '7': // 最后一课
        if (lowerQuestion.includes('死') || lowerQuestion.includes('自杀') || lowerQuestion.includes('作业')) {
          answer = '是';
        } else if (lowerQuestion.includes('老师') || lowerQuestion.includes('黑板') || lowerQuestion.includes('退休')) {
          answer = '是';
        }
        break;
      
      case '8': // 雪地上的脚印
        if (lowerQuestion.includes('倒着走') || lowerQuestion.includes('脚印') || lowerQuestion.includes('密室')) {
          answer = '是';
        } else if (lowerQuestion.includes('雪地') || lowerQuestion.includes('别墅') || lowerQuestion.includes('谋杀')) {
          answer = '是';
        }
        break;
      
      // 新增故事的规则
      case '9': // 红色高跟鞋
        if (lowerQuestion.includes('谋杀') || lowerQuestion.includes('血迹') || lowerQuestion.includes('原主人')) {
          answer = '是';
        } else if (lowerQuestion.includes('红色') || lowerQuestion.includes('高跟鞋') || lowerQuestion.includes('二手店')) {
          answer = '是';
        }
        break;
      
      case '10': // 消失的乘客
        if (lowerQuestion.includes('幻觉') || lowerQuestion.includes('精神疾病') || lowerQuestion.includes('司机')) {
          answer = '是';
        } else if (lowerQuestion.includes('公交车') || lowerQuestion.includes('乘客') || lowerQuestion.includes('监控')) {
          answer = '是';
        }
        break;
      
      case '11': // 生日蛋糕
        if (lowerQuestion.includes('母亲') || lowerQuestion.includes('遗物') || lowerQuestion.includes('戒指')) {
          answer = '是';
        } else if (lowerQuestion.includes('生日') || lowerQuestion.includes('蛋糕') || lowerQuestion.includes('蜡烛')) {
          answer = '是';
        }
        break;
      
      case '12': // 图书馆的书
        if (lowerQuestion.includes('穿越') || lowerQuestion.includes('时间') || lowerQuestion.includes('50年')) {
          answer = '是';
        } else if (lowerQuestion.includes('图书馆') || lowerQuestion.includes('书') || lowerQuestion.includes('名字')) {
          answer = '是';
        }
        break;
      
      case '13': // 镜子中的人
        if (lowerQuestion.includes('平行世界') || lowerQuestion.includes('通道') || lowerQuestion.includes('另一个')) {
          answer = '是';
        } else if (lowerQuestion.includes('镜子') || lowerQuestion.includes('动作') || lowerQuestion.includes('慢')) {
          answer = '是';
        }
        break;
      
      case '14': // 电话亭
        if (lowerQuestion.includes('时间旅行') || lowerQuestion.includes('警告') || lowerQuestion.includes('未来')) {
          answer = '是';
        } else if (lowerQuestion.includes('电话亭') || lowerQuestion.includes('电话') || lowerQuestion.includes('雨夜')) {
          answer = '是';
        }
        break;
      
      case '15': // 神秘的钥匙
        if (lowerQuestion.includes('丢失') || lowerQuestion.includes('好心人') || lowerQuestion.includes('自己的')) {
          answer = '是';
        } else if (lowerQuestion.includes('钥匙') || lowerQuestion.includes('公园') || lowerQuestion.includes('门')) {
          answer = '是';
        }
        break;
      
      case '16': // 深夜的敲门声
        if (lowerQuestion.includes('警告') || lowerQuestion.includes('凶手') || lowerQuestion.includes('谋杀')) {
          answer = '是';
        } else if (lowerQuestion.includes('敲门') || lowerQuestion.includes('深夜') || lowerQuestion.includes('尸体')) {
          answer = '是';
        }
        break;
      
      case '17': // 照片中的女人
        if (lowerQuestion.includes('母亲') || lowerQuestion.includes('去世') || lowerQuestion.includes('记忆')) {
          answer = '是';
        } else if (lowerQuestion.includes('照片') || lowerQuestion.includes('女人') || lowerQuestion.includes('陌生')) {
          answer = '是';
        }
        break;
      
      case '18': // 消失的影子
        if (lowerQuestion.includes('死亡') || lowerQuestion.includes('鬼魂') || lowerQuestion.includes('意识')) {
          answer = '是';
        } else if (lowerQuestion.includes('影子') || lowerQuestion.includes('淡') || lowerQuestion.includes('医生')) {
          answer = '是';
        }
        break;
    }
    
    // 通用规则
    // 检查问题是否与汤底直接相关
    if (lowerBottom.includes(lowerQuestion) || lowerQuestion.includes(lowerBottom)) {
      answer = '是';
    }
    
    // 检查否定问题
    if (lowerQuestion.includes('不是') || lowerQuestion.includes('没有') || lowerQuestion.includes('没') || lowerQuestion.includes('否')) {
      // 检查否定内容是否与汤底矛盾
      const negatedKeywords = questionKeywords.filter(keyword => 
        lowerQuestion.includes('不是' + keyword) || 
        lowerQuestion.includes('没有' + keyword) || 
        lowerQuestion.includes('没' + keyword)
      );
      
      if (negatedKeywords.some(keyword => bottomKeywords.includes(keyword))) {
        answer = '否';
      }
    }
    
    // 检查常见的死亡相关问题
    if (lowerQuestion.includes('死') || lowerQuestion.includes('杀') || lowerQuestion.includes('死亡')) {
      if (lowerBottom.includes('死') || lowerBottom.includes('杀')) {
        answer = '是';
      }
    }
    
    // 检查是否询问故事的核心元素
    if (lowerQuestion.includes('为什么') || lowerQuestion.includes('怎么') || lowerQuestion.includes('原因')) {
      // 这些问题通常与故事相关
      answer = '是';
    }
  }
  
  // 分析进度
  const progress = analyzeProgress();
  
  return { answer, progress };
};

export const askAI = async (question: string, story: Story, messages: { sender: 'user' | 'ai'; text: string }[]): Promise<{ answer: string; progress: ProgressStatus }> => {
  console.log('Calling backend API:', BACKEND_URL);
  console.log('Question:', question);
  console.log('Story:', story);
  console.log('Messages:', messages);

  try {
    const response = await fetch(`${BACKEND_URL}?question=${encodeURIComponent(question)}&story=${encodeURIComponent(JSON.stringify(story))}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Backend API request failed:', errorData.error || `status ${response.status}`);
      // Use fallback on API error
      console.log('Using fallback answer system due to backend API error');
      return getFallbackAnswer(question, story, messages);
    }

    const data = await response.json();
    console.log('Backend API Response:', JSON.stringify(data, null, 2));
    
    if (data.status === 'error') {
      console.error('Backend API returned error:', data.error);
      // Use fallback on error response
      console.log('Using fallback answer system due to backend error');
      return getFallbackAnswer(question, story, messages);
    }
    
    const answer = data.answer?.trim() || '';
    console.log('Backend AI Answer:', answer);

    // Validate answer
    const validAnswers = ['是', '否', '无关'];
    if (!validAnswers.includes(answer)) {
      console.log('Invalid AI answer from backend, using fallback');
      return getFallbackAnswer(question, story, messages);
    }

    // 分析进度
    const progress = getFallbackAnswer(question, story, messages).progress;
    
    return { answer, progress };
  } catch (error) {
    console.error('Error calling backend API:', error);
    // Use fallback on any error
    console.log('Using fallback answer system due to error');
    return getFallbackAnswer(question, story, messages);
  }
};