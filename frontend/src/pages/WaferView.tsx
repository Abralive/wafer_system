import React, { useState } from 'react';
import { ChevronRight, ArrowLeft, Search, Calendar, MoreHorizontal, FileText, Bot } from 'lucide-react';
import WaferMap from '../components/WaferMap'; // 復用您的元件
import NMOSGrid from '../components/NMOSGrid'; // 復用您的元件

// 定義層級狀態
type ViewLevel = 'GALLERY' | 'WAFER' | 'DIE' | 'NMOS';

const WaferView = () => {
    // 核心狀態管理
    const [currentView, setCurrentView] = useState<ViewLevel>('GALLERY');
    const [selectedWafer, setSelectedWafer] = useState<string>('');
    const [selectedDie, setSelectedDie] = useState<string>('');
    const [selectedNMOS, setSelectedNMOS] = useState<string>('');

    // --- 導航動作 ---
    const goToGallery = () => {
        setCurrentView('GALLERY');
        setSelectedWafer('');
    };

    const goToWafer = (waferId: string) => {
        setSelectedWafer(waferId);
        setCurrentView('WAFER');
    };

    const goToDie = (dieId: string) => {
        setSelectedDie(dieId);
        setCurrentView('DIE');
    };

    const goToNMOS = (nmosId: string) => {
        setSelectedNMOS(nmosId);
        setCurrentView('NMOS');
    };

    const goBack = () => {
        if (currentView === 'NMOS') setCurrentView('DIE');
        else if (currentView === 'DIE') setCurrentView('WAFER');
        else if (currentView === 'WAFER') setCurrentView('GALLERY');
    };

    // --- 麵包屑導航 (Breadcrumb) ---
    const renderBreadcrumb = () => (
        <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
            <button onClick={goToGallery} className="hover:text-blue-400 transition-colors">Wafer Gallery</button>
            {currentView !== 'GALLERY' && (
                <>
                    <ChevronRight className="w-4 h-4" />
                    <button onClick={() => setCurrentView('WAFER')} className={`hover:text-blue-400 ${currentView === 'WAFER' ? 'text-white font-bold' : ''}`}>
                        {selectedWafer}
                    </button>
                </>
            )}
            {(currentView === 'DIE' || currentView === 'NMOS') && (
                <>
                    <ChevronRight className="w-4 h-4" />
                    <button onClick={() => setCurrentView('DIE')} className={`hover:text-blue-400 ${currentView === 'DIE' ? 'text-white font-bold' : ''}`}>
                        Die {selectedDie}
                    </button>
                </>
            )}
            {currentView === 'NMOS' && (
                <>
                    <ChevronRight className="w-4 h-4" />
                    <span className="text-white font-bold">NMOS {selectedNMOS}</span>
                </>
            )}
        </div>
    );

    return (
        <div className="flex flex-col h-full">
            {/* 頂部導航列 */}
            <div className="flex justify-between items-center mb-2">
                {renderBreadcrumb()}
                {currentView !== 'GALLERY' && (
                    <button onClick={goBack} className="flex items-center gap-1 text-slate-400 hover:text-white px-3 py-1 rounded-lg border border-slate-700 hover:bg-slate-800 transition-all text-sm">
                        <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                )}
            </div>

            {/* 視圖路由器 (View Router) */}
            <div className="flex-1 min-h-0 relative">
                {currentView === 'GALLERY' && <Layer2_Gallery onSelect={goToWafer} />}
                {currentView === 'WAFER' && <Layer3_WaferDetail waferId={selectedWafer} onSelectDie={goToDie} />}
                {currentView === 'DIE' && <Layer4_DieDetail waferId={selectedWafer} dieId={selectedDie} onSelectNMOS={goToNMOS} />}
                {currentView === 'NMOS' && <Layer5_NMOSDetail waferId={selectedWafer} dieId={selectedDie} nmosId={selectedNMOS} />}
            </div>
        </div>
    );
};

// =========================================================================
// Layer 2: Wafer Gallery (縮圖列表)
// =========================================================================
const Layer2_Gallery = ({ onSelect }: { onSelect: (id: string) => void }) => {
    const wafers = Array.from({ length: 9 }).map((_, i) => ({
        id: `L32w00${i + 1}`,
        date: '2025/10/31',
        yield: [20, 10, 20, 9, 9, 15, 10, 10, 10][i]
    }));

    return (
        <div className="h-full flex flex-col gap-4">
            {/* 篩選工具列 */}
            <div className="flex gap-4 bg-slate-800 p-3 rounded-xl border border-slate-700">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input type="text" placeholder="Search ID..." className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 py-2 text-sm text-white" />
                </div>
                <button className="flex items-center gap-2 bg-slate-900 text-slate-300 px-4 py-2 rounded-lg border border-slate-700 text-sm">
                    <Calendar className="w-4 h-4" /> Date Range
                </button>
            </div>

            {/* 卡片網格 */}
            <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-1">
                {wafers.map((w) => (
                    <div key={w.id} className="bg-slate-800 rounded-2xl border border-slate-700 p-4 shadow-lg hover:border-blue-500 transition-all group relative flex flex-col">
                        <div className="absolute top-4 right-4 cursor-pointer text-slate-500 hover:text-white z-10"><MoreHorizontal /></div>

                        {/* 🔥 修正點 1：容器使用 Flex 置中，並給予固定高度確保整齊 
                移除之前的 transform scale，因為現在沒有 Legend 了，它會自然填滿 
            */}
                        <div
                            className="w-full aspect-square bg-slate-900 rounded-xl mb-4 overflow-hidden flex items-center justify-center cursor-pointer relative"
                            onClick={() => onSelect(w.id)}
                        >
                            {/* 🔥 修正點 2：傳入 showLegend={false} 
                  pointer-events-none 讓滑鼠點擊穿透到外層 div
               */}
                            <div className="w-full h-full p-4 pointer-events-none">
                                <WaferMap selectedDieId="" onDieSelect={() => { }} />
                            </div>

                            {/* 懸浮效果：加上一層淡淡的遮罩，Hover 時變亮 */}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors pointer-events-none"></div>
                        </div>

                        <div className="flex justify-between items-end mt-auto">
                            <div>
                                <h3 className="text-white font-mono font-bold text-lg group-hover:text-blue-400 transition-colors">{w.id}</h3>
                                <p className="text-slate-500 text-xs mt-1">{w.date}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${w.yield < 20 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                }`}>
                                Yield: {w.yield}%
                            </span>
                        </div>

                        {/* Hover 選單 */}
                        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-white text-slate-900 rounded-lg shadow-xl py-2 w-48 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto z-20 flex flex-col transform translate-y-2 group-hover:translate-y-0 duration-200">
                            <button className="px-4 py-2 hover:bg-slate-100 text-left text-sm font-bold" onClick={() => onSelect(w.id)}>View Wafer Details</button>
                            <button className="px-4 py-2 hover:bg-slate-100 text-left text-sm">Generate Report</button>
                            <button className="px-4 py-2 hover:bg-slate-100 text-left text-sm">Ask LLM</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// =========================================================================
// Layer 3: Wafer Detail (單片晶圓層)
// =========================================================================
const Layer3_WaferDetail = ({ waferId, onSelectDie }: { waferId: string, onSelectDie: (id: string) => void }) => {
    return (
        <div className="h-full grid grid-cols-12 gap-6">
            {/* 左側：大圖 Map */}
            <div className="col-span-8 bg-slate-800 rounded-2xl border border-slate-700 p-6 flex items-center justify-center relative shadow-xl">
                <div className="w-full max-w-[500px] aspect-square">
                    {/* 這裡 onDieSelect 直接觸發進入下一層 */}
                    <WaferMap selectedDieId="" onDieSelect={onSelectDie} />
                </div>
            </div>

            {/* 右側：資訊欄 */}
            <div className="col-span-4 bg-slate-800 rounded-2xl border border-slate-700 p-8 flex flex-col shadow-xl">
                <h2 className="text-2xl font-bold text-white mb-6 border-b border-slate-700 pb-4">ID : {waferId}</h2>
                <div className="space-y-6 flex-1">
                    <InfoItem label="Station" value="S01" />
                    <InfoItem label="Process Stage" value="PS01" />
                    <InfoItem label="Flow Mode" value="A" />
                    <InfoItem label="Inspection Date" value="2025/10/31" />

                    <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 mt-4">
                        <div className="flex justify-between mb-2"><span className="text-slate-400 text-sm">Ran Die / All Die</span><span className="text-white font-mono">68 / 79</span></div>
                        <div className="flex justify-between mb-2"><span className="text-slate-400 text-sm">Defect Count</span><span className="text-red-400 font-bold">20</span></div>
                        <div className="flex justify-between"><span className="text-slate-400 text-sm">Yield Rate</span><span className="text-red-400 font-bold text-xl">20%</span></div>
                    </div>
                </div>

                <div className="space-y-3 mt-6">
                    <ActionButton icon={<FileText className="w-4 h-4" />} text="Generate Wafer Analysis Report" />
                    <ActionButton icon={<Bot className="w-4 h-4" />} text="Ask LLM about Wafer Analysis" />
                </div>
            </div>
        </div>
    );
};

// =========================================================================
// Layer 4: Die Detail (單顆 Die 層 - 顯示 NMOS Grid)
// =========================================================================
const Layer4_DieDetail = ({ waferId, dieId, onSelectNMOS }: { waferId: string, dieId: string, onSelectNMOS: (id: string) => void }) => {
    return (
        <div className="h-full grid grid-cols-12 gap-6">
            {/* 左側：NMOS Grid (原本在儀表板的小方格，現在變大顯示) */}
            <div className="col-span-8 bg-slate-800 rounded-2xl border border-slate-700 p-8 flex items-center justify-center shadow-xl">
                <div className="w-full h-full max-h-[600px]">
                    {/* 這裡需要修改 NMOSGrid 讓它可以點擊，目前假設它只是展示。 
                但在這個 Layer，邏輯上應該點擊 Grid 中的某個格子，進入 Layer 5 
                這裡我們模擬傳入一個 onClick prop (需確認 NMOSGrid 是否支援，若無可包在 div 裡模擬)
            */}
                    <div className="w-full h-full relative" onClick={() => onSelectNMOS('M5')}>
                        {/* 加上一個提示層，讓使用者知道可以點 */}
                        <div className="absolute top-2 left-2 z-10 bg-black/60 px-3 py-1 rounded text-xs text-blue-300 pointer-events-none">
                            Click any cell to view Details
                        </div>
                        <NMOSGrid targetDieId={dieId} />
                    </div>
                </div>
            </div>

            {/* 右側：資訊欄 */}
            <div className="col-span-4 bg-slate-800 rounded-2xl border border-slate-700 p-8 flex flex-col shadow-xl">
                <h2 className="text-xl font-bold text-white mb-2">ID : {waferId}</h2>
                <div className="text-blue-400 text-3xl font-bold mb-6 border-b border-slate-700 pb-4">Die : {dieId}</div>

                <div className="space-y-6 flex-1">
                    <InfoItem label="Station" value="S01" />
                    <InfoItem label="NMOS Region" value="1" />
                    <InfoItem label="NMOS Count" value="601001" />

                    <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 mt-4">
                        <div className="flex justify-between mb-2"><span className="text-slate-400 text-sm">Defect Count</span><span className="text-red-400 font-bold">20</span></div>
                        <div className="flex justify-between"><span className="text-slate-400 text-sm">Local Yield</span><span className="text-yellow-400 font-bold text-xl">75%</span></div>
                    </div>
                </div>

                <div className="space-y-3 mt-6">
                    <ActionButton icon={<FileText className="w-4 h-4" />} text="Generate Die Report" />
                    <ActionButton icon={<Bot className="w-4 h-4" />} text="Analyze Defects with AI" />
                </div>
            </div>
        </div>
    );
};

// =========================================================================
// Layer 5: NMOS Detail (顯微鏡實拍圖)
// =========================================================================
const Layer5_NMOSDetail = ({ waferId, dieId, nmosId }: { waferId: string, dieId: string, nmosId: string }) => {
    return (
        <div className="h-full grid grid-cols-12 gap-6">
            {/* 左側：顯微鏡圖片 */}
            <div className="col-span-8 bg-slate-800 rounded-2xl border border-slate-700 p-1 flex items-center justify-center overflow-hidden shadow-xl relative group">
                {/* 模擬圖片 - 這裡可以用您上傳的 image_6708a9.jpg 當作背景 */}
                <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
                    {/* 佔位符，實際請換成 <img src="..." /> */}
                    <div className="text-center">
                        <div className="text-6xl font-mono font-bold text-slate-700 mb-4">FPS12</div>
                        <p className="text-slate-500">Microscope Image Data</p>
                    </div>
                    {/* 模擬電路圖樣式 */}
                    <svg className="absolute w-[60%] h-[60%] text-yellow-600/20" viewBox="0 0 100 100" fill="currentColor">
                        <rect x="10" y="10" width="30" height="30" />
                        <rect x="60" y="10" width="30" height="30" />
                        <rect x="10" y="60" width="30" height="30" />
                        <rect x="60" y="60" width="30" height="30" />
                        <path d="M40 25 H60 M40 75 H60 M25 40 V60 M75 40 V60" stroke="currentColor" strokeWidth="2" />
                    </svg>
                </div>
                <div className="absolute top-4 left-4 bg-black/70 px-4 py-2 rounded text-white font-mono text-xl font-bold">
                    {nmosId} / XERROR .5
                </div>
            </div>

            {/* 右側：最底層資訊 */}
            <div className="col-span-4 bg-slate-800 rounded-2xl border border-slate-700 p-8 flex flex-col shadow-xl">
                <h2 className="text-lg font-bold text-slate-400">Target Wafer: {waferId}</h2>
                <h3 className="text-lg font-bold text-slate-400">Target Die: {dieId}</h3>
                <div className="text-white text-4xl font-bold mb-6 border-b border-slate-700 pb-4 mt-2">NMOS: {nmosId}</div>

                <div className="space-y-6 flex-1">
                    <InfoItem label="Defect Type" value="Pattern Error" highlight />
                    <InfoItem label="Confidence" value="98.5%" />
                    <InfoItem label="Coordinates" value="X: 1234, Y: 5678" />
                    <InfoItem label="Size" value="0.5 µm" />

                    <div className="p-4 bg-red-500/10 rounded-xl border border-red-500/30 mt-4">
                        <p className="text-red-400 text-sm font-bold mb-1">AI Analysis Result:</p>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Deviation detected in the gate structure. Recommended for manual review.
                        </p>
                    </div>
                </div>

                <div className="space-y-3 mt-6">
                    <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg font-bold transition-all shadow-lg shadow-blue-900/20">
                        Mark as False Positive
                    </button>
                    <button className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-bold transition-all">
                        Export Image
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- Helper Components ---
const InfoItem = ({ label, value, highlight }: { label: string, value: string, highlight?: boolean }) => (
    <div className="flex flex-col gap-1">
        <span className="text-slate-500 text-xs uppercase tracking-wider font-bold">{label}</span>
        <span className={`text-lg font-medium ${highlight ? 'text-red-400' : 'text-slate-200'}`}>{value}</span>
    </div>
);

const ActionButton = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
    <button className="w-full flex items-center justify-center gap-2 bg-slate-900 border border-slate-600 hover:bg-slate-700 text-slate-200 py-3 rounded-xl transition-all font-medium text-sm">
        {icon} <span>{text}</span>
    </button>
);

export default WaferView;