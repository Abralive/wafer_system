import React from 'react';
import {
    LayoutDashboard,
    History,
    Disc,
    TrendingUp,
    FileText,
    Settings,
    User
} from 'lucide-react';

interface SidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
    return (
        <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col transition-all duration-300 flex-shrink-0">
            {/* Logo 區域 */}
            <div className="h-20 flex items-center px-6 border-b border-slate-800/50">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <Disc className="w-5 h-5 text-white animate-spin-slow" />
                    </div>
                    <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                        NanoFlow
                    </span>
                </div>
            </div>

            {/* 導航選單 */}
            <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
                <SidebarItem
                    icon={<LayoutDashboard className="w-5 h-5" />}
                    text="Home"
                    active={activeTab === 'Home'}
                    onClick={() => onTabChange('Home')}
                />
                <SidebarItem
                    icon={<History className="w-5 h-5" />}
                    text="Inspection History"
                    active={activeTab === 'History'}
                    onClick={() => onTabChange('History')}
                />
                <SidebarItem
                    icon={<Disc className="w-5 h-5" />}
                    text="Wafer View"
                    active={activeTab === 'Wafer'}
                    onClick={() => onTabChange('Wafer')}
                />
                <SidebarItem
                    icon={<TrendingUp className="w-5 h-5" />}
                    text="Trend Analysis"
                    active={activeTab === 'Trend'}
                    onClick={() => onTabChange('Trend')}
                />
                <SidebarItem
                    icon={<FileText className="w-5 h-5" />}
                    text="Report Center"
                    active={activeTab === 'Report'}
                    onClick={() => onTabChange('Report')}
                />
                <SidebarItem
                    icon={<Settings className="w-5 h-5" />}
                    text="System Management"
                    active={activeTab === 'System'}
                    onClick={() => onTabChange('System')}
                />
            </nav>

            {/* 底部使用者資訊 */}
            <div className="p-4 border-t border-slate-800/50 mt-auto">
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-900 cursor-pointer transition-colors">
                    <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                        <User className="w-4 h-4 text-slate-400" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-200">Admin User</p>
                        <p className="text-xs text-slate-500">View Profile</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

// --- Helper Component: 單個選單項目 ---
interface SidebarItemProps {
    icon: React.ReactNode;
    text: string;
    active: boolean;
    onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, text, active, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-3 py-2.5 mb-1 rounded-lg transition-all duration-200 group
      ${active
                ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
    >
        <span className={`${active ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}>
            {icon}
        </span>
        <span className="text-sm font-medium">{text}</span>
        {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
    </button>
);

export default Sidebar;