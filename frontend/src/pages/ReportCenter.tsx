import React, { useState, useRef, useEffect } from 'react';
import { Send, Plus, MessageSquare, Bot, User, Paperclip, FileText, ChevronRight } from 'lucide-react';

interface Message {
    id: number;
    role: 'user' | 'ai';
    content: string | React.ReactNode;
    timestamp: Date;
}

const ReportCenter = () => {
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // 模擬對話紀錄
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            role: 'ai',
            content: 'Hello! I am NanoFlow AI. I can help you generate inspection reports, analyze defect trends, or export data. How can I assist you today?',
            timestamp: new Date()
        }
    ]);

    // 模擬歷史紀錄
    const chatHistory = [
        "Yield Analysis - Lot 45",
        "Weekly Defect Summary",
        "N5 Die Error Report",
        "Q3 Production Overview"
    ];

    // 自動捲動到底部
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        // 1. 加入使用者訊息
        const userMsg: Message = {
            id: Date.now(),
            role: 'user',
            content: input,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // 2. 模擬 AI 回覆 (延遲 1.5秒)
        setTimeout(() => {
            const aiMsg: Message = {
                id: Date.now() + 1,
                role: 'ai',
                content: generateMockResponse(input),
                timestamp: new Date()
            };
            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, 1500);
    };

    // 簡單的關鍵字回應模擬
    const generateMockResponse = (text: string) => {
        const lower = text.toLowerCase();
        if (lower.includes('report') || lower.includes('summary')) {
            return (
                <div className="flex flex-col gap-2">
                    <p>Here is the summary report based on your request:</p>
                    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 mt-2">
                        <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-blue-400" /> Production Report #20251025
                        </h4>
                        <ul className="list-disc pl-5 text-sm text-slate-300 space-y-1">
                            <li><strong>Target Lot:</strong> L2403-01B</li>
                            <li><strong>Total Wafers:</strong> 25</li>
                            <li><strong>Average Yield:</strong> 98.2%</li>
                            <li><strong>Critical Defects:</strong> 20 (Mostly on Die N5)</li>
                        </ul>
                    </div>
                    <p className="mt-2 text-sm text-slate-400">Would you like to download this as PDF?</p>
                </div>
            );
        }
        return "I'm processing your request using the NanoFlow Edge LLM. Please wait while I retrieve the latest inspection data...";
    };

    return (
        <div className="flex h-full gap-6 overflow-hidden">

            {/* 1. 左側：歷史紀錄 Sidebar (類似 ChatGPT 左側) */}
            <div className="w-64 flex flex-col gap-4 flex-shrink-0 hidden md:flex">
                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20">
                    <Plus className="w-5 h-5" />
                    <span>New Report</span>
                </button>

                <div className="flex-1 bg-slate-800/50 rounded-2xl border border-slate-700/50 p-3 overflow-y-auto">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-2">History</h3>
                    <div className="space-y-1">
                        {chatHistory.map((title, idx) => (
                            <button key={idx} className="w-full text-left flex items-center gap-3 px-3 py-3 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition-colors group">
                                <MessageSquare className="w-4 h-4 text-slate-500 group-hover:text-blue-400" />
                                <span className="text-sm truncate">{title}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* 2. 右側：主對話視窗 */}
            <div className="flex-1 bg-slate-800 rounded-2xl border border-slate-700 shadow-xl flex flex-col overflow-hidden relative">

                {/* 對話內容區 */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>

                            {/* AI 頭像 */}
                            {msg.role === 'ai' && (
                                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                            )}

                            {/* 訊息氣泡 */}
                            <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed shadow-md ${msg.role === 'user'
                                    ? 'bg-blue-600 text-white rounded-tr-none'
                                    : 'bg-slate-700 text-slate-200 rounded-tl-none border border-slate-600'
                                }`}>
                                {typeof msg.content === 'string' ? <p>{msg.content}</p> : msg.content}
                                <div className={`text-[10px] mt-2 opacity-50 ${msg.role === 'user' ? 'text-blue-100' : 'text-slate-400'}`}>
                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                            </div>

                            {/* User 頭像 */}
                            {msg.role === 'user' && (
                                <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center flex-shrink-0 border border-slate-500">
                                    <User className="w-5 h-5 text-slate-300" />
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                        <div className="flex gap-4 justify-start">
                            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                                <Bot className="w-5 h-5 text-white" />
                            </div>
                            <div className="bg-slate-700 p-4 rounded-2xl rounded-tl-none border border-slate-600 flex items-center gap-1">
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* 底部輸入區 */}
                <div className="p-4 bg-slate-800 border-t border-slate-700">
                    <div className="max-w-4xl mx-auto relative">
                        <div className="absolute left-3 bottom-3 flex gap-2">
                            <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors" title="Attach File">
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>

                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend();
                                }
                            }}
                            placeholder="Ask NanoFlow to generate a report..."
                            className="w-full bg-slate-900 text-slate-200 rounded-xl pl-12 pr-12 py-4 border border-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none resize-none shadow-inner max-h-32 min-h-[56px]"
                            rows={1}
                        />

                        <button
                            onClick={handleSend}
                            disabled={!input.trim() || isTyping}
                            className="absolute right-3 bottom-3 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600 transition-all shadow-lg shadow-blue-900/20"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                    <p className="text-center text-[10px] text-slate-500 mt-2">
                        NanoFlow AI can make mistakes. Consider checking important information.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default ReportCenter;