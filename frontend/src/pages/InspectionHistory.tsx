import React from 'react';
import { ChevronDown, Filter, Search, Download, Calendar } from 'lucide-react';

// 模擬數據 (參考您的截圖內容)
const historyData = [
    { id: 1, batchId: '32', station: 'S01', stage: 'PS01', mode: 'A', yield: 20, defects: 45, date: '2025/08/12' },
    { id: 2, batchId: '32', station: 'S02', stage: 'PS01', mode: 'B', yield: 13, defects: 25, date: '2025/08/12' },
    { id: 3, batchId: '32', station: 'S03', stage: 'PS01', mode: 'C', yield: 96, defects: 5, date: '2025/08/12' }, // High yield example
    { id: 4, batchId: '32', station: 'S04', stage: 'PS01', mode: 'A', yield: 20, defects: 45, date: '2025/08/12' },
    { id: 5, batchId: '33', station: 'S01', stage: 'PS02', mode: 'A', yield: 20, defects: 45, date: '2025/09/01' },
    { id: 6, batchId: '33', station: 'S02', stage: 'PS02', mode: 'B', yield: 20, defects: 45, date: '2025/09/01' },
    { id: 7, batchId: '34', station: 'S01', stage: 'PS03', mode: 'A', yield: 20, defects: 45, date: '2025/10/15' },
];

const InspectionHistory = () => {
    return (
        <div className="flex flex-col h-full gap-4">

            {/* 1. 工具列 (搜尋與匯出) */}
            <div className="flex justify-between items-center bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-lg">
                <div className="flex items-center gap-4">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Search Batch ID..."
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
                        />
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 bg-slate-900 px-3 py-2 rounded-lg border border-slate-700 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>Last 30 Days</span>
                    </div>
                </div>

                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-blue-500/20 transition-all">
                    <Download className="w-4 h-4" />
                    <span>Export CSV</span>
                </button>
            </div>

            {/* 2. 列表標頭 (Filter Header) - 使用 Grid 排版對齊 */}
            <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-slate-800/80 rounded-lg border border-slate-700 text-xs font-bold text-slate-400 uppercase tracking-wider sticky top-0 z-10 backdrop-blur-sm">
                <div className="col-span-2 flex items-center gap-1 cursor-pointer hover:text-white">Batch ID <ChevronDown className="w-3 h-3" /></div>
                <div className="col-span-1 flex items-center gap-1 cursor-pointer hover:text-white">Station <ChevronDown className="w-3 h-3" /></div>
                <div className="col-span-2 flex items-center gap-1 cursor-pointer hover:text-white">Process Stage <ChevronDown className="w-3 h-3" /></div>
                <div className="col-span-2 flex items-center gap-1 cursor-pointer hover:text-white">Flow Mode <ChevronDown className="w-3 h-3" /></div>
                <div className="col-span-1 flex items-center gap-1 cursor-pointer hover:text-white">Yield <ChevronDown className="w-3 h-3" /></div>
                <div className="col-span-2 flex items-center gap-1 cursor-pointer hover:text-white">Defect Count <ChevronDown className="w-3 h-3" /></div>
                <div className="col-span-2 flex items-center gap-1 cursor-pointer hover:text-white text-right">Inspection Date <ChevronDown className="w-3 h-3 ml-auto" /></div>
            </div>

            {/* 3. 數據列表 */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                {historyData.map((item) => (
                    <div key={item.id} className="grid grid-cols-12 gap-4 px-6 py-4 bg-slate-800 rounded-xl border border-slate-700/50 hover:border-blue-500/50 hover:bg-slate-800/80 transition-all items-center shadow-md group">

                        {/* Batch ID - 特大字體 */}
                        <div className="col-span-2">
                            <span className="text-2xl font-bold text-white block group-hover:text-blue-400 transition-colors">{item.batchId}</span>
                            <span className="text-[10px] text-slate-500 uppercase">Batch ID</span>
                        </div>

                        {/* Station */}
                        <div className="col-span-1">
                            <span className="text-lg font-medium text-slate-200">{item.station}</span>
                            <span className="text-[10px] text-slate-500 block">Station</span>
                        </div>

                        {/* Process Stage */}
                        <div className="col-span-2">
                            <span className="text-lg font-medium text-slate-200">{item.stage}</span>
                            <span className="text-[10px] text-slate-500 block">Process Stage</span>
                        </div>

                        {/* Flow Mode */}
                        <div className="col-span-2">
                            <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 font-mono text-slate-300 font-bold">
                                {item.mode}
                            </div>
                            <span className="text-[10px] text-slate-500 block mt-1 ml-1">Flow</span>
                        </div>

                        {/* Yield (%) - 根據數值變色 */}
                        <div className="col-span-1">
                            <span className={`text-xl font-bold ${getYieldColor(item.yield)}`}>
                                {item.yield}%
                            </span>
                        </div>

                        {/* Defect Count */}
                        <div className="col-span-2 pl-4">
                            <span className="text-xl font-medium text-white">{item.defects}</span>
                            <span className="text-[10px] text-slate-500 block">Count</span>
                        </div>

                        {/* Date */}
                        <div className="col-span-2 text-right">
                            <span className="text-sm font-mono text-slate-300">{item.date}</span>
                            <span className="text-[10px] text-slate-500 block">YYYY/MM/DD</span>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
};

// Helper: 根據良率回傳顏色 Class
const getYieldColor = (val: number) => {
    if (val >= 90) return 'text-green-400 drop-shadow-[0_0_5px_rgba(74,222,128,0.5)]'; // 高良率發光
    if (val >= 60) return 'text-yellow-400';
    return 'text-red-400 drop-shadow-[0_0_5px_rgba(248,113,113,0.5)]'; // 低良率發光
};

export default InspectionHistory;