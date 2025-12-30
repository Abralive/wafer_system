import React, { useState } from 'react';
import MainLayout from '../layouts/MainLayout';

// 引入所有功能頁面元件
import NMOSGrid from '../components/NMOSGrid';
import WaferMap from '../components/WaferMap';
import WaferStream from '../components/WaferStream';
import SystemManagement from './SystemManagement';
import TrendAnalysis from './TrendAnalysis';
import ReportCenter from './ReportCenter';
import InspectionHistory from './InspectionHistory';
import WaferView from './WaferView'; // 🔥 新增：引入剛剛做好的 WaferView

// --- Helper Component: 儀表板上的小數據卡片 ---
const MetricItem = ({ label, value, color = "text-white", big = false, dot = false }: any) => (
    <div className="flex flex-col">
        <span className="text-xs text-slate-500 mb-1">{label}</span>
        <div className="flex items-center gap-2">
            {dot && <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>}
            <span className={`font-bold ${color} ${big ? 'text-2xl' : 'text-lg'}`}>
                {value}
            </span>
        </div>
    </div>
);

// --- 主頁面總指揮 ---
const HomeDashboard = () => {
    // 控制目前顯示哪個分頁，預設為 Home
    const [activeTab, setActiveTab] = useState('Home');

    // Home 頁面專用的狀態 (選中的 Die)
    const [currentDie, setCurrentDie] = useState('N5');

    // --- 定義 Home (Overview) 的內容區塊 ---
    const renderHomeContent = () => (
        <div className="grid grid-cols-2 gap-6 h-full min-h-[600px]">

            {/* 1. 左上：生產狀態 */}
            <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700 flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">Production Status</h3>
                    <span className="px-2 py-1 rounded bg-green-500/10 text-green-400 text-xs font-bold border border-green-500/20">RUNNING</span>
                </div>
                <div className="grid grid-cols-4 gap-4 mb-8">
                    <MetricItem label="Status" value="Active" color="text-green-400" dot={true} />
                    <MetricItem label="Yield Rate" value="98.2%" color="text-blue-400" big={true} />
                    <MetricItem label="Station" value="S01" />
                    <MetricItem label="Process" value="PS01" />
                </div>
                <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
                    <div className="flex justify-between items-end mb-2">
                        <div>
                            <span className="text-xs text-slate-500 block mb-1">Total Cost Time</span>
                            <span className="text-3xl font-mono font-bold text-white tracking-tight">1h 5m 20s</span>
                        </div>
                        <div className="text-right"><span className="text-xs text-slate-400">1230 / 10000</span></div>
                    </div>
                    <div className="h-3 w-full bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 w-[12%] rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                    </div>
                </div>
            </div>

            {/* 2. 右上：即時影像 (Stream) */}
            <div className="h-full">
                <WaferStream cameraName="CAM_01_LIVE" />
            </div>

            {/* 3. 左下：NMOS 分析 (Grid) */}
            <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700 flex flex-col">
                <div className="flex flex-col items-center justify-center mb-4 border-b border-slate-700/50 pb-2">
                    <h3 className="text-white font-medium text-lg">NMOS Analysis</h3>
                    <p className="text-slate-400 text-sm mt-1 font-mono">Target Die : <span className="text-blue-400 font-bold">{currentDie}</span></p>
                </div>
                <div className="flex-1 min-h-0 overflow-hidden">
                    <NMOSGrid targetDieId={currentDie} />
                </div>
            </div>

            {/* 4. 右下：晶圓地圖 (Map) */}
            <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700 flex flex-col relative overflow-hidden">
                <div className="absolute top-6 right-6 text-right z-10 pointer-events-none">
                    <div className="text-xs text-slate-400">Total Defects</div>
                    <div className="text-2xl font-bold text-red-400">20</div>
                </div>
                <div className="flex-1 flex items-center justify-center min-h-0">
                    <WaferMap selectedDieId={currentDie} onDieSelect={(id) => setCurrentDie(id)} />
                </div>
                <div className="text-center mt-2">
                    <span className="text-xs text-slate-500 font-mono">Selected: ID-b32w001 / Die: <span className="text-white">{currentDie}</span></span>
                </div>
            </div>
        </div>
    );

    return (
        <MainLayout activeTab={activeTab} onTabChange={setActiveTab}>

            {/* 依據 activeTab 決定顯示什麼內容 */}

            {activeTab === 'Home' && renderHomeContent()}

            {activeTab === 'History' && <InspectionHistory />}

            {/* 🔥 整合新的 WaferView */}
            {activeTab === 'Wafer' && <WaferView />}

            {activeTab === 'Trend' && <TrendAnalysis />}

            {activeTab === 'Report' && <ReportCenter />}

            {activeTab === 'System' && <SystemManagement />}

            {/* 如果 activeTab 不屬於上述任何一個，顯示施工中畫面 */}
            {
                activeTab !== 'Home' &&
                activeTab !== 'History' &&
                activeTab !== 'Wafer' &&
                activeTab !== 'Trend' &&
                activeTab !== 'Report' &&
                activeTab !== 'System' && (
                    <div className="flex flex-col items-center justify-center h-full text-slate-500">
                        <h2 className="text-2xl font-bold mb-2">Coming Soon</h2>
                        <p>The {activeTab} module is under development.</p>
                    </div>
                )}

        </MainLayout>
    );
};

export default HomeDashboard;