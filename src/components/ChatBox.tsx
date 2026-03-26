import React, { useRef, useEffect, useState } from 'react';
import Message from './Message';

interface ChatBoxProps {
  messages: { sender: 'user' | 'ai'; text: string }[];
  message: string;
  setMessage: (message: string) => void;
  onSend: () => void;
  isLoading: boolean;
  isGameEnded?: boolean;
}

const ChatBox: React.FC<ChatBoxProps> = ({ messages, message, setMessage, onSend, isLoading = false, isGameEnded = false }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isGameEnded) {
      onSend();
    }
  };

  return (
    <div className="flex flex-col h-[60vh] sm:h-96 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
      {/* 消息列表 */}
      <div className="flex-1 bg-slate-900/60 border border-cyan-500/30 rounded-t-lg p-4 overflow-y-auto transition-all duration-300">
        {messages.map((msg, index) => (
          <Message 
            key={index} 
            role={msg.sender} 
            content={msg.text} 
          />
        ))}
        {messages.length === 0 && (
          <div className="text-center text-slate-500 py-12 px-4 transition-all duration-500 ease-in-out animate-fade-in">
            <div className="text-4xl mb-4 transition-all duration-300 hover:scale-110">🤖</div>
            <h3 className="text-lg font-medium text-slate-400 mb-2 transition-all duration-300">开始你的海龟汤之旅</h3>
            <p className="text-sm text-slate-500 mb-4 transition-all duration-300">向AI提问，它只会回答：是 / 否 / 无关</p>
            <div className="text-xs text-slate-600 transition-all duration-300">
              示例问题：<br/>
              • 这个人是不是死了？<br/>
              • 这是发生在室内吗？<br/>
              • 有其他人参与吗？
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 输入区域 */}
      <div className={`bg-slate-900/60 border border-cyan-500/30 border-t-0 rounded-b-lg p-4 flex gap-2 transition-all duration-300 ${isFocused ? 'border-cyan-400/50' : ''}`}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={isGameEnded ? '游戏已结束' : '输入问题...'}
          disabled={isLoading || isGameEnded}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="flex-1 bg-slate-800/60 border border-cyan-500/30 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-cyan-400/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
        />
        <button
          onClick={onSend}
          disabled={isLoading || isGameEnded}
          className="bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 px-4 py-2 rounded-lg hover:bg-cyan-900/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isGameEnded ? '游戏已结束' : isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
              <span>发送中...</span>
            </>
          ) : (
            <>
              <span>发送</span>
              <span className="text-sm">→</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ChatBox;