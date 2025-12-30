import React from 'react';
import './WaferMap.css';

interface WaferMapProps {
    onDieSelect: (dieId: string) => void;
    selectedDieId: string;
}

const WaferMap: React.FC<WaferMapProps> = ({ onDieSelect, selectedDieId }) => {
    // 15 行 (A-O), 9 列 (1-9)
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O'];
    const cols = [1, 2, 3, 4, 5, 6, 7, 8, 9];

    const isDieValid = (rIndex: number, cIndex: number) => {
        // 圓心座標 (H5) -> Row Index 7, Col Index 4
        const centerR = 7;
        const centerC = 4;

        // --- 關鍵修正：正圓計算 ---
        // 因為 Grid 是 9(寬) x 15(高)，每個單位的物理寬度不等於高度。
        // 為了在長方形網格上畫出正圓，我們需要校正水平距離。
        // 水平係數約為 15/9 = 1.66，這樣會讓邏輯認為水平距離跟垂直距離權重一樣
        const normalizedDist = Math.sqrt(
            Math.pow(rIndex - centerR, 2) +
            Math.pow((cIndex - centerC) * (15 / 9), 2)
        );

        // 半徑閾值：15行的一半是 7.5。我們設 7.8 讓圓稍微飽滿一點
        if (normalizedDist > 7.8) return false;

        // --- 邊角細修 (去除過於尖銳的邊緣) ---
        // 這裡只保留物理切邊的邏輯

        // 底部平邊 (Flat)
        if (rIndex >= 14 && (cIndex <= 2 || cIndex >= 6)) return false;

        return true;
    };

    const getDieStatusClass = (id: string) => {
        if (id === 'O6') return 'die-status-special'; // 固定紅色
        if (id === 'N5') return 'die-status-special'; // 固定紅色

        const seed = id.charCodeAt(0) + parseInt(id.slice(1));
        const defectRate = (seed * 17) % 20;

        if (defectRate > 15) return 'die-status-error';
        if (defectRate > 12) return 'die-status-warning';
        return 'die-status-ok';
    };

    return (
        <div className="wafer-map-container">
            <div className="wafer-disk">

                {/* 物理切邊遮罩 */}
                <div className="wafer-flat-bottom"></div>
                <div className="wafer-flat-left"></div>

                {/* 移除 SJSU 區塊
        */}

                {/* Grid */}
                <div className="wafer-grid">
                    {rows.map((row, rIndex) => (
                        cols.map((col, cIndex) => {
                            const dieId = `${row}${col}`;
                            const isValid = isDieValid(rIndex, cIndex);

                            // 無效區塊渲染透明佔位符，保持 Grid 排版
                            if (!isValid) return <div key={`placeholder-${rIndex}-${cIndex}`} style={{ visibility: 'hidden' }}></div>;

                            const statusClass = getDieStatusClass(dieId);
                            const isSelected = selectedDieId === dieId;

                            return (
                                <button
                                    key={dieId}
                                    onClick={() => onDieSelect(dieId)}
                                    className={`wafer-die ${statusClass} ${isSelected ? 'die-selected' : ''}`}
                                    title={`Die: ${dieId}`}
                                >
                                    <span>{row}{col}</span>
                                </button>
                            );
                        })
                    ))}
                </div>
            </div>

            {/* 改動：圖例 (Legend) - 現在 CSS 會把它放在右側 */}
            <div className="wafer-legend">
                <div className="legend-item">
                    <div className="legend-color-box die-status-error"></div> Fail
                </div>
                <div className="legend-item">
                    <div className="legend-color-box die-status-warning"></div> Warn
                </div>
                <div className="legend-item">
                    <div className="legend-color-box die-status-ok"></div> Pass
                </div>
            </div>
        </div>
    );
};

export default WaferMap;