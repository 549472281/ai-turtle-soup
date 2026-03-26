import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Story } from '../data/stories';

interface GameCardProps {
  story: Story;
}

const GameCard: React.FC<GameCardProps> = ({ story }) => {
  const navigate = useNavigate();

  const getDifficultyClass = () => {
    switch (story.difficulty) {
      case 'easy':
        return 'bg-green-500/20 text-green-400 border border-green-500/30 px-2 py-0.5 rounded-full text-xs font-medium';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-2 py-0.5 rounded-full text-xs font-medium';
      case 'hard':
        return 'bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full text-xs font-medium';
      default:
        return 'bg-green-500/20 text-green-400 border border-green-500/30 px-2 py-0.5 rounded-full text-xs font-medium';
    }
  };

  const getDifficultyText = () => {
    switch (story.difficulty) {
      case 'easy':
        return '简单';
      case 'medium':
        return '中等';
      case 'hard':
        return '困难';
      default:
        return '简单';
    }
  };

  return (
    <div
      className="bg-slate-900/60 rounded-lg p-5 border border-cyan-500/30 shadow-lg hover:border-cyan-400/50 hover:shadow-cyan-500/20 hover:shadow-lg transition-all cursor-pointer h-full flex flex-col"
      onClick={() => navigate(`/game/${story.id}`)}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-cyan-400 font-bold text-lg">{story.title}</h3>
        <span className={getDifficultyClass()}>{getDifficultyText()}</span>
      </div>
      
      <p className="text-slate-300 text-sm mb-4 flex-grow">{story.surface}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {story.tags.map((tag, idx) => (
          <span key={idx} className="bg-slate-800/50 text-slate-300 text-xs px-2 py-0.5 rounded-full">{tag}</span>
        ))}
      </div>
      
      <button className="bg-transparent border border-cyan-400 text-cyan-400 px-4 py-2 rounded-md hover:bg-cyan-900/20 transition-all w-full text-sm text-center">
        开始推理 →
      </button>
    </div>
  );
};

export default GameCard;