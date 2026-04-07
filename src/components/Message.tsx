import React, { useState, useEffect } from 'react';
import { ProgressStatus } from '../utils/api';

interface MessageProps {
  role: 'user' | 'ai';
  content: string;
  progress?: ProgressStatus;
}

const Message: React.FC<MessageProps> = ({ role, content, progress }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  
  // 只有AI消息才显示提示框
  const isAnswer = ['是', '否', '无关'].includes(content);

  // 动画效果
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // 提示框动画
  useEffect(() => {
    if (showTooltip) {
      const timer = setTimeout(() => {
        setIsTooltipVisible(true);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setIsTooltipVisible(false);
    }
  }, [showTooltip]);

  // 获取进度标签的样式
  const getProgressClass = () => {
    switch (progress) {
      case '未触及':
        return 'bg-slate-700/60 text-slate-300';
      case '部分触及':
        return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30';
      case '完全猜中':
        return 'bg-green-500/20 text-green-400 border border-green-500/30';
      default:
        return 'bg-slate-700/60 text-slate-300';
    }
  };

  return (
    <div 
      className={`flex ${role === 'user' ? 'justify-end' : 'justify-start'} mb-4 items-end transition-all duration-500 ease-out ${isVisible ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-4 scale-95'}`}
    >
      {role === 'ai' && (
        <div className="mr-2 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-cyan-400 transition-all duration-300 hover:scale-110">
          🤖
        </div>
      )}
      <div 
        className={`max-w-[80%] p-3 rounded-lg ${role === 'user' 
          ? 'bg-cyan-900/30 text-cyan-300 border border-cyan-500/30 rounded-tr-none' 
          : 'bg-slate-800/60 text-slate-300 border border-slate-700/30 rounded-tl-none'
        } relative transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10`}
        onMouseEnter={() => role === 'ai' && isAnswer && setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <div className="flex flex-col gap-1">
          <div>{content}</div>
          {role === 'ai' && progress && (
            <div className={`inline-block px-2 py-0.5 rounded-full text-xs ${getProgressClass()}`}>
              {progress}
            </div>
          )}
        </div>
        
        {/* AI回答提示框 */}
        {role === 'ai' && isAnswer && showTooltip && (
          <div className={`absolute -top-8 left-0 bg-black text-white text-xs px-2 py-1 rounded z-10 whitespace-nowrap transition-all duration-300 ease-in-out ${isTooltipVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
            {content === '是' && '正确！这个猜测与汤底一致'}
            {content === '否' && '不正确，这个猜测与汤底矛盾'}
            {content === '无关' && '这个问题与汤底无关'}
          </div>
        )}
      </div>
      {role === 'user' && (
        <div className="ml-2 w-8 h-8 rounded-full bg-cyan-900/30 flex items-center justify-center text-cyan-300 transition-all duration-300 hover:scale-110">
          👤
        </div>
      )}
    </div>
  );
};

export default Message;