import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface HistoryEntry {
  timestamp: string;
  question: string;
  storyTitle?: string;
  answer?: string;
  error?: string;
  status: 'success' | 'error';
}

interface HistoryResponse {
  history: HistoryEntry[];
  count: number;
  timestamp: string;
}

const History: React.FC = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/history');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: HistoryResponse = await response.json();
      setHistory(data.history);
      setError(null);
    } catch (err) {
      setError('获取历史记录失败');
      console.error('Error fetching history:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-200">
      {/* 顶部标题区 */}
      <header className="text-center py-12 px-4">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-3 mb-3">
            <div className="text-4xl">📋</div>
            <h1 className="text-5xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">历史记录</h1>
          </div>
          <p className="text-slate-400 text-sm">查看所有API调用记录</p>
        </div>
      </header>

      {/* 历史记录列表 */}
      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-slate-900/60 rounded-lg p-6 border border-cyan-500/30 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-cyan-400">API调用历史</h2>
            <div className="text-xs text-slate-400">
              共 {history.length} 条记录
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="text-cyan-400 animate-pulse">加载中...</div>
            </div>
          ) : error ? (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-red-400 text-center">
              {error}
              <button 
                className="mt-2 text-xs text-red-300 hover:text-red-200 underline"
                onClick={fetchHistory}
              >
                重试
              </button>
            </div>
          ) : history.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <div className="text-4xl mb-2">📭</div>
              <p>暂无历史记录</p>
              <p className="text-xs mt-2">开始游戏后，这里会显示API调用记录</p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((entry, index) => (
                <div 
                  key={index} 
                  className={`border rounded-lg p-4 transition-all ${entry.status === 'success' ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-bold ${entry.status === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                        {entry.status === 'success' ? '✅ 成功' : '❌ 失败'}
                      </span>
                      {entry.storyTitle && (
                        <span className="text-xs text-slate-400">
                          故事: {entry.storyTitle}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-slate-500">
                      {formatTime(entry.timestamp)}
                    </span>
                  </div>
                  <div className="text-sm mb-2">
                    <span className="text-slate-400">问题: </span>
                    <span className="text-slate-200">{entry.question}</span>
                  </div>
                  {entry.answer && (
                    <div className="text-sm mb-2">
                      <span className="text-slate-400">回答: </span>
                      <span className="text-cyan-400 font-medium">{entry.answer}</span>
                    </div>
                  )}
                  {entry.error && (
                    <div className="text-sm text-red-400">
                      <span className="text-slate-400">错误: </span>
                      <span>{entry.error}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 返回按钮 */}
      <section className="max-w-4xl mx-auto px-4 mb-12">
        <button
          className="w-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 py-3 rounded-lg hover:bg-cyan-500/30 transition-all"
          onClick={() => navigate('/')}
        >
          ← 返回首页
        </button>
      </section>

      {/* 页脚 */}
      <footer className="text-center py-8">
        <p className="text-slate-500 text-sm">AI海龟汤·推理游戏</p>
      </footer>
    </div>
  );
};

export default History;