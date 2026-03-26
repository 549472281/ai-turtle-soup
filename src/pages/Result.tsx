import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { stories, Story } from '../data/stories';

const Result: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [story, setStory] = useState<Story | null>(null);
  const [messages, setMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([]);
  const [showBottom, setShowBottom] = useState(false);

  useEffect(() => {
    if (id) {
      const foundStory = stories.find(s => s.id === id);
      if (foundStory) {
        setStory(foundStory);
      } else {
        navigate('/');
      }
    }

    // 获取传递的对话历史
    if (location.state && 'messages' in location.state) {
      setMessages(location.state.messages);
    }
  }, [id, navigate, location.state]);

  useEffect(() => {
    // 延迟显示汤底，创造仪式感
    const timer = setTimeout(() => {
      setShowBottom(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handlePlayAgain = () => {
    navigate('/');
  };

  const handleBackToGame = () => {
    navigate(`/game/${id}`);
  };

  if (!story) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <div className="text-2xl">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-200">
      {/* 顶部导航 */}
      <header className="py-4 px-6 border-b border-cyan-500/30 flex justify-between items-center">
        <button 
          className="text-cyan-400 hover:text-cyan-300 transition-colors"
          onClick={handleBackToGame}
        >
          ← 返回游戏
        </button>
        <h1 className="text-xl font-bold text-cyan-400">汤底</h1>
        <button 
          className="bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-full text-xs"
          onClick={handlePlayAgain}
        >
          返回大厅
        </button>
      </header>

      {/* 内容 */}
      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        {/* 故事标题 */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">{story.title}</h2>
          <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${story.difficulty === 'easy' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : story.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
            {story.difficulty === 'easy' ? '简单' : story.difficulty === 'medium' ? '中等' : '困难'}
          </div>
        </div>

        {/* 汤底 */}
        <div className="bg-slate-900/60 border border-cyan-500/30 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">
            <span>🔍</span>
            汤底揭晓
          </h3>
          <div 
            className={`bg-slate-800/60 border border-cyan-500/20 rounded-lg p-4 transition-all duration-1000 ease-out ${showBottom ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}
          >
            <p className="text-slate-300 leading-relaxed">{story.bottom}</p>
          </div>
        </div>

        {/* 推理过程 */}
        <div className="bg-slate-900/60 border border-cyan-500/30 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">
            <span>📝</span>
            推理过程
          </h3>
          <div className="space-y-3">
            {messages.length > 0 ? (
              messages.map((msg, index) => (
                <div key={index} className="flex gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.sender === 'user' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-700/60 text-slate-400'}`}>
                    {msg.sender === 'user' ? '你' : 'AI'}
                  </div>
                  <div className={`flex-1 p-3 rounded-lg ${msg.sender === 'user' ? 'bg-cyan-900/20 border border-cyan-500/30' : 'bg-slate-800/60 border border-slate-700/30'}`}>
                    {msg.text}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-slate-500 py-6">
                暂无推理记录
              </div>
            )}
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={handleBackToGame}
            className="bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 px-4 sm:px-6 py-2 rounded-lg hover:bg-cyan-900/20 transition-colors font-medium w-full sm:w-auto"
          >
            返回游戏
          </button>
          <button
            onClick={handlePlayAgain}
            className="bg-green-500/20 text-green-400 border border-green-500/30 px-4 sm:px-6 py-2 rounded-lg hover:bg-green-900/20 transition-colors font-medium w-full sm:w-auto"
          >
            再来一局
          </button>
        </div>
      </div>
    </div>
  );
};

export default Result;