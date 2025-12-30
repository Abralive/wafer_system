import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';


// 定義 Props：這個 Layout 不再自己管理狀態，而是由外面傳進來
interface MainLayoutProps {
    children: React.ReactNode;      // 中間變動的頁面內容
    activeTab: string;              // 目前在哪一頁 (例如 'Home', 'Trend', 'System')
    onTabChange: (tab: string) => void; // 切換頁面的函式
}

const MainLayout: React.FC<MainLayoutProps> = ({ children, activeTab, onTabChange }) => {

    // 簡單的邏輯：根據 Tab 名稱決定 Header 要顯示什麼標題
    const getHeaderTitle = () => {
        switch (activeTab) {
            case 'Home': return 'Overview';
            case 'Trend': return 'Trend Analysis';
            case 'System': return 'System Management';
            case 'History': return 'Inspection History';
            case 'Wafer': return 'Wafer View';
            case 'Report': return 'Report Center';
            default: return activeTab;
        }
    };

    return (
        // 外層容器：Flexbox 左右佈局，高度佔滿螢幕 (h-screen)
        <div className="flex h-screen bg-slate-900 text-slate-100 font-sans overflow-hidden">

            {/* 1. 左側：Sidebar */}
            {/* 將 activeTab 和 onTabChange 傳進去，讓 Sidebar 知道現在選中誰，以及被點擊時要通知誰 */}
            <Sidebar activeTab={activeTab} onTabChange={onTabChange} />

            {/* 2. 右側：主內容區 (Header + Page Content) */}
            <main className="flex-1 flex flex-col min-w-0 bg-slate-900">

                {/* 2.1 頂部：Header */}
                {/* 標題會隨著頁面切換而改變 */}
                <Header title={getHeaderTitle()} />

                {/* 2.2 內容：Page Content */}
                {/* overflow-auto 確保只有這個區塊會滾動，Sidebar 和 Header 保持固定 */}
                <div className="flex-1 overflow-auto p-6 relative scroll-smooth">
                    {children}
                </div>

            </main>
        </div>
    );
};

export default MainLayout;