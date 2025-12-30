import React from 'react';
import { Search, Bell, HelpCircle } from 'lucide-react';

interface HeaderProps {
    title?: string; // 讓不同頁面可以傳入不同的標題
}

const Header: React.FC<HeaderProps> = ({ title = "Overview" }) => {
    return (
        <header className="h-16 px-8 flex items-center justify-between border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm z-10 sticky top-0">
            {/* 麵包屑/標題 */}
            <div className="text-sm text-slate-400">
                Dashboard / <span className="text-white">{title}</span>
            </div>

            {/* 搜尋欄 */}
            <div className="relative w-96 group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-slate-500 group-focus-within:text-blue-400" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-slate-700 rounded-full leading-5 bg-slate-800 text-slate-300 placeholder-slate-500 focus:outline-none focus:bg-slate-950 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm transition-all"
                    placeholder="Ask NanoFlow (e.g., 'Show defects on Lot 45')..."
                />
            </div>

            {/* 右側功能按鈕 */}
            <div className="flex items-center gap-4">
                <button className="text-slate-400 hover:text-white transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-slate-900"></span>
                </button>
                <button className="text-slate-400 hover:text-white transition-colors">
                    <HelpCircle className="w-5 h-5" />
                </button>
            </div>
        </header>
    );
};

export default Header;