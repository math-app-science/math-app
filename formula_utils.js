// formula_utils.js

/**
 * グラフ（SVG）を動的に生成する共通ヘルパー関数
 * @param {string} funcType - "quadratic" | "linear" | "inverse" | "secant"
 * @param {number} a - 係数
 * @param {number} [x1] - 始点x
 * @param {number} [x2] - 終点x
 * @param {number} [m] - (secant用) 直線の傾き
 * @param {number} [n] - (secant用) 直線の切片
 */
window.createFunctionGraphSVG = function(funcType, a, x1, x2, m, n) {
    const width = 240, height = 240;

    let minX = -6, maxX = 6;
    if (x1 !== undefined && x2 !== undefined) {
        let margin = Math.max(Math.abs(x1), Math.abs(x2), 3);
        minX = -margin - 1;
        maxX = margin + 1;
    }

    let minY = -6, maxY = 6;
    if (funcType === "quadratic") {
        let maxAbsX = Math.max(Math.abs(minX), Math.abs(maxX));
        let topY = a > 0 ? 0 : a * maxAbsX * maxAbsX;
        let bottomY = a > 0 ? a * maxAbsX * maxAbsX : 0;
        minY = Math.min(-6, topY - 2);
        maxY = Math.max(6, bottomY + 2);
    } else if (funcType === "linear") {
        let y1 = a * minX, y2 = a * maxX;
        minY = Math.min(-6, Math.min(y1, y2) - 2);
        maxY = Math.max(6, Math.max(y1, y2) + 2);
    } else if (funcType === "inverse") {
        let y1 = a / minX, y2 = a / maxX;
        minY = Math.min(-6, Math.min(y1, y2, -6) - 2);
        maxY = Math.max(6, Math.max(y1, y2, 6) + 2);
    } else if (funcType === "secant") {
        // 放物線と直線の交点用グラフのスケール調整
        let maxAbsX = Math.max(Math.abs(x1), Math.abs(x2), 4);
        minX = -maxAbsX - 1;
        maxX = maxAbsX + 1;
        minY = Math.min(-6, a * maxAbsX * maxAbsX - 3);
        maxY = Math.max(6, a * maxAbsX * maxAbsX + 3);
    }

    const scaleX = (width - 40) / (maxX - minX);
    const scaleY = (height - 40) / (maxY - minY);
    const scale = Math.min(scaleX, scaleY);

    const cx = width / 2 - (minX + maxX) / 2 * scale;
    const cy = height / 2 + (minY + maxY) / 2 * scale;

    let svg = `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="background:#fff; border:1px solid #cbd5e1; border-radius:4px; display:block; margin: 10px auto;">`;

    svg += `<defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"></path>
        </marker>
        <marker id="arrow-start" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 10 1 L 0 5 L 10 9 z" fill="#ef4444"></path>
        </marker>
    </defs>`;

    for (let i = Math.floor(minX); i <= Math.ceil(maxX); i++) {
        let px = cx + i * scale;
        if (px >= 0 && px <= width) svg += `<line x1="${px}" y1="0" x2="${px}" y2="${height}" stroke="#f1f5f9" stroke-width="1" />`;
    }
    for (let j = Math.floor(minY); j <= Math.ceil(maxY); j++) {
        let py = cy - j * scale;
        if (py >= 0 && py <= height) svg += `<line x1="0" y1="${py}" x2="${width}" y2="${py}" stroke="#f1f5f9" stroke-width="1" />`;
    }

    svg += `<line x1="0" y1="${cy}" x2="${width}" y2="${cy}" stroke="#64748b" stroke-width="1.5" />`;
    svg += `<line x1="${cx}" y1="0" x2="${cx}" y2="${height}" stroke="#64748b" stroke-width="1.5" />`;
    svg += `<text x="${width - 15}" y="${cy - 5}" font-size="12" fill="#64748b">x</text>`;
    svg += `<text x="${cx + 5}" y="15" font-size="12" fill="#64748b">y</text>`;

    // P, Q 点や変域の描画ロジックを共通化するヘルパー
    const renderRangeAndPoints = (calcY) => {
        if (x1 === undefined || x2 === undefined) return;
        let rangePath = "";
        let step = x1 <= x2 ? 0.05 : -0.05;
        for (let px_val = x1; (step > 0 ? px_val <= x2 : px_val >= x2); px_val += step) {
            if (funcType === "inverse" && Math.abs(px_val) < 0.05) continue;
            let py_val = calcY(px_val);
            if (py_val < minY - 2 || py_val > maxY + 2) continue;
            let sx = cx + px_val * scale;
            let sy = cy - py_val * scale;
            rangePath += rangePath === "" ? `M ${sx} ${sy} ` : `L ${sx} ${sy} `;
        }
        if (rangePath && funcType !== "secant") {
            svg += `<path d="${rangePath}" fill="none" stroke="#ef4444" stroke-width="2.5" marker-start="url(#arrow-start)" marker-end="url(#arrow)" />`;
        }

        [x1, x2].forEach((xVal, idx) => {
            if (funcType === "inverse" && Math.abs(xVal) < 0.05) return;
            let yVal = calcY(xVal);
            let sx = cx + xVal * scale;
            let sy = cy - yVal * scale;
            let label = idx === 0 ? "A" : "B";
            svg += `<circle cx="${sx}" cy="${sy}" r="4" fill="#2563eb" />`;
            svg += `<text x="${sx + 6}" y="${sy - 6}" font-size="11" fill="#2563eb" font-weight="bold">${label}</text>`;
        });
    };

    if (funcType === "quadratic") {
        let pathData = "";
        for (let px_val = minX - 1; px_val <= maxX + 1; px_val += 0.1) {
            let py_val = a * px_val * px_val;
            let sx = cx + px_val * scale;
            let sy = cy - py_val * scale;
            pathData += (px_val === minX - 1) ? `M ${sx} ${sy} ` : `L ${sx} ${sy} `;
        }
        svg += `<path d="${pathData}" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5" />`;
        renderRangeAndPoints(px => a * px * px);

    } else if (funcType === "linear") {
        let sx1 = cx + minX * scale, sy1 = cy - (a * minX) * scale;
        let sx2 = cx + maxX * scale, sy2 = cy - (a * maxX) * scale;
        svg += `<line x1="${sx1}" y1="${sy1}" x2="${sx2}" y2="${sy2}" stroke="#2563eb" stroke-width="2" stroke-dasharray="5" />`;
        renderRangeAndPoints(px => a * px);

    } else if (funcType === "inverse") {
        const drawBranch = (fromX, toX) => {
            let pathData = "", started = false;
            for (let px_val = fromX; px_val <= toX; px_val += 0.05) {
                if (Math.abs(px_val) < 0.05) continue;
                let py_val = a / px_val;
                if (py_val < minY - 2 || py_val > maxY + 2) continue;
                let sx = cx + px_val * scale, sy = cy - py_val * scale;
                pathData += (!started) ? `M ${sx} ${sy} ` : `L ${sx} ${sy} `;
                started = true;
            }
            return pathData;
        };

        let pathLeft = drawBranch(minX - 1, -0.05);
        if (pathLeft) svg += `<path d="${pathLeft}" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5" />`;
        let pathRight = drawBranch(0.05, maxX + 1);
        if (pathRight) svg += `<path d="${pathRight}" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5" />`;

        renderRangeAndPoints(px => a / px);

    } else if (funcType === "secant") {
        // 放物線の描画
        let pathData = "";
        for (let px_val = minX - 1; px_val <= maxX + 1; px_val += 0.1) {
            let py_val = a * px_val * px_val;
            let sx = cx + px_val * scale;
            let sy = cy - py_val * scale;
            pathData += (px_val === minX - 1) ? `M ${sx} ${sy} ` : `L ${sx} ${sy} `;
        }
        svg += `<path d="${pathData}" fill="none" stroke="#2563eb" stroke-width="2" />`;

        // 直線ABの描画（m, n を使用）
        if (m !== undefined && n !== undefined) {
            let sx1 = cx + minX * scale, sy1 = cy - (m * minX + n) * scale;
            let sx2 = cx + maxX * scale, sy2 = cy - (m * maxX + n) * scale;
            svg += `<line x1="${sx1}" y1="${sy1}" x2="${sx2}" y2="${sy2}" stroke="#ef4444" stroke-width="2" />`;
        }

        // 点A, Bの描画
        renderRangeAndPoints(px => a * px * px);
    }

    return svg + `</svg>`;
};

/**
 * 平面図形を 1° 単位で回転し、ラベル位置と viewBox を算出する共通ヘルパー
 * @param {Object} options
 * @param {number} [options.cx=125] - 回転中心X
 * @param {number} [options.cy=78] - 回転中心Y
 * @param {number} [options.deg] - 回転角度(0〜359)。未指定ならランダム
 * @param {number} [options.pad=22] - viewBox の余白
 */
window.createFigureRotator = function(options = {}) {
    const cx = options.cx ?? 125;
    const cy = options.cy ?? 78;
    const pad = options.pad ?? 22;
    const deg = options.deg ?? Math.floor(Math.random() * 360);
    const rad = (deg * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);

    const rotatePoint = (x, y) => {
        const dx = x - cx;
        const dy = y - cy;
        return {
            x: +(cx + dx * cos - dy * sin).toFixed(2),
            y: +(cy + dx * sin + dy * cos).toFixed(2)
        };
    };

    const rotatePoints = (pts) => pts.map(pt => (pt ? rotatePoint(pt.x, pt.y) : null));

    const getViewBox = (pts, minW = 140, minH = 120) => {
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const pt of pts) {
            if (!pt) continue;
            if (pt.x < minX) minX = pt.x;
            if (pt.x > maxX) maxX = pt.x;
            if (pt.y < minY) minY = pt.y;
            if (pt.y > maxY) maxY = pt.y;
        }
        const x0 = Math.floor(minX - pad);
        const y0 = Math.floor(minY - pad);
        const w = Math.max(minW, Math.ceil(maxX - minX + pad * 2));
        const h = Math.max(minH, Math.ceil(maxY - minY + pad * 2));
        return `${x0} ${y0} ${w} ${h}`;
    };

    return { deg, rotatePoint, rotatePoints, getViewBox };
};

/**
 * 単元・カテゴリ・レベル・パターン情報を整えて GA4 パラメータを生成する共通ヘルパー
 * @param {string} unitName - 単元名
 * @param {Object} [unitData={}] - 単元データ（category, level など）
 * @param {Object} [extra={}] - 追加パラメータ（pattern, source, mode など）
 */
window.buildUnitAnalyticsParams = function(unitName, unitData = {}, extra = {}) {
    const resolvedUnit = unitName || extra.unit_name || extra.unit || "";
    const resolvedCategory = extra.category || (unitData && (unitData.actualCategory || unitData.category)) || "";
    const resolvedLevel = extra.level || (unitData && unitData.level) || "";

    const params = {
        ...extra,
        category: resolvedCategory,
        unit: resolvedUnit,
        unit_name: resolvedUnit,
        level: resolvedLevel
    };

    if (params.pattern === "" || params.pattern === undefined || params.pattern === null) {
        delete params.pattern;
    }

    return params;
};

/**
 * GA4 イベントを安全に送信する共通ヘルパー
 * @param {string} eventName - イベント名
 * @param {Object} [params={}] - イベントパラメータ
 */
window.trackMathEvent = function(eventName, params = {}) {
    try {
        if (typeof window.gtag === "function") {
            const normalized = { ...params };
            if (normalized.unit && !normalized.unit_name) {
                normalized.unit_name = normalized.unit;
            } else if (normalized.unit_name && !normalized.unit) {
                normalized.unit = normalized.unit_name;
            }
            window.gtag("event", eventName, normalized);
        }
    } catch (e) {}
};