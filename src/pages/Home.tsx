import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import GameCard from '../components/GameCard';
import { stories } from '../data/stories';

const Home: React.FC = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const filteredStories = selectedDifficulty === 'all'
    ? stories
    : stories.filter(story => story.difficulty === selectedDifficulty);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-200">
      {/* 顶部标题区 */}
      <header className="text-center py-12 px-4">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-3 mb-3">
            <div className="text-4xl">👻</div>
            <h1 className="text-5xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">AI海龟汤</h1>
          </div>
          <p className="text-slate-400 text-sm">与AI主持人一起，通过提问推理出故事的真相</p>
        </div>
      </header>

      {/* 游戏规则模块 */}
      <section className="max-w-3xl mx-auto px-4 mb-10">
        <div className="bg-slate-900/60 rounded-lg p-6 border border-cyan-500/30 shadow-lg">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-cyan-400 font-bold">ℹ️ 游戏规则 ℹ️</span>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="bg-slate-800 rounded py-3 px-2 text-center">
              <div className="text-cyan-400 font-bold mb-2 text-sm">1. 读汤面</div>
              <p className="text-xs text-slate-400">阅读故事的表面描述</p>
            </div>
            <div className="bg-slate-800 rounded py-3 px-2 text-center">
              <div className="text-cyan-400 font-bold mb-2 text-sm">2. 提问题</div>
              <p className="text-xs text-slate-400">向AI主持人提问</p>
            </div>
            <div className="bg-slate-800 rounded py-3 px-2 text-center">
              <div className="text-cyan-400 font-bold mb-2 text-sm">3. 推真相</div>
              <p className="text-xs text-slate-400">根据回答推理汤底</p>
            </div>
          </div>
          <div className="flex justify-center gap-3">
            <button className="bg-green-500/20 text-green-400 border border-green-500/30 px-3 py-1 rounded-full text-xs font-bold">是</button>
            <button className="bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-full text-xs font-bold">否</button>
            <button className="bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-3 py-1 rounded-full text-xs font-bold">无关</button>
            <span className="text-xs text-slate-400 self-center">AI只回答这三种</span>
          </div>
        </div>
      </section>

      {/* 筛选栏 + 故事列表 */}
      <section className="max-w-7xl mx-auto px-4 mb-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-cyan-400">📖</span>
            <h2 className="text-lg font-bold text-cyan-400">选择故事</h2>
            <span className="text-xs text-slate-400">(8个故事)</span>
          </div>
          <div className="flex gap-2 text-xs">
            <span className="bg-green-500/20 text-green-400 border border-green-500/30 px-2 py-0.5 rounded-full">简单</span>
            <span className="bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-2 py-0.5 rounded-full">中等</span>
            <span className="bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full">困难</span>
          </div>
        </div>

        {/* 筛选按钮 */}
        <div className="flex flex-wrap gap-2 mb-6 text-xs">
          <button
            className={`px-4 py-1.5 rounded-full transition-all ${selectedDifficulty === 'all' ? 'bg-cyan-500/30 text-cyan-400 border border-cyan-500/50' : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:border-slate-600'}`}
            onClick={() => setSelectedDifficulty('all')}
          >
            全部
          </button>
          <button
            className={`px-4 py-1.5 rounded-full transition-all ${selectedDifficulty === 'easy' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:border-slate-600'}`}
            onClick={() => setSelectedDifficulty('easy')}
          >
            简单
          </button>
          <button
            className={`px-4 py-1.5 rounded-full transition-all ${selectedDifficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:border-slate-600'}`}
            onClick={() => setSelectedDifficulty('medium')}
          >
            中等
          </button>
          <button
            className={`px-4 py-1.5 rounded-full transition-all ${selectedDifficulty === 'hard' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:border-slate-600'}`}
            onClick={() => setSelectedDifficulty('hard')}
          >
            困难
          </button>
        </div>

        {/* 卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredStories.map(story => (
            <GameCard key={story.id} story={story} />
          ))}
        </div>
      </section>



      {/* 页脚 */}
      <footer className="text-center py-8">
        <p className="text-slate-500 text-sm">更多故事正在准备中...</p>
        <p className="text-slate-600 text-xs mt-2">AI海龟汤·推理游戏</p>
      </footer>
    </div>
  );
};

export default Home;