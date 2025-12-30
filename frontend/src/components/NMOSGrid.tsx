import React, { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import './NMOSGrid.css'; // <--- 1. 引入剛剛建立的 CSS

interface NMOSGridProps {
    targetDieId?: string;
}

interface NMOSUnit {
    id: number;
    region: number;
    status: 'ok' | 'error';
    dataValues: [string, string, string];
}

const NMOSGrid: React.FC<NMOSGridProps> = ({ targetDieId = "A1" }) => {
    const [allUnits, setAllUnits] = useState<NMOSUnit[]>([]);
    const [activeRegion, setActiveRegion] = useState(1);
    const [selectedUnit, setSelectedUnit] = useState<NMOSUnit | null>(null);

    useEffect(() => {
        console.log(`[NMOSGrid] Loading data for Die: ${targetDieId}`);
        const r = () => Math.floor(Math.random() * 90 + 10).toString();

        const initialData: NMOSUnit[] = Array.from({ length: 100 }).map((_, i) => ({
            id: i + 1,
            region: Math.floor(i / 25) + 1,
            status: 'ok',
            dataValues: [r(), r(), "01"]
        }));
        setAllUnits(initialData);

        const interval = setInterval(() => {
            setAllUnits(prev => prev.map(unit => {
                const isError = Math.random() < 0.05;
                return {
                    ...unit,
                    status: isError ? 'error' : 'ok',
                    dataValues: isError ? [r(), r(), "02"] : unit.dataValues
                };
            }));
        }, 3000);

        return () => clearInterval(interval);
    }, [targetDieId]);

    const currentDisplayUnits = allUnits.filter(u => u.region === activeRegion);

    return (
        // 2. 使用自定義的 CSS class
        <div className="nmos-container">

            {/* --- 網格區域 --- */}
            <div className="nmos-grid-area">
                <div className="nmos-grid">
                    {currentDisplayUnits.map((unit) => (
                        <button
                            key={unit.id}
                            onClick={() => setSelectedUnit(unit)}
                            className={`nmos-tile ${unit.status === 'error' ? 'nmos-tile-error' : 'nmos-tile-ok'}`}
                        >
                            <div className="nmos-tile-content">
                                <span className="nmos-text-primary">{unit.dataValues[0]}</span>
                                <span className="nmos-text-primary">{unit.dataValues[1]}</span>
                                <span className="nmos-text-secondary">{unit.dataValues[2]}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* --- 底部導航列 --- */}
            <div className="nmos-footer">
                <span className="nmos-label">Region:</span>
                <div className="nmos-pagination">
                    {[1, 2, 3, 4].map((regionNum) => (
                        <button
                            key={regionNum}
                            onClick={() => setActiveRegion(regionNum)}
                            className={`nmos-page-btn ${activeRegion === regionNum ? 'nmos-page-btn-active' : 'nmos-page-btn-inactive'
                                }`}
                        >
                            {regionNum}
                        </button>
                    ))}
                </div>
                <button className="nmos-help-btn">?</button>
            </div>

            {/* --- Modal (彈出視窗) --- */}
            {selectedUnit && (
                <div className="nmos-modal-overlay">
                    <div className="nmos-modal-container" onClick={(e) => e.stopPropagation()}>
                        <div className="nmos-modal-header">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <ZoomIn className="w-5 h-5 text-blue-400" /> Detail View
                            </h3>
                            <button onClick={() => setSelectedUnit(null)} className="p-2 hover:bg-slate-800 rounded-lg">
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <div className="nmos-modal-body">
                            <div className="nmos-modal-image-box">
                                {/* 內部元素的樣式比較特定，這裡保留部分 Tailwind 或可再拆分，但為了簡潔維持 inline style 或 Tailwind 輔助 */}
                                <div className="absolute inset-0 bg-slate-800 opacity-30 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                                <div className={`w-32 h-16 border-2 ${selectedUnit.status === 'error' ? 'border-red-500' : 'border-green-500'} rounded`}></div>
                                <div className="absolute inset-y-0 left-1/2 w-[2px] bg-red-500 shadow-[0_0_8px_red]"></div>
                                <div className="absolute top-2 left-2 bg-black/60 px-2 py-1 rounded text-xs text-green-400 font-mono border border-green-900">
                                    VAL: {selectedUnit.dataValues.join(' / ')}
                                </div>
                            </div>

                            <div className="nmos-modal-info">
                                <p className="text-slate-300 text-sm">
                                    NMOS ID: <span className="font-mono text-blue-400">#{selectedUnit.id}</span>
                                </p>
                                <p className="text-slate-500 text-xs mt-1">
                                    Status: {selectedUnit.status.toUpperCase()}
                                </p>
                                <p className="text-slate-600 text-[10px] mt-2 font-mono">
                                    Source Die: {targetDieId}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NMOSGrid;