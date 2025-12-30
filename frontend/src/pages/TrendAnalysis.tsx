import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    LineChart, Line,
    PieChart, Pie, Cell
} from 'recharts';
import { Download, Filter, Search, Calendar } from 'lucide-react';

const TrendAnalysis = () => {
    // 模擬數據 - 長條圖 (Defect Trend)
    const barData = [
        { name: '2025/08', count: 2000, defective: 400 },
        { name: '2025/09', count: 2500, defective: 550 },
        { name: '2025/10', count: 2300, defective: 300 },
        { name: '2025/11', count: 2000, defective: 250 },
    ];

    // 模擬數據 - 折線圖 (Yield Rate)
    const lineData = [
        { name: 'L2403 01A', yield: 82 },
        { name: 'L2403 01B', yield: 91 },
        { name: 'L2403 02A', yield: 75 },
        { name: 'L2511 02B', yield: 86 },
    ];

    // 模擬數據 - 圓餅圖 (Distribution)
    const pieData = [
        { name: 'F2', value: 10 },
        { name: 'F3', value: 15 },
        { name: 'F4', value: 12 },
        { name: 'F5', value: 25 },
        { name: 'F6', value: 20 },
        { name: 'Other', value: 5 },
    ];

    const COLORS = ['#fbbf24', '#818cf8', '#4ade80', '#ef4444', '#3b82f6', '#f97316'];

    return (
        <div className="flex flex-col h-full gap-6">

            {/* 1. 頂部篩選工具列 (取代原本的左側欄) */}
            <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 shadow-lg flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 text-slate-400 border-r border-slate-700 pr-4">
                    <Filter className="w-5 h-5" />
                    <span className="font-bold text-sm">FILTERS</span>
                </div>

                <FilterSelect label="Station" value="S01" />
                <FilterSelect label="Stage" value="All" />
                <FilterSelect label="Flow mode" value="Auto" />
                <FilterSelect label="Yield Rate" value="> 90%" />
                <FilterSelect label="Batch ID" value="L2403..." />

                {/* 搜尋框 */}
                <div className="relative flex-1 min-w-[150px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input type="text" placeholder="Search ID..." className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500" />
                </div>

                {/* 日期選擇 */}
                <div className="relative">
                    <button className="flex items-center gap-2 bg-slate-900 border border-slate-700 text-slate-300 px-4 py-2 rounded-lg text-sm hover:border-slate-500">
                        <Calendar className="w-4 h-4" />
                        <span>Date Range</span>
                    </button>
                </div>

                {/* Generate 按鈕 */}
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg text-sm font-bold shadow-lg shadow-blue-500/20 transition-all">
                    GENERATE
                </button>
            </div>

            {/* 2. 圖表區域 - 上半部 */}
            <div className="grid grid-cols-1lg:grid-cols-2 gap-6 h-[400px]">

                {/* 左上：長條圖 (產量 vs 不良數) */}
                <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl flex flex-col">
                    <h3 className="text-slate-200 font-bold mb-4 flex items-center gap-2">
                        <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                        Production vs Defective
                    </h3>
                    <div className="flex-1 min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                                <YAxis stroke="#94a3b8" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f8fafc' }}
                                    itemStyle={{ color: '#e2e8f0' }}
                                />
                                <Legend />
                                <Bar dataKey="count" fill="#818cf8" name="Total Count" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="defective" fill="#f87171" name="Defective" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 右上：折線圖 (良率趨勢) */}
                <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl flex flex-col">
                    <h3 className="text-slate-200 font-bold mb-4 flex items-center gap-2">
                        <span className="w-1 h-6 bg-green-500 rounded-full"></span>
                        Yield Rate Trend
                    </h3>
                    <div className="flex-1 min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={lineData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                                <YAxis domain={[60, 100]} stroke="#94a3b8" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f8fafc' }}
                                />
                                <Legend />
                                <Line type="monotone" dataKey="yield" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} activeDot={{ r: 8 }} name="Yield Rate (%)" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>

            {/* 3. 圖表區域 - 下半部 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[350px]">

                {/* 左側：圓餅圖 (缺陷分佈) - 佔 2/3 */}
                <div className="lg:col-span-2 bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl flex flex-col">
                    <h3 className="text-slate-200 font-bold mb-4 flex items-center gap-2">
                        <span className="w-1 h-6 bg-yellow-500 rounded-full"></span>
                        Defect Location Distribution
                    </h3>
                    <div className="flex-1 min-h-0 flex items-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    // 加上 (percent || 0) 確保它永遠是數字
                                    label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="#1e293b" />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f8fafc' }}
                                />
                                <Legend layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ paddingLeft: "20px" }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 右側：下載與操作區 - 佔 1/3 */}
                <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl flex flex-col justify-center gap-4">
                    <div className="text-center mb-4">
                        <h4 className="text-slate-400 text-sm uppercase tracking-wider mb-1">Export Data</h4>
                        <p className="text-slate-500 text-xs">Download current report</p>
                    </div>

                    <button className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-500 text-white p-4 rounded-xl font-bold transition-all shadow-lg shadow-green-900/20 group">
                        <Download className="w-6 h-6 group-hover:scale-110 transition-transform" />
                        <span>DOWNLOAD CSV</span>
                    </button>

                    <button className="flex items-center justify-center gap-3 bg-red-600 hover:bg-red-500 text-white p-4 rounded-xl font-bold transition-all shadow-lg shadow-red-900/20 group">
                        <Download className="w-6 h-6 group-hover:scale-110 transition-transform" />
                        <span>DOWNLOAD PDF</span>
                    </button>
                </div>

            </div>
        </div>
    );
};

// --- Helper Component: 下拉選單 ---
const FilterSelect = ({ label, value }: { label: string, value: string }) => (
    <div className="flex flex-col gap-1">
        <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{label}</label>
        <select className="bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-500 cursor-pointer min-w-[100px]">
            <option>{value}</option>
            <option>Option 2</option>
            <option>Option 3</option>
        </select>
    </div>
);

export default TrendAnalysis;