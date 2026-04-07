import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { stories, Story } from '../data/stories';
import ChatBox from '../components/ChatBox';
import Notification from '../components/Notification';
import { askAI, ProgressStatus } from '../utils/api';
import { checkEnv } from '../utils/env-check';

const Game: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [story, setStory] = useState<Story | null>(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<{ sender: 'user' | 'ai'; text: string; progress?: ProgressStatus }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [gameStatus, setGameStatus] = useState<'playing' | 'ended'>('playing');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check environment variables
    console.log('Game component mounted, checking env...');
    const env = checkEnv();
    console.log('Environment:', env);
    
    if (id) {
      const foundStory = stories.find(s => s.id === id);
      if (foundStory) {
        setStory(foundStory);
      } else {
        navigate('/');
      }
    }
  }, [id, navigate]);

  const handleSendMessage = async () => {
    if (!message.trim() || !story) return;

    console.log('Sending message:', message);
    console.log('Story:', story);

    const userMessage = message;
    setMessage('');
    setIsLoading(true);
    
    // 添加用户消息和加载消息
    setMessages(prev => [...prev, { sender: 'user', text: userMessage }, { sender: 'ai', text: '思考中...' }]);

    try {
      // 调用AI API获取回复
      console.log('Calling askAI...');
      const response = await askAI(userMessage, story, messages.filter(msg => msg.sender === 'user').map(msg => ({ sender: msg.sender, text: msg.text })));
      console.log('AI Response:', response);
      // 移除加载消息并添加AI回复
      setMessages(prev => {
        const newMessages = [...prev];
        // 移除最后一条消息（加载消息）
        newMessages.pop();
        // 添加AI回复
        newMessages.push({ sender: 'ai', text: response.answer, progress: response.progress });
        return newMessages;
      });
    } catch (error) {
      console.error('Error getting AI response:', error);
      // 移除加载消息
      setMessages(prev => {
        const newMessages = [...prev];
        newMessages.pop();
        return newMessages;
      });
      // 设置错误消息
      const errorMessage = error instanceof Error && error.message.includes('AI回答不符合规范') 
        ? error.message 
        : '抱歉，AI暂时无法回答，请稍后再试';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
      console.log('Message sending completed');
    }
  };

  const handleViewBottom = () => {
    // 标记游戏结束
    setGameStatus('ended');
    // 跳转到汤底页面，传递故事ID和对话历史
    navigate(`/result/${id}`, {
      state: { messages }
    });
  };

  const handleEndGame = () => {
    // 标记游戏结束
    setGameStatus('ended');
    // 返回大厅
    navigate('/');
  };

  if (!story) {
    return (
      <div className="min-h-screen bg-slate-900 text-cyan-400 flex flex-col items-center justify-center">
        <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-4"></div>
        <div className="text-xl font-medium">正在加载故事...</div>
        <div className="text-sm text-cyan-300/70 mt-2">准备你的海龟汤之旅</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-200">
      {/* 顶部导航 */}
      <header className="py-3 px-4 sm:py-4 sm:px-6 border-b border-cyan-500/30 flex justify-between items-center">
        <button 
          className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm sm:text-base"
          onClick={handleEndGame}
        >
          ← 返回大厅
        </button>
        <h1 className="text-base sm:text-xl font-bold text-cyan-400 truncate max-w-[50%]">{story.title}</h1>
        <button 
          className="bg-red-500/20 text-red-400 border border-red-500/30 px-2 sm:px-3 py-1 rounded-full text-xs"
          onClick={handleEndGame}
        >
          结束
        </button>
      </header>

      {/* 游戏内容 */}
      <div className="max-w-4xl mx-auto p-3 sm:p-4 md:p-6">
        {/* 汤面 */}
        <div className="bg-slate-900/60 border border-cyan-500/30 rounded-lg p-4 sm:p-6 mb-4 sm:mb-6">
          <h2 className="text-base sm:text-lg font-bold text-cyan-400 mb-2 sm:mb-3">汤面</h2>
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base">{story.surface}</p>
        </div>

        {/* 聊天界面 */}
        <div className="mb-4 sm:mb-6">
          <ChatBox 
            messages={messages} 
            message={message} 
            setMessage={setMessage} 
            onSend={handleSendMessage} 
            isLoading={isLoading} 
            isGameEnded={gameStatus === 'ended'} 
          />
        </div>

        {/* 操作按钮 */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          <button
            onClick={handleViewBottom}
            className="bg-green-500/20 text-green-400 border border-green-500/30 px-3 sm:px-4 md:px-6 py-2 rounded-lg hover:bg-green-900/20 transition-colors font-medium w-full sm:w-auto"
          >
            查看汤底
          </button>
          <button
            onClick={handleEndGame}
            className="bg-red-500/20 text-red-400 border border-red-500/30 px-3 sm:px-4 md:px-6 py-2 rounded-lg hover:bg-red-900/20 transition-colors font-medium w-full sm:w-auto"
          >
            结束游戏
          </button>
        </div>
      </div>

      {/* 提示信息 */}
      <div className="fixed bottom-3 sm:bottom-4 left-0 right-0 flex justify-center px-3 sm:px-4">
        <div className="bg-slate-900/80 border border-cyan-500/30 rounded-full px-3 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm text-slate-400">
          AI只会回答：是 / 否 / 无关
        </div>
      </div>

      {/* 错误通知 */}
      {error && (
        <Notification 
          message={error} 
          type="error" 
          onClose={() => setError(null)} 
        />
      )}
    </div>
  );
};

export default Game;