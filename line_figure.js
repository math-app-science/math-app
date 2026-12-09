// Line_figure.js

(function () {
    window.MathProblems = window.MathProblems || {};

    window.MathProblems["直線図形"] = {
       "多角形の対角線": {
    category: "平面図形",
    level: "基礎",
    formula: "<strong>【多角形の対角線】</strong><br>" +
             "・\\(n\\) 角形の対角線の本数は \\(\\frac{n(n-3)}{2}\\) 本<br><br>" +
             "<strong>【証明・考え方】</strong><br>" +
             "・\\(n\\) 角形の、ある頂点 \\(A\\) から対角線を引くとき、隣の頂点 \\(2\\) つと頂点 \\(A\\) 自身には引くことができないので、\\(1\\) つの頂点からは \\((n - 3)\\) 本の対角線が引けます。<br>" +
             "・\\(n\\) 個のすべての頂点から \\((n - 3)\\) 本ずつの対角線を引くと、全部で \\(n(n - 3)\\) 本となります。<br>" +
             "・しかし、この計算では \\(1\\) 本の対角線 \\(AB\\) について、「頂点 \\(A\\) から引いたもの」と「頂点 \\(B\\) から引いたもの」の \\(2\\) 回ずつ重複して数えていることになるため、全体を \\(2\\) で割って \\(\\frac{n(n - 3)}{2}\\) 本となります。",
    generateRandom: function() {
        // 数値を漢数字に変換するヘルパー関数
        const toKanjiNumber = (num) => {
            const digits = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
            if (num < 10) return digits[num];
            if (num === 10) return "十";
            if (num < 20) return "十" + digits[num % 10];
            const tens = Math.floor(num / 10);
            const ones = num % 10;
            return (tens > 1 ? digits[tens] : "") + "十" + (ones > 0 ? digits[ones] : "");
        };

        // パターン選択（0: n角形の対角線の総数を求める, 1: 対角線の本数から何角形か求める, 2: 1つの頂点から引ける本数から総数を求める）
        const pattern = Math.floor(Math.random() * 3);

        let problemText = "";
        let explanationText = "";

        if (pattern === 0) {
            // パターン0: 正n角形などの対角線の総数を求める
            const nList = [8, 10, 12, 14, 15, 18, 20];
            const n = nList[Math.floor(Math.random() * nList.length)];
            const totalDiag = (n * (n - 3)) / 2;
            const kanjiName = `${toKanjiNumber(n)}角形`;

            problemText = `${kanjiName}の対角線の総数を求めなさい。`;
            explanationText = `【解説】<br>` +
                              `1. <strong>対角線の総数を求める公式</strong> \\(\\frac{n(n-3)}{2}\\) を使います。<br>` +
                              `2. <strong>\\(n = ${n}\\) を公式に代入して計算します。</strong><br>` +
                              `　\\(\\frac{${n} \\times (${n} - 3)}{2} = \\frac{${n} \\times ${n - 3}}{2} = \\frac{${n * (n - 3)}}{2} = \\mathbf{${totalDiag}\\text{本}}\\) です。`;

        } else if (pattern === 1) {
            // パターン1: 対角線の本数から何角形か求める
            const nList = [7, 8, 9, 10, 12];
            const n = nList[Math.floor(Math.random() * nList.length)];
            const totalDiag = (n * (n - 3)) / 2;
            const kanjiName = `${toKanjiNumber(n)}角形`;

            problemText = `対角線の本数が \\(${totalDiag}\\) 本である多角形は何角形か求めなさい。`;
            explanationText = `【解説】<br>` +
                              `1. <strong>多角形の辺の数を \\(n\\) とすると、対角線の本数は \\(\\frac{n(n-3)}{2}\\) と表せます。</strong><br>` +
                              `2. <strong>方程式を立てて解きます。</strong><br>` +
                              `　\\(\\frac{n(n-3)}{2} = ${totalDiag}\\)<br>` +
                              `　\\(n(n-3) = ${totalDiag * 2}\\)<br>` +
                              `3. <strong>差が \\(3\\) で、かけ算すると \\(${totalDiag * 2}\\) になる整数の組み合わせを探します。</strong><br>` +
                              `　\\(${n} \\times (${n} - 3) = ${n} \\times ${n - 3} = ${totalDiag * 2}\\) より、\\(n = ${n}\\) となります。<br>` +
                              `したがって、求める図形は \\(\\mathbf{${kanjiName}}\\) です。`;

        } else {
            // パターン2: 1つの頂点から引ける対角線の本数から総数を求める
            const nList = [8, 10, 12, 14, 15];
            const n = nList[Math.floor(Math.random() * nList.length)];
            const fromOne = n - 3;
            const totalDiag = (n * (n - 3)) / 2;
            const kanjiName = `${toKanjiNumber(n)}角形`;

            problemText = `ある多角形の \\(1\\) つの頂点から引ける対角線の本数は \\(${fromOne}\\) 本である。この多角形の対角線の総数を求めなさい。`;
            explanationText = `【解説】<br>` +
                              `1. <strong>\\(1\\) つの頂点から引ける対角線の本数は \\(n - 3\\) 本なので、\\(n - 3 = ${fromOne}\\) より \\(n = ${n}\\)（${kanjiName}）とわかります。</strong><br>` +
                              `2. <strong>対角線の総数の公式 \\(\\frac{n(n-3)}{2}\\) に代入して計算します。</strong><br>` +
                              `　\\(\\frac{${n} \\times (${n} - 3)}{2} = \\frac{${n} \\times ${fromOne}}{2} = \\frac{${n * fromOne}}{2} = \\mathbf{${totalDiag}\\text{本}}\\) です。`;
        }

        return {
            problem: problemText,
            explanation: explanationText
        };
    }
},
"角度計算の基本": {
    category: "平面図形",
    level: "基礎",
    formula: "<strong>【角度計算の基本・重要な形】</strong><br>" +
             "複雑な図形の角度計算ではスリッパ型（外角の定理）や二等辺三角形が使われることが多いです。<br>" +
             "二等辺三角形を発見するために、等しい長さに印をつけましょう。<br><br>" +
             "<strong>⭐︎覚えるべき重要な形⭐︎</strong><br>" +
             "・<strong>スリッパ型（外角の定理）</strong>：鋭角三角形 \\(ABC\\) の線分 \\(BC\\) を \\(C\\) の方向に延長した点を \\(D\\) とするとき、\\(\\angle A = a^\\circ\\)、\\(\\angle B = b^\\circ\\)、\\(\\angle ACD = c^\\circ\\) とすると、\\(a + b = c\\) が成り立ちます。<br>" +
             '<div style="text-align:center; margin: 4px 0;">' +
             '<svg viewBox="0 0 130 70" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:130px; height:70px; display:inline-block;">' +
             '<polygon points="25,55 75,55 45,18" fill="#eef2f7" stroke="#333" stroke-width="1.5"/>' +
             '<line x1="75" y1="55" x2="110" y2="55" stroke="#333" stroke-width="1.5"/>' +
             '<text x="43" y="14" font-size="9" font-weight="bold">A</text>' +
             '<text x="17" y="62" font-size="9" font-weight="bold">B</text>' +
             '<text x="73" y="62" font-size="9" font-weight="bold">C</text>' +
             '<text x="112" y="62" font-size="9" font-weight="bold">D</text>' +
             '<text x="43" y="31" font-size="8" font-weight="bold">a°</text>' +
             '<text x="34" y="51" font-size="8" font-weight="bold">b°</text>' +
             '<text x="82" y="49" font-size="8" font-weight="bold" fill="#e74c3c">c°</text>' +
             '</svg></div>' +
             "・<strong>ガ型</strong>：\\(a + b = c + d\\)<br>" +
             '<div style="text-align:center; margin: 4px 0;">' +
             '<svg viewBox="0 0 130 70" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:130px; height:70px; display:inline-block;">' +
             '<polygon points="12,8 25,52 65,35" fill="#eef2f7" stroke="#333" stroke-width="1.5"/>' +
             '<polygon points="118,8 105,52 65,35" fill="#eef2f7" stroke="#333" stroke-width="1.5"/>' +
             '<text x="20" y="22" font-size="9" font-weight="bold">a</text>' +
             '<text x="28" y="45" font-size="9" font-weight="bold">b</text>' +
             '<text x="105" y="22" font-size="9" font-weight="bold">c</text>' +
             '<text x="94" y="45" font-size="9" font-weight="bold" fill="#e74c3c">d</text>' +
             '</svg></div>' +
             "・<strong>ブーメラン型（キツネ型）</strong>：\\(a + b + c = d\\)<br>" +
             '<div style="text-align:center; margin: 4px 0;">' +
             '<svg viewBox="0 0 140 90" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:140px; height:90px; display:inline-block;">' +
             '<polygon points="70,10 20,70 70,48 120,70" fill="#eef2f7" stroke="#333" stroke-width="1.5"/>' +
             '<text x="70" y="25" font-size="8" font-weight="bold" text-anchor="middle">a</text>' +
             '<text x="35" y="58" font-size="8" font-weight="bold">b</text>' +
             '<text x="95" y="58" font-size="8" font-weight="bold">c</text>' +
             '<text x="70" y="58" font-size="8" font-weight="bold" fill="#e74c3c" text-anchor="middle">d</text>' +
             '</svg></div>',
    generateRandom: function() {
        const pattern = Math.floor(Math.random() * 3);

        let problemText = "";
        let explanationText = "";
        const noticePrefix = "<strong>あえて、図形に角度は書きません。図形を自分で書いて、角度を書きましょう。</strong><br><br>";

        // 点を指定した中心まわりに deg 度回転させるヘルパー関数
        const rotatePoint = (p, cx, cy, deg) => {
            const rad = deg * Math.PI / 180;
            const cos = Math.cos(rad), sin = Math.sin(rad);
            return {
                x: cx + (p.x - cx) * cos - (p.y - cy) * sin,
                y: cy + (p.x - cx) * sin + (p.y - cy) * cos
            };
        };

        // 重心から外側に向かう方向にラベルを配置するヘルパー関数
        const getOuterLabelPos = (p, cx, cy, offset = 18) => {
            const dx = p.x - cx;
            const dy = p.y - cy;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist === 0) return { x: p.x, y: p.y - offset };
            return {
                x: p.x + (dx / dist) * offset,
                y: p.y + (dy / dist) * offset
            };
        };

        // 動的viewBoxを計算するヘルパー関数
        const createDynamicSvg = (pointsArr, labelsArr) => {
            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
            pointsArr.forEach(p => {
                if (p.x < minX) minX = p.x;
                if (p.x > maxX) maxX = p.x;
                if (p.y < minY) minY = p.y;
                if (p.y > maxY) maxY = p.y;
            });
            labelsArr.forEach(l => {
                if (l.x - 15 < minX) minX = l.x - 15;
                if (l.x + 15 > maxX) maxX = l.x + 15;
                if (l.y - 15 < minY) minY = l.y - 15;
                if (l.y + 15 > maxY) maxY = l.y + 15;
            });

            const padding = 30;
            const vx = minX - padding;
            const vy = minY - padding;
            const vw = (maxX - minX) + padding * 2;
            const vh = (maxY - minY) + padding * 2;

            let svg = `<svg viewBox="${vx} ${vy} ${vw} ${vh}" style="background: #fff; border: 1px solid #ccc; border-radius: 4px; display: block; margin: 10px auto; width: 100%; max-width: 260px;">` +
                      `<style>.svg-text { font-family: sans-serif; font-size: 12px; fill: #000; font-weight: bold; }</style>`;
            return { svg };
        };

        const rotDeg = Math.floor(Math.random() * 360);

        if (pattern === 0) {
            // パターン0: スリッパ型
            const a = Math.floor(Math.random() * 41) + 25;
            const b = Math.floor(Math.random() * 41) + 25;
            const c = a + b;

            let pB = { x: 45, y: 110 };
            let pC = { x: 145, y: 110 };
            let pD = { x: 210, y: 110 };
            
            const radA = a * Math.PI / 180;
            const radB = b * Math.PI / 180;
            const radC = (180 - a - b) * Math.PI / 180;

            const lenAC = 100 * Math.sin(radB) / Math.sin(radA);
            let pA = {
                x: pC.x - lenAC * Math.cos(radC),
                y: pC.y - lenAC * Math.sin(radC)
            };

            const cx = (pB.x + pC.x + pA.x) / 3;
            const cy = (pB.y + pA.y) / 2;

            pA = rotatePoint(pA, cx, cy, rotDeg);
            pB = rotatePoint(pB, cx, cy, rotDeg);
            pC = rotatePoint(pC, cx, cy, rotDeg);
            pD = rotatePoint(pD, cx, cy, rotDeg);

            const vecCD = { x: pD.x - pC.x, y: pD.y - pC.y };
            const lenCD = Math.sqrt(vecCD.x * vecCD.x + vecCD.y * vecCD.y);
            if (lenCD > 0) {
                pD.x = pC.x + (vecCD.x / lenCD) * 65;
                pD.y = pC.y + (vecCD.y / lenCD) * 65;
            }

            const shapeCx = (pA.x + pB.x + pC.x) / 3;
            const shapeCy = (pA.y + pB.y + pC.y) / 3;

            const posA = getOuterLabelPos(pA, shapeCx, shapeCy, 16);
            const posB = getOuterLabelPos(pB, shapeCx, shapeCy, 16);
            const posC = getOuterLabelPos(pC, shapeCx, shapeCy, 16);
            const posD = { x: pD.x + (pD.x - pC.x) * 0.3, y: pD.y + (pD.y - pC.y) * 0.3 };

            const { svg } = createDynamicSvg([pA, pB, pC, pD], [posA, posB, posC, posD]);

            let svgGraph = svg +
                           `<polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#eef2f7" stroke="#333" stroke-width="2" />` +
                           `<line x1="${pC.x}" y1="${pC.y}" x2="${pD.x}" y2="${pD.y}" stroke="#333" stroke-width="2" />` +
                           `<text x="${posA.x}" y="${posA.y}" class="svg-text" text-anchor="middle">A</text>` +
                           `<text x="${posB.x}" y="${posB.y}" class="svg-text" text-anchor="middle">B</text>` +
                           `<text x="${posC.x}" y="${posC.y}" class="svg-text" text-anchor="middle">C</text>` +
                           `<text x="${posD.x}" y="${posD.y}" class="svg-text" text-anchor="middle">D</text>` +
                           `</svg>`;

            problemText = noticePrefix +
                          `鋭角三角形 \\(ABC\\) の線分 \\(BC\\) を \\(C\\) の方向に延長した点を \\(D\\) とする。<br>` +
                          `\\(\\angle BAC = ${a}^\\circ\\)、\\(\\angle ABC = ${b}^\\circ\\) のとき、外角 \\(\\angle ACD\\) の大きさを求めなさい。<br>` + svgGraph;
            explanationText = `【解説】<br>` +
                              `1. <strong>スリッパ型（外角の定理）</strong>より、三角形の外角はそれと隣り合わない2つの内角の和に等しくなります。<br>` +
                              `2. <strong>\\(\\angle ACD = \\angle BAC + \\angle ABC\\) にあてはめます。</strong><br>` +
                              `　\\(\\angle ACD = ${a} + ${b} = \\mathbf{${c}^\\circ}\\) です。`;

        } else if (pattern === 1) {
            // パターン1: ガ型
            const a = Math.floor(Math.random() * 41) + 20;
            const b = Math.floor(Math.random() * 41) + 20;
            const c = Math.floor(Math.random() * 41) + 20;
            const d = (a + b) - c < 20 ? 20 : (a + b) - c;

            const baseE = { x: 120, y: 70 };
            
            const theta1 = -18 * Math.PI / 180;
            const theta2 =  35 * Math.PI / 180;

            const distA = 60 + a * 0.5;
            const distC = 60 + c * 0.5;
            const distB = 55 + b * 0.5;
            const distD = 55 + d * 0.5;

            let pA = { x: baseE.x + distA * Math.cos(theta1 + Math.PI), y: baseE.y + distA * Math.sin(theta1 + Math.PI) };
            let pC = { x: baseE.x + distC * Math.cos(theta1), y: baseE.y + distC * Math.sin(theta1) };
            let pB = { x: baseE.x + distB * Math.cos(theta2 + Math.PI), y: baseE.y + distB * Math.sin(theta2 + Math.PI) };
            let pD = { x: baseE.x + distD * Math.cos(theta2), y: baseE.y + distD * Math.sin(theta2) };

            const cx = baseE.x, cy = baseE.y;
            pA = rotatePoint(pA, cx, cy, rotDeg);
            pC = rotatePoint(pC, cx, cy, rotDeg);
            pB = rotatePoint(pB, cx, cy, rotDeg);
            pD = rotatePoint(pD, cx, cy, rotDeg);
            const pE = rotatePoint(baseE, cx, cy, rotDeg);

            const posA = getOuterLabelPos(pA, pE.x, pE.y, 16);
            const posB = getOuterLabelPos(pB, pE.x, pE.y, 16);
            const posE = { x: pE.x, y: pE.y - 12 };
            const posC = getOuterLabelPos(pC, pE.x, pE.y, 16);
            const posD = getOuterLabelPos(pD, pE.x, pE.y, 16);

            const { svg } = createDynamicSvg([pA, pB, pC, pD, pE], [posA, posB, posC, posD, posE]);

            let svgGraph = svg +
                           `<polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pE.x},${pE.y}" fill="#eef2f7" stroke="#333" stroke-width="2" />` +
                           `<polygon points="${pC.x},${pC.y} ${pD.x},${pD.y} ${pE.x},${pE.y}" fill="#eef2f7" stroke="#333" stroke-width="2" />` +
                           `<text x="${posA.x}" y="${posA.y}" class="svg-text" text-anchor="middle">A</text>` +
                           `<text x="${posB.x}" y="${posB.y}" class="svg-text" text-anchor="middle">B</text>` +
                           `<text x="${posE.x}" y="${posE.y}" class="svg-text" text-anchor="middle">E</text>` +
                           `<text x="${posC.x}" y="${posC.y}" class="svg-text" text-anchor="middle">C</text>` +
                           `<text x="${posD.x}" y="${posD.y}" class="svg-text" text-anchor="middle">D</text>` +
                           `</svg>`;

            problemText = noticePrefix +
                          `線分 \\(AC\\) と線分 \\(BD\\) が交点 \\(E\\) で交わる図形において、\\(\\angle BAE = ${a}^\\circ\\)、\\(\\angle ABE = ${b}^\\circ\\)、\\(\\angle CDE = ${c}^\\circ\\) のとき、\\(\\angle DCE\\) の大きさを求めなさい。<br>` + svgGraph;
            explanationText = `【解説】<br>` +
                              `1. <strong>対頂角と内角の関係</strong>（\\(\\angle BAE + \\angle ABE = \\angle CDE + \\angle DCE\\)）を使います。<br>` +
                              `2. <strong>方程式を立てて求めます。</strong><br>` +
                              `　\\(${a} + ${b} = ${c} + \\angle DCE\\)<br>` +
                              `　\\(${a + b} = ${c} + \\angle DCE\\)<br>` +
                              `　\\(\\angle DCE = ${a + b} - ${c} = \\mathbf{${d}^\\circ}\\) です。`;

        } else {
            // パターン2: ブーメラン型
            const a = Math.floor(Math.random() * 31) + 20;
            const b = Math.floor(Math.random() * 31) + 20;
            const c = Math.floor(Math.random() * 31) + 20;
            const d = a + b + c;

            let pB = { x: 120, y: 15 };
            let pA = { x: 35, y: 120 };
            let pC = { x: 205, y: 120 };

            const dHeightRatio = Math.max(0.35, Math.min(0.7, 0.8 - (d / 200)));
            const midX = (pA.x + pC.x) / 2;
            
            let pD = {
                x: midX + (Math.random() - 0.5) * 20,
                y: pB.y + (pA.y - pB.y) * dHeightRatio
            };

            const cx = 120, cy = 70;
            pA = rotatePoint(pA, cx, cy, rotDeg);
            pB = rotatePoint(pB, cx, cy, rotDeg);
            pC = rotatePoint(pC, cx, cy, rotDeg);
            pD = rotatePoint(pD, cx, cy, rotDeg);

            const shapeCx = (pA.x + pB.x + pC.x + pD.x) / 4;
            const shapeCy = (pA.y + pB.y + pC.y + pD.y) / 4;

            const posB = getOuterLabelPos(pB, shapeCx, shapeCy, 16);
            const posA = getOuterLabelPos(pA, shapeCx, shapeCy, 16);
            const posC = getOuterLabelPos(pC, shapeCx, shapeCy, 16);
            const posD = getOuterLabelPos(pD, shapeCx, shapeCy, -18);

            const { svg } = createDynamicSvg([pA, pB, pC, pD], [posA, posB, posC, posD]);

            let svgGraph = svg +
                           `<polygon points="${pB.x},${pB.y} ${pA.x},${pA.y} ${pD.x},${pD.y} ${pC.x},${pC.y}" fill="#eef2f7" stroke="#333" stroke-width="2" />` +
                           `<text x="${posB.x}" y="${posB.y}" class="svg-text" text-anchor="middle">B</text>` +
                           `<text x="${posA.x}" y="${posA.y}" class="svg-text" text-anchor="middle">A</text>` +
                           `<text x="${posC.x}" y="${posC.y}" class="svg-text" text-anchor="middle">C</text>` +
                           `<text x="${posD.x}" y="${posD.y}" class="svg-text" text-anchor="middle">D</text>` +
                           `</svg>`;

            problemText = noticePrefix +
                          `四角形 \\(ABCD\\) において、\\(\\angle DAB = ${a}^\\circ\\)、\\(\\angle ABC = ${b}^\\circ\\)、\\(\\angle BCD = ${c}^\\circ\\) のとき、\\(\\angle ADC\\) の大きさを求めなさい。<br>` + svgGraph;
            explanationText = `【解説】<br>` +
                              `1. <strong>へこんだ四角形の角の性質</strong>（\\(\\angle DAB + \\angle ABC + \\angle BCD = \\angle ADC\\)）を使います。<br>` +
                              `2. <strong>3つの角を足し合わせます。</strong><br>` +
                              `　\\(\\angle ADC = ${a} + ${b} + ${c} = \\mathbf{${d}^\\circ}\\) です。`;
        }

        return {
            problem: problemText,
            explanation: explanationText
        };
    }
},
"多角形の内角・外角の和": {
    category: "平面図形",
    level: "基礎",
    formula: "<strong>【多角形の内角・外角の和】</strong><br>" +
             "・\\(n\\) 角形の内角の和は \\(180^\\circ \\times (n - 2)\\)<br>" +
             "・どんな \\(n\\) 角形でも、外角の和は常に \\(360^\\circ\\)<br>" +
             "・正 \\(n\\) 角形の \\(1\\) つの外角は \\(\\frac{360^\\circ}{n}\\)、\\(1\\) つの内角は \\(180^\\circ - (1\\)つ\\(の\\)外角\)",
    generateRandom: function() {
        // 数値を漢数字に変換するヘルパー関数
        const toKanjiNumber = (num) => {
            const digits = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
            if (num < 10) return digits[num];
            if (num === 10) return "十";
            if (num < 20) return "十" + digits[num % 10];
            const tens = Math.floor(num / 10);
            const ones = num % 10;
            return (tens > 1 ? digits[tens] : "") + "十" + (ones > 0 ? digits[ones] : "");
        };

        // パターン選択（0: 正多角形の内角の和, 1: 外角から正n角形を求める, 2: 内角と外角の比から正n角形を求める, 3: 正ではない多角形の内角を求める）
        const pattern = Math.floor(Math.random() * 4);

        let problemText = "";
        let explanationText = "";

        if (pattern === 0) {
            // パターン0: 正二十角形など、正n角形の内角の和
            const nList = [10, 12, 15, 18, 20];
            const n = nList[Math.floor(Math.random() * nList.length)];
            const sumAngle = 180 * (n - 2);
            const kanjiName = `正${toKanjiNumber(n)}角形`;

            problemText = `${kanjiName}の内角の和を求めなさい。`;
            explanationText = `【解説】<br>` +
                              `1. <strong>多角形の内角の和の公式</strong> \\(180^\\circ \\times (n - 2)\\) を使います。<br>` +
                              `2. <strong>\\(n = ${n}\\) を公式に代入して計算します。</strong><br>` +
                              `　\\(180^\\circ \\times (${n} - 2) = 180^\\circ \\times ${n - 2} = \\mathbf{${sumAngle}^\\circ}\\) です。`;

        } else if (pattern === 1) {
            // パターン1: 1つの外角の大きさから正n角形を求める
            const exteriorAngles = [24, 30, 36, 40, 45];
            const ext = exteriorAngles[Math.floor(Math.random() * exteriorAngles.length)];
            const n = 360 / ext;
            const kanjiName = `正${toKanjiNumber(n)}角形`;

            problemText = `1 つの外角の大きさが \\(${ext}^\\circ\\) になる正多角形がある。正何角形かを求めなさい。`;
            explanationText = `【解説】<br>` +
                              `1. <strong>外角の和は常に \\(360^\\circ\\) です。</strong><br>` +
                              `2. <strong>\\(1\\) つの外角の大きさから辺の数 \\(n\\) を求めます。</strong><br>` +
                              `　\\(360^\\circ \\div ${ext}^\\circ = ${n}\\)<br>` +
                              `3. したがって、求める図形は \\(\\mathbf{${kanjiName}}\\) です。`;

        } else if (pattern === 2) {
            // パターン2: 1つの内角が外角の〇倍である正多角形
            const mults = [3, 4, 5, 7];
            const m = mults[Math.floor(Math.random() * mults.length)];
            const ext = 180 / (m + 1);
            const n = 2 * (m + 1);
            const kanjiName = `正${toKanjiNumber(n)}角形`;

            problemText = `1 つの内角の大きさが 1 つの外角の大きさの \\(${m}\\) 倍である正多角形を求めなさい。`;
            explanationText = `【解説】<br>` +
                              `1. <strong>外角の大きさを \\(x^\\circ\\) とすると、内角の大きさは \\(${m}x^\\circ\\) と表せます。</strong><br>` +
                              `2. <strong>内角と外角の和は \\(180^\\circ\\) なので、方程式を立てます。</strong><br>` +
                              `　\\(${m}x + x = 180^\\circ \\implies ${m+1}x = 180^\\circ \\implies x = ${ext}^\\circ\\)（外角）<br>` +
                              `3. <strong>外角の和 \\(360^\\circ\\) を \\(1\\) つの外角で割って辺の数 \\(n\\) を求めます。</strong><br>` +
                              `　\\(360^\\circ \\div ${ext}^\\circ = ${n}\\)<br>` +
                              `したがって、求める図形は \\(\\mathbf{${kanjiName}}\\) です。`;

        } else {
            // パターン3: 正ではない多角形（四角形や五角形の内角の未知の角を求める）
            const type = Math.random() < 0.5 ? "quad" : "penta";
            if (type === "quad") {
                const a = Math.floor(Math.random() * 30) + 60;
                const b = Math.floor(Math.random() * 30) + 70;
                const c = Math.floor(Math.random() * 30) + 80;
                const d = 360 - (a + b + c);

                problemText = `四角形の4つの内角のうち、3つの角の大きさがそれぞれ \\(${a}^\\circ\\)、\\(${b}^\\circ\\)、\\(${c}^\\circ\\) であるとき、残りの角の大きさを求めなさい。`;
                explanationText = `【解説】<br>` +
                                  `1. <strong>四角形の内角の和は \\(180^\\circ \\times (4 - 2) = 360^\\circ\\) です。</strong><br>` +
                                  `2. <strong>わかっている内角を足して \\(360^\\circ\\) から引きます。</strong><br>` +
                                  `　\\(360^\\circ - (${a}^\\circ + ${b}^\\circ + ${c}^\\circ)\\)<br>` +
                                  `　\\(= 360^\\circ - ${a+b+c}^\\circ = \\mathbf{${d}^\\circ}\\) です。`;
            } else {
                const angles = [95, 100, 110, 115, 120];
                const targetIdx = Math.floor(Math.random() * 5);
                const unknownAns = angles[targetIdx];
                let knownSum = 0;
                const knownAngles = angles.filter((val, idx) => {
                    if (idx === targetIdx) return false;
                    knownSum += val;
                    return true;
                });

                const formattedKnownAngles = knownAngles.map(v => `\\(${v}^\\circ\\)`).join("、");

                problemText = `五角形の5つの内角のうち、4つの角の大きさがそれぞれ ${formattedKnownAngles} であるとき、残りの角の大きさを求めなさい。`;
                explanationText = `【解説】<br>` +
                                  `1. <strong>五角形の内角の和は \\(180^\\circ \\times (5 - 2) = 540^\\circ\\) です。</strong><br>` +
                                  `2. <strong>すべての内角の和から、わかっている内角の合計を引きます。</strong><br>` +
                                  `　\\(540^\\circ - (${knownAngles.map(v => `${v}^\\circ`).join(" + ")})\\)<br>` +
                                  `　\\(= 540^\\circ - ${knownSum}^\\circ = \\mathbf{${unknownAns}^\\circ}\\) です。`;
            }
        }

        return {
            problem: problemText,
            explanation: explanationText
        };
    }
},

"三枚相似": {
    category: "平面図形",
    level: "公立",
    formula: "<strong>【直角三角形の3枚の相似】</strong><br>" +
             "直角三角形の直角の頂点から斜辺に垂線を下ろすと、3つの三角形（小・中・大）がすべて相似になります。<br>" +
             "対応関係が分かりにくくなるので、<strong>角度の印（丸やバツ）をつけるのがオススメ！</strong><br><br>" +
             '<div style="text-align:center; margin: 6px 0;">' +
             '<svg viewBox="0 0 320 190" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:260px; height:150px; display:inline-block;">' +
             // 三角形 ABC (頂点Aが上、斜辺BCが水平)
             '<polygon points="130,30 40,150 280,150" fill="#eef2f7" stroke="#333" stroke-width="1.5"/>' +
             // 垂線 AH
             '<line x1="130" y1="30" x2="130" y2="150" stroke="#333" stroke-width="1.5" stroke-dasharray="3,3"/>' +
             // Aの直角マーク
             '<polyline points="121,41 130,50 139,40" fill="none" stroke="#333" stroke-width="1"/>' +
             // Hの直角マーク (BH側)
             '<rect x="121" y="141" width="9" height="9" fill="none" stroke="#333" stroke-width="1"/>' +
             // 角度マーク (○ と ×)
             '<text x="65" y="140" font-size="11" fill="#e74c3c" font-weight="bold">○</text>' + 
             '<text x="245" y="140" font-size="11" fill="#2980b9" font-weight="bold">×</text>' + 
             '<text x="110" y="58" font-size="11" fill="#2980b9" font-weight="bold">×</text>' + 
             '<text x="142" y="58" font-size="11" fill="#e74c3c" font-weight="bold">○</text>' + 
             // 頂点・線分ラベル
             '<text x="130" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>' +
             '<text x="32" y="162" font-size="11" font-weight="bold">B</text>' +
             '<text x="286" y="162" font-size="11" font-weight="bold">C</text>' +
             '<text x="130" y="168" font-size="11" font-weight="bold" text-anchor="middle">H</text>' +
             '<text x="78" y="85" font-size="10" font-weight="bold">a</text>' +
             '<text x="205" y="85" font-size="10" font-weight="bold">b</text>' +
             '<text x="136" y="95" font-size="10" font-weight="bold" fill="#e74c3c">h</text>' +
             '<text x="85" y="163" font-size="10" font-weight="bold" text-anchor="middle">x</text>' +
             '<text x="205" y="163" font-size="10" font-weight="bold" text-anchor="middle">y</text>' +
             '<text x="160" y="182" font-size="11" font-weight="bold" fill="#333" text-anchor="middle">c (斜辺)</text>' +
             '</svg></div>' +
             "<strong>⭐︎覚えるべき重要関係式⭐︎</strong><br>" +
             "① ab = ch （面積の利用）<br>" +
             "② h² = xy （相似比より x：h ＝ h：y）<br>" +
             "③ a² : b² = x : y （相似比²の面積比 ＝ 高さの等しい△の底辺比）",
    generateRandom: function() {
        const subPattern = Math.floor(Math.random() * 6); // 0〜5の6パターン
        
        let problemText = "";
        let explanationText = "";
        let xVal = 9, yVal = 16; // デフォルト比率用

        if (subPattern === 0) {
            // パターン0: h^2 = xy であえてルートが残る数値も含めるランダム
            const pairs = [
                { x: 2, y: 8, hStr: "4", hVal: 4 },
                { x: 3, y: 12, hStr: "6", hVal: 6 },
                { x: 2, y: 5, hStr: "\\sqrt{10}", hVal: Math.sqrt(10) },
                { x: 3, y: 5, hStr: "\\sqrt{15}", hVal: Math.sqrt(15) },
                { x: 4, y: 9, hStr: "6", hVal: 6 },
                { x: 5, y: 10, hStr: "5\\sqrt{2}", hVal: 5*Math.sqrt(2) }
            ];
            const d = pairs[Math.floor(Math.random() * pairs.length)];
            xVal = d.x; yVal = d.y;

            problemText = "直角三角形 \\(ABC\\) （\\(\\angle BAC = 90^\\circ\\)）の頂点 \\(A\\) から斜辺 \\(BC\\) に垂線 \\(AH\\) を下ろす。<br>" +
                          "\\(BH = " + d.x + "\\)、\\(CH = " + d.y + "\\) のとき、線分 \\(AH\\) の長さを求めなさい。";

            explanationText = "【解説】<br>" +
                              "1. <strong>\\(h^2 = xy\\)</strong> の関係（\\(x : h = h : y\\)）を使います。<br>" +
                              "2. 対応する辺の比の式を立てます：<br>" +
                              "　\\(BH : AH = AH : CH\\)<br>" +
                              "3. 長さを代入して式を解きます：<br>" +
                              "　\\(" + d.x + " : AH = AH : " + d.y + "\\)<br>" +
                              "　\\(AH^2 = " + d.x + " \\times " + d.y + " = " + (d.x * d.y) + "\\)<br>" +
                              "4. \\(AH > 0\\) より、\\(AH = \\mathbf{" + d.hStr + "}\\) です。";
        } else if (subPattern === 1) {
            // パターン1: a^2 = cx を使うランダム
            const xList = [2, 3, 4, 5];
            const yList = [6, 8, 9, 12];
            const x = xList[Math.floor(Math.random() * xList.length)];
            const y = yList[Math.floor(Math.random() * yList.length)];
            const c = x + y;
            xVal = x; yVal = y;
            
            const prod = c * x;
            // 簡易的なルート簡約判定
            let aStr = "";
            if (prod === 16) aStr = "4";
            else if (prod === 20) aStr = "2\\sqrt{5}";
            else if (prod === 24) aStr = "2\\sqrt{6}";
            else if (prod === 27) aStr = "3\\sqrt{3}";
            else if (prod === 32) aStr = "4\\sqrt{2}";
            else if (prod === 36) aStr = "6";
            else if (prod === 40) aStr = "2\\sqrt{10}";
            else if (prod === 45) aStr = "3\\sqrt{5}";
            else if (prod === 48) aStr = "4\\sqrt{3}";
            else if (prod === 54) aStr = "3\\sqrt{6}";
            else if (prod === 64) aStr = "8";
            else aStr = "\\sqrt{" + prod + "}";

            problemText = "直角三角形 \\(ABC\\) （\\(\\angle BAC = 90^\\circ\\)）の頂点 \\(A\\) から斜辺 \\(BC\\) に垂線 \\(AH\\) を下ろす。<br>" +
                          "\\(BH = " + x + "\\)、\\(CH = " + y + "\\) のとき、線分 \\(AB\\) （\\(a\\)）の長さを求めなさい。";

            explanationText = "【解説】<br>" +
                              "1. 全体の斜辺 \\(BC = BH + CH = " + x + " + " + y + " = " + c + "\\) です。<br>" +
                              "2. <strong>\\(a^2 = cx\\)</strong> の関係（\\(BC : AB = AB : BH\\)）を使います。<br>" +
                              "3. 対応する辺の比の式を立てます：<br>" +
                              "　\\(BC : AB = AB : BH\\)<br>" +
                              "4. 長さを代入して式を解きます：<br>" +
                              "　\\(" + c + " : AB = AB : " + x + "\\)<br>" +
                              "　\\(AB^2 = " + c + " \\times " + x + " = " + prod + "\\)<br>" +
                              "5. \\(AB > 0\\) より、\\(AB = \\mathbf{" + aStr + "}\\) です。";
        } else if (subPattern === 2) {
            // パターン2: b^2 = cy を使うランダム
            const xList = [2, 3, 4, 5];
            const yList = [6, 8, 9, 12];
            const x = xList[Math.floor(Math.random() * xList.length)];
            const y = yList[Math.floor(Math.random() * yList.length)];
            const c = x + y;
            xVal = x; yVal = y;

            const prod = c * y;
            let bStr = "";
            if (prod === 36) bStr = "6";
            else if (prod === 40) bStr = "2\\sqrt{10}";
            else if (prod === 45) bStr = "3\\sqrt{5}";
            else if (prod === 48) bStr = "4\\sqrt{3}";
            else if (prod === 54) bStr = "3\\sqrt{6}";
            else if (prod === 64) bStr = "8";
            else if (prod === 72) bStr = "6\\sqrt{2}";
            else if (prod === 80) bStr = "4\\sqrt{5}";
            else if (prod === 96) bStr = "4\\sqrt{6}";
            else if (prod === 100) bStr = "10";
            else if (prod === 108) bStr = "6\\sqrt{3}";
            else if (prod === 144) bStr = "12";
            else bStr = "\\sqrt{" + prod + "}";

            problemText = "直角三角形 \\(ABC\\) （\\(\\angle BAC = 90^\\circ\\)）の頂点 \\(A\\) から斜辺 \\(BC\\) に垂線 \\(AH\\) を下ろす。<br>" +
                          "\\(BH = " + x + "\\)、\\(CH = " + y + "\\) のとき、線分 \\(AC\\) （\\(b\\)）の長さを求めなさい。";

            explanationText = "【解説】<br>" +
                              "1. 全体の斜辺 \\(BC = BH + CH = " + x + " + " + y + " = " + c + "\\) です。<br>" +
                              "2. <strong>\\(b^2 = cy\\)</strong> の関係（\\(BC : AC = AC : CH\\)）を使います。<br>" +
                              "3. 対応する辺の比の式を立てます：<br>" +
                              "　\\(BC : AC = AC : CH\\)<br>" +
                              "4. 長さを代入して式を解きます：<br>" +
                              "　\\(" + c + " : AC = AC : " + y + "\\)<br>" +
                              "　\\(AC^2 = " + c + " \\times " + y + " = " + prod + "\\)<br>" +
                              "5. \\(AC > 0\\) より、\\(AC = \\mathbf{" + bStr + "}\\) です。";
        } else if (subPattern === 3) {
            // パターン3: 面積比 (BH : CH)
            const xList = [2, 3, 4, 5, 7];
            const yList = [3, 4, 5, 8, 9];
            const x = xList[Math.floor(Math.random() * xList.length)];
            const y = yList[Math.floor(Math.random() * yList.length)];
            xVal = x; yVal = y;

            problemText = "直角三角形 \\(ABC\\) （\\(\\angle BAC = 90^\\circ\\)）の頂点 \\(A\\) から斜辺 \\(BC\\) に垂線 \\(AH\\) を下ろす。<br>" +
                          "\\(BH = " + x + "\\)、\\(CH = " + y + "\\) のとき、三角形 \\(ABH\\) と三角形 \\(ACH\\) の面積比 \\(\\triangle ABH : \\triangle ACH\\) をもっとも簡単な整数の比で求めなさい。";

            explanationText = "【解説】<br>" +
                              "1. 2つの三角形 \\(\\triangle ABH\\) と \\(\\triangle ACH\\) は、頂点 \\(A\\) から引いた垂線 \\(AH\\) を共通の高さとする、底辺が \\(BH\\)、\\(CH\\) の三角形です。<br>" +
                              "2. <strong>高さの等しい三角形の面積比は、底辺の比に等しくなります。</strong><br>" +
                              "3. したがって、面積比は \\(BH : CH\\) となり、<br>" +
                              "　\\(\\triangle ABH : \\triangle ACH = \\mathbf{" + x + " : " + y + "}\\) です。";
        } else if (subPattern === 4) {
            // パターン4: 辺の比から面積比
            const pairs = [
                { a: 2, b: 3, a2: 4, b2: 9 },
                { a: 3, b: 4, a2: 9, b2: 16 },
                { a: 1, b: 2, a2: 1, b2: 4 },
                { a: 3, b: 5, a2: 9, b2: 25 }
            ];
            const p = pairs[Math.floor(Math.random() * pairs.length)];
            xVal = p.a2; yVal = p.b2;

            problemText = "直角三角形 \\(ABC\\) （\\(\\angle BAC = 90^\\circ\\)）において、\\(AB : AC = " + p.a + " : " + p.b + "\\) である。頂点 \\(A\\) から斜辺 \\(BC\\) に垂線 \\(AH\\) を下ろすとき、三角形 \\(ABH\\) と三角形 \\(ACH\\) の面積比 \\(\\triangle ABH : \\triangle ACH\\) をもっとも簡単な整数の比で求めなさい。";

            explanationText = "【解説】<br>" +
                              "1. 三角形 \\(ABH\\) と三角形 \\(ACH\\) の相似比は、対応する辺の比 \\(AB : AC = " + p.a + " : " + p.b + "\\) です。<br>" +
                              "2. <strong>相似な図形の面積比は、相似比の2乗に等しくなります。</strong><br>" +
                              "3. したがって、面積比は \\(AB^2 : AC^2 = " + p.a + "^2 : " + p.b + "^2 = \\mathbf{" + p.a2 + " : " + p.b2 + "}\\) となります。";
        } else {
            // パターン5: ab = ch (面積の利用)
            const hList = [4, 6, 8, 10];
            const h = hList[Math.floor(Math.random() * hList.length)];
            const a = h + 2, b = h + 4; // ざっくりとした数値設定
            xVal = 9; yVal = 16;

            problemText = "直角三角形 \\(ABC\\) （\\(\\angle BAC = 90^\\circ\\)）において、\\(AB = " + (h*5/3).toFixed(0) + "\\)、\\(AC = " + (h*5/4).toFixed(0) + "\\) のとき、面積の利用等を用いて計算を工夫してみましょう。";
            
            explanationText = "【解説】<br>" +
                              "1. 三角形 \\(ABC\\) の面積を \\(2\\) 通りの底辺と高さの組み合わせで表します。<br>" +
                              "2. 公式 <strong>\\(ab = ch\\)</strong> を利用して各長さを求めます。";
        }

        // 長さに応じて動的にHの位置（X座標）を計算するロジック
        const totalW = 240; 
        const startX = 40;
        const hX = startX + totalW * (xVal / (xVal + yVal));
        const aX = hX;
        const aY = 35;
        const bX = startX, bY = 155;
        const cX = startX + totalW, cY = 155;

        const problemSvg = '<div style="text-align:center; margin: 8px 0;">' +
                           '<svg viewBox="0 0 320 190" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:260px; height:150px; display:inline-block;">' +
                           '<polygon points="' + aX + ',' + aY + ' ' + bX + ',' + bY + ' ' + cX + ',' + cY + '" fill="#eef2f7" stroke="#333" stroke-width="1.5"/>' +
                           '<line x1="' + aX + '" y1="' + aY + '" x2="' + hX + '" y2="' + cY + '" stroke="#333" stroke-width="1.5" stroke-dasharray="3,3"/>' +
                           '<polyline points="' + (aX-7) + ',' + (aY+9) + ' ' + aX + ',' + (aY+16) + ' ' + (aX+7) + ',' + (aY+9) + '" fill="none" stroke="#333" stroke-width="1"/>' +
                           '<rect x="' + (hX-4) + '" y="' + (cY-9) + '" width="9" height="9" fill="none" stroke="#333" stroke-width="1"/>' +
                           '<text x="' + aX + '" y="' + (aY-8) + '" font-size="11" font-weight="bold" text-anchor="middle">A</text>' +
                           '<text x="' + (bX-8) + '" y="' + (bY+16) + '" font-size="11" font-weight="bold" text-anchor="middle">B</text>' +
                           '<text x="' + (cX+8) + '" y="' + (cY+16) + '" font-size="11" font-weight="bold" text-anchor="middle">C</text>' +
                           '<text x="' + hX + '" y="' + (cY+18) + '" font-size="11" font-weight="bold" text-anchor="middle">H</text>' +
                           '</svg></div>';

        return {
            problem: problemText + "<br>" + problemSvg,
            explanation: explanationText
        };
    }
},
"正五角形と黄金比": {
    category: "平面図形",
    level: "難関私立",
    formula: "<strong>【正五角形と黄金比】</strong><br>" +
             "正五角形内に対角線を結んだとき、その内部に出てくる角度は \\(36^\\circ\\)、\\(72^\\circ\\)、\\(108^\\circ\\) しか出てきません。<br>" +
             "\\(36^\\circ\\) と \\(72^\\circ\\) で構成された二等辺三角形は、短辺：長辺の比が \\(2 : 1+\\sqrt{5}\\)（黄金比）となります。<br><br>" +
             '<div style="text-align:center; margin: 6px 0;">' +
             '<svg viewBox="0 0 240 230" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:200px; height:190px; display:inline-block;">' +
             // 正五角形
             '<polygon points="120,25 205,87 173,193 67,193 35,87" fill="#eef2f7" stroke="#333" stroke-width="1.5"/>' +
             // 対角線 AC, AD, BE
             '<line x1="120" y1="25" x2="173" y2="193" stroke="#e74c3c" stroke-width="1.2"/>' +
             '<line x1="120" y1="25" x2="67" y2="193" stroke="#e74c3c" stroke-width="1.2"/>' +
             '<line x1="205" y1="87" x2="35" y2="87" stroke="#2980b9" stroke-width="1.2"/>' +
             // 交点 F
             '<circle cx="139" cy="87" r="3" fill="#333"/>' +
             // ラベル
             '<text x="120" y="17" font-size="11" font-weight="bold" text-anchor="middle">A</text>' +
             '<text x="214" y="87" font-size="11" font-weight="bold">B</text>' +
             '<text x="178" y="208" font-size="11" font-weight="bold">C</text>' +
             '<text x="53" y="208" font-size="11" font-weight="bold">D</text>' +
             '<text x="20" y="87" font-size="11" font-weight="bold">E</text>' +
             '<text x="145" y="79" font-size="11" font-weight="bold" fill="#c0392b">F</text>' +
             '</svg></div>' +
             "<strong>【証明のポイント】</strong><br>" +
             "等しい角度を利用して \\(\\triangle ABC \\sim \\triangle AFB\\) を示します。<br>" +
             "正五角形の1辺を \\(2\\)、\\(AC = x\\) とすると、\\(CF = CB = 2\\) より \\(AF = x - 2\\)。<br>" +
             "相似比より \\(2 : (x - 2) = x : 2 \\implies x^2 - 2x - 4 = 0\\)。<br>" +
             "これを解くと \\(x = 1 \\pm \\sqrt{5}\\)。\\(x > 0\\) より \\(x = 1 + \\sqrt{5}\\) となります。",
    generateRandom: function() {
        const bcValues = [2, 4, 6];
        const bc = bcValues[Math.floor(Math.random() * bcValues.length)];
        
        const k = bc / 2;
        let ansStr = "";
        if (k === 1) {
            ansStr = "1 + \\sqrt{5}";
        } else {
            ansStr = k + " + " + k + "\\sqrt{5}";
        }

        const problemText = "\\(AB = AC\\)、\\(AD = BD = BC\\) である三角形 \\(ABC\\) がある。<br>" +
                          "\\(BC = " + bc + "\\) のとき、\\(AB\\) の長さを求めなさい。";

        const explanationText = "【解説】<br>" +
                              "1. <strong>図形の性質と相似関係</strong>：<br>" +
                              "　\\(AD = BD = BC\\) より、\\(\\triangle BCD\\) および \\(\\triangle ABD\\) の辺の長さを整理すると、<br>" +
                              "　\\(\\triangle ABC \\sim \\triangle BCD\\) （頂角 \\(36^\\circ\\)、底角 \\(72^\\circ\\) の二等辺三角形）となります。<br>" +
                              "2. <strong>各線分の長さの設定</strong>：<br>" +
                              "　\\(AB = AC = x\\) とおきます。<br>" +
                              "　\\(CD = AC - AD = x - " + bc + "\\) と表せます（\\(AD = BC = " + bc + "\\)）。<br>" +
                              "3. <strong>相似比の利用</strong>：<br>" +
                              "　\\(AB : BC = BC : CD\\)<br>" +
                              "　\\(x : " + bc + " = " + bc + " : (x - " + bc + ")\\)<br>" +
                              "　\\(x(x - " + bc + ") = " + (bc * bc) + "\\)<br>" +
                              "　\\(x^2 - " + bc + "x - " + (bc * bc) + " = 0\\)<br>" +
                              "4. <strong>二次方程式を解く</strong>：<br>" +
                              "　解の公式より \\(x = \\mathbf{" + ansStr + "}\\) （\\(x > 0\\)）となります。";

        const problemSvg = '<div style="text-align:center; margin: 8px 0;">' +
                           '<svg viewBox="0 0 240 210" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:200px; height:175px; display:inline-block;">' +
                           '<polygon points="120,26 70,180 170,180" fill="#eef2f7" stroke="#333" stroke-width="1.5"/>' +
                           '<line x1="70" y1="180" x2="151" y2="121" stroke="#e74c3c" stroke-width="1.5"/>' +
                           '<text x="120" y="18" font-size="11" font-weight="bold" text-anchor="middle">A</text>' +
                           '<text x="58" y="192" font-size="11" font-weight="bold">B</text>' +
                           '<text x="178" y="192" font-size="11" font-weight="bold">C</text>' +
                           '<text x="160" y="120" font-size="11" font-weight="bold" fill="#c0392b">D</text>' +
                           '</svg></div>';

        return {
            problem: problemText + "<br>" + problemSvg,
            explanation: explanationText
        };
    }
},
        "比合わせと連比": {
            category: "平面図形",
            level: "公式",
            formula: "<strong>a：b：c</strong> のように 3 つ以上の項がある場合の比を<strong>連比</strong>という。<br>" +
                     "平行線の問題において連比を求めることも多い。同じ線分が2種類の比で表される時、合計をそろえることで比をそろえる<strong>比合わせ</strong>ができる。<br><br>" +
                     "<strong>※1つの図形の中に書き込むとごちゃごちゃするので一度、線分を抜き出そう！</strong>",
            generateRandom: function() {
                // ユークリッドの互除法（最大公約数・最小公倍数・約分用）
                function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
                function lcm(a, b) { return (a * b) / gcd(a, b); }
                function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
                function simplifyPair(a, b) { const g = gcd(a, b); return [a / g, b / g]; }
                function simplifyTriple(a, b, c) { const g = gcd(gcd(a, b), c); return [a / g, b / g, c / g]; }

                // 線分交点の厳密計算（SVG描画用）
                function getIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
                    const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
                    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / denom;
                    return { x: x1 + t * (x2 - x1), y: y1 + t * (y2 - y1) };
                }

                // 0: 異なる頂点から引く場合, 1: 同じ頂点から引く場合
                const subType = Math.floor(Math.random() * 2);
                
                // 1〜5の整数からランダムな比を生成（約分して既約比にする）
                const [m1, n1] = simplifyPair(randInt(1, 5), randInt(1, 5));
                const [m2, n2] = simplifyPair(randInt(1, 5), randInt(1, 5));
                
                // 平行四辺形の基準座標: A(50,30), B(170,30), C(200,110), D(80,110)
                const A = { x: 50, y: 30 }, B = { x: 170, y: 30 }, C = { x: 200, y: 110 }, D = { x: 80, y: 110 };

                let problemText = "";
                let explanationText = "";
                let problemSvg = "";
                
                if (subType === 0) {
                    const diag = Math.random() < 0.5 ? 'BD' : 'AC';
                    
                    if (diag === 'BD') {
                        // 対角線 BD: EはBCを m1:n1 に分ける、FはADを m2:n2 に分ける
                        const tE = m1 / (m1 + n1);
                        const E = { x: B.x + tE * (C.x - B.x), y: B.y + tE * (C.y - B.y) };
                        const tF = m2 / (m2 + n2);
                        const F = { x: A.x + tF * (D.x - A.x), y: A.y + tF * (D.y - A.y) };

                        // AEとBDの交点P, CFとBDの交点Q
                        const P = getIntersect(A.x, A.y, E.x, E.y, B.x, B.y, D.x, D.y);
                        const Q = getIntersect(C.x, C.y, F.x, F.y, B.x, B.y, D.x, D.y);

                        // BP : PD = m1 : (m1 + n1) -> 合計 S1 = 2*m1 + n1
                        // BQ : QD = (m2 + n2) : n2 -> 合計 S2 = m2 + 2*n2
                        const bp1 = m1, pd1 = m1 + n1, S1 = bp1 + pd1;
                        const bq2 = m2 + n2, qd2 = n2, S2 = bq2 + qd2;
                        const L = lcm(S1, S2);
                        const mult1 = L / S1, mult2 = L / S2;

                        const bp = bp1 * mult1;
                        const bq = bq2 * mult2;
                        const qd = qd2 * mult2;
                        const pq = bq - bp;
                        const [ans1, ans2, ans3] = simplifyTriple(bp, pq, qd);

                        problemText = "右の図の平行四辺形 \\(ABCD\\) において、点 \\(E\\) は辺 \\(BC\\) を \\(" + m1 + ":" + n1 + "\\) に分ける点、点 \\(F\\) は辺 \\(AD\\) を \\(" + m2 + ":" + n2 + "\\) に分ける点である。<br>" +
                                      "対角線 \\(BD\\) と線分 \\(AE\\) の交点を \\(P\\)、線分 \\(CF\\) との交点を \\(Q\\) とするとき、比 \\(BP : PQ : QD\\) を最も簡単な整数の比で求めなさい。";
                        
                        explanationText = "【解説】<br>" +
                                          "1. <strong>相似を利用して対角線の分割比を求める</strong>：<br>" +
                                          "　・\\(\\triangle BPE \\sim \\triangle DPA\\) より \\(BP : PD = BE : AD = " + bp1 + " : " + pd1 + "\\)（合計 \\(" + S1 + "\\)）<br>" +
                                          "　・\\(\\triangle DQF \\sim \\triangle BQC\\) より \\(BQ : QD = BC : DF = " + bq2 + " : " + qd2 + "\\)（合計 \\(" + S2 + "\\)）<br>" +
                                          "2. <strong>比合わせ（最小公倍数 \\(" + L + "\\) でそろえる）</strong>：<br>" +
                                          "　・\\(BP : PD = " + bp + " : " + (pd1 * mult1) + "\\)<br>" +
                                          "　・\\(BQ : QD = " + bq + " : " + qd + "\\)<br>" +
                                          "3. よって \\(BP : PQ : QD = " + bp + " : (" + bq + " - " + bp + ") : " + qd + " = \\mathbf{" + ans1 + " : " + ans2 + " : " + ans3 + "}\\) となります。";
                                          
                        problemSvg = '<div style="text-align:center; margin: 8px 0;">' +
                                     '<svg viewBox="0 0 220 140" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:190px; height:120px; display:inline-block;">' +
                                     '<polygon points="50,30 170,30 200,110 80,110" fill="#eef2f7" stroke="#333" stroke-width="1.5"/>' +
                                     '<line x1="170" y1="30" x2="80" y2="110" stroke="#333" stroke-width="1.2" stroke-dasharray="3,3"/>' +
                                     '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + E.x + '" y2="' + E.y + '" stroke="#2980b9" stroke-width="1.3"/>' +
                                     '<line x1="' + C.x + '" y1="' + C.y + '" x2="' + F.x + '" y2="' + F.y + '" stroke="#e74c3c" stroke-width="1.3"/>' +
                                     '<circle cx="' + P.x + '" cy="' + P.y + '" r="2.2" fill="#333"/>' +
                                     '<circle cx="' + Q.x + '" cy="' + Q.y + '" r="2.2" fill="#333"/>' +
                                     '<text x="40" y="25" font-size="10" font-weight="bold">A</text>' +
                                     '<text x="175" y="25" font-size="10" font-weight="bold">B</text>' +
                                     '<text x="208" y="120" font-size="10" font-weight="bold">C</text>' +
                                     '<text x="70" y="120" font-size="10" font-weight="bold">D</text>' +
                                     '<text x="' + (E.x + 6) + '" y="' + (E.y + 3) + '" font-size="10" font-weight="bold" fill="#2980b9">E</text>' +
                                     '<text x="' + (F.x - 12) + '" y="' + (F.y + 3) + '" font-size="10" font-weight="bold" fill="#e74c3c">F</text>' +
                                     '<text x="' + (P.x - 4) + '" y="' + (P.y - 6) + '" font-size="9" font-weight="bold">P</text>' +
                                     '<text x="' + (Q.x + 4) + '" y="' + (Q.y + 10) + '" font-size="9" font-weight="bold">Q</text>' +
                                     '</svg></div>';
                    } else {
                        // 対角線 AC: FはABを m1:n1 に分ける、EはCDを m2:n2 に分ける（A側がP、C側がQ）
                        const tF = m1 / (m1 + n1);
                        const F = { x: A.x + tF * (B.x - A.x), y: A.y + tF * (B.y - A.y) };
                        const tE = m2 / (m2 + n2);
                        const E = { x: C.x + tE * (D.x - C.x), y: C.y + tE * (D.y - C.y) };

                        // DFとACの交点P, BEとACの交点Q
                        const P = getIntersect(D.x, D.y, F.x, F.y, A.x, A.y, C.x, C.y);
                        const Q = getIntersect(B.x, B.y, E.x, E.y, A.x, A.y, C.x, C.y);

                        // AP : PC = m1 : (m1 + n1) -> 合計 S1 = 2*m1 + n1
                        // AQ : QC = (m2 + n2) : m2 -> 合計 S2 = 2*m2 + n2
                        const ap1 = m1, pc1 = m1 + n1, S1 = ap1 + pc1;
                        const aq2 = m2 + n2, qc2 = m2, S2 = aq2 + qc2;
                        const L = lcm(S1, S2);
                        const mult1 = L / S1, mult2 = L / S2;

                        const ap = ap1 * mult1;
                        const aq = aq2 * mult2;
                        const qc = qc2 * mult2;
                        const pq = aq - ap;
                        const [ans1, ans2, ans3] = simplifyTriple(ap, pq, qc);

                        problemText = "右の図の平行四辺形 \\(ABCD\\) において、点 \\(F\\) は辺 \\(AB\\) を \\(" + m1 + ":" + n1 + "\\) に分ける点、点 \\(E\\) は辺 \\(CD\\) を \\(" + m2 + ":" + n2 + "\\) に分ける点である。<br>" +
                                      "対角線 \\(AC\\) と線分 \\(DF\\) の交点を \\(P\\)、線分 \\(BE\\) との交点を \\(Q\\) とするとき、比 \\(AP : PQ : QC\\) を最も簡単な整数の比で求めなさい。";
                        
                        explanationText = "【解説】<br>" +
                                          "1. <strong>相似を利用して対角線の分割比を求める</strong>：<br>" +
                                          "　・\\(\\triangle APF \\sim \\triangle CPD\\) より \\(AP : PC = AF : CD = " + ap1 + " : " + pc1 + "\\)（合計 \\(" + S1 + "\\)）<br>" +
                                          "　・\\(\\triangle CQE \\sim \\triangle AQB\\) より \\(AQ : QC = AB : CE = " + aq2 + " : " + qc2 + "\\)（合計 \\(" + S2 + "\\)）<br>" +
                                          "2. <strong>比合わせ（最小公倍数 \\(" + L + "\\) でそろえる）</strong>：<br>" +
                                          "　・\\(AP : PC = " + ap + " : " + (pc1 * mult1) + "\\)<br>" +
                                          "　・\\(AQ : QC = " + aq + " : " + qc + "\\)<br>" +
                                          "3. よって \\(AP : PQ : QC = " + ap + " : (" + aq + " - " + ap + ") : " + qc + " = \\mathbf{" + ans1 + " : " + ans2 + " : " + ans3 + "}\\) となります。";
                                          
                        problemSvg = '<div style="text-align:center; margin: 8px 0;">' +
                                     '<svg viewBox="0 0 220 140" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:190px; height:120px; display:inline-block;">' +
                                     '<polygon points="50,30 170,30 200,110 80,110" fill="#eef2f7" stroke="#333" stroke-width="1.5"/>' +
                                     '<line x1="50" y1="30" x2="200" y2="110" stroke="#333" stroke-width="1.2" stroke-dasharray="3,3"/>' +
                                     '<line x1="' + D.x + '" y1="' + D.y + '" x2="' + F.x + '" y2="' + F.y + '" stroke="#e74c3c" stroke-width="1.3"/>' +
                                     '<line x1="' + B.x + '" y1="' + B.y + '" x2="' + E.x + '" y2="' + E.y + '" stroke="#2980b9" stroke-width="1.3"/>' +
                                     '<circle cx="' + P.x + '" cy="' + P.y + '" r="2.2" fill="#333"/>' +
                                     '<circle cx="' + Q.x + '" cy="' + Q.y + '" r="2.2" fill="#333"/>' +
                                     '<text x="40" y="25" font-size="10" font-weight="bold">A</text>' +
                                     '<text x="175" y="25" font-size="10" font-weight="bold">B</text>' +
                                     '<text x="208" y="120" font-size="10" font-weight="bold">C</text>' +
                                     '<text x="70" y="120" font-size="10" font-weight="bold">D</text>' +
                                     '<text x="' + (F.x - 3) + '" y="' + (F.y - 6) + '" font-size="10" font-weight="bold" fill="#e74c3c">F</text>' +
                                     '<text x="' + (E.x - 3) + '" y="' + (E.y + 12) + '" font-size="10" font-weight="bold" fill="#2980b9">E</text>' +
                                     '<text x="' + (P.x - 10) + '" y="' + (P.y + 5) + '" font-size="9" font-weight="bold">P</text>' +
                                     '<text x="' + (Q.x + 5) + '" y="' + (Q.y - 3) + '" font-size="9" font-weight="bold">Q</text>' +
                                     '</svg></div>';
                    }
                } else {
                    // 同じ頂点 A(50,30) から2本引く場合（対角線 BD）
                    // EはBCを m1:n1 に分ける、FはCDを m2:n2 に分ける
                    const tE = m1 / (m1 + n1);
                    const E = { x: B.x + tE * (C.x - B.x), y: B.y + tE * (C.y - B.y) };
                    const tF = m2 / (m2 + n2);
                    const F = { x: C.x + tF * (D.x - C.x), y: C.y + tF * (D.y - C.y) };

                    // AEとBDの交点P, AFとBDの交点Q
                    const P = getIntersect(A.x, A.y, E.x, E.y, B.x, B.y, D.x, D.y);
                    const Q = getIntersect(A.x, A.y, F.x, F.y, B.x, B.y, D.x, D.y);

                    // BP : PD = m1 : (m1 + n1) -> 合計 S1 = 2*m1 + n1
                    // BQ : QD = (m2 + n2) : n2 -> 合計 S2 = m2 + 2*n2
                    const bp1 = m1, pd1 = m1 + n1, S1 = bp1 + pd1;
                    const bq2 = m2 + n2, qd2 = n2, S2 = bq2 + qd2;
                    const L = lcm(S1, S2);
                    const mult1 = L / S1, mult2 = L / S2;

                    const bp = bp1 * mult1;
                    const bq = bq2 * mult2;
                    const qd = qd2 * mult2;
                    const pq = bq - bp;
                    const [ans1, ans2, ans3] = simplifyTriple(bp, pq, qd);
                    
                    problemText = "右の図の平行四辺形 \\(ABCD\\) において、対角線 \\(BD\\) をひく。点 \\(E\\) は辺 \\(BC\\) を \\(" + m1 + ":" + n1 + "\\) に分ける点、点 \\(F\\) は辺 \\(CD\\) を \\(" + m2 + ":" + n2 + "\\) に分ける点である。<br>" +
                                  "頂点 \\(A\\) から点 \\(E\\)、点 \\(F\\) にそれぞれ直線を引き、対角線 \\(BD\\) との交点をそれぞれ \\(P, Q\\) とするとき、比 \\(BP : PQ : QD\\) を最も簡単な整数の比で求めなさい。";
                    
                    explanationText = "【解説】<br>" +
                                      "1. <strong>同じ頂点からの線分と相似</strong>：<br>" +
                                      "　・\\(\\triangle BPE \\sim \\triangle DPA\\) より \\(BP : PD = BE : AD = " + bp1 + " : " + pd1 + "\\)（合計 \\(" + S1 + "\\)）<br>" +
                                      "　・\\(\\triangle DQF \\sim \\triangle BQA\\) より \\(BQ : QD = AB : DF = " + bq2 + " : " + qd2 + "\\)（合計 \\(" + S2 + "\\)）<br>" +
                                      "2. <strong>比合わせ（最小公倍数 \\(" + L + "\\) でそろえる）</strong>：<br>" +
                                      "　・\\(BP : PD = " + bp + " : " + (pd1 * mult1) + "\\)<br>" +
                                      "　・\\(BQ : QD = " + bq + " : " + qd + "\\)<br>" +
                                      "3. よって \\(BP : PQ : QD = " + bp + " : (" + bq + " - " + bp + ") : " + qd + " = \\mathbf{" + ans1 + " : " + ans2 + " : " + ans3 + "}\\) となります。";
                                      
                    problemSvg = '<div style="text-align:center; margin: 8px 0;">' +
                                 '<svg viewBox="0 0 220 140" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:190px; height:120px; display:inline-block;">' +
                                 '<polygon points="50,30 170,30 200,110 80,110" fill="#eef2f7" stroke="#333" stroke-width="1.5"/>' +
                                 '<line x1="170" y1="30" x2="80" y2="110" stroke="#333" stroke-width="1.2" stroke-dasharray="3,3"/>' +
                                 '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + E.x + '" y2="' + E.y + '" stroke="#2980b9" stroke-width="1.3"/>' +
                                 '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + F.x + '" y2="' + F.y + '" stroke="#e74c3c" stroke-width="1.3"/>' +
                                 '<circle cx="' + P.x + '" cy="' + P.y + '" r="2.2" fill="#333"/>' +
                                 '<circle cx="' + Q.x + '" cy="' + Q.y + '" r="2.2" fill="#333"/>' +
                                 '<text x="40" y="25" font-size="10" font-weight="bold">A</text>' +
                                 '<text x="175" y="25" font-size="10" font-weight="bold">B</text>' +
                                 '<text x="208" y="120" font-size="10" font-weight="bold">C</text>' +
                                 '<text x="70" y="120" font-size="10" font-weight="bold">D</text>' +
                                 '<text x="' + (E.x + 6) + '" y="' + (E.y + 3) + '" font-size="10" font-weight="bold" fill="#2980b9">E</text>' +
                                 '<text x="' + (F.x - 3) + '" y="' + (F.y + 12) + '" font-size="10" font-weight="bold" fill="#e74c3c">F</text>' +
                                 '<text x="' + (P.x + 4) + '" y="' + (P.y + 10) + '" font-size="9" font-weight="bold">P</text>' +
                                 '<text x="' + (Q.x + 4) + '" y="' + (Q.y + 10) + '" font-size="9" font-weight="bold">Q</text>' +
                                 '</svg></div>';
                }

                return {
                    problem: problemText + "<br>" + problemSvg,
                    explanation: explanationText
                };
            }
        },
"カックン折れ線90°": {
    level: "難関私立",
    formula: `
        <div><strong>カックン折れ線90°</strong>：直線に向かって90°が刺さっている時に垂線を下すと相似ができる。特に正方形や長方形の折り返しの時に発生することが多い。</div>
    `,
    selfCheck: [
        '折り返しの合同から、等しい辺（AE＝A\'E、AD＝A\'D\' など）と移動した90°の角（∠DEF、∠EA\'D\' など）を正確に把握できているか？',
        '直線上に90°が刺さっている箇所（カックン折れ線90°）を見つけて、補角・余角の関係から相似な直角三角形（△EBF ∽ △DCE や △EBA\' ∽ △A\'CG ∽ △D\'FG）を取り出せているか？',
        '相似な三角形どうしで「対応する辺の順番」をそろえて比例式を立て、三平方の定理や差の計算と組み合わせて求めたい線分までたどり着けているか？'
    ],
    generateRandom: function () {
        const fracHtml = (num, den) =>
            `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

        const gcd = (a, b) => {
            a = Math.abs(a); b = Math.abs(b);
            while (b) { const t = b; b = a % b; a = t; }
            return a || 1;
        };

        const formatFrac = (num, den) => {
            const g = gcd(num, den);
            const n = num / g;
            const d = den / g;
            return {
                n,
                d,
                html: d === 1 ? `${n}` : `${fracHtml(`${n}`, `${d}`)}`
            };
        };

        const pattern = Math.floor(Math.random() * 2);

        // ============================================================
        // パターン 0：長方形 ABCD の折り返し（点 A を辺 BC 上の E へ）
        // ============================================================
        if (pattern === 0) {
            const cases = [
                { ab: 6,  ad: 10, ec: 8 },  // BE = 2, EF = 10/3
                { ab: 8,  ad: 10, ec: 6 },  // BE = 4, EF = 5
                { ab: 12, ad: 13, ec: 5 },  // BE = 8, EF = 13/3
                { ab: 9,  ad: 15, ec: 12 }, // BE = 3, EF = 5
                { ab: 8,  ad: 17, ec: 15 }  // BE = 2, EF = 17/4
            ];
            const c = cases[Math.floor(Math.random() * cases.length)];
            const { ab, ad, ec } = c;

            const be = ad - ec;
            const efInfo = formatFrac(ab * ab + be * be, 2 * ab);

            const scale = Math.min(180 / ad, 115 / ab);
            const xLeft = 65;
            const yTop = 36;
            const wSvg = Number((ad * scale).toFixed(2));
            const hSvg = Number((ab * scale).toFixed(2));
            const xRight = Number((xLeft + wSvg).toFixed(2));
            const yBot = Number((yTop + hSvg).toFixed(2));

            const A = { x: xLeft, y: yTop };
            const D = { x: xRight, y: yTop };
            const B = { x: xLeft, y: yBot };
            const C = { x: xRight, y: yBot };

            const E = { x: Number((xLeft + be * scale).toFixed(2)), y: yBot };
            const efPx = Number(((efInfo.n / efInfo.d) * scale).toFixed(2));
            const F = { x: xLeft, y: Number((yTop + efPx).toFixed(2)) };

            const svgHtml = `
                <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="35 12 235 170" style="width: 100%; max-width: 290px; height: auto;">
                        <polyline points="${F.x},${F.y} ${A.x},${A.y} ${D.x},${D.y}" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
                        <polyline points="${F.x},${F.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <line x1="${D.x}" y1="${D.y}" x2="${F.x}" y2="${F.y}" stroke="#d97706" stroke-width="1.8"/>
                        <line x1="${F.x}" y1="${F.y}" x2="${E.x}" y2="${E.y}" stroke="#2563eb" stroke-width="2.2"/>
                        <line x1="${D.x}" y1="${D.y}" x2="${E.x}" y2="${E.y}" stroke="#2563eb" stroke-width="1.8"/>
                        <circle cx="${A.x}" cy="${A.y}" r="2.2" fill="#64748b"/>
                        <circle cx="${E.x}" cy="${E.y}" r="3" fill="#2563eb"/>
                        <circle cx="${F.x}" cy="${F.y}" r="3" fill="#d97706"/>
                        <text x="${(A.x - 10).toFixed(2)}" y="${(A.y - 6).toFixed(2)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="${(D.x + 10).toFixed(2)}" y="${(D.y - 6).toFixed(2)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                        <text x="${(B.x - 10).toFixed(2)}" y="${(B.y + 8).toFixed(2)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="${(C.x + 10).toFixed(2)}" y="${(C.y + 8).toFixed(2)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <text x="${(F.x - 11).toFixed(2)}" y="${F.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#b45309">F</text>
                        <text x="${E.x}" y="${(E.y + 12).toFixed(2)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#1d4ed8">E</text>
                    </svg>
                </div>
            `;

            return {
                problem: `
                    <div>
                        長方形 ABCD において、点 A を辺 BC 上の点 E に重なるように折り返した。そのときの折り目は辺 AB 上の点 F と頂点 D を結んだ線分 DF である。<br>
                        AB = ${ab} cm、AD = ${ad} cm のとき、線分 EF の長さを求めなさい。
                    </div>
                    ${svgHtml}
                `,
                answer: `${efInfo.html} cm`,
                explanation: `
                    折り返しの性質より、△DEF ≡ △DAF なので、DE = AD = ${ad} cm、EF = AF、∠DEF = ∠DAF = 90° である。<br>
                    直角三角形 DCE（∠C = 90°）で DC = AB = ${ab} cm、DE = ${ad} cm なので、三平方の定理より<br>
                    EC = √(${ad}<sup>2</sup> − ${ab}<sup>2</sup>) = ${ec} cm<br>
                    よって、BE = BC − EC = ${ad} − ${ec} = ${be} cm となる。<br><br>

                    <strong>【解法1：三平方の定理】</strong><br>
                    EF = x cm とすると AF = x cm なので、BF = AB − AF = (${ab} − x) cm となる。<br>
                    直角三角形 EBF（∠B = 90°）で三平方の定理より<br>
                    (${ab} − x)<sup>2</sup> + ${be}<sup>2</sup> = x<sup>2</sup><br>
                    これを解くと、x = <strong>${efInfo.html} cm</strong><br><br>

                    <strong>【解法2：相似（カックン折れ線90°）】</strong><br>
                    直線 BC 上の点 E に ∠DEF = 90° が刺さっているため、∠FEB + ∠DEC = 90° である。<br>
                    また、△DCE で ∠EDC + ∠DEC = 90° なので、∠FEB = ∠EDC となり、2組の角がそれぞれ等しいから <strong>△EBF ∽ △DCE</strong> である。<br>
                    対応する辺の比より、BE : CD = EF : DE なので、<br>
                    ${be} : ${ab} = EF : ${ad}<br>
                    ${ab} × EF = ${be} × ${ad} &nbsp;⇒&nbsp; EF = <strong>${efInfo.html} cm</strong>
                `
            };
        }

        // ============================================================
        // パターン 1：正方形 ABCD を折り返し線 EF で折る（点 A が辺 BC 上の A' に移る）
        // ============================================================
        const sqCases = [
            { side: 8,  ba: 4, eb: 3,  ea: 5  }, // 3:4:5 の直角三角形
            { side: 16, ba: 8, eb: 6,  ea: 10 }, // 6:8:10
            { side: 9,  ba: 3, eb: 4,  ea: 5  }, // 4:3:5
            { side: 18, ba: 6, eb: 8,  ea: 10 }, // 8:6:10
            { side: 25, ba: 5, eb: 12, ea: 13 }  // 12:5:13
        ];

        const sc = sqCases[Math.floor(Math.random() * sqCases.length)];
        const { side, ba, eb, ea } = sc;

        // A'C = side - ba
        const aPrimeC = side - ba;
        // (1) △EBA' ∽ △A'CG より EB : A'C = BA' : CG => CG = (A'C * BA') / EB
        const cgInfo = formatFrac(aPrimeC * ba, eb);

        // (2) D'F の計算
        // △EBA' ∽ △A'CG より EB : A'C = EA' : A'G => A'G = (A'C * EA') / EB
        const aPrimeGInfo = formatFrac(aPrimeC * ea, eb);
        // D'G = A'D' - A'G = side - A'G
        const dPrimeGInfo = formatFrac(side * aPrimeGInfo.d - aPrimeGInfo.n, aPrimeGInfo.d);
        // △D'FG ∽ △A'CG ∽ △EBA' より D'F : D'G = EB : BA' => D'F = D'G * (eb / ba)
        const dPrimeFInfo = formatFrac(dPrimeGInfo.n * eb, dPrimeGInfo.d * ba);

        // SVG座標計算
        const scale = 124 / side;
        const xL = 70;
        const yT = 32;
        const sPx = Number((side * scale).toFixed(2));
        const xR = Number((xL + sPx).toFixed(2));
        const yB = Number((yT + sPx).toFixed(2));

        const A = { x: xL, y: yT };
        const B = { x: xL, y: yB };
        const C = { x: xR, y: yB };
        const D = { x: xR, y: yT };

        const E = { x: xL, y: Number((yB - eb * scale).toFixed(2)) };
        const dfVal = dPrimeFInfo.n / dPrimeFInfo.d;
        const F = { x: xR, y: Number((yT + dfVal * scale).toFixed(2)) };
        const Ap = { x: Number((xL + ba * scale).toFixed(2)), y: yB };
        const G = { x: xR, y: Number((yB - (cgInfo.n / cgInfo.d) * scale).toFixed(2)) };

        // 折り返し後の点 D' の座標（A' から G を通る半直線上に長さ side だけ進んだ点）
        const vx = G.x - Ap.x;
        const vy = G.y - Ap.y;
        const vLen = Math.hypot(vx, vy) || 1;
        const Dp = {
            x: Number((Ap.x + (vx / vLen) * sPx).toFixed(2)),
            y: Number((Ap.y + (vy / vLen) * sPx).toFixed(2))
        };

        const svgHtml = `
            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="35 8 255 182" style="width: 100%; max-width: 310px; height: auto;">
                    <polyline points="${E.x},${E.y} ${A.x},${A.y} ${D.x},${D.y} ${F.x},${F.y}" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
                    <polyline points="${E.x},${E.y} ${B.x},${B.y} ${C.x},${C.y} ${F.x},${F.y}" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                    <line x1="${E.x}" y1="${E.y}" x2="${F.x}" y2="${F.y}" stroke="#d97706" stroke-width="1.8"/>
                    <polyline points="${E.x},${E.y} ${Ap.x},${Ap.y} ${Dp.x},${Dp.y} ${F.x},${F.y}" fill="none" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
                    <circle cx="${A.x}" cy="${A.y}" r="2.2" fill="#64748b"/>
                    <circle cx="${D.x}" cy="${D.y}" r="2.2" fill="#64748b"/>
                    <circle cx="${E.x}" cy="${E.y}" r="2.8" fill="#d97706"/>
                    <circle cx="${F.x}" cy="${F.y}" r="2.8" fill="#d97706"/>
                    <circle cx="${Ap.x}" cy="${Ap.y}" r="3" fill="#2563eb"/>
                    <circle cx="${Dp.x}" cy="${Dp.y}" r="3" fill="#2563eb"/>
                    <circle cx="${G.x}" cy="${G.y}" r="3" fill="#16a34a"/>
                    <text x="${(A.x - 10).toFixed(2)}" y="${(A.y - 6).toFixed(2)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                    <text x="${(B.x - 10).toFixed(2)}" y="${(B.y + 8).toFixed(2)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                    <text x="${(C.x + 10).toFixed(2)}" y="${(C.y + 8).toFixed(2)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                    <text x="${(D.x + 10).toFixed(2)}" y="${(D.y - 6).toFixed(2)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                    <text x="${(E.x - 11).toFixed(2)}" y="${E.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#b45309">E</text>
                    <text x="${(F.x + 11).toFixed(2)}" y="${F.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#b45309">F</text>
                    <text x="${Ap.x}" y="${(Ap.y + 12).toFixed(2)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#1d4ed8">A'</text>
                    <text x="${(Dp.x + 11).toFixed(2)}" y="${(Dp.y - 6).toFixed(2)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#1d4ed8">D'</text>
                    <text x="${(G.x + 11).toFixed(2)}" y="${G.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#15803d">G</text>
                </svg>
            </div>
        `;

        return {
            problem: `
                <div>
                    1辺が ${side} cm の正方形 ABCD において、辺 AB 上に点 E、辺 CD 上に点 F がある。<br>
                    線分 EF を折り目として四角形 AEFD を折り返したところ、頂点 A が辺 BC 上の点 A' に重なり（頂点 D の移動先を D' とする）、BA' = ${ba} cm となった。<br>
                    折り返した後の辺 A'D' と辺 CD の交点を G とするとき、次の長さを求めなさい。
                </div>
                ${svgHtml}
                <div style="margin-top: 4px;">
                    (1) 線分 CG の長さ<br>
                    (2) 線分 D'F の長さ
                </div>
            `,
            answer: `(1) ${cgInfo.html} cm<br>(2) ${dPrimeFInfo.html} cm`,
            explanation: `
                <strong>(1)</strong><br>
                折り返した後の点 A' について、EB = x cm とおくと AE = (${side} − x) cm なので、EA' = AE = (${side} − x) cm となる。<br>
                直角三角形 EBA'（∠B = 90°）で三平方の定理より<br>
                x<sup>2</sup> + ${ba}<sup>2</sup> = (${side} − x)<sup>2</sup> &nbsp;⇒&nbsp; x = ${eb}<br>
                よって、EB = ${eb} cm、EA' = ${ea} cm、A'C = BC − BA' = ${side} − ${ba} = ${aPrimeC} cm である。<br><br>
                直線 BC 上の点 A' に折り返された直角（∠EA'D' = ∠A = 90°）が刺さっているため（カックン折れ線90°）、∠BA'E + ∠CA'G = 90° となる。<br>
                また、△EBA' で ∠BEA' + ∠BA'E = 90° なので ∠BEA' = ∠CA'G となり、2組の角がそれぞれ等しいから <strong>△EBA' ∽ △A'CG</strong> である。<br>
                対応する辺の比より、EB : A'C = BA' : CG なので、<br>
                ${eb} : ${aPrimeC} = ${ba} : CG &nbsp;⇒&nbsp; CG = <strong>${cgInfo.html} cm</strong><br><br>

                <strong>(2)</strong><br>
                同じく △EBA' ∽ △A'CG の対応する辺の比より、EB : A'C = EA' : A'G なので、<br>
                ${eb} : ${aPrimeC} = ${ea} : A'G &nbsp;⇒&nbsp; A'G = ${aPrimeGInfo.html} cm<br>
                よって、D'G = A'D' − A'G = ${side} − ${aPrimeGInfo.html} = ${dPrimeGInfo.html} cm となる。<br><br>
                さらに、△D'FG と △A'CG において、∠D' = ∠C = 90°、対頂角より ∠D'GF = ∠A'GC なので、<strong>△D'FG ∽ △A'CG ∽ △EBA'</strong> である。<br>
                対応する辺の比より、D'F : D'G = EB : BA' なので、<br>
                D'F : ${dPrimeGInfo.html} = ${eb} : ${ba} &nbsp;⇒&nbsp; D'F = <strong>${dPrimeFInfo.html} cm</strong>
            `
        };
    }
},
"カックン折れ線60°": {
    level: "難関私立",
    formula: `
        <div><strong>カックン折れ線60°</strong>：直線に向かって60°が刺さっている時に、両側の角の和が120°になることから相似ができる。特に正三角形の辺上に60°が接するときに発生することが多い。</div>
    `,
    selfCheck: [
        '正三角形の内角（∠B = ∠C = 60°）と直線上の角（180°）から、∠ADB + ∠EDC = 120° および ∠ADB + ∠BAD = 120° を導けているか？',
        '2組の角がそれぞれ等しいことから、対応する頂点の順番をそろえて △ABD ∽ △DCE を作れているか？',
        '相似比からまず CE を求め、AE を聞かれた場合は AC − CE の引き算まで正確に計算できているか？'
    ],
    generateRandom: function () {
        const fracHtml = (num, den) =>
            `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

        const gcd = (a, b) => {
            a = Math.abs(a); b = Math.abs(b);
            while (b) { const t = b; b = a % b; a = t; }
            return a || 1;
        };

        const formatFrac = (num, den) => {
            const g = gcd(num, den);
            const n = num / g;
            const d = den / g;
            return {
                n,
                d,
                html: d === 1 ? `${n}` : `${fracHtml(`${n}`, `${d}`)}`
            };
        };

        // 正三角形 ABC の1辺 side、辺 BC 上の点 D について BD = bd
        // CD = side - bd、△ABD ∽ △DCE より AB : DC = BD : CE  =>  CE = (BD * CD) / side
        // E が辺 AC 上に収まる条件：CE < side（常に成立）
        const cases = [
            { side: 6,  bd: 2 }, // CD = 4, CE = 8/6 = 4/3, AE = 14/3
            { side: 6,  bd: 3 }, // CD = 3, CE = 9/6 = 3/2, AE = 9/2
            { side: 8,  bd: 2 }, // CD = 6, CE = 12/8 = 3/2, AE = 13/2
            { side: 8,  bd: 4 }, // CD = 4, CE = 16/8 = 2,   AE = 6
            { side: 9,  bd: 3 }, // CD = 6, CE = 18/9 = 2,   AE = 7
            { side: 9,  bd: 6 }, // CD = 3, CE = 18/9 = 2,   AE = 7
            { side: 10, bd: 4 }, // CD = 6, CE = 24/10 = 12/5, AE = 38/5
            { side: 12, bd: 3 }, // CD = 9, CE = 27/12 = 9/4,  AE = 39/4
            { side: 12, bd: 4 }, // CD = 8, CE = 32/12 = 8/3,  AE = 28/3
            { side: 12, bd: 8 }  // CD = 4, CE = 32/12 = 8/3,  AE = 28/3
        ];
        const c = cases[Math.floor(Math.random() * cases.length)];
        const { side, bd } = c;

        const cd = side - bd;
        const ceInfo = formatFrac(bd * cd, side);
        const aeInfo = formatFrac(side * ceInfo.d - ceInfo.n, ceInfo.d);

        // 出題ターゲットをランダム選択（0: CEのみ, 1: AEのみ, 2: (1)CE (2)AE の2問構成）
        const askMode = Math.floor(Math.random() * 3);

        // SVG描画：正三角形 ABC、辺 BC 上の D、辺 AC 上の E、折れ線 AD - DE と ∠ADE = 60° の円弧
        const sidePx = 164;
        const hPx = sidePx * (Math.sqrt(3) / 2);
        const cxMid = 150;
        const yBot = 176;
        const yTop = Number((yBot - hPx).toFixed(2));

        const A = { x: cxMid, y: yTop };
        const B = { x: Number((cxMid - sidePx / 2).toFixed(2)), y: yBot };
        const C = { x: Number((cxMid + sidePx / 2).toFixed(2)), y: yBot };

        const tBd = bd / side;
        const D = {
            x: Number((B.x + (C.x - B.x) * tBd).toFixed(2)),
            y: yBot
        };

        const ceVal = ceInfo.n / ceInfo.d;
        const tCe = ceVal / side;
        const E = {
            x: Number((C.x + (A.x - C.x) * tCe).toFixed(2)),
            y: Number((C.y + (A.y - C.y) * tCe).toFixed(2))
        };

        // ∠ADE = 60° の円弧パス計算
        const arcR = 16;
        const angDA = Math.atan2(A.y - D.y, A.x - D.x);
        const angDE = Math.atan2(E.y - D.y, E.x - D.x);
        const arcStart = {
            x: Number((D.x + arcR * Math.cos(angDA)).toFixed(2)),
            y: Number((D.y + arcR * Math.sin(angDA)).toFixed(2))
        };
        const arcEnd = {
            x: Number((D.x + arcR * Math.cos(angDE)).toFixed(2)),
            y: Number((D.y + arcR * Math.sin(angDE)).toFixed(2))
        };
        const angMid = (angDA + angDE) / 2;
        const label60 = {
            x: Number((D.x + (arcR + 12) * Math.cos(angMid)).toFixed(2)),
            y: Number((D.y + (arcR + 12) * Math.sin(angMid)).toFixed(2))
        };

        const svgHtml = `
            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="35 12 230 186" style="width: 100%; max-width: 285px; height: auto;">
                    <polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                    <polyline points="${A.x},${A.y} ${D.x},${D.y} ${E.x},${E.y}" fill="none" stroke="#2563eb" stroke-width="2.1" stroke-linejoin="round"/>
                    <path d="M ${arcStart.x} ${arcStart.y} A ${arcR} ${arcR} 0 0 1 ${arcEnd.x} ${arcEnd.y}" fill="none" stroke="#d97706" stroke-width="1.5"/>
                    <circle cx="${D.x}" cy="${D.y}" r="3" fill="#2563eb"/>
                    <circle cx="${E.x}" cy="${E.y}" r="3" fill="#2563eb"/>
                    <text x="${A.x}" y="${(A.y - 10).toFixed(2)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                    <text x="${(B.x - 10).toFixed(2)}" y="${(B.y + 8).toFixed(2)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                    <text x="${(C.x + 10).toFixed(2)}" y="${(C.y + 8).toFixed(2)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                    <text x="${D.x}" y="${(D.y + 12).toFixed(2)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#1d4ed8">D</text>
                    <text x="${(E.x + 11).toFixed(2)}" y="${(E.y - 4).toFixed(2)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#1d4ed8">E</text>
                    <text x="${label60.x}" y="${label60.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#b45309">60°</text>
                </svg>
            </div>
        `;

        const simExplanation = `
            正三角形 ABC の1辺の長さは ${side} cm なので、AB = BC = AC = ${side} cm、∠B = ∠C = 60° である。<br>
            また、CD = BC − BD = ${side} − ${bd} = ${cd} cm となる。<br><br>
            直線 BC 上の点 D に ∠ADE = 60° が刺さっているため（カックン折れ線60°）、<br>
            ∠ADB + ∠EDC = 180° − 60° = 120° である。<br>
            また、△ABD の内角の和より ∠ADB + ∠BAD = 180° − 60° = 120° なので、<strong>∠BAD = ∠EDC</strong> となる。<br>
            よって、2組の角がそれぞれ等しいから <strong>△ABD ∽ △DCE</strong> である。<br><br>
            対応する辺の比より、AB : DC = BD : CE なので、<br>
            ${side} : ${cd} = ${bd} : CE<br>
            ${side} × CE = ${cd} × ${bd} &nbsp;⇒&nbsp; CE = <strong>${ceInfo.html} cm</strong>
        `;

        if (askMode === 0) {
            return {
                problem: `
                    <div>
                        1辺が ${side} cm の正三角形 ABC において、辺 BC 上に点 D、辺 AC 上に点 E を、∠ADE = 60° となるようにとった。<br>
                        BD = ${bd} cm のとき、線分 CE の長さを求めなさい。
                    </div>
                    ${svgHtml}
                `,
                answer: `${ceInfo.html} cm`,
                explanation: simExplanation
            };
        }

        if (askMode === 1) {
            return {
                problem: `
                    <div>
                        1辺が ${side} cm の正三角形 ABC において、辺 BC 上に点 D、辺 AC 上に点 E を、∠ADE = 60° となるようにとった。<br>
                        BD = ${bd} cm のとき、線分 AE の長さを求めなさい。
                    </div>
                    ${svgHtml}
                `,
                answer: `${aeInfo.html} cm`,
                explanation: `
                    ${simExplanation}<br><br>
                    したがって、線分 AE の長さは<br>
                    AE = AC − CE = ${side} − ${ceInfo.html} = <strong>${aeInfo.html} cm</strong>
                `
            };
        }

        return {
            problem: `
                <div>
                    1辺が ${side} cm の正三角形 ABC において、辺 BC 上に点 D、辺 AC 上に点 E を、∠ADE = 60° となるようにとった。<br>
                    BD = ${bd} cm のとき、次の長さを求めなさい。
                </div>
                ${svgHtml}
                <div style="margin-top: 4px;">
                    (1) 線分 CE の長さ<br>
                    (2) 線分 AE の長さ
                </div>
            `,
            answer: `(1) ${ceInfo.html} cm<br>(2) ${aeInfo.html} cm`,
            explanation: `
                <strong>(1)</strong><br>
                ${simExplanation}<br><br>
                <strong>(2)</strong><br>
                AC = ${side} cm なので、<br>
                AE = AC − CE = ${side} − ${ceInfo.html} = <strong>${aeInfo.html} cm</strong>
            `
        };
    }
},

        "相似を作る": {
            category: "平面図形",
            level: "公立",
            formula: "平行線内の対角線ではない中途半端な線分比を求める問題などで困った時は<strong>相似を作ろう</strong>。<br><br>" +
                     "① <strong>外に延長してチョウチョ型</strong>を作る<br>" +
                     "② <strong>内側に平行線を引いてピラミッド型 or チョウチョ型</strong>を作る<br><br>" +
                     "<strong>※相似を作るために補助線を引くこと！とりあえず引くのではなく、目的をもって引こう！</strong>",
            generateRandom: function() {
                function gcd(x, y) { return y === 0 ? x : gcd(y, x % y); }
                function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
                function simplifyPair(a, b) { const g = gcd(a, b); return [a / g, b / g]; }

                function getIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
                    const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
                    if (Math.abs(denom) < 1e-9) return { x: 0, y: 0 };
                    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / denom;
                    return { x: x1 + t * (x2 - x1), y: y1 + t * (y2 - y1) };
                }

                function distance(p1, p2) {
                    return Math.hypot(p1.x - p2.x, p1.y - p2.y);
                }

                const diag = Math.random() < 0.5 ? 'AC' : 'BD';
                const corner = Math.random() < 0.5 ? 0 : 1;
                
                let m1, n1, m2, n2, explPattern;
                let E, F, P, Q, ans1, ans2;
                let side1, side2, problemText, explanationText, problemSvg, explSvg;
                const A = { x: 60, y: 40 }, B = { x: 180, y: 40 }, C = { x: 210, y: 120 }, D = { x: 90, y: 120 };

                function calcDiagRatio(m_1, n_1, m_2, n_2) {
                    const num = m_1 * m_2;
                    const den = m_2 * (m_1 + n_1) + n_2 * m_1;
                    return simplifyPair(num, den);
                }

                for (let attempt = 0; attempt < 5; attempt++) {
                    [m1, n1] = simplifyPair(randInt(1, 4), randInt(1, 4));
                    [m2, n2] = simplifyPair(randInt(1, 4), randInt(1, 4));
                    explPattern = Math.random() < 0.5 ? 0 : 1;

                    if (diag === 'AC') {
                        if (corner === 0) {
                            const tE = m1 / (m1 + n1);
                            E = { x: A.x + tE * (D.x - A.x), y: A.y + tE * (D.y - A.y) };
                            const tF = m2 / (m2 + n2);
                            F = { x: A.x + tF * (B.x - A.x), y: A.y + tF * (B.y - A.y) };
                            P = getIntersect(E.x, E.y, F.x, F.y, A.x, A.y, C.x, C.y);
                            Q = getIntersect(E.x, E.y, F.x, F.y, C.x, C.y, B.x, B.y);
                        } else {
                            const tE = m1 / (m1 + n1);
                            E = { x: C.x + tE * (B.x - C.x), y: C.y + tE * (B.y - C.y) };
                            const tF = m2 / (m2 + n2);
                            F = { x: C.x + tF * (D.x - C.x), y: C.y + tF * (D.y - C.y) };
                            P = getIntersect(E.x, E.y, F.x, F.y, A.x, A.y, C.x, C.y);
                            Q = getIntersect(E.x, E.y, F.x, F.y, A.x, A.y, D.x, D.y);
                        }
                    } else {
                        if (corner === 0) {
                            const tE = m1 / (m1 + n1);
                            E = { x: B.x + tE * (A.x - B.x), y: B.y + tE * (A.y - B.y) };
                            const tF = m2 / (m2 + n2);
                            F = { x: B.x + tF * (C.x - B.x), y: B.y + tF * (C.y - B.y) };
                            P = getIntersect(E.x, E.y, F.x, F.y, B.x, B.y, D.x, D.y);
                            Q = getIntersect(E.x, E.y, F.x, F.y, A.x, A.y, D.x, D.y);
                        } else {
                            const tE = m1 / (m1 + n1);
                            E = { x: D.x + tE * (A.x - D.x), y: D.y + tE * (A.y - D.y) };
                            const tF = m2 / (m2 + n2);
                            F = { x: D.x + tF * (C.x - D.x), y: D.y + tF * (C.y - D.y) };
                            P = getIntersect(E.x, E.y, F.x, F.y, B.x, B.y, D.x, D.y);
                            Q = getIntersect(E.x, E.y, F.x, F.y, A.x, A.y, B.x, B.y);
                        }
                    }

                    const tooCloseToVertex = distance(Q, A) < 5 || distance(Q, B) < 5 || distance(Q, C) < 5 || distance(Q, D) < 5;
                    if (!tooCloseToVertex || attempt === 4) {
                        break;
                    }
                }

                // 共通の数値計算準備
                // 対辺の長さを 1（または (m1+n1)*m2）と基準化して整数比を作る
                const baseLen = (m1 + n1) * m2; // 平行四辺形の辺1・対辺の長さの基準値
                const seg1 = m1 * m2;            // 頂点からEまでの長さ (AE, CE, BE, DE)
                const extLen = n2 * m1;          // 延長してできた新しい線分の長さ (BQ, DQ)
                const totalOpp = baseLen + extLen; // 対辺＋延長部分の合計長さ (CQ, AQ)

                if (diag === 'AC') {
                    let extTarget;
                    if (corner === 0) {
                        side1 = "AD"; side2 = "AB";
                        [ans1, ans2] = calcDiagRatio(m1, n1, m2, n2);
                        extTarget = B;
                    } else {
                        side1 = "CB"; side2 = "CD";
                        const [rC, rA] = calcDiagRatio(m1, n1, m2, n2);
                        ans1 = rA; ans2 = rC;
                        extTarget = D;
                    }

                    problemText = "右の図の平行四辺形 \\(ABCD\\) において、点 \\(E\\) は辺 \\(" + side1 + "\\) を \\(" + m1 + ":" + n1 + "\\) に分ける点、点 \\(F\\) は辺 \\(" + side2 + "\\) を \\(" + m2 + ":" + n2 + "\\) に分ける点である。<br>" +
                                  "対角線 \\(AC\\) と線分 \\(EF\\) の交点を \\(P\\) とするとき、補助線を引いて相似を作り、比 \\(AP : PC\\) を最も簡単な整数の比で求めなさい。";

                    problemSvg = '<div style="text-align:center; margin: 8px 0;">' +
                                 '<svg viewBox="30 15 210 130" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:210px; height:130px; display:inline-block;">' +
                                 '<polygon points="60,40 180,40 210,120 90,120" fill="#eef2f7" stroke="#333" stroke-width="1.5"/>' +
                                 '<line x1="60" y1="40" x2="210" y2="120" stroke="#333" stroke-width="1.2" stroke-dasharray="3,3"/>' +
                                 '<line x1="' + E.x + '" y1="' + E.y + '" x2="' + F.x + '" y2="' + F.y + '" stroke="#2980b9" stroke-width="1.5"/>' +
                                 '<circle cx="' + E.x + '" cy="' + E.y + '" r="2.2" fill="#2980b9"/>' +
                                 '<circle cx="' + F.x + '" cy="' + F.y + '" r="2.2" fill="#2980b9"/>' +
                                 '<circle cx="' + P.x + '" cy="' + P.y + '" r="2.5" fill="#e74c3c"/>' +
                                 '<text x="48" y="36" font-size="10" font-weight="bold">A</text>' +
                                 '<text x="184" y="36" font-size="10" font-weight="bold">B</text>' +
                                 '<text x="214" y="128" font-size="10" font-weight="bold">C</text>' +
                                 '<text x="78" y="128" font-size="10" font-weight="bold">D</text>' +
                                 '<text x="' + (E.x + (corner === 0 ? -12 : 6)) + '" y="' + (E.y + 4) + '" font-size="10" font-weight="bold" fill="#2980b9">E</text>' +
                                 '<text x="' + (F.x - 3) + '" y="' + (F.y + (corner === 0 ? -6 : 12)) + '" font-size="10" font-weight="bold" fill="#2980b9">F</text>' +
                                 '<text x="' + (P.x + 4) + '" y="' + (P.y - 5) + '" font-size="10" font-weight="bold" fill="#e74c3c">P</text>' +
                                 '</svg></div>';

                    if (explPattern === 0) {
                        const tri1 = corner === 0 ? "\\triangle AEF \\backsim \\triangle BQF" : "\\triangle CEF \\backsim \\triangle DQF";
                        const ratioSides1 = corner === 0 ? "AF : BF = " + m2 + " : " + n2 : "CF : DF = " + m2 + " : " + n2;
                        const segE = corner === 0 ? "AE" : "CE";
                        const segQ = corner === 0 ? "BQ" : "DQ";
                        const oppSide = corner === 0 ? "BC" : "AD";
                        const totalSeg = corner === 0 ? "CQ" : "AQ";
                        const tri2 = corner === 0 ? "\\triangle APE \\backsim \\triangle CPQ" : "\\triangle CPE \\backsim \\triangle APQ";
                        const orderNote = corner === 0
                            ? "AE : CQ = " + seg1 + " : " + totalOpp + " = " + ans1 + " : " + ans2
                            : "AQ : CE = " + totalOpp + " : " + seg1 + " = " + ans1 + " : " + ans2;

                        explanationText = "【解説（外に延長してチョウチョ型）】<br>" +
                                          "1. <strong>補助線を引いてチョウチョ型を作る</strong>：<br>" +
                                          "　線分 \\(EF\\) を \\(F\\) の方に延長し、辺 \\(" + oppSide + "\\) の延長線との交点を \\(Q\\) とします。<br>" +
                                          "2. <strong>新しくできた線分 \\(" + segQ + "\\) の長さを求める</strong>：<br>" +
                                          "　チョウチョ型 <strong>\\(" + tri1 + "\\)</strong> に注目すると、辺 \\(" + side2 + "\\) の比より相似比は <strong>\\(" + ratioSides1 + "\\)</strong> です。<br>" +
                                          "　辺 \\(" + side1 + "\\)（= \\(" + oppSide + "\\)）全体の長さを \\(" + (m1 + n1) + "\\) とおくと、\\(" + segE + " = " + m1 + "\\) なので、<br>" +
                                          "　\\(" + segE + " : " + segQ + " = " + m2 + " : " + n2 + "\\) より、新しくできた線分 <strong>\\(" + segQ + " = " + m1 + " \\times \\frac{" + n2 + "}{" + m2 + "} = \\frac{" + extLen + "}{" + m2 + "}\\)</strong> となります。<br>" +
                                          "　（分母を払って \\(" + oppSide + " = " + baseLen + "\\)、\\(" + segE + " = " + seg1 + "\\) とすると、<strong>\\(" + segQ + " = " + extLen + "\\)</strong>、合わせて <strong>\\(" + totalSeg + " = " + baseLen + " + " + extLen + " = " + totalOpp + "\\)</strong> です）<br>" +
                                          "3. <strong>対角線の比を求める</strong>：<br>" +
                                          "　次に、もう一つのチョウチョ型 <strong>\\(" + tri2 + "\\)</strong> に注目すると、対応する辺の比より<br>" +
                                          "　\\(AP : PC = " + orderNote + "\\) となります。";

                        const minX = Math.min(20, Q.x - 15);
                        const maxX = Math.max(240, Q.x + 20);
                        const minY = Math.min(10, Q.y - 15);
                        const maxY = Math.max(140, Q.y + 20);

                        explSvg = '<div style="text-align:center; margin: 6px 0;">' +
                                  '<svg viewBox="' + minX + ' ' + minY + ' ' + (maxX - minX) + ' ' + (maxY - minY) + '" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:220px; height:140px; display:inline-block;">' +
                                  '<polygon points="60,40 180,40 210,120 90,120" fill="#f8fafc" stroke="#333" stroke-width="1.2"/>' +
                                  '<line x1="60" y1="40" x2="210" y2="120" stroke="#888" stroke-width="1.1" stroke-dasharray="3,2"/>' +
                                  '<line x1="' + E.x + '" y1="' + E.y + '" x2="' + F.x + '" y2="' + F.y + '" stroke="#2980b9" stroke-width="1.4"/>' +
                                  '<line x1="' + F.x + '" y1="' + F.y + '" x2="' + Q.x + '" y2="' + Q.y + '" stroke="#e74c3c" stroke-width="1.3" stroke-dasharray="3,2"/>' +
                                  '<line x1="' + extTarget.x + '" y1="' + extTarget.y + '" x2="' + Q.x + '" y2="' + Q.y + '" stroke="#e74c3c" stroke-width="1.3" stroke-dasharray="3,2"/>' +
                                  '<circle cx="' + Q.x + '" cy="' + Q.y + '" r="2.3" fill="#e74c3c"/>' +
                                  '<text x="48" y="36" font-size="9" font-weight="bold">A</text>' +
                                  '<text x="184" y="36" font-size="9" font-weight="bold">B</text>' +
                                  '<text x="214" y="128" font-size="9" font-weight="bold">C</text>' +
                                  '<text x="78" y="128" font-size="9" font-weight="bold">D</text>' +
                                  '<text x="' + (Q.x + 4) + '" y="' + (Q.y + 3) + '" font-size="9" font-weight="bold" fill="#e74c3c">Q</text>' +
                                  '</svg></div>';
                    } else {
                        const G = getIntersect(F.x, F.y, F.x + (D.x - A.x), F.y + (D.y - A.y), A.x, A.y, C.x, C.y);
                        const triPyr = corner === 0 ? "\\triangle AFG \\backsim \\triangle ABC" : "\\triangle CFG \\backsim \\triangle CDA";
                        const ratioPyr = corner === 0 ? "AF : AB = " + m2 + " : " + (m2 + n2) : "CF : CD = " + m2 + " : " + (m2 + n2);
                        const segE = corner === 0 ? "AE" : "CE";
                        const triBut = corner === 0 ? "\\triangle APE \\backsim \\triangle GPF" : "\\triangle CPE \\backsim \\triangle GPF";
                        const basePyrSide = corner === 0 ? "BC" : "AD";
                        const fgVal = m2 * (m1 + n1);
                        const aeVal = m1 * (m2 + n2);
                        const agVal = m2;
                        const gcVal = n2;
                        const innerPart = corner === 0 ? "AG" : "CG";
                        const outerPart = corner === 0 ? "GC" : "GA";
                        const pRatio = corner === 0
                            ? "AP : PG = " + aeVal + " : " + fgVal + " = " + ans1 + " : " + (n2 * m1)
                            : "CP : PG = " + aeVal + " : " + fgVal + " = " + ans2 + " : " + (n2 * m1);

                        explanationText = "【解説（内側に平行線を引く）】<br>" +
                                          "1. <strong>内側に平行線を引いてピラミッド型を作る</strong>：<br>" +
                                          "　点 \\(F\\) を通り、辺 \\(" + side1 + "\\) に平行な補助線を引き、対角線 \\(AC\\) との交点を \\(G\\) とします。<br>" +
                                          "2. <strong>新しくできた線分 \\(FG\\) と対角線の比を求める</strong>：<br>" +
                                          "　ピラミッド型 <strong>\\(" + triPyr + "\\)</strong> に注目すると、辺 \\(" + side2 + "\\) の比より相似比は <strong>\\(" + ratioPyr + "\\)</strong> です。<br>" +
                                          "　よって、対角線上の比は <strong>\\(" + innerPart + " : " + outerPart + " = " + agVal + " : " + gcVal + "\\)</strong> に分かれ、新しくできた線分 <strong>\\(FG\\)</strong> は辺 \\(" + basePyrSide + "\\) の \\(\\frac{" + m2 + "}{" + (m2 + n2) + "}\\) 倍になります。<br>" +
                                          "　平行四辺形の辺 \\(" + side1 + " = " + basePyrSide + "\\) の長さを \\(" + ((m1 + n1) * (m2 + n2)) + "\\) とおくと、\\(" + segE + " = " + aeVal + "\\)、<strong>\\(FG = " + fgVal + "\\)</strong> となります。<br>" +
                                          "3. <strong>チョウチョ型で最後の比を求める</strong>：<br>" +
                                          "　次に、内側のチョウチョ型 <strong>\\(" + triBut + "\\)</strong> に注目すると、相似比は <strong>\\(" + segE + " : FG = " + aeVal + " : " + fgVal + "\\)</strong> です。<br>" +
                                          "　これと \\(" + innerPart + " : " + outerPart + " = " + agVal + " : " + gcVal + "\\) を合わせることで、<strong>\\(AP : PC = " + ans1 + " : " + ans2 + "\\)</strong> と求められます。";

                        explSvg = '<div style="text-align:center; margin: 6px 0;">' +
                                  '<svg viewBox="30 15 210 130" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:210px; height:130px; display:inline-block;">' +
                                  '<polygon points="60,40 180,40 210,120 90,120" fill="#f8fafc" stroke="#333" stroke-width="1.2"/>' +
                                  '<line x1="60" y1="40" x2="210" y2="120" stroke="#888" stroke-width="1.1" stroke-dasharray="3,2"/>' +
                                  '<line x1="' + E.x + '" y1="' + E.y + '" x2="' + F.x + '" y2="' + F.y + '" stroke="#2980b9" stroke-width="1.4"/>' +
                                  '<line x1="' + F.x + '" y1="' + F.y + '" x2="' + G.x + '" y2="' + G.y + '" stroke="#e74c3c" stroke-width="1.4" stroke-dasharray="3,2"/>' +
                                  '<circle cx="' + G.x + '" cy="' + G.y + '" r="2.2" fill="#e74c3c"/>' +
                                  '<text x="48" y="36" font-size="9" font-weight="bold">A</text>' +
                                  '<text x="184" y="36" font-size="9" font-weight="bold">B</text>' +
                                  '<text x="214" y="128" font-size="9" font-weight="bold">C</text>' +
                                  '<text x="78" y="128" font-size="9" font-weight="bold">D</text>' +
                                  '<text x="' + (G.x + (corner === 0 ? -10 : 5)) + '" y="' + (G.y + 10) + '" font-size="9" font-weight="bold" fill="#e74c3c">G</text>' +
                                  '</svg></div>';
                    }

                } else {
                    let extTarget;
                    if (corner === 0) {
                        side1 = "BA"; side2 = "BC";
                        [ans1, ans2] = calcDiagRatio(m1, n1, m2, n2);
                        extTarget = D;
                    } else {
                        side1 = "DA"; side2 = "DC";
                        const [rD, rB] = calcDiagRatio(m1, n1, m2, n2);
                        ans1 = rB; ans2 = rD;
                        extTarget = B;
                    }

                    problemText = "右の図の平行四辺形 \\(ABCD\\) において、点 \\(E\\) は辺 \\(" + side1 + "\\) を \\(" + m1 + ":" + n1 + "\\) に分ける点、点 \\(F\\) は辺 \\(" + side2 + "\\) を \\(" + m2 + ":" + n2 + "\\) に分ける点である。<br>" +
                                  "対角線 \\(BD\\) と線分 \\(EF\\) の交点を \\(P\\) とするとき、補助線を引いて相似を作り、比 \\(BP : PD\\) を最も簡単な整数の比で求めなさい。";

                    problemSvg = '<div style="text-align:center; margin: 8px 0;">' +
                                 '<svg viewBox="30 15 210 130" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:210px; height:130px; display:inline-block;">' +
                                 '<polygon points="60,40 180,40 210,120 90,120" fill="#eef2f7" stroke="#333" stroke-width="1.5"/>' +
                                 '<line x1="180" y1="40" x2="90" y2="120" stroke="#333" stroke-width="1.2" stroke-dasharray="3,3"/>' +
                                 '<line x1="' + E.x + '" y1="' + E.y + '" x2="' + F.x + '" y2="' + F.y + '" stroke="#2980b9" stroke-width="1.5"/>' +
                                 '<circle cx="' + E.x + '" cy="' + E.y + '" r="2.2" fill="#2980b9"/>' +
                                 '<circle cx="' + F.x + '" cy="' + F.y + '" r="2.2" fill="#2980b9"/>' +
                                 '<circle cx="' + P.x + '" cy="' + P.y + '" r="2.5" fill="#e74c3c"/>' +
                                 '<text x="48" y="36" font-size="10" font-weight="bold">A</text>' +
                                 '<text x="184" y="36" font-size="10" font-weight="bold">B</text>' +
                                 '<text x="214" y="128" font-size="10" font-weight="bold">C</text>' +
                                 '<text x="78" y="128" font-size="10" font-weight="bold">D</text>' +
                                 '<text x="' + (E.x - 3) + '" y="' + (E.y + (corner === 0 ? -6 : 4)) + '" font-size="10" font-weight="bold" fill="#2980b9">E</text>' +
                                 '<text x="' + (F.x + 5) + '" y="' + (F.y + (corner === 0 ? 3 : 12)) + '" font-size="10" font-weight="bold" fill="#2980b9">F</text>' +
                                 '<text x="' + (P.x - 11) + '" y="' + (P.y + 10) + '" font-size="10" font-weight="bold" fill="#e74c3c">P</text>' +
                                 '</svg></div>';

                    if (explPattern === 0) {
                        const tri1 = corner === 0 ? "\\triangle BEF \\backsim \\triangle CQF" : "\\triangle DEF \\backsim \\triangle AQF";
                        // ※注意：BD対角線の場合、QはADの延長（corner=0）またはABの延長（corner=1）
                        const realTri1 = corner === 0 ? "\\triangle CEF \\backsim \\triangle DQF" : "\\triangle CEF \\backsim \\triangle BQF";
                        const ratioSides1 = corner === 0 ? "BF : CF = " + m2 + " : " + n2 : "DF : CF = " + m2 + " : " + n2;
                        const segE = corner === 0 ? "BE" : "DE";
                        const segQ = corner === 0 ? "DQ" : "BQ";
                        const oppSide = corner === 0 ? "AD" : "AB";
                        const totalSeg = corner === 0 ? "AQ" : "AQ";
                        const tri2 = corner === 0 ? "\\triangle BPE \\backsim \\triangle DPQ" : "\\triangle DPE \\backsim \\triangle BPQ";
                        const orderNote = corner === 0
                            ? "BE : DQ = " + seg1 + " : " + totalOpp + " = " + ans1 + " : " + ans2
                            : "BQ : DE = " + totalOpp + " : " + seg1 + " = " + ans1 + " : " + ans2;

                        explanationText = "【解説（外に延長してチョウチョ型）】<br>" +
                                          "1. <strong>補助線を引いてチョウチョ型を作る</strong>：<br>" +
                                          "　線分 \\(EF\\) を \\(F\\) の方に延長し、辺 \\(" + oppSide + "\\) の延長線との交点を \\(Q\\) とします。<br>" +
                                          "2. <strong>新しくできた線分 \\(" + segQ + "\\) の長さを求める</strong>：<br>" +
                                          "　チョウチョ型 <strong>\\(" + realTri1 + "\\)</strong> に注目すると、辺 \\(" + side2 + "\\) の比より相似比は <strong>\\(" + ratioSides1 + "\\)</strong> です。<br>" +
                                          "　辺 \\(" + side1 + "\\)（= \\(" + (corner === 0 ? "CD" : "BC") + "\\)）全体の長さを \\(" + (m1 + n1) + "\\) とおくと、\\(" + segE + " = " + m1 + "\\) なので、<br>" +
                                          "　\\(" + segE + " : " + segQ + " = " + m2 + " : " + n2 + "\\) より、新しくできた線分 <strong>\\(" + segQ + " = " + m1 + " \\times \\frac{" + n2 + "}{" + m2 + "} = \\frac{" + extLen + "}{" + m2 + "}\\)</strong> となります。<br>" +
                                          "　（分母を払って元の辺を \\(" + baseLen + "\\)、\\(" + segE + " = " + seg1 + "\\) とすると、<strong>\\(" + segQ + " = " + extLen + "\\)</strong>、合わせて <strong>\\(" + totalSeg + " = " + baseLen + " + " + extLen + " = " + totalOpp + "\\)</strong> です）<br>" +
                                          "3. <strong>対角線の比を求める</strong>：<br>" +
                                          "　次に、もう一つのチョウチョ型 <strong>\\(" + tri2 + "\\)</strong> に注目すると、対応する辺の比より<br>" +
                                          "　\\(BP : PD = " + orderNote + "\\) となります。";

                        const minX = Math.min(20, Q.x - 15);
                        const maxX = Math.max(240, Q.x + 20);
                        const minY = Math.min(10, Q.y - 15);
                        const maxY = Math.max(140, Q.y + 20);

                        explSvg = '<div style="text-align:center; margin: 6px 0;">' +
                                  '<svg viewBox="' + minX + ' ' + minY + ' ' + (maxX - minX) + ' ' + (maxY - minY) + '" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:220px; height:140px; display:inline-block;">' +
                                  '<polygon points="60,40 180,40 210,120 90,120" fill="#f8fafc" stroke="#333" stroke-width="1.2"/>' +
                                  '<line x1="180" y1="40" x2="90" y2="120" stroke="#888" stroke-width="1.1" stroke-dasharray="3,2"/>' +
                                  '<line x1="' + E.x + '" y1="' + E.y + '" x2="' + F.x + '" y2="' + F.y + '" stroke="#2980b9" stroke-width="1.4"/>' +
                                  '<line x1="' + F.x + '" y1="' + F.y + '" x2="' + Q.x + '" y2="' + Q.y + '" stroke="#e74c3c" stroke-width="1.3" stroke-dasharray="3,2"/>' +
                                  '<line x1="' + extTarget.x + '" y1="' + extTarget.y + '" x2="' + Q.x + '" y2="' + Q.y + '" stroke="#e74c3c" stroke-width="1.3" stroke-dasharray="3,2"/>' +
                                  '<circle cx="' + Q.x + '" cy="' + Q.y + '" r="2.3" fill="#e74c3c"/>' +
                                  '<text x="48" y="36" font-size="9" font-weight="bold">A</text>' +
                                  '<text x="184" y="36" font-size="9" font-weight="bold">B</text>' +
                                  '<text x="214" y="128" font-size="9" font-weight="bold">C</text>' +
                                  '<text x="78" y="128" font-size="9" font-weight="bold">D</text>' +
                                  '<text x="' + (Q.x + 4) + '" y="' + (Q.y + 3) + '" font-size="9" font-weight="bold" fill="#e74c3c">Q</text>' +
                                  '</svg></div>';
                    } else {
                        const G = getIntersect(F.x, F.y, F.x + (A.x - B.x), F.y + (A.y - B.y), B.x, B.y, D.x, D.y);
                        const triPyr = corner === 0 ? "\\triangle BFG \\backsim \\triangle BCD" : "\\triangle DFG \\backsim \\triangle DCB";
                        const ratioPyr = corner === 0 ? "BF : BC = " + m2 + " : " + (m2 + n2) : "DF : DC = " + m2 + " : " + (m2 + n2);
                        const segE = corner === 0 ? "BE" : "DE";
                        const triBut = corner === 0 ? "\\triangle BPE \\backsim \\triangle GPF" : "\\triangle DPE \\backsim \\triangle GPF";
                        const basePyrSide = corner === 0 ? "CD" : "BC";
                        const fgVal = m2 * (m1 + n1);
                        const aeVal = m1 * (m2 + n2);
                        const bgVal = m2;
                        const gdVal = n2;
                        const innerPart = corner === 0 ? "BG" : "DG";
                        const outerPart = corner === 0 ? "GD" : "GB";

                        explanationText = "【解説（内側に平行線を引く）】<br>" +
                                          "1. <strong>内側に平行線を引いてピラミッド型を作る</strong>：<br>" +
                                          "　点 \\(F\\) を通り、辺 \\(" + side1 + "\\) に平行な補助線を引き、対角線 \\(BD\\) との交点を \\(G\\) とします。<br>" +
                                          "2. <strong>新しくできた線分 \\(FG\\) と対角線の比を求める</strong>：<br>" +
                                          "　ピラミッド型 <strong>\\(" + triPyr + "\\)</strong> に注目すると、辺 \\(" + side2 + "\\) の比より相似比は <strong>\\(" + ratioPyr + "\\)</strong> です。<br>" +
                                          "　よって、対角線上の比は <strong>\\(" + innerPart + " : " + outerPart + " = " + bgVal + " : " + gdVal + "\\)</strong> に分かれ、新しくできた線分 <strong>\\(FG\\)</strong> は辺 \\(" + basePyrSide + "\\) の \\(\\frac{" + m2 + "}{" + (m2 + n2) + "}\\) 倍になります。<br>" +
                                          "　平行四辺形の辺 \\(" + side1 + " = " + basePyrSide + "\\) の長さを \\(" + ((m1 + n1) * (m2 + n2)) + "\\) とおくと、\\(" + segE + " = " + aeVal + "\\)、<strong>\\(FG = " + fgVal + "\\)</strong> となります。<br>" +
                                          "3. <strong>チョウチョ型で最後の比を求める</strong>：<br>" +
                                          "　次に、内側のチョウチョ型 <strong>\\(" + triBut + "\\)</strong> に注目すると、相似比は <strong>\\(" + segE + " : FG = " + aeVal + " : " + fgVal + "\\)</strong> です。<br>" +
                                          "　これと \\(" + innerPart + " : " + outerPart + " = " + bgVal + " : " + gdVal + "\\) を合わせることで、<strong>\\(BP : PD = " + ans1 + " : " + ans2 + "\\)</strong> と求められます。";

                        explSvg = '<div style="text-align:center; margin: 6px 0;">' +
                                  '<svg viewBox="30 15 210 130" style="background:#fff; border:1px solid #ddd; border-radius:4px; width:210px; height:130px; display:inline-block;">' +
                                  '<polygon points="60,40 180,40 210,120 90,120" fill="#f8fafc" stroke="#333" stroke-width="1.2"/>' +
                                  '<line x1="180" y1="40" x2="90" y2="120" stroke="#888" stroke-width="1.1" stroke-dasharray="3,2"/>' +
                                  '<line x1="' + E.x + '" y1="' + E.y + '" x2="' + F.x + '" y2="' + F.y + '" stroke="#2980b9" stroke-width="1.4"/>' +
                                  '<line x1="' + F.x + '" y1="' + F.y + '" x2="' + G.x + '" y2="' + G.y + '" stroke="#e74c3c" stroke-width="1.4" stroke-dasharray="3,2"/>' +
                                  '<circle cx="' + G.x + '" cy="' + G.y + '" r="2.2" fill="#e74c3c"/>' +
                                  '<text x="48" y="36" font-size="9" font-weight="bold">A</text>' +
                                  '<text x="184" y="36" font-size="9" font-weight="bold">B</text>' +
                                  '<text x="214" y="128" font-size="9" font-weight="bold">C</text>' +
                                  '<text x="78" y="128" font-size="9" font-weight="bold">D</text>' +
                                  '<text x="' + (G.x + 5) + '" y="' + (G.y + 4) + '" font-size="9" font-weight="bold" fill="#e74c3c">G</text>' +
                                  '</svg></div>';
                    }
                }

                return {
                    problem: problemText + "<br>" + problemSvg,
                    explanation: explanationText + "<br><br><strong>【補助線のイメージ】</strong>" + explSvg
                };
            }
        },
        "相似比の求め方": {
    level: "難関私立",
    formula: `
        <div>相似比は対応する辺の長さや比から求めることが多いが、それ以外にも求める方法がある。</div>
        <div style="margin-top: 6px;">
            ① <strong>対応する辺の長さや比</strong><br>
            ② <strong>周りの長さなど複数の辺の和の比</strong>（相似な図形では、対応する複数の辺の和の比も相似比と等しくなる）<br>
            ③ <strong>面積比の平方根</strong>（相似比が $m : n$ のとき、面積比は $m^2 : n^2$ となるため、面積比 $S_1 : S_2$ の正の平方根 $\\sqrt{S_1} : \\sqrt{S_2}$ が相似比になる）
        </div>
    `,
    selfCheck: [
        '角の二等分線と DE // BC の錯角から、△DBI と △ECI が二等辺三角形（BD = DI、CE = EI）になることを見抜けているか？',
        '折れ線折り返しによって、△ADE の周りの長さ（AD + DE + EA）が 2辺の和 AB + AC と等しくなることに気づけているか？',
        '対応する1辺ずつの長さが分からなくても、△ADE と △ABC の周りの長さの比から相似比を求めて DE の長さを計算できているか？'
    ],
    generateRandom: function () {
        const fracHtml = (num, den) =>
            `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

        const gcd = (x, y) => {
            x = Math.abs(x);
            y = Math.abs(y);
            while (y) {
                const t = y;
                y = x % y;
                x = t;
            }
            return x || 1;
        };

        const formatReducedFraction = (num, den) => {
            const g = gcd(num, den);
            const n = num / g;
            const d = den / g;
            if (d === 1) return `${n}`;
            return fracHtml(`${n}`, `${d}`);
        };

        // 不等辺三角形の3辺 (AB, AC, BC) の出題パターン
        const cases = [
            { ab: 7, ac: 8, bc: 9 },
            { ab: 6, ac: 8, bc: 7 },
            { ab: 8, ac: 10, bc: 9 },
            { ab: 9, ac: 11, bc: 10 },
            { ab: 7, ac: 9, bc: 8 },
            { ab: 10, ac: 12, bc: 11 }
        ];
        const { ab, ac, bc } = cases[Math.floor(Math.random() * cases.length)];

        const sumAbAc = ab + ac;
        const perimeterAbc = ab + ac + bc;
        const gRatio = gcd(sumAbAc, perimeterAbc);
        const simM = sumAbAc / gRatio;
        const simN = perimeterAbc / gRatio;
        const ratioStepStr = gRatio > 1
            ? `${sumAbAc} : ${perimeterAbc} = ${simM} : ${simN}`
            : `${sumAbAc} : ${perimeterAbc}`;

        const deNum = bc * simM;
        const deDen = simN;
        const deAnsHtml = formatReducedFraction(deNum, deDen);
        const deCalcHtml = `${bc} × ${fracHtml(`${simM}`, `${simN}`)} = <strong>${deAnsHtml}</strong>`;

        // 厳密SVG座標計算: B=(0,0), C=(bc,0), A=(axMath, ayMath)
        const cosB = (ab * ab + bc * bc - ac * ac) / (2 * ab * bc);
        const clampedCosB = Math.max(-0.9, Math.min(0.9, cosB));
        const sinB = Math.sqrt(Math.max(0.1, 1 - clampedCosB * clampedCosB));
        const axMath = ab * clampedCosB;
        const ayMath = ab * sinB;

        // 内心 I の座標（角B, 角Cの二等分線の交点）
        const ixMath = (bc * axMath + ac * 0 + ab * bc) / perimeterAbc;
        const iyMath = (bc * ayMath) / perimeterAbc;

        // DE // BC かつ I を通る線分と AB, AC の交点 D, E
        const tRatio = (ayMath - iyMath) / ayMath;
        const dxMath = axMath + (0 - axMath) * tRatio;
        const dyMath = iyMath;
        const exMath = axMath + (bc - axMath) * tRatio;
        const eyMath = iyMath;

        // 基準スケールでSVG座標へ変換
        const minMX = Math.min(0, axMath);
        const maxMX = Math.max(bc, axMath);
        const spanX = Math.max(1, maxMX - minMX);
        const spanY = Math.max(1, ayMath);
        const scale = Math.min(220 / spanX, 150 / spanY);

        const baseToSvg = (mx, my) => ({
            x: mx * scale,
            y: -my * scale
        });

        const rawA = baseToSvg(axMath, ayMath);
        const rawB = baseToSvg(0, 0);
        const rawC = baseToSvg(bc, 0);
        const rawI = baseToSvg(ixMath, iyMath);
        const rawD = baseToSvg(dxMath, dyMath);
        const rawE = baseToSvg(exMath, eyMath);

        // 三角形の重心を中心に 0°〜359°（1°単位）でランダム回転
        const rotDeg = Math.floor(Math.random() * 360);
        const rotRad = (rotDeg * Math.PI) / 180;
        const cosR = Math.cos(rotRad);
        const sinR = Math.sin(rotRad);
        const pivotX = (rawA.x + rawB.x + rawC.x) / 3;
        const pivotY = (rawA.y + rawB.y + rawC.y) / 3;

        const rotatePt = (pt) => {
            const dx = pt.x - pivotX;
            const dy = pt.y - pivotY;
            return {
                x: Number((pivotX + dx * cosR - dy * sinR).toFixed(2)),
                y: Number((pivotY + dx * sinR + dy * cosR).toFixed(2))
            };
        };

        const pA = rotatePt(rawA);
        const pB = rotatePt(rawB);
        const pC = rotatePt(rawC);
        const pI = rotatePt(rawI);
        const pD = rotatePt(rawD);
        const pE = rotatePt(rawE);

        // 平行マーク（DE と BC の中点に矢印記号）
        const drawParallelArrows = (p1, p2) => {
            const mx = (p1.x + p2.x) / 2;
            const my = (p1.y + p2.y) / 2;
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const len = Math.hypot(dx, dy) || 1;
            const ux = dx / len;
            const uy = dy / len;
            const nx = -uy;
            const ny = ux;
            const s = 4.2;
            const tipX = mx + ux * 2;
            const tipY = my + uy * 2;
            const p1x = (tipX - ux * s + nx * (s * 0.7)).toFixed(2);
            const p1y = (tipY - uy * s + ny * (s * 0.7)).toFixed(2);
            const p2x = (tipX - ux * s - nx * (s * 0.7)).toFixed(2);
            const p2y = (tipY - uy * s - ny * (s * 0.7)).toFixed(2);
            return `<polyline points="${p1x},${p1y} ${tipX.toFixed(2)},${tipY.toFixed(2)} ${p2x},${p2y}" fill="none" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
        };

        // 角の二等分線の等角マーク（・マーク / △マーク）
        const unitVec = (from, to) => {
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const l = Math.hypot(dx, dy) || 1;
            return { x: dx / l, y: dy / l };
        };

        const uBA = unitVec(pB, pA);
        const uBI = unitVec(pB, pI);
        const uBC = unitVec(pB, pC);
        const bMark1 = {
            x: (pB.x + (uBA.x + uBI.x) * 11).toFixed(2),
            y: (pB.y + (uBA.y + uBI.y) * 11).toFixed(2)
        };
        const bMark2 = {
            x: (pB.x + (uBI.x + uBC.x) * 11).toFixed(2),
            y: (pB.y + (uBI.y + uBC.y) * 11).toFixed(2)
        };

        const uCA = unitVec(pC, pA);
        const uCI = unitVec(pC, pI);
        const uCB = unitVec(pC, pB);
        const cMark1 = {
            x: pC.x + (uCA.x + uCI.x) * 11,
            y: pC.y + (uCA.y + uCI.y) * 11
        };
        const cMark2 = {
            x: pC.x + (uCI.x + uCB.x) * 11,
            y: pC.y + (uCI.y + uCB.y) * 11
        };
        const triMark = (pt) => {
            const r = 2.3;
            return `<polygon points="${pt.x.toFixed(2)},${(pt.y - r).toFixed(2)} ${(pt.x - r * 0.87).toFixed(2)},${(pt.y + r * 0.6).toFixed(2)} ${(pt.x + r * 0.87).toFixed(2)},${(pt.y + r * 0.6).toFixed(2)}" fill="none" stroke="#0f172a" stroke-width="1.1"/>`;
        };

        // ラベルを回転後の図形の外側方向へ配置（文字自体は回転させず正立表示）
        const offsetOutward = (pt, refCenter, dist) => {
            const dx = pt.x - refCenter.x;
            const dy = pt.y - refCenter.y;
            const l = Math.hypot(dx, dy) || 1;
            return {
                x: Number((pt.x + (dx / l) * dist).toFixed(2)),
                y: Number((pt.y + (dy / l) * dist).toFixed(2))
            };
        };

        // 点 I のラベルは線分 DE から離れる方向（BC側）へオフセット
        const midDE = { x: (pD.x + pE.x) / 2, y: (pD.y + pE.y) / 2 };
        const nDE = unitVec(midDE, pA);
        const lblA = offsetOutward(pA, { x: pivotX, y: pivotY }, 14);
        const lblB = offsetOutward(pB, { x: pivotX, y: pivotY }, 14);
        const lblC = offsetOutward(pC, { x: pivotX, y: pivotY }, 14);
        const lblD = offsetOutward(pD, { x: pivotX, y: pivotY }, 13);
        const lblE = offsetOutward(pE, { x: pivotX, y: pivotY }, 13);
        const lblI = {
            x: Number((pI.x - nDE.x * 13).toFixed(2)),
            y: Number((pI.y - nDE.y * 13).toFixed(2))
        };

        // 回転後の全要素・ラベルを含む viewBox を動的に算出
        const allPts = [pA, pB, pC, pD, pE, pI, lblA, lblB, lblC, lblD, lblE, lblI];
        let minVX = Infinity, maxVX = -Infinity, minVY = Infinity, maxVY = -Infinity;
        allPts.forEach(pt => {
            if (pt.x < minVX) minVX = pt.x;
            if (pt.x > maxVX) maxVX = pt.x;
            if (pt.y < minVY) minVY = pt.y;
            if (pt.y > maxVY) maxVY = pt.y;
        });
        const pad = 16;
        const viewBox = `${Math.floor(minVX - pad)} ${Math.floor(minVY - pad)} ${Math.ceil(maxVX - minVX + pad * 2)} ${Math.ceil(maxVY - minVY + pad * 2)}`;

        const svgHtml = `
            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="${viewBox}" style="width: 100%; max-width: 310px; height: auto;">
                    <!-- 不等辺三角形 ABC -->
                    <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" fill-opacity="0.75" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>

                    <!-- 線分 DE -->
                    <line x1="${pD.x}" y1="${pD.y}" x2="${pE.x}" y2="${pE.y}" stroke="#2563eb" stroke-width="2"/>

                    <!-- 角B, 角C の二等分線 BI, CI -->
                    <line x1="${pB.x}" y1="${pB.y}" x2="${pI.x}" y2="${pI.y}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>
                    <line x1="${pC.x}" y1="${pC.y}" x2="${pI.x}" y2="${pI.y}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>

                    <!-- 平行マーク -->
                    ${drawParallelArrows(pD, pE)}
                    ${drawParallelArrows(pB, pC)}

                    <!-- 等角マーク -->
                    <circle cx="${bMark1.x}" cy="${bMark1.y}" r="1.9" fill="#0f172a"/>
                    <circle cx="${bMark2.x}" cy="${bMark2.y}" r="1.9" fill="#0f172a"/>
                    ${triMark(cMark1)}
                    ${triMark(cMark2)}

                    <!-- 点 D, E, I -->
                    <circle cx="${pD.x}" cy="${pD.y}" r="2.8" fill="#2563eb"/>
                    <circle cx="${pE.x}" cy="${pE.y}" r="2.8" fill="#2563eb"/>
                    <circle cx="${pI.x}" cy="${pI.y}" r="3" fill="#dc2626"/>

                    <!-- 頂点・点ラベル（正立表示） -->
                    <text x="${lblA.x}" y="${lblA.y}" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                    <text x="${lblB.x}" y="${lblB.y}" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                    <text x="${lblC.x}" y="${lblC.y}" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                    <text x="${lblD.x}" y="${lblD.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">D</text>
                    <text x="${lblE.x}" y="${lblE.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">E</text>
                    <text x="${lblI.x}" y="${lblI.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">I</text>
                </svg>
            </div>
        `;

        return {
            problem: `
                <div>
                    不等辺三角形 $\\mathrm{ABC}$ がある。$\\angle\\mathrm{B}$、$\\angle\\mathrm{C}$ の二等分線の交点を $\\mathrm{I}$ とし、点 $\\mathrm{I}$ を通り辺 $\\mathrm{BC}$ に平行な直線と辺 $\\mathrm{AB}$、$\\mathrm{AC}$ との交点をそれぞれ $\\mathrm{D}$、$\\mathrm{E}$ とする。<br>
                    $\\mathrm{AB} = ${ab}$、$\\mathrm{AC} = ${ac}$、$\\mathrm{BC} = ${bc}$、$\\mathrm{DE} // \\mathrm{BC}$ のとき、$\\mathrm{DE}$ の長さを求めなさい。
                </div>
                ${svgHtml}
            `,
            answer: `DE = ${deAnsHtml}`,
            explanation: `
                <strong>1. 二等辺三角形を見つける</strong><br>
                $\\mathrm{BI}$ は $\\angle\\mathrm{B}$ の二等分線なので $\\angle\\mathrm{DBI} = \\angle\\mathrm{IBC}$。<br>
                また、$\\mathrm{DE} // \\mathrm{BC}$ より平行線の錯角は等しいので $\\angle\\mathrm{DIB} = \\angle\\mathrm{IBC}$。<br>
                よって $\\angle\\mathrm{DBI} = \\angle\\mathrm{DIB}$ となり、2つの底角が等しいので $\\triangle\\mathrm{DBI}$ は $\\mathrm{DB} = \\mathrm{DI}$ の<strong>二等辺三角形</strong>である。<br>
                同様に、$\\mathrm{CI}$ は $\\angle\\mathrm{C}$ の二等分線であり、錯角より $\\angle\\mathrm{ECI} = \\angle\\mathrm{ICB} = \\angle\\mathrm{EIC}$ となるため、$\\triangle\\mathrm{ECI}$ も $\\mathrm{EC} = \\mathrm{EI}$ の<strong>二等辺三角形</strong>である。<br><br>

                <strong>2. $\\triangle\\mathrm{ADE}$ の周りの長さを求める</strong><br>
                $\\mathrm{DI} = \\mathrm{DB}$、$\\mathrm{EI} = \\mathrm{EC}$ を利用すると、$\\triangle\\mathrm{ADE}$ の周りの長さは<br>
                $\\mathrm{AD} + \\mathrm{DE} + \\mathrm{EA} = \\mathrm{AD} + (\\mathrm{DI} + \\mathrm{EI}) + \\mathrm{EA} = (\\mathrm{AD} + \\mathrm{DB}) + (\\mathrm{AE} + \\mathrm{EC}) = \\mathrm{AB} + \\mathrm{AC}$<br>
                よって、$\\triangle\\mathrm{ADE}$ の周りの長さは ${ab} + ${ac} = <strong>${sumAbAc}</strong>。<br><br>

                <strong>3. 周りの長さの比から相似比を求めて DE を出す</strong><br>
                $\\triangle\\mathrm{ABC}$ の周りの長さは ${ab} + ${ac} + ${bc} = <strong>${perimeterAbc}</strong>。<br>
                $\\mathrm{DE} // \\mathrm{BC}$ より $\\triangle\\mathrm{ADE} \\sim \\triangle\\mathrm{ABC}$ であり、相似比は周りの長さの比と等しいので、<br>
                $\\triangle\\mathrm{ADE}$ と $\\triangle\\mathrm{ABC}$ の相似比は ${ratioStepStr}。<br>
                対応する辺の比 $\\mathrm{DE} : \\mathrm{BC} = ${simM} : ${simN}$ より、<br>
                DE = ${deCalcHtml}
            `
        };
    }
},

        "台形の内分線": {
            category: "平面図形",
            level: "公立",
            formula: "台形の内部に上底・下底に平行な線を引いて2つの台形に分ける時、その線分を台形の内分線という。<br><br>" +
                     '<div style="text-align:center; margin: 8px 0;">' +
                     '<svg viewBox="0 0 240 190" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:174px; display:inline-block;">' +
                     // 平行記号（矢印）
                     '<polyline points="116,52 121,55 116,58" fill="none" stroke="#64748b" stroke-width="1.2"/>' +
                     '<polyline points="116,89.5 121,92.5 116,95.5" fill="none" stroke="#2980b9" stroke-width="1.2"/>' +
                     '<polyline points="116,132 121,135 116,138" fill="none" stroke="#64748b" stroke-width="1.2"/>' +
                     // 台形ABCD
                     '<polygon points="80,55 160,55 195,135 45,135" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                     // 内分線EF
                     '<line x1="63.6" y1="92.5" x2="176.4" y2="92.5" stroke="#2980b9" stroke-width="1.6"/>' +
                     '<circle cx="63.6" cy="92.5" r="2.3" fill="#2980b9"/>' +
                     '<circle cx="176.4" cy="92.5" r="2.3" fill="#2980b9"/>' +
                     // 頂点・点のラベル
                     '<text x="68" y="51" font-size="11" font-weight="bold" fill="#1e293b">A</text>' +
                     '<text x="163" y="51" font-size="11" font-weight="bold" fill="#1e293b">D</text>' +
                     '<text x="33" y="143" font-size="11" font-weight="bold" fill="#1e293b">B</text>' +
                     '<text x="199" y="143" font-size="11" font-weight="bold" fill="#1e293b">C</text>' +
                     '<text x="50" y="96" font-size="11" font-weight="bold" fill="#2980b9">E</text>' +
                     '<text x="181" y="96" font-size="11" font-weight="bold" fill="#2980b9">F</text>' +
                     // 長さ a, b, x
                     '<text x="116" y="45" font-size="11" font-weight="bold" font-style="italic" fill="#1e293b">a</text>' +
                     '<text x="116" y="151" font-size="11" font-weight="bold" font-style="italic" fill="#1e293b">b</text>' +
                     '<text x="116" y="86" font-size="11" font-weight="bold" font-style="italic" fill="#2980b9">x</text>' +
                     // 比（左側のみ）
                     '<text x="53" y="76" font-size="11" font-weight="bold" fill="#e11d48">ⓜ</text>' +
                     '<text x="37" y="116" font-size="11" font-weight="bold" fill="#e11d48">ⓝ</text>' +
                     '</svg>' +
                     '</div>' +
                     "台形 \\(ABCD\\) の上底 \\(AD = a\\)、下底 \\(BC = b\\) とし、辺 \\(AB\\)、\\(CD\\) をそれぞれ \\(m : n\\) に分ける点を \\(E\\)、\\(F\\) とするとき、内分線の長さ \\(x\\) は次式で求められる。<br><br>" +
                     "\\(x = \\frac{an + bm}{m + n}\\)<br><br>" +
                     "<strong>※覚え方のコツ：</strong>「たすき掛け」の要領で、上底 \\(a\\) には反対側の比 \\(n\\) を、下底 \\(b\\) には反対側の比 \\(m\\) を掛け合わせて足し、比の合計 \\((m + n)\\) で割る！",
            generateRandom: function() {
                function gcd(x, y) { return y === 0 ? x : gcd(y, x % y); }
                function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
                function getCircled(n) {
                    const map = {1: '①', 2: '②', 3: '③', 4: '④', 5: '⑤'};
                    return map[n] || n;
                }

                const a = randInt(2, 5) * 2;
                const b = a + randInt(2, 4) * 2;
                const m = randInt(1, 3);
                const n = randInt(1, 3);
                const finalN = (m === n) ? n + 1 : n;

                const num = a * finalN + b * m;
                const den = m + finalN;
                const g = gcd(num, den);
                
                let ansText = "";
                if (den / g === 1) {
                    ansText = (num / g).toString();
                } else {
                    ansText = "\\frac{" + (num / g) + "}{" + (den / g) + "}";
                }

                const mCircled = getCircled(m);
                const nCircled = getCircled(finalN);

                const problemText = "右の図の台形 \\(ABCD\\) において、上底 \\(AD = " + a + "\\)、下底 \\(BC = " + b + "\\) である。<br>" +
                                    "辺 \\(AB\\) 上の点 \\(E\\)、辺 \\(CD\\) 上の点 \\(F\\) が \\(AE : EB = " + mCircled + " : " + nCircled + "\\) となるように引いた線分 \\(EF\\) の長さ \\(x\\) を求めなさい。";

                const maxBottomWidth = 140;
                const scale = maxBottomWidth / b;
                const widthAD = a * scale;
                const widthBC = b * scale;

                const yTop = 55;
                const yBottom = 135;
                const cx = 120;
                const cy = 95;

                const xA = cx - widthAD / 2;
                const xD = cx + widthAD / 2;
                const xB = cx - widthBC / 2;
                const xC = cx + widthBC / 2;

                const ratio = m / (m + finalN);
                const yE = yTop + ratio * (yBottom - yTop);
                const xE = xA + ratio * (xB - xA);
                const xF = xD + ratio * (xC - xD);

                const midAD_x = cx;
                const midAD_y = yTop;
                const midBC_x = cx;
                const midBC_y = yBottom;
                const midEF_x = (xE + xF) / 2;
                const midEF_y = yE;

                const xAE_mid = (xA + xE) / 2;
                const yAE_mid = (yTop + yE) / 2;
                const xEB_mid = (xE + xB) / 2;
                const yEB_mid = (yE + yBottom) / 2;

                const rotations = [0, 90, 180, 270];
                const rot = rotations[Math.floor(Math.random() * rotations.length)];

                function rotatePoint(px, py, angleDeg) {
                    const rad = angleDeg * Math.PI / 180;
                    const cos = Math.cos(rad);
                    const sin = Math.sin(rad);
                    const dx = px - cx;
                    const dy = py - cy;
                    return {
                        x: cx + dx * cos - dy * sin,
                        y: cy + dx * sin + dy * cos
                    };
                }

                const pA = rotatePoint(xA, yTop, rot);
                const pD = rotatePoint(xD, yTop, rot);
                const pB = rotatePoint(xB, yBottom, rot);
                const pC = rotatePoint(xC, yBottom, rot);
                const pE = rotatePoint(xE, yE, rot);
                const pF = rotatePoint(xF, yE, rot);

                const pMidAD = rotatePoint(midAD_x, midAD_y, rot);
                const pMidBC = rotatePoint(midBC_x, midBC_y, rot);
                const pMidEF = rotatePoint(midEF_x, midEF_y, rot);
                const pAE = rotatePoint(xAE_mid, yAE_mid, rot);
                const pEB = rotatePoint(xEB_mid, yEB_mid, rot);

                function getLabelPos(pt, dist = 12) {
                    const dx = pt.x - cx;
                    const dy = pt.y - cy;
                    const len = Math.hypot(dx, dy) || 1;
                    return {
                        x: pt.x + (dx / len) * dist,
                        y: pt.y + (dy / len) * dist
                    };
                }

                const labA = getLabelPos(pA, 11);
                const labD = getLabelPos(pD, 11);
                const labB = getLabelPos(pB, 11);
                const labC = getLabelPos(pC, 11);
                const labE = getLabelPos(pE, 11);
                const labF = getLabelPos(pF, 11);
                const labA_len = getLabelPos(pMidAD, 12);
                const labB_len = getLabelPos(pMidBC, 12);
                const labX_len = getLabelPos(pMidEF, 10);
                const labM = getLabelPos(pAE, 13);
                const labN = getLabelPos(pEB, 13);

                const problemSvg = '<div style="text-align:center; margin: 8px 0;">' +
                                   '<svg viewBox="0 0 240 190" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:174px; display:inline-block;">' +
                                   
                                   '<g transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')">' +
                                   '<polyline points="' + (midAD_x - 3) + ',' + (yTop - 3) + ' ' + (midAD_x + 2) + ',' + yTop + ' ' + (midAD_x - 3) + ',' + (yTop + 3) + '" fill="none" stroke="#64748b" stroke-width="1.2"/>' +
                                   '<polyline points="' + (midEF_x - 3) + ',' + (yE - 3) + ' ' + (midEF_x + 2) + ',' + yE + ' ' + (midEF_x - 3) + ',' + (yE + 3) + '" fill="none" stroke="#2980b9" stroke-width="1.2"/>' +
                                   '<polyline points="' + (midBC_x - 3) + ',' + (yBottom - 3) + ' ' + (midBC_x + 2) + ',' + yBottom + ' ' + (midBC_x - 3) + ',' + (yBottom + 3) + '" fill="none" stroke="#64748b" stroke-width="1.2"/>' +
                                   '<polygon points="' + xA + ',' + yTop + ' ' + xD + ',' + yTop + ' ' + xC + ',' + yBottom + ' ' + xB + ',' + yBottom + '" fill="#eef2f7" stroke="#334155" stroke-width="1.5"/>' +
                                   '<line x1="' + xE + '" y1="' + yE + '" x2="' + xF + '" y2="' + yE + '" stroke="#2980b9" stroke-width="1.6"/>' +
                                   '<circle cx="' + xE + '" cy="' + yE + '" r="2.3" fill="#2980b9"/>' +
                                   '<circle cx="' + xF + '" cy="' + yE + '" r="2.3" fill="#2980b9"/>' +
                                   '</g>' +

                                   '<text x="' + (labA.x - 4) + '" y="' + (labA.y + 3) + '" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                                   '<text x="' + (labD.x - 4) + '" y="' + (labD.y + 3) + '" font-size="10" font-weight="bold" fill="#1e293b">D</text>' +
                                   '<text x="' + (labB.x - 4) + '" y="' + (labB.y + 3) + '" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                                   '<text x="' + (labC.x - 4) + '" y="' + (labC.y + 3) + '" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                                   '<text x="' + (labE.x - 5) + '" y="' + (labE.y + 4) + '" font-size="10" font-weight="bold" fill="#2980b9">E</text>' +
                                   '<text x="' + (labF.x - 4) + '" y="' + (labF.y + 4) + '" font-size="10" font-weight="bold" fill="#2980b9">F</text>' +
                                   '<text x="' + (labA_len.x - 4) + '" y="' + (labA_len.y + 3) + '" font-size="10" font-weight="bold" fill="#1e293b">' + a + '</text>' +
                                   '<text x="' + (labB_len.x - 4) + '" y="' + (labB_len.y + 3) + '" font-size="10" font-weight="bold" fill="#1e293b">' + b + '</text>' +
                                   '<text x="' + (labX_len.x - 4) + '" y="' + (labX_len.y + 3) + '" font-size="10" font-weight="bold" font-style="italic" fill="#2980b9">x</text>' +
                                   '<text x="' + (labM.x - 5) + '" y="' + (labM.y + 4) + '" font-size="10" font-weight="bold" fill="#e11d48">' + mCircled + '</text>' +
                                   '<text x="' + (labN.x - 5) + '" y="' + (labN.y + 4) + '" font-size="10" font-weight="bold" fill="#e11d48">' + nCircled + '</text>' +
                                   '</svg></div>';

                const explanationText = "【解説】<br>" +
                                        "1. <strong>公式の利用</strong>：<br>" +
                                        "　台形の内分線の長さ \\(x\\) は、上底 \\(a\\) と下底 \\(b\\) に、反対側の比 \\(n\\)、\\(m\\) をたすき掛けにして足し、比の和 \\((m + n)\\) で割ることで求められます。<br>" +
                                        "2. <strong>代入して計算</strong>：<br>" +
                                        "　\\(x = \\frac{an + bm}{m + n}\\)<br>" +
                                        "　\\(x = \\frac{" + a + " \\times " + finalN + " + " + b + " \\times " + m + "}{" + m + " + " + finalN + "}\\)<br>" +
                                        "　\\(x = \\frac{" + (a * finalN) + " + " + (b * m) + "}{" + (m + finalN) + "}\\)<br>" +
                                        "　\\(x = \\frac{" + num + "}{" + den + "} = \\mathbf{" + ansText + "}\\)";

                return {
                    problem: problemText + "<br>" + problemSvg,
                    explanation: explanationText
                };
            }
        }, 
        "三角形内の垂線": {
            category: "平面図形",
            level: "難関私立",
            formula: "三角形の内部や辺上に複数の垂線が下ろされている問題では、<strong>頂点から下ろした全体の高さを \\(h\\) とおき、相似比や平行線と線分の比を利用してそれぞれの垂線の長さを \\(h\\) の式で表す</strong>ことが基本。<br><br>" +
                     "左側の辺の比（\\(AD:AB\\)）や右側の辺の比（\\(AE:AC\\)）を利用して、それぞれの垂線が全体の高さ \\(h\\) に対して何倍になっているかを求め、比や和から長さを算出しよう！",
            generateRandom: function() {
                function gcd(x, y) { return y === 0 ? x : gcd(y, x % y); }
                function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
                function simplifyPair(a, b) {
                    const g = gcd(a, b);
                    return [a / g, b / g];
                }

                let m, n, ab, p, q, ac, leftCoeffNum, rightCoeffNum, commonDenom;
                
                // 比の数値をランダムに生成し、それぞれ最も簡単な整数比に約分する
                while (true) {
                    let rawM = randInt(1, 5);
                    let rawN = randInt(1, 5);
                    [m, n] = simplifyPair(rawM, rawN);
                    // 1:1 のように左右同じ比になるのを防ぐ、または m===n を避ける
                    if (m === n) continue;
                    ab = m + n;

                    let rawP = randInt(1, 5);
                    let rawQ = randInt(1, 5);
                    [p, q] = simplifyPair(rawP, rawQ);
                    if (p === q) continue;
                    ac = p + q;

                    leftCoeffNum = m * ac;
                    rightCoeffNum = p * ab;
                    commonDenom = ab * ac;

                    // 最終的な係数が一致しない場合にループを抜ける
                    if (leftCoeffNum !== rightCoeffNum) break;
                }

                const g = gcd(leftCoeffNum, rightCoeffNum);
                const ratioL = leftCoeffNum / g;
                const ratioR = rightCoeffNum / g;

                const targetSum = leftCoeffNum + rightCoeffNum;
                const mult = randInt(1, 6);
                const totalSum = targetSum * mult;
                const hVal = commonDenom * mult;
                const dhVal = leftCoeffNum * mult;
                const eiVal = rightCoeffNum * mult;

                const problemText = "不等辺三角形 \\(ABC\\) において、辺 \\(AB\\) 上に点 \\(D\\)、辺 \\(AC\\) 上に点 \\(E\\) がある。<br>" +
                                    "点 \\(D\\)、\\(E\\) から底辺 \\(BC\\) にそれぞれ垂線を下ろしたときの足を \\(H\\)、\\(I\\) とする。<br>" +
                                    "\\(AD : DB = " + m + " : " + n + "\\)、\\(AE : EC = " + p + " : " + q + "\\) であり、\\(DH + EI = " + totalSum + "\\) のとき、線分 \\(DH\\) および \\(EI\\) の長さをそれぞれ求めなさい。";

                const xA = 120, yA = 25;
                const xB = 40, yB = 135;
                const xC = 200, yC = 135;

                const tD = m / ab;
                const xD = xB + tD * (xA - xB);
                const yD = yB + tD * (yA - yB);

                const tE = p / ac;
                const xE = xC + tE * (xA - xC);
                const yE = yC + tE * (yA - yC);

                const xH = xD;
                const yH = 135;

                const xI = xE;
                const yI = 135;

                const problemSvg = '<div style="text-align:center; margin: 8px 0;">' +
                                   '<svg viewBox="0 0 240 160" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:146px; display:inline-block;">' +
                                   '<polygon points="' + xA + ',' + yA + ' ' + xB + ',' + yB + ' ' + xC + ',' + yC + '" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                                   '<line x1="' + xD + '" y1="' + yD + '" x2="' + xH + '" y2="' + yH + '" stroke="#2980b9" stroke-width="1.5" stroke-dasharray="3,3"/>' +
                                   '<line x1="' + xE + '" y1="' + yE + '" x2="' + xI + '" y2="' + yI + '" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="3,3"/>' +
                                   '<rect x="' + (xH - 2) + '" y="' + (yH - 8) + '" width="8" height="8" fill="none" stroke="#334155" stroke-width="1"/>' +
                                   '<rect x="' + (xI - 6) + '" y="' + (yI - 8) + '" width="8" height="8" fill="none" stroke="#334155" stroke-width="1"/>' +
                                   '<text x="' + (xA - 4) + '" y="' + (yA - 8) + '" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                                   '<text x="' + (xB - 12) + '" y="' + (yB + 14) + '" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                                   '<text x="' + (xC + 6) + '" y="' + (yC + 14) + '" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                                   '<text x="' + (xD - 12) + '" y="' + (yD + 2) + '" font-size="10" font-weight="bold" fill="#2980b9">D</text>' +
                                   '<text x="' + (xE + 6) + '" y="' + (yE + 2) + '" font-size="10" font-weight="bold" fill="#e11d48">E</text>' +
                                   '<text x="' + (xH - 4) + '" y="' + (yH + 14) + '" font-size="10" font-weight="bold" fill="#2980b9">H</text>' +
                                   '<text x="' + (xI - 4) + '" y="' + (yI + 14) + '" font-size="10" font-weight="bold" fill="#e11d48">I</text>' +
                                   '</svg></div>';

                const explanationText = "【解説】<br>" +
                                        "1. <strong>全体の高さを基準にする</strong>：<br>" +
                                        "　頂点 \\(A\\) から底辺 \\(BC\\) に下ろした垂線の足を \\(P\\) とし、高さ \\(AP\\) を \\(h\\) とおく。<br>" +
                                        "2. <strong>左右の比からそれぞれの垂線の長さを表す</strong>：<br>" +
                                        "　\\(AD : AB = " + m + " : " + ab + "\\) より、\\(DH = \\frac{" + m + "}{" + ab + "}h\\)<br>" +
                                        "　\\(AE : AC = " + p + " : " + ac + "\\) より、\\(EI = \\frac{" + p + "}{" + ac + "}h\\)<br>" +
                                        "3. <strong>\\(DH : EI\\) の比を求めて最も簡単な整数比にする</strong>：<br>" +
                                        "　\\(DH : EI = \\frac{" + m + "}{" + ab + "} : \\frac{" + p + "}{" + ac + "} = " + leftCoeffNum + " : " + rightCoeffNum + "\\)<br>" +
                                        "　これを最も簡単な整数の比に直すと、\\(DH : EI = \\mathbf{" + ratioL + " : " + ratioR + "}\\) となる。<br>" +
                                        "4. <strong>文字でおいて方程式を立てて解く</strong>：<br>" +
                                        "　\\(DH = " + ratioL + "x\\)、\\(EI = " + ratioR + "x\\) とおく（\\(x\\) は比例定数）。<br>" +
                                        "　\\(DH + EI = " + totalSum + "\\) より、<br>" +
                                        "　\\(" + ratioL + "x + " + ratioR + "x = " + totalSum + "\\)<br>" +
                                        "　\\(" + (ratioL + ratioR) + "x = " + totalSum + "\\) 　\\(\\to\\)　\\(x = " + (totalSum / (ratioL + ratioR)) + "\\)<br>" +
                                        "5. <strong>答えの算出</strong>：<br>" +
                                        "　\\(DH = " + ratioL + " \\times " + (totalSum / (ratioL + ratioR)) + " = \\mathbf{" + dhVal + "}\\)<br>" +
                                        "　\\(EI = " + ratioR + " \\times " + (totalSum / (ratioL + ratioR)) + " = \\mathbf{" + eiVal + "}\\)";

                return {
                    problem: problemText + "<br>" + problemSvg,
                    explanation: explanationText
                };
            }
        },
        "角の二等分線と線分比": {
            category: "平面図形",
            level: "基礎",
            formula: "次の図形のとき、\\(AB : AC = BD : CD\\)<br>" +
                     "\\(AB : BD = AC : CD\\) が成立する。<br><br>" +
                     '<div style="text-align:center; margin: 8px 0;">' +
                     '<svg viewBox="0 0 240 155" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:142px; display:inline-block;">' +
                     '<polygon points="95,25 35,130 205,130" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                     '<line x1="95" y1="25" x2="110.3" y2="130" stroke="#2980b9" stroke-width="1.6"/>' +
                     '<circle cx="88.5" cy="48" r="2.2" fill="#2980b9"/>' +
                     '<circle cx="105" cy="46" r="2.2" fill="#2980b9"/>' +
                     '<text x="91" y="18" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                     '<text x="23" y="138" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                     '<text x="209" y="138" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                     '<text x="106" y="143" font-size="10" font-weight="bold" fill="#2980b9">D</text>' +
                     '</svg>' +
                     '</div>' +
                     "<strong>(証明)</strong><br>" +
                     "\\(AD // EC\\) となるように，点 \\(E\\) をとる。<br>" +
                     "\\(AD // EC\\) より 平行線の錯角が等しいので \\(\\angle DAC = \\angle ACE\\) …①<br>" +
                     "平行線の同位角が等しいので \\(\\angle BAD = \\angle AEC\\) …②<br>" +
                     "仮定より \\(\\angle BAD = \\angle CAD\\) …③<br>" +
                     "①②③より \\(\\angle ACE = \\angle AEC\\)<br>" +
                     "よって 2 角が等しいので \\(\\triangle ACE\\) は二等辺三角形…④<br>" +
                     "\\(AD // EC\\) より \\(BA : AE = BD : DC\\)<br>" +
                     "④より \\(AB : AC = BD : CD\\)<br><br>" +
                     '<div style="text-align:center; margin: 8px 0;">' +
                     '<svg viewBox="0 0 240 220" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:202px; display:inline-block;">' +
                     '<line x1="95" y1="110" x2="157.9" y2="11.5" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,3"/>' +
                     '<line x1="195" y1="195" x2="157.9" y2="11.5" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,3"/>' +
                     '<polyline points="99,150 103,154 105,149" fill="none" stroke="#2980b9" stroke-width="1.2"/>' +
                     '<polyline points="173,101 177,105 179,100" fill="none" stroke="#64748b" stroke-width="1.2"/>' +
                     '<polygon points="95,110 45,195 195,195" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                     '<line x1="95" y1="110" x2="109.4" y2="195" stroke="#2980b9" stroke-width="1.6"/>' +
                     '<circle cx="89" cy="132" r="2" fill="#2980b9"/>' +
                     '<circle cx="104" cy="130" r="2" fill="#2980b9"/>' +
                     '<circle cx="182" cy="176" r="2" fill="#e11d48"/>' +
                     '<circle cx="152" cy="31" r="2" fill="#e11d48"/>' +
                     '<text x="83" y="109" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                     '<text x="33" y="203" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                     '<text x="199" y="203" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                     '<text x="105" y="208" font-size="10" font-weight="bold" fill="#2980b9">D</text>' +
                     '<text x="162" y="16" font-size="10" font-weight="bold" fill="#64748b">E</text>' +
                     '</svg>' +
                     '</div>',
            generateRandom: function() {
                function gcd(x, y) { return y === 0 ? x : gcd(y, x % y); }
                function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

                let ab, ac, bdVal, cdVal, g;
                while (true) {
                    ab = randInt(4, 12);
                    ac = randInt(4, 12);
                    if (ab === ac) continue;
                    g = gcd(ab, ac);
                    if (g > 1) break;
                }

                const ratioB = ab / g;
                const ratioC = ac / g;
                const mult = randInt(1, 3);
                bdVal = ratioB * mult;
                cdVal = ratioC * mult;

                const unknownType = randInt(1, 3);
                let problemText = "";
                let ansText = "";
                let eqStep = "";

                if (unknownType === 1) {
                    problemText = "右の図の三角形 \\(ABC\\) において、線分 \\(AD\\) は \\(\\angle BAC\\) の二等分線である。<br>" +
                                  "\\(AB = " + ab + "\\)、\\(AC = " + ac + "\\)、\\(BD = " + bdVal + "\\) のとき、線分 \\(CD\\) の長さを求めなさい。";
                    ansText = cdVal.toString();
                    eqStep = "　\\(" + ab + " : " + ac + " = " + bdVal + " : CD\\)<br>" +
                             "　\\(" + ratioB + " : " + ratioC + " = " + bdVal + " : CD\\)<br>" +
                             "　\\(" + ratioB + " \\times CD = " + (ratioC * bdVal) + "\\)<br>" +
                             "　\\(CD = \\mathbf{" + ansText + "}\\)";
                } else if (unknownType === 2) {
                    problemText = "右の図の三角形 \\(ABC\\) において、線分 \\(AD\\) は \\(\\angle BAC\\) の二等分線である。<br>" +
                                  "\\(AB = " + ab + "\\)、\\(AC = " + ac + "\\)、\\(CD = " + cdVal + "\\) のとき、線分 \\(BD\\) の長さを求めなさい。";
                    ansText = bdVal.toString();
                    eqStep = "　\\(" + ab + " : " + ac + " = BD : " + cdVal + "\\)<br>" +
                             "　\\(" + ratioB + " : " + ratioC + " = BD : " + cdVal + "\\)<br>" +
                             "　\\(" + ratioC + " \\times BD = " + (ratioB * cdVal) + "\\)<br>" +
                             "　\\(BD = \\mathbf{" + ansText + "}\\)";
                } else {
                    problemText = "右の図の三角形 \\(ABC\\) において、線分 \\(AD\\) は \\(\\angle BAC\\) の二等分線である。<br>" +
                                  "\\(AB = " + ab + "\\)、\\(BD = " + bdVal + "\\)、\\(CD = " + cdVal + "\\) のとき、線分 \\(AC\\) の長さを求めなさい。";
                    ansText = ac.toString();
                    eqStep = "　\\(" + ab + " : AC = " + bdVal + " : " + cdVal + "\\)<br>" +
                             "　\\(" + ab + " : AC = " + ratioB + " : " + ratioC + "\\)<br>" +
                             "　\\(" + ratioB + " \\times AC = " + (ab * ratioC) + "\\)<br>" +
                             "　\\(AC = \\mathbf{" + ansText + "}\\)";
                }

                // --- 正確な幾何学的座標計算 ---
                const xB = 55, yB = 130;
                const xC = 185, yC = 130;
                const baseBC = xC - xB; // 130

                // 辺AB, ACのピクセルスケール係数
                const scale = 13;
                const lenAB = ab * scale;
                const lenAC = ac * scale;

                // 余弦定理より頂点Aの座標を算出
                const cosB = (Math.pow(lenAB, 2) + Math.pow(baseBC, 2) - Math.pow(lenAC, 2)) / (2 * lenAB * baseBC);
                const clampedCosB = Math.max(-0.99, Math.min(0.99, cosB));
                const angleB = Math.acos(clampedCosB);

                const xA = xB + lenAB * Math.cos(angleB);
                const yA = yB - lenAB * Math.sin(angleB);

                // 角の二等分線定理より点Dの位置を決定 (BD : CD = ab : ac)
                const t = ab / (ab + ac);
                const xD = xB + t * baseBC;
                const yD = 130;

                // 等角マーク位置の計算
                const lenAB_actual = Math.hypot(xA - xB, yA - yB);
                const lenAC_actual = Math.hypot(xA - xC, yA - yC);
                const lenAD = Math.hypot(xD - xA, yD - yA);

                const uABx = (xB - xA) / lenAB_actual, uABy = (yB - yA) / lenAB_actual;
                const uACx = (xC - xA) / lenAC_actual, uACy = (yC - yA) / lenAC_actual;
                const uADx = (xD - xA) / lenAD, uADy = (yD - yA) / lenAD;

                const mark1X = xA + ((uABx + uADx) / 2) * 20;
                const mark1Y = yA + ((uABy + uADy) / 2) * 20;
                const mark2X = xA + ((uACx + uADx) / 2) * 20;
                const mark2Y = yA + ((uACy + uADy) / 2) * 20;

                // 1°単位のランダム回転角度（0°〜359°）
                const rot = Math.floor(Math.random() * 360);
                const cx = 120, cy = 80;

                function rotatePoint(px, py, angleDeg) {
                    const rad = angleDeg * Math.PI / 180;
                    const cos = Math.cos(rad);
                    const sin = Math.sin(rad);
                    const dx = px - cx;
                    const dy = py - cy;
                    return {
                        x: cx + dx * cos - dy * sin,
                        y: cy + dx * sin + dy * cos
                    };
                }

                const pA = rotatePoint(xA, yA, rot);
                const pB = rotatePoint(xB, yB, rot);
                const pC = rotatePoint(xC, yC, rot);
                const pD = rotatePoint(xD, yD, rot);

                // 動的なビューボックス（viewBox）計算
                const pts = [pA, pB, pC, pD];
                const minX = Math.min(...pts.map(p => p.x));
                const maxX = Math.max(...pts.map(p => p.x));
                const minY = Math.min(...pts.map(p => p.y));
                const maxY = Math.max(...pts.map(p => p.y));

                const padding = 28;
                const vbX = minX - padding;
                const vbY = minY - padding;
                const vbW = (maxX - minX) + padding * 2;
                const vbH = (maxY - minY) + padding * 2;

                function getLabelPos(pt, dist = 14) {
                    const dx = pt.x - cx;
                    const dy = pt.y - cy;
                    const len = Math.hypot(dx, dy) || 1;
                    return {
                        x: pt.x + (dx / len) * dist,
                        y: pt.y + (dy / len) * dist
                    };
                }

                const labA = getLabelPos(pA, 14);
                const labB = getLabelPos(pB, 15);
                const labC = getLabelPos(pC, 15);
                const labD = getLabelPos(pD, 15);

                const problemSvg = '<div style="text-align:center; margin: 8px 0;">' +
                                   '<svg viewBox="' + vbX + ' ' + vbY + ' ' + vbW + ' ' + vbH + '" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:146px; display:inline-block;">' +
                                   '<g transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')">' +
                                   '<polygon points="' + xA + ',' + yA + ' ' + xB + ',' + yB + ' ' + xC + ',' + yC + '" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                                   '<line x1="' + xA + '" y1="' + yA + '" x2="' + xD + '" y2="' + yD + '" stroke="#2980b9" stroke-width="1.6"/>' +
                                   '<circle cx="' + mark1X + '" cy="' + mark1Y + '" r="2.1" fill="#2980b9"/>' +
                                   '<circle cx="' + mark2X + '" cy="' + mark2Y + '" r="2.1" fill="#2980b9"/>' +
                                   '</g>' +
                                   '<text x="' + labA.x + '" y="' + labA.y + '" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">A</text>' +
                                   '<text x="' + labB.x + '" y="' + labB.y + '" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">B</text>' +
                                   '<text x="' + labC.x + '" y="' + labC.y + '" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">C</text>' +
                                   '<text x="' + labD.x + '" y="' + labD.y + '" font-size="10" font-weight="bold" fill="#2980b9" text-anchor="middle" dominant-baseline="central">D</text>' +
                                   '</svg></div>';

                const explanationText = "【解説】<br>" +
                                        "1. <strong>角の二等分線と線分比の公式を使う</strong>：<br>" +
                                        "　三角形の角の二等分線の性質より、\\(AB : AC = BD : CD\\) が成り立ちます。<br>" +
                                        "2. <strong>値を代入して比例式を解く</strong>：<br>" +
                                        eqStep;

                return {
                    problem: problemText + "<br>" + problemSvg,
                    explanation: explanationText
                };
            }
        },
        "角の二等分線の長さ": {
            category: "平面図形",
            level: "難関私立",
            formula: "次の図形のとき、\\(AD = \\sqrt{AB \\times AC - BD \\times CD}\\) （\\(x = \\sqrt{ab - cd}\\)）が成立する。<br><br>" +
                     '<div style="text-align:center; margin: 8px 0;">' +
                     '<svg viewBox="0 0 240 155" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:142px; display:inline-block;">' +
                     '<polygon points="95,25 35,130 205,130" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                     '<line x1="95" y1="25" x2="110.3" y2="130" stroke="#2980b9" stroke-width="1.6"/>' +
                     '<circle cx="88.5" cy="48" r="2.2" fill="#2980b9"/>' +
                     '<circle cx="105" cy="46" r="2.2" fill="#2980b9"/>' +
                     '<text x="91" y="18" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                     '<text x="23" y="138" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                     '<text x="209" y="138" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                     '<text x="106" y="143" font-size="10" font-weight="bold" fill="#2980b9">D</text>' +
                     '</svg>' +
                     '</div>' +
                     "<strong>【導出・証明】</strong><br>" +
                     "円の知識を利用すると証明できる。導出法が問われる問題もある。<br>" +
                     "\\(\\triangle ABC\\) の外接円を書き，図のように \\(AD\\) を延長して，円との交点を \\(E\\) とする。<br>" +
                     "\\(\\triangle BAE \\sim \\triangle DAC\\) であるから， \\(a : x = (x+y) : b\\)<br>" +
                     "\\(\\to ab = x(x+y) \\to ab = x^2 + xy \\dots ①\\)<br>" +
                     "方べきの定理より \\(xy = cd \\dots ②\\)<br>" +
                     "②を①に代入<br>" +
                     "\\(\\to ab = x^2 + cd \\to x^2 = ab - cd\\) より， \\(x = \\sqrt{ab - cd}\\)<br><br>" +
                     '<div style="text-align:center; margin: 8px 0;">' +
                     '<svg viewBox="0 0 240 230" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:210px; display:inline-block;">' +
                     '<circle cx="120" cy="115" r="78" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/>' +
                     '<polygon points="95.9,40.8 51.1,151.6 188.9,151.6" fill="#f8fafc" stroke="none"/>' +
                     '<polygon points="95.9,40.8 51.1,151.6 120,193.0" fill="rgba(239, 68, 68, 0.16)" stroke="none"/>' +
                     '<polygon points="95.9,40.8 108.9,151.6 188.9,151.6" fill="rgba(41, 128, 185, 0.18)" stroke="none"/>' +
                     '<polygon points="95.9,40.8 51.1,151.6 188.9,151.6" fill="none" stroke="#334155" stroke-width="1.5"/>' +
                     '<line x1="95.9" y1="40.8" x2="120" y2="193.0" stroke="#2980b9" stroke-width="1.6"/>' +
                     '<line x1="51.1" y1="151.6" x2="120" y2="193.0" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="3,3"/>' +
                     '<line x1="188.9" y1="151.6" x2="120" y2="193.0" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,3"/>' +
                     '<circle cx="95.9" cy="40.8" r="2.2" fill="#1e293b"/>' +
                     '<circle cx="51.1" cy="151.6" r="2.2" fill="#1e293b"/>' +
                     '<circle cx="188.9" cy="151.6" r="2.2" fill="#1e293b"/>' +
                     '<circle cx="120" cy="193.0" r="2.4" fill="#e11d48"/>' +
                     '<circle cx="92" cy="64" r="2" fill="#2980b9"/>' +
                     '<circle cx="106" cy="61" r="2" fill="#2980b9"/>' +
                     '<text x="90" y="31" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                     '<text x="38" y="156" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                     '<text x="195" y="156" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                     '<text x="114" y="146" font-size="10" font-weight="bold" fill="#2980b9">D</text>' +
                     '<text x="117" y="206" font-size="10" font-weight="bold" fill="#e11d48">E</text>' +
                     '<text x="64" y="92" font-size="10" font-style="italic" font-weight="bold" fill="#334155">a</text>' +
                     '<text x="148" y="92" font-size="10" font-style="italic" font-weight="bold" fill="#334155">b</text>' +
                     '<text x="77" y="162" font-size="10" font-style="italic" font-weight="bold" fill="#334155">c</text>' +
                     '<text x="148" y="162" font-size="10" font-style="italic" font-weight="bold" fill="#334155">d</text>' +
                     '<text x="97" y="105" font-size="10" font-style="italic" font-weight="bold" fill="#2980b9">x</text>' +
                     '<text x="107" y="175" font-size="10" font-style="italic" font-weight="bold" fill="#2980b9">y</text>' +
                     '</svg></div>',
            generateRandom: function() {
                function gcd(x, y) { return y === 0 ? x : gcd(y, x % y); }
                function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

                // ルートの中を最も簡単な形にするヘルパー関数 (例: √48 -> 4√3)
                function simplifyRoot(n) {
                    if (Number.isInteger(Math.sqrt(n))) {
                        return Math.sqrt(n).toString();
                    }
                    let out = 1;
                    let inVal = n;
                    for (let i = 2; i * i <= inVal; i++) {
                        while (inVal % (i * i) === 0) {
                            out *= i;
                            inVal /= (i * i);
                        }
                    }
                    if (out === 1) {
                        return "\\sqrt{" + inVal + "}";
                    } else if (inVal === 1) {
                        return out.toString();
                    } else {
                        return out + "\\sqrt{" + inVal + "}";
                    }
                }

                let a, b, g, ratioB, ratioC, mult, bdVal, cdVal, bcVal;
                
                while (true) {
                    a = randInt(5, 10);
                    b = randInt(4, 9);
                    if (a === b) continue;

                    g = gcd(a, b);
                    ratioB = a / g;
                    ratioC = b / g;

                    mult = randInt(2, 4);
                    bdVal = ratioB * mult;
                    cdVal = ratioC * mult;
                    bcVal = bdVal + cdVal;

                    if (bcVal > Math.abs(a - b) + 1 && bcVal < (a + b) - 1) {
                        break;
                    }
                }

                const ab_val = a * b;
                const cd_val = bdVal * cdVal;
                const valInside = ab_val - cd_val;

                const targetType = randInt(0, 1);
                let q1Text = "";
                let q1Step = "";

                if (targetType === 0) {
                    q1Text = "(1) 線分 \\(BD\\) の長さを求めなさい。";
                    q1Step = "　\\(BD : CD = AB : AC = " + a + " : " + b + "\\)<br>" +
                             "　\\(BC = " + bcVal + "\\) より、\\(BD = " + bcVal + " \\times \\frac{" + a + "}{" + (a + b) + "} = \\mathbf{" + bdVal + "}\\)";
                } else {
                    q1Text = "(1) 線分 \\(CD\\) の長さを求めなさい。";
                    q1Step = "　\\(BD : CD = AB : AC = " + a + " : " + b + "\\)<br>" +
                             "　\\(BC = " + bcVal + "\\) より、\\(CD = " + bcVal + " \\times \\frac{" + b + "}{" + (a + b) + "} = \\mathbf{" + cdVal + "}\\)";
                }

                const ansAdStr = simplifyRoot(valInside);

                const problemText = "不等辺三角形 \\(ABC\\) において、\\(AB = " + a + "\\)、\\(AC = " + b + "\\)、\\(BC = " + bcVal + "\\) である。<br>" +
                                    "\\(\\angle BAC\\) の二等分線と \\(BC\\) との交点を \\(D\\) とする。<br>" +
                                    q1Text + "<br>" +
                                    "(2) 線分 \\(AD\\) の長さを求めなさい。";

                const baseBC = 140;
                const scale = baseBC / bcVal;
                const lenAB = a * scale;
                const lenAC = b * scale;

                const xB = 50, yB = 130;
                const xC = xB + baseBC, yC = 130;

                const cosB = (Math.pow(lenAB, 2) + Math.pow(baseBC, 2) - Math.pow(lenAC, 2)) / (2 * lenAB * baseBC);
                const clampedCosB = Math.max(-0.99, Math.min(0.99, cosB));
                const sinB = Math.sqrt(1 - clampedCosB * clampedCosB);

                const xA = xB + lenAB * clampedCosB;
                const yA = yB - lenAB * sinB;

                const t = a / (a + b);
                const xD = xB + t * baseBC;
                const yD = 130;

                const uABx = (xB - xA) / lenAB, uABy = (yB - yA) / lenAB;
                const uACx = (xC - xA) / lenAC, uACy = (yC - yA) / lenAC;
                const lenAD = Math.hypot(xD - xA, yD - yA);
                const uADx = (xD - xA) / lenAD, uADy = (yD - yA) / lenAD;

                const markDist = Math.min(20, lenAB * 0.25, lenAC * 0.25);

                const dir1x = uABx + uADx, dir1y = uABy + uADy;
                const norm1 = Math.hypot(dir1x, dir1y) || 1;
                const mark1X = xA + (dir1x / norm1) * markDist;
                const mark1Y = yA + (dir1y / norm1) * markDist;

                const dir2x = uACx + uADx, dir2y = uACy + uADy;
                const norm2 = Math.hypot(dir2x, dir2y) || 1;
                const mark2X = xA + (dir2x / norm2) * markDist;
                const mark2Y = yA + (dir2y / norm2) * markDist;

                const rot = Math.floor(Math.random() * 360);
                const cx = (xA + xB + xC) / 3;
                const cy = (yA + yB + yC) / 3;

                function rotatePoint(px, py, angleDeg) {
                    const rad = angleDeg * Math.PI / 180;
                    const cos = Math.cos(rad);
                    const sin = Math.sin(rad);
                    const dx = px - cx;
                    const dy = py - cy;
                    return {
                        x: cx + dx * cos - dy * sin,
                        y: cy + dx * sin + dy * cos
                    };
                }

                const pA = rotatePoint(xA, yA, rot);
                const pB = rotatePoint(xB, yB, rot);
                const pC = rotatePoint(xC, yC, rot);
                const pD = rotatePoint(xD, yD, rot);

                const pts = [pA, pB, pC, pD];
                const minX = Math.min(...pts.map(p => p.x));
                const maxX = Math.max(...pts.map(p => p.x));
                const minY = Math.min(...pts.map(p => p.y));
                const maxY = Math.max(...pts.map(p => p.y));

                const padding = 28;
                const vbX = minX - padding;
                const vbY = minY - padding;
                const vbW = (maxX - minX) + padding * 2;
                const vbH = (maxY - minY) + padding * 2;

                function getLabelPos(pt, dist = 14) {
                    const dx = pt.x - cx;
                    const dy = pt.y - cy;
                    const len = Math.hypot(dx, dy) || 1;
                    return {
                        x: pt.x + (dx / len) * dist,
                        y: pt.y + (dy / len) * dist
                    };
                }

                const normVec = rotatePoint(cx, cy + 1, rot);
                const outNx = normVec.x - cx;
                const outNy = normVec.y - cy;

                const labA = getLabelPos(pA, 14);
                const labB = getLabelPos(pB, 14);
                const labC = getLabelPos(pC, 14);
                const labD = { x: pD.x + outNx * 14, y: pD.y + outNy * 14 };

                const problemSvg = '<div style="text-align:center; margin: 8px 0;">' +
                                   '<svg viewBox="' + vbX + ' ' + vbY + ' ' + vbW + ' ' + vbH + '" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:146px; display:inline-block;">' +
                                   '<g transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')">' +
                                   '<polygon points="' + xA + ',' + yA + ' ' + xB + ',' + yB + ' ' + xC + ',' + yC + '" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                                   '<line x1="' + xA + '" y1="' + yA + '" x2="' + xD + '" y2="' + yD + '" stroke="#2980b9" stroke-width="1.6"/>' +
                                   '<circle cx="' + mark1X + '" cy="' + mark1Y + '" r="2.1" fill="#2980b9"/>' +
                                   '<circle cx="' + mark2X + '" cy="' + mark2Y + '" r="2.1" fill="#2980b9"/>' +
                                   '</g>' +
                                   '<text x="' + labA.x + '" y="' + labA.y + '" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">A</text>' +
                                   '<text x="' + labB.x + '" y="' + labB.y + '" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">B</text>' +
                                   '<text x="' + labC.x + '" y="' + labC.y + '" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">C</text>' +
                                   '<text x="' + labD.x + '" y="' + labD.y + '" font-size="10" font-weight="bold" fill="#2980b9" text-anchor="middle" dominant-baseline="central">D</text>' +
                                   '</svg></div>';

                // 解説の途中のルート表記も簡約に対応
                let midSqrtShow = "\\sqrt{" + valInside + "}";
                // もし簡約結果に \sqrt が含まれていて、かつ元の値と違うなら途中式にも反映可能
                // ここでは分かりやすく標準の計算式を表示

                const explanationText = "【解説】<br>" +
                                        "1. <strong>(1) の求め方（角の二等分線と線分比）</strong>：<br>" +
                                        q1Step + "<br>" +
                                        "2. <strong>(2) の求め方（角の二等分線の長さ公式）</strong>：<br>" +
                                        "　公式 \\(AD = \\sqrt{AB \\times AC - BD \\times CD}\\) に代入する。<br>" +
                                        "　\\(AD = \\sqrt{" + a + " \\times " + b + " - " + bdVal + " \\times " + cdVal + "}\\)<br>" +
                                        "　\\(= \\sqrt{" + ab_val + " - " + cd_val + "}\\)<br>" +
                                        "　\\(= \\mathbf{" + ansAdStr + "}\\)";

                return {
                    problem: problemText + "<br>" + problemSvg,
                    explanation: explanationText
                };
            }
        },
        "角の二等分線と線分比": {
            category: "平面図形",
            level: "基礎",
            formula: "次の図形のとき、\\(AB : AC = BD : CD\\)<br>" +
                     "\\(AB : BD = AC : CD\\) が成立する。<br><br>" +
                     '<div style="text-align:center; margin: 8px 0;">' +
                     '<svg viewBox="0 0 240 155" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:142px; display:inline-block;">' +
                     // 不等辺三角形ABC: A(95, 25), B(35, 130), C(205, 130)
                     '<polygon points="95,25 35,130 205,130" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                     // 角の二等分線 AD
                     '<line x1="95" y1="25" x2="110.3" y2="130" stroke="#2980b9" stroke-width="1.6"/>' +
                     // 等角マーク（黒丸）
                     '<circle cx="88.5" cy="48" r="2.2" fill="#2980b9"/>' +
                     '<circle cx="105" cy="46" r="2.2" fill="#2980b9"/>' +
                     // 頂点・点のラベル
                     '<text x="91" y="18" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                     '<text x="23" y="138" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                     '<text x="209" y="138" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                     '<text x="106" y="143" font-size="10" font-weight="bold" fill="#2980b9">D</text>' +
                     '</svg>' +
                     '</div>' +
                     "<strong>(証明)</strong><br>" +
                     "\\(AD // EC\\) となるように，点 \\(E\\) をとる。<br>" +
                     "\\(AD // EC\\) より 平行線の錯角が等しいので \\(\\angle DAC = \\angle ACE\\) …①<br>" +
                     "平行線の同位角が等しいので \\(\\angle BAD = \\angle AEC\\) …②<br>" +
                     "仮定より \\(\\angle BAD = \\angle CAD\\) …③<br>" +
                     "①②③より \\(\\angle ACE = \\angle AEC\\)<br>" +
                     "よって 2 角が等しいので \\(\\triangle ACE\\) は二等辺三角形…④<br>" +
                     "\\(AD // EC\\) より \\(BA : AE = BD : DC\\)<br>" +
                     "④より \\(AB : AC = BD : CD\\)<br><br>" +
                     '<div style="text-align:center; margin: 8px 0;">' +
                     '<svg viewBox="0 0 240 220" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:202px; display:inline-block;">' +
                     // 延長線（破線）
                     '<line x1="95" y1="110" x2="157.9" y2="11.5" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,3"/>' +
                     '<line x1="195" y1="195" x2="157.9" y2="11.5" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,3"/>' +
                     // 平行記号（矢印）
                     '<polyline points="99,150 103,154 105,149" fill="none" stroke="#2980b9" stroke-width="1.2"/>' +
                     '<polyline points="173,101 177,105 179,100" fill="none" stroke="#64748b" stroke-width="1.2"/>' +
                     // 三角形ABC
                     '<polygon points="95,110 45,195 195,195" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                     // 角の二等分線 AD
                     '<line x1="95" y1="110" x2="109.4" y2="195" stroke="#2980b9" stroke-width="1.6"/>' +
                     // 等角マーク
                     '<circle cx="89" cy="132" r="2" fill="#2980b9"/>' +
                     '<circle cx="104" cy="130" r="2" fill="#2980b9"/>' +
                     '<circle cx="182" cy="176" r="2" fill="#e11d48"/>' +
                     '<circle cx="152" cy="31" r="2" fill="#e11d48"/>' +
                     // 頂点・点のラベル
                     '<text x="83" y="109" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                     '<text x="33" y="203" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                     '<text x="199" y="203" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                     '<text x="105" y="208" font-size="10" font-weight="bold" fill="#2980b9">D</text>' +
                     '<text x="162" y="16" font-size="10" font-weight="bold" fill="#64748b">E</text>' +
                     '</svg>' +
                     '</div>',
            generateRandom: function() {
                function gcd(x, y) { return y === 0 ? x : gcd(y, x % y); }
                function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

                let ab, ac, bdVal, cdVal, g;
                while (true) {
                    ab = randInt(4, 12);
                    ac = randInt(4, 12);
                    if (ab === ac) continue;
                    g = gcd(ab, ac);
                    if (g > 1) break;
                }

                const ratioB = ab / g;
                const ratioC = ac / g;
                const mult = randInt(1, 3);
                bdVal = ratioB * mult;
                cdVal = ratioC * mult;

                const unknownType = randInt(1, 3);
                let problemText = "";
                let ansText = "";
                let eqStep = "";

                if (unknownType === 1) {
                    problemText = "右の図の三角形 \\(ABC\\) において、線分 \\(AD\\) は \\(\\angle BAC\\) の二等分線である。<br>" +
                                  "\\(AB = " + ab + "\\)、\\(AC = " + ac + "\\)、\\(BD = " + bdVal + "\\) のとき、線分 \\(CD\\) の長さを求めなさい。";
                    ansText = cdVal.toString();
                    eqStep = "　\\(" + ab + " : " + ac + " = " + bdVal + " : CD\\)<br>" +
                             "　\\(" + ratioB + " : " + ratioC + " = " + bdVal + " : CD\\)<br>" +
                             "　\\(" + ratioB + " \\times CD = " + (ratioC * bdVal) + "\\)<br>" +
                             "　\\(CD = \\mathbf{" + ansText + "}\\)";
                } else if (unknownType === 2) {
                    problemText = "右の図の三角形 \\(ABC\\) において、線分 \\(AD\\) は \\(\\angle BAC\\) の二等分線である。<br>" +
                                  "\\(AB = " + ab + "\\)、\\(AC = " + ac + "\\)、\\(CD = " + cdVal + "\\) のとき、線分 \\(BD\\) の長さを求めなさい。";
                    ansText = bdVal.toString();
                    eqStep = "　\\(" + ab + " : " + ac + " = BD : " + cdVal + "\\)<br>" +
                             "　\\(" + ratioB + " : " + ratioC + " = BD : " + cdVal + "\\)<br>" +
                             "　\\(" + ratioC + " \\times BD = " + (ratioB * cdVal) + "\\)<br>" +
                             "　\\(BD = \\mathbf{" + ansText + "}\\)";
                } else {
                    problemText = "右の図の三角形 \\(ABC\\) において、線分 \\(AD\\) は \\(\\angle BAC\\) の二等分線である。<br>" +
                                  "\\(AB = " + ab + "\\)、\\(BD = " + bdVal + "\\)、\\(CD = " + cdVal + "\\) のとき、線分 \\(AC\\) の長さを求めなさい。";
                    ansText = ac.toString();
                    eqStep = "　\\(" + ab + " : AC = " + bdVal + " : " + cdVal + "\\)<br>" +
                             "　\\(" + ab + " : AC = " + ratioB + " : " + ratioC + "\\)<br>" +
                             "　\\(" + ratioB + " \\times AC = " + (ab * ratioC) + "\\)<br>" +
                             "　\\(AC = \\mathbf{" + ansText + "}\\)";
                }

                const xB = 40, yB = 135;
                const xC = 200, yC = 135;
                const xA = (ab < ac) ? 95 : 145;
                const yA = 25;

                const lenAB = Math.hypot(xA - xB, yA - yB);
                const lenAC = Math.hypot(xA - xC, yA - yC);
                const t = lenAB / (lenAB + lenAC);
                const xD = xB + t * (xC - xB);
                const yD = 135;

                const uABx = (xB - xA) / lenAB, uABy = (yB - yA) / lenAB;
                const uACx = (xC - xA) / lenAC, uACy = (yC - yA) / lenAC;
                const lenAD = Math.hypot(xD - xA, yD - yA);
                const uADx = (xD - xA) / lenAD, uADy = (yD - yA) / lenAD;

                const mark1X = xA + ((uABx + uADx) / 2) * 24;
                const mark1Y = yA + ((uABy + uADy) / 2) * 24;
                const mark2X = xA + ((uACx + uADx) / 2) * 24;
                const mark2Y = yA + ((uACy + uADy) / 2) * 24;

                // 1°単位のランダム回転角度（0°〜359°）
                const rot = Math.floor(Math.random() * 360);
                const cx = 120, cy = 80;

                function rotatePoint(px, py, angleDeg) {
                    const rad = angleDeg * Math.PI / 180;
                    const cos = Math.cos(rad);
                    const sin = Math.sin(rad);
                    const dx = px - cx;
                    const dy = py - cy;
                    return {
                        x: cx + dx * cos - dy * sin,
                        y: cy + dx * sin + dy * cos
                    };
                }

                const pA = rotatePoint(xA, yA, rot);
                const pB = rotatePoint(xB, yB, rot);
                const pC = rotatePoint(xC, yC, rot);
                const pD = rotatePoint(xD, yD, rot);

                // 動的なビューボックス（viewBox）計算：全頂点の最小・最大座標からパディングを付与
                const pts = [pA, pB, pC, pD];
                const minX = Math.min(...pts.map(p => p.x));
                const maxX = Math.max(...pts.map(p => p.x));
                const minY = Math.min(...pts.map(p => p.y));
                const maxY = Math.max(...pts.map(p => p.y));

                const padding = 28;
                const vbX = minX - padding;
                const vbY = minY - padding;
                const vbW = (maxX - minX) + padding * 2;
                const vbH = (maxY - minY) + padding * 2;

                function getLabelPos(pt, dist = 14) {
                    const dx = pt.x - cx;
                    const dy = pt.y - cy;
                    const len = Math.hypot(dx, dy) || 1;
                    return {
                        x: pt.x + (dx / len) * dist,
                        y: pt.y + (dy / len) * dist
                    };
                }

                const labA = getLabelPos(pA, 14);
                const labB = getLabelPos(pB, 15);
                const labC = getLabelPos(pC, 15);
                const labD = getLabelPos(pD, 15);

                const problemSvg = '<div style="text-align:center; margin: 8px 0;">' +
                                   '<svg viewBox="' + vbX + ' ' + vbY + ' ' + vbW + ' ' + vbH + '" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:146px; display:inline-block;">' +
                                   // 図形グループ（1°単位のランダム回転）
                                   '<g transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')">' +
                                   '<polygon points="' + xA + ',' + yA + ' ' + xB + ',' + yB + ' ' + xC + ',' + yC + '" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                                   '<line x1="' + xA + '" y1="' + yA + '" x2="' + xD + '" y2="' + yD + '" stroke="#2980b9" stroke-width="1.6"/>' +
                                   '<circle cx="' + mark1X + '" cy="' + mark1Y + '" r="2.1" fill="#2980b9"/>' +
                                   '<circle cx="' + mark2X + '" cy="' + mark2Y + '" r="2.1" fill="#2980b9"/>' +
                                   '</g>' +
                                   // ラベルグループ（常に正立）
                                   '<text x="' + labA.x + '" y="' + labA.y + '" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">A</text>' +
                                   '<text x="' + labB.x + '" y="' + labB.y + '" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">B</text>' +
                                   '<text x="' + labC.x + '" y="' + labC.y + '" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">C</text>' +
                                   '<text x="' + labD.x + '" y="' + labD.y + '" font-size="10" font-weight="bold" fill="#2980b9" text-anchor="middle" dominant-baseline="central">D</text>' +
                                   '</svg></div>';

                const explanationText = "【解説】<br>" +
                                        "1. <strong>角の二等分線と線分比の公式を使う</strong>：<br>" +
                                        "　三角形の角の二等分線の性質より、\\(AB : AC = BD : CD\\) が成り立ちます。<br>" +
                                        "2. <strong>値を代入して比例式を解く</strong>：<br>" +
                                        eqStep;

                return {
                    problem: problemText + "<br>" + problemSvg,
                    explanation: explanationText
                };
            }
        },
        "角の二等分線と平行線": {
            category: "平面図形",
            level: "公立",
            formula: "角の二等分線が平行線に出会うと<strong>二等辺三角形</strong>ができる。<br>" +
                     "これを利用して、折り返し図形の角度・長さや、台形における線分比を求めることができる。<br><br>" +
                     "<strong>【基本性質の証明】</strong><br>" +
                     "平行な2直線 \\(m\\) と \\(n\\) がある。\\(m\\) と \\(n\\) のそれぞれに点 \\(A\\) と点 \\(B\\) をとる。<br>" +
                     "\\(\\angle B\\) の二等分線と \\(m\\) の交点を \\(D\\) とする。<br>" +
                     "仮定（角の二等分線）より、\\(\\angle ABD = \\angle CBD\\) …①<br>" +
                     "\\(m // n\\) より、平行線の錯角は等しいので \\(\\angle ADB = \\angle CBD\\) …②<br>" +
                     "①、②より、\\(\\angle ABD = \\angle ADB\\) となり、\\(\\triangle ABD\\) は二等辺三角形である。<br><br>" +
                     '<div style="text-align:center; margin: 8px 0;">' +
                     '<svg viewBox="0 0 240 155" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:142px; display:inline-block;">' +
                     '<polygon points="85,40 45,120 174.4,40" fill="rgba(41, 128, 185, 0.14)" stroke="none"/>' +
                     '<line x1="20" y1="40" x2="215" y2="40" stroke="#334155" stroke-width="1.5"/>' +
                     '<line x1="20" y1="120" x2="215" y2="120" stroke="#334155" stroke-width="1.5"/>' +
                     '<polyline points="200,36 205,40 200,44" fill="none" stroke="#334155" stroke-width="1.3"/>' +
                     '<polyline points="200,116 205,120 200,124" fill="none" stroke="#334155" stroke-width="1.3"/>' +
                     '<line x1="85" y1="40" x2="45" y2="120" stroke="#334155" stroke-width="1.5"/>' +
                     '<line x1="45" y1="120" x2="174.4" y2="40" stroke="#2980b9" stroke-width="1.7"/>' +
                     '<line x1="61" y1="78" x2="69" y2="82" stroke="#e11d48" stroke-width="1.5"/>' +
                     '<line x1="130" y1="36" x2="130" y2="44" stroke="#e11d48" stroke-width="1.5"/>' +
                     '<circle cx="62" cy="99" r="2.1" fill="#2980b9"/>' +
                     '<circle cx="71" cy="112" r="2.1" fill="#2980b9"/>' +
                     '<circle cx="147" cy="48" r="2.1" fill="#e11d48"/>' +
                     '<text x="12" y="43" font-size="10" font-style="italic" font-weight="bold" fill="#334155">m</text>' +
                     '<text x="12" y="123" font-size="10" font-style="italic" font-weight="bold" fill="#334155">n</text>' +
                     '<text x="81" y="31" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                     '<text x="38" y="133" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                     '<text x="180" y="133" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                     '<text x="171" y="31" font-size="10" font-weight="bold" fill="#2980b9">D</text>' +
                     '</svg>' +
                     '</div>',
            generateRandom: function() {
                function gcd(x, y) { return y === 0 ? x : gcd(y, x % y); }
                function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

                const qType = randInt(0, 2);
                let problemText = "";
                let explanationText = "";
                let problemSvg = "";

                if (qType === 0) {
                    // --- パターン0: 平行線と角の二等分線 ---
                    const subType = randInt(0, 1);
                    const abLenVal = randInt(5, 12);
                    const angleB_deg = randInt(25, 38) * 2;
                    const halfB_deg = angleB_deg / 2;
                    const angleA_ans = 180 - angleB_deg;

                    if (subType === 0) {
                        problemText = "右図のように、平行な2直線 \\(m, n\\) があり、それぞれの上に点 \\(A, B\\) をとる。<br>" +
                                      "\\(\\angle ABC\\) の二等分線と直線 \\(m\\) との交点を \\(D\\) とする。<br>" +
                                      "\\(AB = " + abLenVal + "\\text{ cm}\\) のとき、線分 \\(AD\\) の長さを求めなさい。";
                        explanationText = "【解説】<br>" +
                                          "1. <strong>二等辺三角形を見つける</strong>：<br>" +
                                          "　平行線の錯角と角の二等分線の性質より \\(\\angle ABD = \\angle ADB\\) となるため、\\(\\triangle ABD\\) は \\(AB = AD\\) の二等辺三角形である。<br>" +
                                          "2. <strong>長さを求める</strong>：<br>" +
                                          "　\\(AD = AB = \\mathbf{" + abLenVal + "\\text{ cm}}\\)";
                    } else {
                        problemText = "右図のように、平行な2直線 \\(m, n\\) があり、それぞれの上に点 \\(A, B\\) をとる。<br>" +
                                      "\\(\\angle ABC\\) の二等分線と直線 \\(m\\) との交点を \\(D\\) とする。<br>" +
                                      "\\(\\angle ADB = " + halfB_deg + "^\\circ\\) のとき、\\(\\angle BAD\\) の大きさを求めなさい。";
                        explanationText = "【解説】<br>" +
                                          "1. <strong>二等辺三角形の底角</strong>：<br>" +
                                          "　\\(\\triangle ABD\\) は二等辺三角形なので、\\(\\angle ABD = \\angle ADB = " + halfB_deg + "^\\circ\\)<br>" +
                                          "2. <strong>内角の和から求める</strong>：<br>" +
                                          "　\\(\\angle BAD = 180^\\circ - (" + halfB_deg + "^\\circ + " + halfB_deg + "^\\circ) = \\mathbf{" + angleA_ans + "^\\circ}\\)";
                    }

                    const h = 76, yTop = 42, yBot = yTop + h;
                    const angleB_rad = angleB_deg * Math.PI / 180;
                    const xB = 50, yB = yBot;
                    const lenAB = h / Math.sin(angleB_rad);
                    const xA = xB + lenAB * Math.cos(angleB_rad);
                    const xD = xA + lenAB;
                    const lineLeft = Math.min(xB, xA) - 25;
                    const lineRight = Math.max(xD + 30, xB + 140);

                    const mark1X = xB + 22 * Math.cos(angleB_rad * 0.75);
                    const mark1Y = yB - 22 * Math.sin(angleB_rad * 0.75);
                    const mark2X = xB + 22 * Math.cos(angleB_rad * 0.25);
                    const mark2Y = yB - 22 * Math.sin(angleB_rad * 0.25);

                    const rot = Math.floor(Math.random() * 360);
                    const cx = (lineLeft + lineRight) / 2, cy = (yTop + yBot) / 2;

                    function rotPt(px, py) {
                        const rad = rot * Math.PI / 180;
                        const dx = px - cx, dy = py - cy;
                        return { x: cx + dx * Math.cos(rad) - dy * Math.sin(rad), y: cy + dx * Math.sin(rad) + dy * Math.cos(rad) };
                    }

                    const pA = rotPt(xA, yTop), pB = rotPt(xB, yBot), pD = rotPt(xD, yTop), pC = rotPt(lineRight - 15, yBot);
                    const pM = rotPt(lineLeft - 8, yTop), pN = rotPt(lineLeft - 8, yBot);
                    const pts = [pA, pB, pD, pC, pM, pN];
                    const minX = Math.min(...pts.map(p => p.x)), maxX = Math.max(...pts.map(p => p.x));
                    const minY = Math.min(...pts.map(p => p.y)), maxY = Math.max(...pts.map(p => p.y));
                    const vbX = minX - 35, vbY = minY - 35, vbW = (maxX - minX) + 70, vbH = (maxY - minY) + 70;

                    const up = rotPt(cx, cy - 1), down = rotPt(cx, cy + 1);
                    const labA = { x: pA.x + (up.x - cx) * 13, y: pA.y + (up.y - cy) * 13 };
                    const labD = { x: pD.x + (up.x - cx) * 13, y: pD.y + (up.y - cy) * 13 };
                    const labB = { x: pB.x + (down.x - cx) * 13, y: pB.y + (down.y - cy) * 13 };
                    const labC = { x: pC.x + (down.x - cx) * 13, y: pC.y + (down.y - cy) * 13 };

                    problemSvg = '<div style="text-align:center; margin: 8px 0;"><svg viewBox="' + vbX + ' ' + vbY + ' ' + vbW + ' ' + vbH + '" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:150px; display:inline-block;">' +
                                 '<g transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')">' +
                                 '<line x1="' + lineLeft + '" y1="' + yTop + '" x2="' + lineRight + '" y2="' + yTop + '" stroke="#334155" stroke-width="1.5"/>' +
                                 '<line x1="' + lineLeft + '" y1="' + yBot + '" x2="' + lineRight + '" y2="' + yBot + '" stroke="#334155" stroke-width="1.5"/>' +
                                 '<line x1="' + xB + '" y1="' + yBot + '" x2="' + xA + '" y2="' + yTop + '" stroke="#334155" stroke-width="1.5"/>' +
                                 '<line x1="' + xB + '" y1="' + yBot + '" x2="' + xD + '" y2="' + yTop + '" stroke="#2980b9" stroke-width="1.7"/>' +
                                 '<circle cx="' + mark1X + '" cy="' + mark1Y + '" r="2.1" fill="#2980b9"/>' +
                                 '<circle cx="' + mark2X + '" cy="' + mark2Y + '" r="2.1" fill="#2980b9"/>' +
                                 '</g>' +
                                 '<text x="' + labA.x + '" y="' + labA.y + '" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">A</text>' +
                                 '<text x="' + labB.x + '" y="' + labB.y + '" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">B</text>' +
                                 '<text x="' + labC.x + '" y="' + labC.y + '" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">C</text>' +
                                 '<text x="' + labD.x + '" y="' + labD.y + '" font-size="10" font-weight="bold" fill="#2980b9" text-anchor="middle" dominant-baseline="central">D</text>' +
                                 '<text x="' + pM.x + '" y="' + pM.y + '" font-size="10" font-style="italic" font-weight="bold" fill="#334155" text-anchor="middle" dominant-baseline="central">m</text>' +
                                 '<text x="' + pN.x + '" y="' + pN.y + '" font-size="10" font-style="italic" font-weight="bold" fill="#334155" text-anchor="middle" dominant-baseline="central">n</text>' +
                                 '</svg></div>';

                } else if (qType === 1) {
                    // --- パターン1: 長方形の対角線折り返し ---
                    const useDiagonalBD = Math.random() < 0.5;

                    function reflectPoint(px, py, x1, y1, x2, y2) {
                        const dx = x2 - x1, dy = y2 - y1;
                        const lenSq = dx * dx + dy * dy;
                        const t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
                        const projX = x1 + t * dx;
                        const projY = y1 + t * dy;
                        return { x: 2 * projX - px, y: 2 * projY - py };
                    }

                    function intersectLine(x1, y1, x2, y2, x3, y3, x4, y4) {
                        const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
                        const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / denom;
                        return { x: x1 + t * (x2 - x1), y: y1 + t * (y2 - y1) };
                    }

                    const Ax = 40, Ay = 20;
                    const Bx = 40, By = 100;
                    const Cx = 160, Cy = 100;
                    const Dx = 160, Dy = 20;

                    if (useDiagonalBD) {
                        const E = reflectPoint(Cx, Cy, Bx, By, Dx, Dy);
                        const F = intersectLine(Bx, By, E.x, E.y, Ax, Ay, Dx, Dy);

                        problemText = "縦 \\(8\\text{ cm}\\)、横 \\(12\\text{ cm}\\) の長方形 \\(ABCD\\) を、対角線 \\(BD\\) を折り目として折り返した。<br>" +
                                      "点 \\(C\\) が \\(BD\\) に対して対称移動した点を \\(E\\) とし、線分 \\(BE\\) と \\(AD\\) の交点を \\(F\\) とするとき、<br>" +
                                      "重なってできた三角形 \\(\\triangle FBD\\) の面積を求めなさい。";

                        explanationText = "【解説】<br>" +
                                          "1. <strong>二等辺三角形の発見</strong>：<br>" +
                                          "　折り返しの図形より \\(\\angle FBD = \\angle CBD\\)、平行線の錯角より \\(\\angle FDB = \\angle CBD\\) となるため、<br>" +
                                          "　\\(\\angle FBD = \\angle FDB\\) となり、\\(\\triangle FBD\\) は \\(FB = FD\\) の二等辺三角形である。<br>" +
                                          "2. <strong>長さを求める</strong>：<br>" +
                                          "　\\(FD = x\\text{ cm}\\) とすると \\(AF = (12 - x)\\text{ cm}\\)、\\(FB = x\\text{ cm}\\)。<br>" +
                                          "　直角三角形 \\(\\triangle ABF\\) で三平方の定理より \\(x^2 = (12 - x)^2 + 8^2 \\to 24x = 208 \\to x = \\frac{26}{3}\\text{ cm}\\)。<br>" +
                                          "3. <strong>面積を求める</strong>：<br>" +
                                          "　\\(\\triangle FBD = \\frac{1}{2} \\times FD \\times AB = \\frac{1}{2} \\times \\frac{26}{3} \\times 8 = \\mathbf{\\frac{104}{3}\\text{ cm}^2}\\)";

                        const allX = [Ax, Bx, Cx, Dx, E.x, F.x];
                        const allY = [Ay, By, Cy, Dy, E.y, F.y];
                        const vbX = Math.min(...allX) - 28;
                        const vbY = Math.min(...allY) - 28;
                        const vbW = (Math.max(...allX) - Math.min(...allX)) + 56;
                        const vbH = (Math.max(...allY) - Math.min(...allY)) + 56;

                        problemSvg = '<div style="text-align:center; margin: 8px 0;"><svg viewBox="' + vbX + ' ' + vbY + ' ' + vbW + ' ' + vbH + '" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:150px; display:inline-block;">' +
                                     '<polygon points="' + Ax + ',' + Ay + ' ' + Dx + ',' + Dy + ' ' + Cx + ',' + Cy + ' ' + Bx + ',' + By + '" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                                     '<polygon points="' + Bx + ',' + By + ' ' + Dx + ',' + Dy + ' ' + E.x.toFixed(1) + ',' + E.y.toFixed(1) + '" fill="rgba(148, 163, 184, 0.12)" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,3"/>' +
                                     '<polygon points="' + Bx + ',' + By + ' ' + Dx + ',' + Dy + ' ' + F.x.toFixed(1) + ',' + F.y.toFixed(1) + '" fill="rgba(41, 128, 185, 0.25)" stroke="#2980b9" stroke-width="1.5"/>' +
                                     '<line x1="' + Bx + '" y1="' + By + '" x2="' + Dx + '" y2="' + Dy + '" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="4,2"/>' +
                                     '<circle cx="' + F.x.toFixed(1) + '" cy="' + F.y.toFixed(1) + '" r="2.2" fill="#2980b9"/>' +
                                     '<text x="' + (Ax - 10) + '" y="' + (Ay - 4) + '" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                                     '<text x="' + (F.x - 3).toFixed(1) + '" y="' + (F.y - 7).toFixed(1) + '" font-size="10" font-weight="bold" fill="#2980b9">F</text>' +
                                     '<text x="' + (E.x - 4).toFixed(1) + '" y="' + (E.y - 7).toFixed(1) + '" font-size="10" font-weight="bold" fill="#64748b">E</text>' +
                                     '<text x="' + (Dx + 5) + '" y="' + (Dy - 4) + '" font-size="10" font-weight="bold" fill="#1e293b">D</text>' +
                                     '<text x="' + (Cx + 5) + '" y="' + (Cy + 9) + '" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                                     '<text x="' + (Bx - 11) + '" y="' + (By + 9) + '" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                                     '</svg></div>';
                    } else {
                        const E = reflectPoint(Bx, By, Ax, Ay, Cx, Cy);
                        const F = intersectLine(Cx, Cy, E.x, E.y, Ax, Ay, Dx, Dy);

                        problemText = "縦 \\(8\\text{ cm}\\)、横 \\(12\\text{ cm}\\) の長方形 \\(ABCD\\) を、対角線 \\(AC\\) を折り目として折り返した。<br>" +
                                      "点 \\(B\\) が \\(AC\\) に対して対称移動した点を \\(E\\) とし、線分 \\(CE\\) と \\(AD\\) の交点を \\(F\\) とするとき、<br>" +
                                      "重なってできた三角形 \\(\\triangle FAC\\) の面積を求めなさい。";

                        explanationText = "【解説】<br>" +
                                          "1. <strong>二等辺三角形の発見</strong>：<br>" +
                                          "　折り返しの図形より \\(\\angle FCA = \\angle BCA\\)、平行線の錯角より \\(\\angle FAC = \\angle BCA\\) となるため、<br>" +
                                          "　\\(\\angle FCA = \\angle FAC\\) となり、\\(\\triangle FAC\\) は \\(FA = FC\\) の二等辺三角形である。<br>" +
                                          "2. <strong>長さを求める</strong>：<br>" +
                                          "　\\(FA = x\\text{ cm}\\) とすると \\(FD = (12 - x)\\text{ cm}\\)、\\(FC = x\\text{ cm}\\)。<br>" +
                                          "　直角三角形 \\(\\triangle FDC\\) で三平方の定理より \\(x^2 = (12 - x)^2 + 8^2 \\to 24x = 208 \\to x = \\frac{26}{3}\\text{ cm}\\)。<br>" +
                                          "3. <strong>面積を求める</strong>：<br>" +
                                          "　\\(\\triangle FAC = \\frac{1}{2} \\times FA \\times CD = \\frac{1}{2} \\times \\frac{26}{3} \\times 8 = \\mathbf{\\frac{104}{3}\\text{ cm}^2}\\)";

                        const allX = [Ax, Bx, Cx, Dx, E.x, F.x];
                        const allY = [Ay, By, Cy, Dy, E.y, F.y];
                        const vbX = Math.min(...allX) - 28;
                        const vbY = Math.min(...allY) - 28;
                        const vbW = (Math.max(...allX) - Math.min(...allX)) + 56;
                        const vbH = (Math.max(...allY) - Math.min(...allY)) + 56;

                        problemSvg = '<div style="text-align:center; margin: 8px 0;"><svg viewBox="' + vbX + ' ' + vbY + ' ' + vbW + ' ' + vbH + '" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:150px; display:inline-block;">' +
                                     '<polygon points="' + Ax + ',' + Ay + ' ' + Dx + ',' + Dy + ' ' + Cx + ',' + Cy + ' ' + Bx + ',' + By + '" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                                     '<polygon points="' + Ax + ',' + Ay + ' ' + Cx + ',' + Cy + ' ' + E.x.toFixed(1) + ',' + E.y.toFixed(1) + '" fill="rgba(148, 163, 184, 0.12)" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,3"/>' +
                                     '<polygon points="' + Ax + ',' + Ay + ' ' + Cx + ',' + Cy + ' ' + F.x.toFixed(1) + ',' + F.y.toFixed(1) + '" fill="rgba(41, 128, 185, 0.25)" stroke="#2980b9" stroke-width="1.5"/>' +
                                     '<line x1="' + Ax + '" y1="' + Ay + '" x2="' + Cx + '" y2="' + Cy + '" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="4,2"/>' +
                                     '<circle cx="' + F.x.toFixed(1) + '" cy="' + F.y.toFixed(1) + '" r="2.2" fill="#2980b9"/>' +
                                     '<text x="' + (Ax - 10) + '" y="' + (Ay - 4) + '" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                                     '<text x="' + (F.x - 3).toFixed(1) + '" y="' + (F.y - 7).toFixed(1) + '" font-size="10" font-weight="bold" fill="#2980b9">F</text>' +
                                     '<text x="' + (E.x - 3).toFixed(1) + '" y="' + (E.y - 7).toFixed(1) + '" font-size="10" font-weight="bold" fill="#64748b">E</text>' +
                                     '<text x="' + (Dx + 5) + '" y="' + (Dy - 4) + '" font-size="10" font-weight="bold" fill="#1e293b">D</text>' +
                                     '<text x="' + (Cx + 5) + '" y="' + (Cy + 9) + '" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                                     '<text x="' + (Bx - 11) + '" y="' + (By + 9) + '" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                                     '</svg></div>';
                    }

                } else {
                    // --- パターン2: 台形の角の二等分線（頂点Bから引く）と線分比 (DE : EC) ---
                    let a, b, c;
                    while (true) {
                        c = randInt(5, 8);          // 腰 AB
                        a = randInt(4, c - 1);      // 上底 AD (a < c かつ b > c とすることで、二等分線BEが必ず辺DCと交わる)
                        b = c + randInt(3, 6);      // 下底 BC (b > c > a で等脚でない台形)
                        if (a !== b && (c - a) !== b) break;
                    }

                    const numDE = c - a;
                    const denEC = b;
                    const g = gcd(numDE, denEC);
                    const ansDE = numDE / g;
                    const ansEC = denEC / g;

                    problemText = "右図のような台形 \\(ABCD\\)（\\(AD // BC\\)）において、<br>" +
                                  "\\(AB = " + c + "\\text{ cm}\\)、\\(AD = " + a + "\\text{ cm}\\)、\\(BC = " + b + "\\text{ cm}\\) である。<br>" +
                                  "\\(\\angle B\\) の二等分線と辺 \\(DC\\) との交点を \\(E\\) とするとき、線分比 \\(DE : EC\\) を最も簡単な整数比で求めなさい。";

                    // --- 幾何学的に正確な台形と、Eが必ず辺DC上に来る高さ・角度の計算 ---
                    const scale = 13;
                    const lenBC = b * scale;
                    const lenAD = a * scale;
                    const lenAB = c * scale;

                    const targetH = 62;
                    const sinB = Math.max(0.74, Math.min(0.92, targetH / lenAB));
                    const angleB = Math.asin(sinB);

                    const Bx = 30, By = 115;
                    const Cx = Bx + lenBC, Cy = By;
                    const Ax = Bx + lenAB * Math.cos(angleB);
                    const Ay = By - lenAB * Math.sin(angleB);
                    const Dx = Ax + lenAD, Dy = Ay;

                    // 頂点Bからの角の二等分線の方向（角度 angleB / 2）
                    const halfB = angleB / 2;
                    const dirX = Math.cos(halfB);
                    const dirY = -Math.sin(halfB);

                    // 半直線 B + t*(dirX, dirY) と線分 DC (Dx,Dy)-(Cx,Cy) の正確な交点 E を求める
                    const cdX = Cx - Dx, cdY = Cy - Dy;
                    const denom = dirX * cdY - dirY * cdX;
                    const t = ((Dx - Bx) * cdY - (Dy - By) * cdX) / denom;
                    const Ex = Bx + t * dirX;
                    const Ey = By + t * dirY;

                    // 延長したときの交点 P（半直線 BE と直線 AD の交点: y = Ay となる点）
                    const tP = (Ay - By) / dirY;
                    const Px = Bx + tP * dirX;
                    const Py = Ay;

                    // 等角マーク（●）の座標
                    const mark1X = Bx + 20 * Math.cos(angleB * 0.75);
                    const mark1Y = By - 20 * Math.sin(angleB * 0.75);
                    const mark2X = Bx + 20 * Math.cos(angleB * 0.25);
                    const mark2Y = By - 20 * Math.sin(angleB * 0.25);

                    // 問題図用 viewBox（台形 ABCD + 線分 BE）
                    const allX = [Ax, Bx, Cx, Dx, Ex];
                    const allY = [Ay, By, Cy, Dy, Ey];
                    const vbX = Math.min(...allX) - 24;
                    const vbY = Math.min(...allY) - 24;
                    const vbW = (Math.max(...allX) - Math.min(...allX)) + 48;
                    const vbH = (Math.max(...allY) - Math.min(...allY)) + 48;

                    problemSvg = '<div style="text-align:center; margin: 8px 0;"><svg viewBox="' + vbX.toFixed(1) + ' ' + vbY.toFixed(1) + ' ' + vbW.toFixed(1) + ' ' + vbH.toFixed(1) + '" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:150px; display:inline-block;">' +
                                 '<polygon points="' + Ax.toFixed(1) + ',' + Ay.toFixed(1) + ' ' + Dx.toFixed(1) + ',' + Dy.toFixed(1) + ' ' + Cx.toFixed(1) + ',' + Cy.toFixed(1) + ' ' + Bx.toFixed(1) + ',' + By.toFixed(1) + '" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                                 '<line x1="' + Bx.toFixed(1) + '" y1="' + By.toFixed(1) + '" x2="' + Ex.toFixed(1) + '" y2="' + Ey.toFixed(1) + '" stroke="#2980b9" stroke-width="1.7"/>' +
                                 '<circle cx="' + Ex.toFixed(1) + '" cy="' + Ey.toFixed(1) + '" r="2.2" fill="#2980b9"/>' +
                                 '<circle cx="' + mark1X.toFixed(1) + '" cy="' + mark1Y.toFixed(1) + '" r="2.1" fill="#2980b9"/>' +
                                 '<circle cx="' + mark2X.toFixed(1) + '" cy="' + mark2Y.toFixed(1) + '" r="2.1" fill="#2980b9"/>' +
                                 '<text x="' + (Ax - 8).toFixed(1) + '" y="' + (Ay - 6).toFixed(1) + '" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                                 '<text x="' + (Dx + 4).toFixed(1) + '" y="' + (Dy - 6).toFixed(1) + '" font-size="10" font-weight="bold" fill="#1e293b">D</text>' +
                                 '<text x="' + (Cx + 5).toFixed(1) + '" y="' + (Cy + 11).toFixed(1) + '" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                                 '<text x="' + (Bx - 11).toFixed(1) + '" y="' + (By + 11).toFixed(1) + '" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                                 '<text x="' + (Ex + 6).toFixed(1) + '" y="' + (Ey + 2).toFixed(1) + '" font-size="10" font-weight="bold" fill="#2980b9">E</text>' +
                                 '</svg></div>';

                    // 解説図用 viewBox（延長線 DP, EP とチョウチョ型の相似 △EDP ∽ △ECB を強調表示）
                    const expAllX = [Ax, Bx, Cx, Dx, Ex, Px];
                    const expAllY = [Ay, By, Cy, Dy, Ey, Py];
                    const expVbX = Math.min(...expAllX) - 24;
                    const expVbY = Math.min(...expAllY) - 26;
                    const expVbW = (Math.max(...expAllX) - Math.min(...expAllX)) + 48;
                    const expVbH = (Math.max(...expAllY) - Math.min(...expAllY)) + 50;

                    const expSvg = '<div style="text-align:center; margin: 8px 0;"><svg viewBox="' + expVbX.toFixed(1) + ' ' + expVbY.toFixed(1) + ' ' + expVbW.toFixed(1) + ' ' + expVbH.toFixed(1) + '" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:230px; height:150px; display:inline-block;">' +
                                 // チョウチョ型の相似 2三角形の塗り分け（△EDP: 赤系, △ECB: 青系）
                                 '<polygon points="' + Ex.toFixed(1) + ',' + Ey.toFixed(1) + ' ' + Dx.toFixed(1) + ',' + Dy.toFixed(1) + ' ' + Px.toFixed(1) + ',' + Py.toFixed(1) + '" fill="rgba(239, 68, 68, 0.22)" stroke="none"/>' +
                                 '<polygon points="' + Ex.toFixed(1) + ',' + Ey.toFixed(1) + ' ' + Cx.toFixed(1) + ',' + Cy.toFixed(1) + ' ' + Bx.toFixed(1) + ',' + By.toFixed(1) + '" fill="rgba(41, 128, 185, 0.16)" stroke="none"/>' +
                                 // 台形本体
                                 '<polygon points="' + Ax.toFixed(1) + ',' + Ay.toFixed(1) + ' ' + Dx.toFixed(1) + ',' + Dy.toFixed(1) + ' ' + Cx.toFixed(1) + ',' + Cy.toFixed(1) + ' ' + Bx.toFixed(1) + ',' + By.toFixed(1) + '" fill="none" stroke="#334155" stroke-width="1.5"/>' +
                                 // 角の二等分線 BE
                                 '<line x1="' + Bx.toFixed(1) + '" y1="' + By.toFixed(1) + '" x2="' + Ex.toFixed(1) + '" y2="' + Ey.toFixed(1) + '" stroke="#2980b9" stroke-width="1.7"/>' +
                                 // 延長線 DP, EP（破線）
                                 '<line x1="' + Dx.toFixed(1) + '" y1="' + Dy.toFixed(1) + '" x2="' + Px.toFixed(1) + '" y2="' + Py.toFixed(1) + '" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="3,2"/>' +
                                 '<line x1="' + Ex.toFixed(1) + '" y1="' + Ey.toFixed(1) + '" x2="' + Px.toFixed(1) + '" y2="' + Py.toFixed(1) + '" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="3,2"/>' +
                                 // 等角マーク（●）と錯角マーク（●）
                                 '<circle cx="' + mark1X.toFixed(1) + '" cy="' + mark1Y.toFixed(1) + '" r="2.1" fill="#2980b9"/>' +
                                 '<circle cx="' + mark2X.toFixed(1) + '" cy="' + mark2Y.toFixed(1) + '" r="2.1" fill="#2980b9"/>' +
                                 '<circle cx="' + (Px - 18 * Math.cos(halfB)).toFixed(1) + '" cy="' + (Py + 18 * Math.sin(halfB)).toFixed(1) + '" r="2.1" fill="#e11d48"/>' +
                                 // 交点E・Pのドット
                                 '<circle cx="' + Ex.toFixed(1) + '" cy="' + Ey.toFixed(1) + '" r="2.2" fill="#2980b9"/>' +
                                 '<circle cx="' + Px.toFixed(1) + '" cy="' + Py.toFixed(1) + '" r="2.4" fill="#e11d48"/>' +
                                 // ラベル
                                 '<text x="' + (Ax - 8).toFixed(1) + '" y="' + (Ay - 6).toFixed(1) + '" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                                 '<text x="' + (Dx - 2).toFixed(1) + '" y="' + (Dy - 6).toFixed(1) + '" font-size="10" font-weight="bold" fill="#1e293b">D</text>' +
                                 '<text x="' + (Px + 5).toFixed(1) + '" y="' + (Py - 5).toFixed(1) + '" font-size="10" font-weight="bold" fill="#e11d48">P</text>' +
                                 '<text x="' + (Cx + 5).toFixed(1) + '" y="' + (Cy + 11).toFixed(1) + '" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                                 '<text x="' + (Bx - 11).toFixed(1) + '" y="' + (By + 11).toFixed(1) + '" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                                 '<text x="' + (Ex - 11).toFixed(1) + '" y="' + (Ey + 2).toFixed(1) + '" font-size="10" font-weight="bold" fill="#2980b9">E</text>' +
                                 '</svg></div>';

                    explanationText = "【解説】<br>" +
                                      expSvg +
                                      "1. <strong>延長して二等辺三角形を作る</strong>：<br>" +
                                      "　図のように、半直線 \\(BE\\) と辺 \\(AD\\) を延長した交点を \\(P\\) とする。<br>" +
                                      "　\\(AD // BC\\) の錯角と角の二等分線の性質より \\(\\angle ABP = \\angle APB\\) となるため、\\(\\triangle ABP\\) は \\(AB = AP = " + c + "\\text{ cm}\\) の二等辺三角形である。<br>" +
                                      "2. <strong>延長部分の長さ \\(DP\\) を求める</strong>：<br>" +
                                      "　\\(DP = AP - AD = " + c + " - " + a + " = " + numDE + "\\text{ cm}\\)<br>" +
                                      "3. <strong>チョウチョ型の相似（\\(\\triangle EDP \\sim \\triangle ECB\\)）の利用</strong>：<br>" +
                                      "　\\(AD // BC\\) よりチョウチョ型の相似 \\(\\triangle EDP \\sim \\triangle ECB\\) が成り立つので、<br>" +
                                      "　\\(DE : EC = DP : BC = " + numDE + " : " + denEC + " = \\mathbf{" + ansDE + " : " + ansEC + "}\\)";
                }

                return {
                    problem: problemText + "<br>" + problemSvg,
                    explanation: explanationText
                };
            }
        },
        "角の二等分線と円と接線": {
            category: "平面図形",
            level: "公立",
            formula: "円の外側の点から引いた接線と角の二等分線があると二等辺三角形ができる。<br><br>" +
                     '<div style="text-align:center; margin: 8px 0;"><svg viewBox="20 20 240 170" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:220px; height:160px; display:inline-block;">' +
                     // 円の描画 (中心: 175, 105 / 半径: 52)
                     '<circle cx="175" cy="105" r="52" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>' +
                     // AQの下側（赤）: △CAQ（二等分線より下側）
                     '<polygon points="45,165 226.8,110.5 172.0,84.9" fill="#fecdd3" fill-opacity="0.55"/>' +
                     // AQの上側（青）: △DAP（二等分線より上側）
                     '<polygon points="137.5,68.8 45,165 136.4,109.2" fill="#bae6fd" fill-opacity="0.6"/>' +
                     // △DPQ の薄い緑色の塗りつぶし
                     '<polygon points="137.5,68.8 136.4,109.2 172.0,84.9" fill="#bbf7d0" fill-opacity="0.65"/>' +
                     // 割線 ABC のベース線（延長部分用）
                     '<line x1="40" y1="166.5" x2="238" y2="107.1" stroke="#334155" stroke-width="1.5"/>' +
                     // 線分 AC を赤色で強調
                     '<line x1="45" y1="165" x2="226.8" y2="110.5" stroke="#e11d48" stroke-width="1.6"/>' +
                     // 接線 AD (延長) - 青色
                     '<line x1="45" y1="165" x2="152.0" y2="53.8" stroke="#2563eb" stroke-width="1.6"/>' +
                     // 辺 DB（DP部分を青、PB部分をダークグレーに分割）
                     '<line x1="137.5" y1="68.8" x2="136.4" y2="109.2" stroke="#2563eb" stroke-width="1.6"/>' +
                     '<line x1="136.4" y1="109.2" x2="134.8" y2="138.1" stroke="#334155" stroke-width="1.3"/>' +
                     // 辺 DC（D, Q, C が完全に一直線になるよう DQ と CQ に分割）
                     '<line x1="137.5" y1="68.8" x2="172.0" y2="84.9" stroke="#334155" stroke-width="1.3"/>' +
                     '<line x1="172.0" y1="84.9" x2="226.8" y2="110.5" stroke="#e11d48" stroke-width="1.6"/>' +
                     // 角CADの二等分線 AQ（線の太さの上半分を青、下半分を赤に分割）
                     '<line x1="44.6" y1="164.3" x2="189.6" y2="73.3" stroke="#2563eb" stroke-width="1.5"/>' +
                     '<line x1="45.4" y1="165.7" x2="190.4" y2="74.7" stroke="#e11d48" stroke-width="1.5"/>' +
                     // 等角を示すマーク（・） - 角DAQと角CAQ
                     '<circle cx="71.5" cy="143.7" r="1.8" fill="#2563eb"/>' +
                     '<circle cx="76.0" cy="151.1" r="1.8" fill="#e11d48"/>' +
                     // 等角を示すマーク（×） - 角ADPと角ACQ
                     '<text x="132.1" y="81.7" font-size="8.5" font-weight="bold" fill="#2563eb" text-anchor="middle" dominant-baseline="central">×</text>' +
                     '<text x="206.9" y="109.1" font-size="8.5" font-weight="bold" fill="#e11d48" text-anchor="middle" dominant-baseline="central">×</text>' +
                     // 等角を示すマーク（・×） - 角DPQ（青）と角DQP（赤）
                     '<text x="143.1" y="96.9" font-size="7.5" font-weight="bold" fill="#2563eb" text-anchor="middle" dominant-baseline="central">・×</text>' +
                     '<text x="157.5" y="86.3" font-size="7.5" font-weight="bold" fill="#e11d48" text-anchor="middle" dominant-baseline="central">・×</text>' +
                     // 点A
                     '<circle cx="45" cy="165" r="2.2" fill="#334155"/>' +
                     '<text x="30" y="174" font-size="10" font-weight="bold" fill="#1e293b">A</text>' +
                     // 交点B
                     '<circle cx="134.8" cy="138.1" r="2.2" fill="#334155"/>' +
                     '<text x="124" y="156" font-size="10" font-weight="bold" fill="#1e293b">B</text>' +
                     // 交点C
                     '<circle cx="226.8" cy="110.5" r="2.2" fill="#334155"/>' +
                     '<text x="233" y="124" font-size="10" font-weight="bold" fill="#1e293b">C</text>' +
                     // 接点D
                     '<circle cx="137.5" cy="68.8" r="2.2" fill="#2563eb"/>' +
                     '<text x="122" y="65" font-size="10" font-weight="bold" fill="#2563eb">D</text>' +
                     // 交点P
                     '<circle cx="136.4" cy="109.2" r="2.2" fill="#334155"/>' +
                     '<text x="123" y="112" font-size="10" font-weight="bold" fill="#334155">P</text>' +
                     // 交点Q
                     '<circle cx="172.0" cy="84.9" r="2.2" fill="#334155"/>' +
                     '<text x="174" y="79" font-size="10" font-weight="bold" fill="#334155">Q</text>' +
                     '</svg></div><br>' +
                     '<strong>【証明】</strong><br>' +
                     '角の二等分線より<br>' +
                     '∠DAP＝∠CAQ（・）<br>' +
                     '接弦定理により<br>' +
                     '∠ADP＝∠ACQ（×）<br>' +
                     '△ADPの外角の定理より<br>' +
                     '∠DPQ＝∠DAP＋∠ADP（<span style="color:#2563eb; font-weight:bold;">・×</span>）<br>' +
                     '△ACQの外角の定理より<br>' +
                     '∠DQP＝∠CAQ＋∠ACQ（<span style="color:#e11d48; font-weight:bold;">・×</span>）<br>' +
                     'よって、∠DPQ＝∠DQPなので<strong>△DPQは二等辺三角形</strong>',
            generateRandom: function() {
                const presets = [
                    { ad: 16, cd: 9,  ab: 20, ac: 25, bc: 15 },
                    { ad: 9,  cd: 16, ab: 15, ac: 25, bc: 20 },
                    { ad: 5,  cd: 20, ab: 10, ac: 25, bc: 22.36, bcStr: "5√21" },
                    { ad: 4,  cd: 5,  ab: 6,  ac: 9,  bc: 6.71,  bcStr: "3√5" },
                    { ad: 12, cd: 15, ab: 18, ac: 27, bc: 20.12, bcStr: "9√5" },
                    { ad: 8,  cd: 10, ab: 12, ac: 18, bc: 13.42, bcStr: "6√5" }
                ];
                const p = presets[Math.floor(Math.random() * presets.length)];
                const ad = p.ad;
                const cd = p.cd;
                const ab = p.ab;
                const ac = p.ac;
                const bcVal = p.bc;
                const bcDisplay = p.bcStr ? p.bcStr : String(p.bc);

                const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);

                // --- 分数を綺麗に出力するためのヘルパー関数 ---
                const frac = (num, den) => 
                    `<span style="display:inline-block; vertical-align:middle; text-align:center; font-size:0.9em; margin:0 2px;">` +
                    `<span style="display:block; border-bottom:1px solid #334155; padding-bottom:1px; line-height:1.1;">${num}</span>` +
                    `<span style="display:block; padding-top:1px; line-height:1.1;">${den}</span>` +
                    `</span>`;

                // ② BE (= BF) の計算と美しい分数表現
                let beAnswer = "";
                let beFormula = "";
                const sumAbAc = ab + ac;
                if (!p.bcStr) {
                    const num = bcVal * ab;
                    const den = sumAbAc;
                    const g = gcd(num, den);
                    const n2 = num / g;
                    const d2 = den / g;
                    beAnswer = (d2 === 1) ? `${n2}` : frac(n2, d2);
                    beFormula = `${bcDisplay} × ${frac(ab, ab + ac)}`;
                } else {
                    const parts = p.bcStr.split("√");
                    const k = parseInt(parts[0], 10);
                    const r = parts[1];
                    const num = k * ab;
                    const den = sumAbAc;
                    const g = gcd(num, den);
                    const n2 = num / g;
                    const d2 = den / g;
                    beAnswer = (d2 === 1) ? `${n2}√${r}` : `${frac(n2 + "√" + r, d2)}`;
                    beFormula = `${bcDisplay} × ${frac(ab, ab + ac)}`;
                }

                // ③ AE : EF の計算
                const diffAcAb = ac - ab;
                const gRatio = gcd(ab, diffAcAb);
                const ratioAnswer = `${ab / gRatio} : ${diffAcAb / gRatio}`;

                // --- 幾何学的かつ正確なSVG座標の自動計算 ---
                const targetACpx = 135;
                const S = targetACpx / ac;

                const ABpx = ab * S;
                const BCpx = bcVal * S;
                const Rpx = BCpx / 2;

                const localO = { x: 0, y: 0 };
                const localB = { x: 0, y: -Rpx };
                const localC = { x: 0, y: Rpx };
                const localA = { x: -ABpx, y: -Rpx };

                const dxAC = localC.x - localA.x;
                const dyAC = localC.y - localA.y;
                const aCoef = dxAC * dxAC + dyAC * dyAC;
                const bCoef = 2 * (localA.x * dxAC + localA.y * dyAC);
                const cCoef = localA.x * localA.x + localA.y * localA.y - Rpx * Rpx;
                const disc = Math.sqrt(bCoef * bCoef - 4 * aCoef * cCoef);
                const t1 = (-bCoef - disc) / (2 * aCoef);
                const t2 = (-bCoef + disc) / (2 * aCoef);
                const tD = Math.abs(t1 - 1) > 0.01 ? t1 : t2;
                const localD = {
                    x: localA.x + tD * dxAC,
                    y: localA.y + tD * dyAC
                };

                const ratioBF = ABpx / (ABpx + ac * S);
                const localF = {
                    x: localB.x + (localC.x - localB.x) * ratioBF,
                    y: localB.y + (localC.y - localB.y) * ratioBF
                };

                const x1 = localA.x, y1 = localA.y, x2 = localF.x, y2 = localF.y;
                const x3 = localB.x, y3 = localB.y, x4 = localD.x, y4 = localD.y;
                const denom = (x1 - x2)*(y3 - y4) - (y1 - y2)*(x3 - x4);
                const localE = {
                    x: ((x1*y2 - y1*x2)*(x3 - x4) - (x1 - x2)*(x3*y4 - y3*x4)) / denom,
                    y: ((x1*y2 - y1*x2)*(y3 - y4) - (y1 - y2)*(x3*y4 - y3*x4)) / denom
                };

                const baseAngles = [0, Math.PI/6, Math.PI/3, Math.PI/2, Math.PI, 3*Math.PI/2];
                const rot = baseAngles[Math.floor(Math.random() * baseAngles.length)] + (Math.random() - 0.5) * 0.2;
                const flip = Math.random() < 0.5 ? 1 : -1;

                const cx = 130, cy = 95;
                const cosR = Math.cos(rot), sinR = Math.sin(rot);
                const transform = (pt) => {
                    const px = pt.x * flip;
                    const py = pt.y;
                    return {
                        x: cx + px * cosR - py * sinR,
                        y: cy + px * sinR + py * cosR
                    };
                };

                const P = {
                    O: transform(localO),
                    B: transform(localB),
                    C: transform(localC),
                    A: transform(localA),
                    D: transform(localD),
                    E: transform(localE),
                    F: transform(localF)
                };

                const labelPos = (target, ref, dist) => {
                    const vx = target.x - ref.x;
                    const vy = target.y - ref.y;
                    const l = Math.hypot(vx, vy) || 1;
                    return {
                        x: target.x + (vx / l) * dist,
                        y: target.y + (vy / l) * dist
                    };
                };

                const lblA = labelPos(P.A, P.O, 12);
                const lblB = labelPos(P.B, P.C, 12);
                const lblC = labelPos(P.C, P.B, 12);
                const lblD = labelPos(P.D, P.O, 11);
                const bisDir = { x: P.F.x - P.A.x, y: P.F.y - P.A.y };
                const bisLen = Math.hypot(bisDir.x, bisDir.y) || 1;
                const perp = { x: -bisDir.y / bisLen, y: bisDir.x / bisLen };
                const lblE = { x: P.E.x - perp.x * 10, y: P.E.y - perp.y * 10 };
                const lblF = { x: P.F.x + (bisDir.x / bisLen) * 10, y: P.F.y + (bisDir.y / bisLen) * 10 };

                let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
                const addPt = (pt) => {
                    if (pt.x < minX) minX = pt.x;
                    if (pt.x > maxX) maxX = pt.x;
                    if (pt.y < minY) minY = pt.y;
                    if (pt.y > maxY) maxY = pt.y;
                };
                [P.O, P.B, P.C, P.A, P.D, P.E, P.F, lblA, lblB, lblC, lblD, lblE, lblF].forEach(addPt);
                addPt({ x: P.O.x - Rpx, y: P.O.y - Rpx });
                addPt({ x: P.O.x + Rpx, y: P.O.y + Rpx });

                const margin = 20;
                const vbX = minX - margin;
                const vbY = minY - margin;
                const vbW = (maxX - minX) + margin * 2;
                const vbH = (maxY - minY) + margin * 2;

                const uBA = { x: (P.A.x - P.B.x) / ABpx, y: (P.A.y - P.B.y) / ABpx };
                const uBC = { x: (P.C.x - P.B.x) / BCpx, y: (P.C.y - P.B.y) / BCpx };
                const sz = 7;
                const r1 = `${(P.B.x + uBA.x * sz).toFixed(1)},${(P.B.y + uBA.y * sz).toFixed(1)}`;
                const r2 = `${(P.B.x + (uBA.x + uBC.x) * sz).toFixed(1)},${(P.B.y + (uBA.y + uBC.y) * sz).toFixed(1)}`;
                const r3 = `${(P.B.x + uBC.x * sz).toFixed(1)},${(P.B.y + uBC.y * sz).toFixed(1)}`;

                const polyBEF = `${P.B.x.toFixed(1)},${P.B.y.toFixed(1)} ${P.E.x.toFixed(1)},${P.E.y.toFixed(1)} ${P.F.x.toFixed(1)},${P.F.y.toFixed(1)}`;

                const svgDiagram =
                    '<div style="text-align:center; margin: 10px 0;">' +
                    `<svg viewBox="${vbX.toFixed(1)} ${vbY.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:240px; height:175px; display:inline-block;">` +
                    `<circle cx="${P.O.x.toFixed(1)}" cy="${P.O.y.toFixed(1)}" r="${Rpx.toFixed(1)}" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>` +
                    `<polygon points="${polyBEF}" fill="#bbf7d0" fill-opacity="0.65"/>` +
                    `<polyline points="${r1} ${r2} ${r3}" fill="none" stroke="#64748b" stroke-width="1.1"/>` +
                    `<line x1="${P.A.x.toFixed(1)}" y1="${P.A.y.toFixed(1)}" x2="${P.B.x.toFixed(1)}" y2="${P.B.y.toFixed(1)}" stroke="#2563eb" stroke-width="1.6"/>` +
                    `<line x1="${P.B.x.toFixed(1)}" y1="${P.B.y.toFixed(1)}" x2="${P.C.x.toFixed(1)}" y2="${P.C.y.toFixed(1)}" stroke="#334155" stroke-width="1.5"/>` +
                    `<line x1="${P.A.x.toFixed(1)}" y1="${P.A.y.toFixed(1)}" x2="${P.C.x.toFixed(1)}" y2="${P.C.y.toFixed(1)}" stroke="#334155" stroke-width="1.5"/>` +
                    `<line x1="${P.B.x.toFixed(1)}" y1="${P.B.y.toFixed(1)}" x2="${P.D.x.toFixed(1)}" y2="${P.D.y.toFixed(1)}" stroke="#334155" stroke-width="1.3"/>` +
                    `<line x1="${P.A.x.toFixed(1)}" y1="${P.A.y.toFixed(1)}" x2="${P.F.x.toFixed(1)}" y2="${P.F.y.toFixed(1)}" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="3,2"/>` +
                    `<circle cx="${P.A.x.toFixed(1)}" cy="${P.A.y.toFixed(1)}" r="2.2" fill="#334155"/>` +
                    `<text x="${lblA.x.toFixed(1)}" y="${lblA.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">A</text>` +
                    `<circle cx="${P.B.x.toFixed(1)}" cy="${P.B.y.toFixed(1)}" r="2.2" fill="#2563eb"/>` +
                    `<text x="${lblB.x.toFixed(1)}" y="${lblB.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#2563eb" text-anchor="middle" dominant-baseline="central">B</text>` +
                    `<circle cx="${P.C.x.toFixed(1)}" cy="${P.C.y.toFixed(1)}" r="2.2" fill="#334155"/>` +
                    `<text x="${lblC.x.toFixed(1)}" y="${lblC.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">C</text>` +
                    `<circle cx="${P.D.x.toFixed(1)}" cy="${P.D.y.toFixed(1)}" r="2.2" fill="#334155"/>` +
                    `<text x="${lblD.x.toFixed(1)}" y="${lblD.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle" dominant-baseline="central">D</text>` +
                    `<circle cx="${P.E.x.toFixed(1)}" cy="${P.E.y.toFixed(1)}" r="2.2" fill="#e11d48"/>` +
                    `<text x="${lblE.x.toFixed(1)}" y="${lblE.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#e11d48" text-anchor="middle" dominant-baseline="central">E</text>` +
                    `<circle cx="${P.F.x.toFixed(1)}" cy="${P.F.y.toFixed(1)}" r="2.2" fill="#e11d48"/>` +
                    `<text x="${lblF.x.toFixed(1)}" y="${lblF.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#e11d48" text-anchor="middle" dominant-baseline="central">F</text>` +
                    '</svg></div>';

                const problem =
                    "図のように円の外部の点Aから接線を引き接点をBとし、Bを通る直径をBCとする。" +
                    "直線ACと円の交点をDとし、∠BADの二等分線が線分BD、BCと交わる点をそれぞれE, Fとする。<br>" +
                    `AD = ${ad}、CD = ${cd} のとき次の問いに答えよ。<br>` +
                    svgDiagram +
                    "① AB<br>" +
                    "② BE<br>" +
                    "③ AE : EF";

                const explanation =
                    `<strong>① AB = ${ab}</strong><br>` +
                    `AC = AD + CD = ${ad} + ${cd} = ${ac}<br>` +
                    `方べきの定理より、AB² = AD × AC = ${ad} × ${ac} = ${ad * ac}<br>` +
                    `AB &gt; 0 より、<strong>AB = ${ab}</strong><br><br>` +
                    `<strong>② BE = ${beAnswer}</strong><br>` +
                    `BCは直径なので ∠ABC = 90°。△ABCで三平方の定理より、<br>` +
                    `BC = √(${ac}² − ${ab}²) = ${bcDisplay}<br>` +
                    `接弦定理と角の二等分線の性質より、<strong>△BEFは BE = BF の二等辺三角形</strong>になる。<br>` +
                    `また、△ABCでAFは∠BACの二等分線なので、<br>` +
                    `BF : FC = AB : AC = ${frac(ab, ac)}<br>` +
                    `よって、BE = BF = ${beFormula} = <strong>${beAnswer}</strong><br><br>` +
                    `<strong>③ AE : EF = ${ratioAnswer}</strong><br>` +
                    `△ABEと△ACFにおいて、<br>` +
                    `角の二等分線より ∠BAE = ∠CAF、接弦定理より ∠ABE = ∠ACF なので、<br>` +
                    `△ABE ∽ △ACF（2組の角がそれぞれ等しい）<br>` +
                    `よって、AE : AF = AB : AC = ${frac(ab, ac)}<br>` +
                    `したがって、AE : EF = ${ab} : (${ac} − ${ab}) = <strong>${ratioAnswer}</strong>`;

                return {
                    problem: problem,
                    explanation: explanation
                };
            }
        },
         "メネラウスの定理": {
            category: "平面図形",
            level: "公立",
            selfCheck: (() => {
                const frac = (num, den) =>
                    `<span style="display:inline-block; vertical-align:middle; text-align:center; font-size:0.88em; margin:4px 2px;">` +
                    `<span style="display:block; border-bottom:1px solid #334155; padding:0 2px 1px; line-height:1.1;">${num}</span>` +
                    `<span style="display:block; padding:1px 2px 0; line-height:1.1;">${den}</span>` +
                    `</span>`;

                return [
                    "3辺が比や長さ、x, y で埋まっている <strong>基準の三角形</strong> を正しく選べたか？",
                    "基準の三角形の頂点（●）と残りの点（○）を分け、<strong>● → ○ → ● → ○</strong> と一筆書きの順に式を立てられたか？",
                    `${frac("BD", "DA")} × ${frac("AF", "FE")} × ${frac("EC", "CB")} ＝ 1 のような分数の向き・全体（足し算）・逆数・求める線分比の「順番」を間違えていないか？`
                ];
            })(),
            formula: (() => {
                const frac = (num, den) =>
                    `<span style="display:inline-block; vertical-align:middle; text-align:center; font-size:0.9em; margin:0 2px;">` +
                    `<span style="display:block; border-bottom:1px solid #334155; padding-bottom:1px; line-height:1.1;">${num}</span>` +
                    `<span style="display:block; padding-top:1px; line-height:1.1;">${den}</span>` +
                    `</span>`;

                return "線分比を求める方法として三角形2枚が重なっているとき、メネラウスの定理を利用しよう。<br>" +
                       "【例題】<br>" +
                       "AD:DB=3:4、BE:EC=5:6の時、AF:FEを求めなさい。<br><br>" +
                       '<div style="text-align:center; margin: 8px 0;"><svg viewBox="12 12 225 162" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:235px; height:172px; display:inline-block;">' +
                       '<polygon points="65,32 35,142 104.8,133.0" fill="#fecdd3" fill-opacity="0.55" stroke="#0f172a" stroke-width="1.5"/>' +
                       '<polygon points="35,142 190,122 51.5,81.5" fill="none" stroke="#0f172a" stroke-width="1.5"/>' +
                       '<line x1="51.5" y1="81.5" x2="190" y2="122" stroke="#0f172a" stroke-width="1.5"/>' +
                       '<line x1="65" y1="32" x2="104.8" y2="133.0" stroke="#0f172a" stroke-width="1.5"/>' +
                       '<circle cx="51.5" cy="81.5" r="2.5" fill="#0f172a"/>' +
                       '<text x="39" y="79" font-size="10" font-weight="bold" fill="#0f172a">D</text>' +
                       '<circle cx="104.8" cy="133.0" r="2.5" fill="#0f172a"/>' +
                       '<text x="108" y="126" font-size="10" font-weight="bold" fill="#0f172a">E</text>' +
                       '<circle cx="88.8" cy="92.4" r="2.5" fill="#0f172a"/>' +
                       '<text x="93" y="88" font-size="10" font-weight="bold" fill="#0f172a">F</text>' +
                       '<circle cx="65" cy="32" r="2.5" fill="#0f172a"/>' +
                       '<text x="61" y="25" font-size="10" font-weight="bold" fill="#0f172a">A</text>' +
                       '<circle cx="35" cy="142" r="2.5" fill="#0f172a"/>' +
                       '<text x="21" y="146" font-size="10" font-weight="bold" fill="#0f172a">B</text>' +
                       '<circle cx="190" cy="122" r="2.5" fill="#0f172a"/>' +
                       '<text x="196" y="125" font-size="10" font-weight="bold" fill="#0f172a">C</text>' +
                       '<text x="45" y="58" font-size="9.5" font-weight="bold" fill="#0f172a">③</text>' +
                       '<text x="28" y="114" font-size="9.5" font-weight="bold" fill="#0f172a">④</text>' +
                       '<rect x="64" y="141" width="11" height="11" fill="#fff" stroke="#0f172a" stroke-width="1.1"/>' +
                       '<text x="69.5" y="147" font-size="8.5" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">5</text>' +
                       '<rect x="142" y="134" width="11" height="11" fill="#fff" stroke="#0f172a" stroke-width="1.1"/>' +
                       '<text x="147.5" y="140" font-size="8.5" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">6</text>' +
                       '<text x="84" y="63" font-size="9.5" font-weight="bold" font-style="italic" fill="#0f172a">x</text>' +
                       '<text x="101" y="114" font-size="9.5" font-weight="bold" font-style="italic" fill="#0f172a">y</text>' +
                       '</svg></div><br>' +
                       'まず分かっている辺の長さや比と求めたい線分にx：yと書きこむ。<br>' +
                       '（AD:DB=3:4、BE:EC=5:6とAF:FE=x:yを辺に書き込む）<br>' +
                       '① <strong>基準の三角形</strong>をさがす<br>' +
                       '　→ 三辺が長さや比、xやyで埋まっている三角形になることが多い。<br>' +
                       '　(今回なら△ABE)<br>' +
                       '② 基準の三角形の頂点に<strong>●</strong>、のこりの点に<strong>○</strong>をつける<br>' +
                       '　→ ○が一直線上に並べば条件OK！<br>' +
                       '③ <strong>● → ○ → ● → ○ → …</strong> と一筆書きで結びながら以下のような式に比やx、yを代入しよう。<br>' +
                       '<div style="text-align:center; margin: 10px 0;">' +
                       '<span style="display:inline-block; vertical-align:middle; text-align:center; font-size:0.95em;">' +
                       `${frac("BD", "DA")} × ${frac("AF", "FE")} × ${frac("EC", "CB")} ＝ 1` +
                       '</span></div>' +
                       '<div style="text-align:center; margin: 8px 0;">' +
                       `<span style="display:inline-block; vertical-align:middle; text-align:center; font-size:0.95em;">${frac("4", "3")}×${frac("x", "y")}×${frac("6", "6+5")}=1</span>` +
                       '</div>' +
                       'よってx:y=11:8<br>' +
                       '※かけて1になることから逆数で答えを出す！<br>' +
                       '※見た目で比の順番をチェック！';
            })(),
            generateRandom: function() {
                const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
                const frac = (num, den) =>
                    `<span style="display:inline-block; vertical-align:middle; text-align:center; font-size:0.9em; margin:0 2px;">` +
                    `<span style="display:block; border-bottom:1px solid #334155; padding-bottom:1px; line-height:1.1;">${num}</span>` +
                    `<span style="display:block; padding-top:1px; line-height:1.1;">${den}</span>` +
                    `</span>`;

                const ratioPairs = [
                    [2, 3], [3, 2], [3, 4], [4, 3],
                    [2, 5], [5, 2], [3, 5], [5, 3],
                    [4, 5], [5, 4], [5, 6], [6, 5]
                ];
                const pickPair = (exclude) => {
                    const candidates = ratioPairs.filter(
                        ([a, b]) => !(exclude && a === exclude[0] && b === exclude[1])
                    );
                    return candidates[Math.floor(Math.random() * candidates.length)];
                };

                const [ad, db] = pickPair(null);
                const [be, ec] = pickPair([ad, db]);
                const pattern = Math.floor(Math.random() * 9);

                const tD = ad / (ad + db);
                const tE = be / (be + ec);

                const baseA = { x: 75, y: 42 };
                const baseB = { x: 42, y: 142 };
                const baseC = { x: 168, y: 125 };
                const baseD = { x: baseA.x + (baseB.x - baseA.x) * tD, y: baseA.y + (baseB.y - baseA.y) * tD };
                const baseE = { x: baseB.x + (baseC.x - baseB.x) * tE, y: baseB.y + (baseC.y - baseB.y) * tE };

                const lineIntersect = (p1, p2, p3, p4) => {
                    const denom = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
                    if (Math.abs(denom) < 1e-6) return { x: (p1.x + p4.x) / 2, y: (p1.y + p4.y) / 2 };
                    return {
                        x: ((p1.x * p2.y - p1.y * p2.x) * (p3.x - p4.x) - (p1.x - p2.x) * (p3.x * p4.y - p3.y * p4.x)) / denom,
                        y: ((p1.x * p2.y - p1.y * p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x * p4.y - p3.y * p4.x)) / denom
                    };
                };
                const baseF = lineIntersect(baseD, baseC, baseA, baseE);

                const deg = Math.floor(Math.random() * 360);
                const rad = (deg * Math.PI) / 180;
                const cosA = Math.cos(rad);
                const sinA = Math.sin(rad);
                const pivot = {
                    x: (baseA.x + baseB.x + baseC.x) / 3,
                    y: (baseA.y + baseB.y + baseC.y) / 3
                };
                const rotatePt = (pt) => {
                    const dx = pt.x - pivot.x;
                    const dy = pt.y - pivot.y;
                    return {
                        x: pivot.x + dx * cosA - dy * sinA,
                        y: pivot.y + dx * sinA + dy * cosA
                    };
                };

                const A = rotatePt(baseA);
                const B = rotatePt(baseB);
                const C = rotatePt(baseC);
                const D = rotatePt(baseD);
                const E = rotatePt(baseE);
                const F = rotatePt(baseF);

                const offsetFrom = (target, ref, dist) => {
                    const vx = target.x - ref.x;
                    const vy = target.y - ref.y;
                    const len = Math.hypot(vx, vy) || 1;
                    return { x: target.x + (vx / len) * dist, y: target.y + (vy / len) * dist };
                };
                const lblA = offsetFrom(A, pivot, 12);
                const lblB = offsetFrom(B, pivot, 12);
                const lblC = offsetFrom(C, pivot, 12);
                const lblD = offsetFrom(D, pivot, 11);
                const lblE = offsetFrom(E, pivot, 11);
                const lblF = offsetFrom(F, pivot, 10);

                let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
                [A, B, C, D, E, F, lblA, lblB, lblC, lblD, lblE, lblF].forEach(p => {
                    if (p.x < minX) minX = p.x;
                    if (p.x > maxX) maxX = p.x;
                    if (p.y < minY) minY = p.y;
                    if (p.y > maxY) maxY = p.y;
                });
                const pad = 16;
                const vbX = minX - pad;
                const vbY = minY - pad;
                const vbW = (maxX - minX) + pad * 2;
                const vbH = (maxY - minY) + pad * 2;

                const svgProblem =
                    '<div style="text-align:center; margin: 10px 0;">' +
                    `<svg viewBox="${vbX.toFixed(1)} ${vbY.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:235px; height:172px; display:inline-block;">` +
                    `<polygon points="${A.x.toFixed(1)},${A.y.toFixed(1)} ${B.x.toFixed(1)},${B.y.toFixed(1)} ${E.x.toFixed(1)},${E.y.toFixed(1)}" fill="none" stroke="#0f172a" stroke-width="1.5"/>` +
                    `<polygon points="${B.x.toFixed(1)},${B.y.toFixed(1)} ${C.x.toFixed(1)},${C.y.toFixed(1)} ${D.x.toFixed(1)},${D.y.toFixed(1)}" fill="none" stroke="#0f172a" stroke-width="1.5"/>` +
                    `<line x1="${D.x.toFixed(1)}" y1="${D.y.toFixed(1)}" x2="${C.x.toFixed(1)}" y2="${C.y.toFixed(1)}" stroke="#0f172a" stroke-width="1.5"/>` +
                    `<line x1="${A.x.toFixed(1)}" y1="${A.y.toFixed(1)}" x2="${E.x.toFixed(1)}" y2="${E.y.toFixed(1)}" stroke="#0f172a" stroke-width="1.5"/>` +
                    `<circle cx="${A.x.toFixed(1)}" cy="${A.y.toFixed(1)}" r="2.4" fill="#0f172a"/>` +
                    `<text x="${lblA.x.toFixed(1)}" y="${lblA.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">A</text>` +
                    `<circle cx="${B.x.toFixed(1)}" cy="${B.y.toFixed(1)}" r="2.4" fill="#0f172a"/>` +
                    `<text x="${lblB.x.toFixed(1)}" y="${lblB.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">B</text>` +
                    `<circle cx="${C.x.toFixed(1)}" cy="${C.y.toFixed(1)}" r="2.4" fill="#0f172a"/>` +
                    `<text x="${lblC.x.toFixed(1)}" y="${lblC.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">C</text>` +
                    `<circle cx="${D.x.toFixed(1)}" cy="${D.y.toFixed(1)}" r="2.4" fill="#0f172a"/>` +
                    `<text x="${lblD.x.toFixed(1)}" y="${lblD.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">D</text>` +
                    `<circle cx="${E.x.toFixed(1)}" cy="${E.y.toFixed(1)}" r="2.4" fill="#0f172a"/>` +
                    `<text x="${lblE.x.toFixed(1)}" y="${lblE.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">E</text>` +
                    `<circle cx="${F.x.toFixed(1)}" cy="${F.y.toFixed(1)}" r="2.4" fill="#0f172a"/>` +
                    `<text x="${lblF.x.toFixed(1)}" y="${lblF.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">F</text>` +
                    '</svg></div>';

                const intro =
                    "図のように、△ABEと△BCDが重なっており、点Dは辺AB上、点Eは辺BC上にある。" +
                    "線分DCと線分AEの交点をFとする。<br>";

                const cb = be + ec;
                const ba = ad + db;

                const pRaw = ad * cb;
                const qRaw = db * ec;
                const gFE = gcd(pRaw, qRaw);
                const pFE = pRaw / gFE;
                const qFE = qRaw / gFE;

                const uRaw = ad * be;
                const vRaw = ba * ec;
                const gFC = gcd(uRaw, vRaw);
                const uFC = uRaw / gFC;
                const vFC = vRaw / gFC;

                let targetLabel = "";
                let ansStr = "";
                let explanation = "";

                if (pattern <= 2) {
                    if (pattern === 0) {
                        targetLabel = "AF : FE";
                        ansStr = `${pFE} : ${qFE}`;
                    } else if (pattern === 1) {
                        targetLabel = "AF : AE";
                        const gSum = gcd(pFE, pFE + qFE);
                        ansStr = `${pFE / gSum} : ${(pFE + qFE) / gSum}`;
                    } else {
                        targetLabel = "FE : AE";
                        const gSum = gcd(qFE, pFE + qFE);
                        ansStr = `${qFE / gSum} : ${(pFE + qFE) / gSum}`;
                    }

                    explanation =
                        `AF : FE ＝ x : y とおく。<br>` +
                        `① 基準の三角形は <strong>△ABE</strong><br>` +
                        `② △ABEの頂点A, B, Eに●、残りの点D, F, Cに○をつけると、3点D, F, Cは一直線上にある。<br>` +
                        `③ メネラウスの定理より：<br>` +
                        '<div style="text-align:center; margin: 8px 0;">' +
                        `${frac("BD", "DA")} × ${frac("AF", "FE")} × ${frac("EC", "CB")} ＝ 1` +
                        '</div>' +
                        '<div style="text-align:center; margin: 8px 0;">' +
                        `${frac(db, ad)} × ${frac("x", "y")} × ${frac(ec, `${be}+${ec}`)} ＝ 1` +
                        '</div>' +
                        '<div style="text-align:center; margin: 8px 0;">' +
                        `${frac(db * ec, ad * cb)} × ${frac("x", "y")} ＝ 1` +
                        '</div>' +
                        (pattern === 0 ? "" : `AF : FE ＝ ${pFE} : ${qFE} より、${targetLabel} を求めよう。`);
                } else if (pattern <= 5) {
                    if (pattern === 3) {
                        targetLabel = "DF : FC";
                        ansStr = `${uFC} : ${vFC}`;
                    } else if (pattern === 4) {
                        targetLabel = "DF : DC";
                        const gSum = gcd(uFC, uFC + vFC);
                        ansStr = `${uFC / gSum} : ${(uFC + vFC) / gSum}`;
                    } else {
                        targetLabel = "FC : DC";
                        const gSum = gcd(vFC, uFC + vFC);
                        ansStr = `${vFC / gSum} : ${(uFC + vFC) / gSum}`;
                    }

                    explanation =
                        `DF : FC ＝ x : y とおく。<br>` +
                        `① 基準の三角形は <strong>△BCD</strong><br>` +
                        `② △BCDの頂点B, C, Dに●、残りの点E, F, Aに○をつけると、3点E, F, Aは一直線上にある。<br>` +
                        `③ メネラウスの定理より：<br>` +
                        '<div style="text-align:center; margin: 8px 0;">' +
                        `${frac("BA", "AD")} × ${frac("DF", "FC")} × ${frac("CE", "EB")} ＝ 1` +
                        '</div>' +
                        '<div style="text-align:center; margin: 8px 0;">' +
                        `${frac(`${ad}+${db}`, ad)} × ${frac("x", "y")} × ${frac(ec, be)} ＝ 1` +
                        '</div>' +
                        '<div style="text-align:center; margin: 8px 0;">' +
                        `${frac(ba * ec, ad * be)} × ${frac("x", "y")} ＝ 1` +
                        '</div>' +
                        (pattern === 3 ? "" : `DF : FC ＝ ${uFC} : ${vFC} より、${targetLabel} を求めよう。`);
                } else {
                    if (pattern === 6) {
                        targetLabel = "DF : FC";
                        ansStr = `${uFC} : ${vFC}`;
                    } else if (pattern === 7) {
                        targetLabel = "DF : DC";
                        const gSum = gcd(uFC, uFC + vFC);
                        ansStr = `${uFC / gSum} : ${(uFC + vFC) / gSum}`;
                    } else {
                        targetLabel = "FC : DC";
                        const gSum = gcd(vFC, uFC + vFC);
                        ansStr = `${vFC / gSum} : ${(uFC + vFC) / gSum}`;
                    }

                    const aeNum = pFE + qFE;
                    explanation =
                        `DF : FC ＝ x : y とおく。<br>` +
                        `① 基準の三角形は <strong>△ADF</strong><br>` +
                        `② △ADFの頂点A, D, Fに●、残りの点B, E, Cに○をつけると、3点B, E, Cは一直線上にある。<br>` +
                        `③ メネラウスの定理より：<br>` +
                        '<div style="text-align:center; margin: 8px 0;">' +
                        `${frac("DB", "BA")} × ${frac("AE", "EF")} × ${frac("FC", "CD")} ＝ 1` +
                        '</div>' +
                        '<div style="text-align:center; margin: 8px 0;">' +
                        `${frac(db, `${ad}+${db}`)} × ${frac(aeNum, qFE)} × ${frac("y", "x+y")} ＝ 1` +
                        '</div>' +
                        '<div style="text-align:center; margin: 8px 0;">' +
                        `${frac("x", "y")} ＝ ${frac(uFC, vFC)}` +
                        '</div>' +
                        (pattern === 6 ? "" : `DF : FC ＝ ${uFC} : ${vFC} より、${targetLabel} を求めよう。`);
                }

                const problem =
                    intro +
                    `AD : DB ＝ ${ad} : ${db}、BE : EC ＝ ${be} : ${ec} のとき、<strong>${targetLabel}</strong> を求めなさい。` +
                    svgProblem;

                return {
                    problem,
                    answer: `${targetLabel} ＝ ${ansStr}`,
                    explanation
                };
            }
        },

        "チェバの定理": {
            category: "平面図形",
            level: "難関私立",
            selfCheck: (() => {
                const frac = (num, den) =>
                    `<span style="display:inline-block; vertical-align:middle; text-align:center; font-size:0.88em; margin:4px 2px;">` +
                    `<span style="display:block; border-bottom:1px solid #334155; padding:0 2px 1px; line-height:1.1;">${num}</span>` +
                    `<span style="display:block; padding:1px 2px 0; line-height:1.1;">${den}</span>` +
                    `</span>`;

                return [
                    "3直線（AD, BE, CF）が <strong>1点で交わる</strong> ことを確認してから式を立てたか？",
                    `${frac("AF", "FB")} × ${frac("BD", "DC")} × ${frac("CE", "EA")} ＝ 1 の分母・分子の向き（頂点→交点→もう一方の頂点）を間違えていないか？`,
                    "積が 1 になる関係から逆数・約分を正確に計算し、求める線分比の「順番」を逆にしていないか？"
                ];
            })(),
            formula: (() => {
                const frac = (num, den) =>
                    `<span style="display:inline-block; vertical-align:middle; text-align:center; font-size:0.9em; margin:0 2px;">` +
                    `<span style="display:block; border-bottom:1px solid #334155; padding-bottom:1px; line-height:1.1;">${num}</span>` +
                    `<span style="display:block; padding-top:1px; line-height:1.1;">${den}</span>` +
                    `</span>`;

                return "三角形の各頂点から向かいの辺に引いた 3 つの直線が，1 点で交わるとき，次の式で線分比を求めることができる。<br><br>" +
                       '<div style="text-align:center; margin: 8px 0;"><svg viewBox="15 12 200 152" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:235px; height:172px; display:inline-block;">' +
                       '<polygon points="95,28 35,145 195,132" fill="none" stroke="#0f172a" stroke-width="1.5"/>' +
                       '<line x1="95" y1="28" x2="103.6" y2="139.4" stroke="#0f172a" stroke-width="1.4"/>' +
                       '<line x1="35" y1="145" x2="128.3" y2="62.7" stroke="#0f172a" stroke-width="1.4"/>' +
                       '<line x1="195" y1="132" x2="71.0" y2="74.8" stroke="#0f172a" stroke-width="1.4"/>' +
                       '<circle cx="95" cy="28" r="2.5" fill="#0f172a"/>' +
                       '<text x="95" y="19" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">A</text>' +
                       '<circle cx="35" cy="145" r="2.5" fill="#0f172a"/>' +
                       '<text x="24" y="150" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">B</text>' +
                       '<circle cx="195" cy="132" r="2.5" fill="#0f172a"/>' +
                       '<text x="205" y="136" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">C</text>' +
                       '<circle cx="103.6" cy="139.4" r="2.4" fill="#0f172a"/>' +
                       '<text x="104" y="152" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">D</text>' +
                       '<circle cx="128.3" cy="62.7" r="2.4" fill="#0f172a"/>' +
                       '<text x="139" y="59" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">E</text>' +
                       '<circle cx="71.0" cy="74.8" r="2.4" fill="#0f172a"/>' +
                       '<text x="59" y="72" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">F</text>' +
                       '<circle cx="99.6" cy="88.0" r="2.2" fill="#0f172a"/>' +
                       '</svg></div><br>' +
                       '<div style="text-align:center; margin: 10px 0;">' +
                       '<span style="display:inline-block; vertical-align:middle; text-align:center; font-size:0.95em;">' +
                       `${frac("AF", "FB")} × ${frac("BD", "DC")} × ${frac("CE", "EA")} ＝ 1` +
                       '</span></div>';
            })(),
            generateRandom: function() {
                const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
                const frac = (num, den) =>
                    `<span style="display:inline-block; vertical-align:middle; text-align:center; font-size:0.9em; margin:0 2px;">` +
                    `<span style="display:block; border-bottom:1px solid #334155; padding-bottom:1px; line-height:1.1;">${num}</span>` +
                    `<span style="display:block; padding-top:1px; line-height:1.1;">${den}</span>` +
                    `</span>`;

                const ratioPairs = [
                    [1, 2], [2, 1], [1, 3], [3, 1],
                    [2, 3], [3, 2], [3, 4], [4, 3],
                    [2, 5], [5, 2], [3, 5], [5, 3]
                ];
                const pickPair = (exclude) => {
                    const candidates = ratioPairs.filter(
                        ([a, b]) => !(exclude && a === exclude[0] && b === exclude[1])
                    );
                    return candidates[Math.floor(Math.random() * candidates.length)];
                };

                const askType = Math.floor(Math.random() * 3);

                let af, fb, bd, dc, ce, ea;
                if (askType === 0) {
                    [af, fb] = pickPair(null);
                    [bd, dc] = pickPair([af, fb]);
                    const num = fb * dc;
                    const den = af * bd;
                    const g = gcd(num, den);
                    ce = num / g;
                    ea = den / g;
                } else if (askType === 1) {
                    [af, fb] = pickPair(null);
                    [ce, ea] = pickPair([af, fb]);
                    const num = fb * ea;
                    const den = af * ce;
                    const g = gcd(num, den);
                    bd = num / g;
                    dc = den / g;
                } else {
                    [bd, dc] = pickPair(null);
                    [ce, ea] = pickPair([bd, dc]);
                    const num = dc * ea;
                    const den = bd * ce;
                    const g = gcd(num, den);
                    af = num / g;
                    fb = den / g;
                }

                const baseA = { x: 95, y: 28 };
                const baseB = { x: 35, y: 145 };
                const baseC = { x: 195, y: 132 };

                const tF = af / (af + fb);
                const tD = bd / (bd + dc);
                const tE = ce / (ce + ea);

                const baseF = { x: baseA.x + (baseB.x - baseA.x) * tF, y: baseA.y + (baseB.y - baseA.y) * tF };
                const baseD = { x: baseB.x + (baseC.x - baseB.x) * tD, y: baseB.y + (baseC.y - baseB.y) * tD };
                const baseE = { x: baseC.x + (baseA.x - baseC.x) * tE, y: baseC.y + (baseA.y - baseC.y) * tE };

                const lineIntersect = (p1, p2, p3, p4) => {
                    const denom = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
                    return {
                        x: ((p1.x * p2.y - p1.y * p2.x) * (p3.x - p4.x) - (p1.x - p2.x) * (p3.x * p4.y - p3.y * p4.x)) / denom,
                        y: ((p1.x * p2.y - p1.y * p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x * p4.y - p3.y * p4.x)) / denom
                    };
                };
                const baseP = lineIntersect(baseA, baseD, baseB, baseE);

                const deg = Math.floor(Math.random() * 360);
                const rad = (deg * Math.PI) / 180;
                const cosA = Math.cos(rad);
                const sinA = Math.sin(rad);
                const pivot = {
                    x: (baseA.x + baseB.x + baseC.x) / 3,
                    y: (baseA.y + baseB.y + baseC.y) / 3
                };
                const rotatePt = (pt) => {
                    const dx = pt.x - pivot.x;
                    const dy = pt.y - pivot.y;
                    return {
                        x: pivot.x + dx * cosA - dy * sinA,
                        y: pivot.y + dx * sinA + dy * cosA
                    };
                };

                const A = rotatePt(baseA);
                const B = rotatePt(baseB);
                const C = rotatePt(baseC);
                const D = rotatePt(baseD);
                const E = rotatePt(baseE);
                const F = rotatePt(baseF);
                const P = rotatePt(baseP);

                const offsetFrom = (target, ref, dist) => {
                    const vx = target.x - ref.x;
                    const vy = target.y - ref.y;
                    const len = Math.hypot(vx, vy) || 1;
                    return { x: target.x + (vx / len) * dist, y: target.y + (vy / len) * dist };
                };

                const lblA = offsetFrom(A, pivot, 12);
                const lblB = offsetFrom(B, pivot, 12);
                const lblC = offsetFrom(C, pivot, 12);
                const lblD = offsetFrom(D, A, 11);
                const lblE = offsetFrom(E, B, 11);
                const lblF = offsetFrom(F, C, 11);

                let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
                [A, B, C, D, E, F, P, lblA, lblB, lblC, lblD, lblE, lblF].forEach(p => {
                    if (p.x < minX) minX = p.x;
                    if (p.x > maxX) maxX = p.x;
                    if (p.y < minY) minY = p.y;
                    if (p.y > maxY) maxY = p.y;
                });
                const pad = 16;
                const vbX = minX - pad;
                const vbY = minY - pad;
                const vbW = (maxX - minX) + pad * 2;
                const vbH = (maxY - minY) + pad * 2;

                const svgProblem =
                    '<div style="text-align:center; margin: 10px 0;">' +
                    `<svg viewBox="${vbX.toFixed(1)} ${vbY.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}" style="background:#fff; border:1px solid #cbd5e1; border-radius:6px; width:235px; height:172px; display:inline-block;">` +
                    `<polygon points="${A.x.toFixed(1)},${A.y.toFixed(1)} ${B.x.toFixed(1)},${B.y.toFixed(1)} ${C.x.toFixed(1)},${C.y.toFixed(1)}" fill="none" stroke="#0f172a" stroke-width="1.5"/>` +
                    `<line x1="${A.x.toFixed(1)}" y1="${A.y.toFixed(1)}" x2="${D.x.toFixed(1)}" y2="${D.y.toFixed(1)}" stroke="#0f172a" stroke-width="1.4"/>` +
                    `<line x1="${B.x.toFixed(1)}" y1="${B.y.toFixed(1)}" x2="${E.x.toFixed(1)}" y2="${E.y.toFixed(1)}" stroke="#0f172a" stroke-width="1.4"/>` +
                    `<line x1="${C.x.toFixed(1)}" y1="${C.y.toFixed(1)}" x2="${F.x.toFixed(1)}" y2="${F.y.toFixed(1)}" stroke="#0f172a" stroke-width="1.4"/>` +
                    `<circle cx="${A.x.toFixed(1)}" cy="${A.y.toFixed(1)}" r="2.4" fill="#0f172a"/>` +
                    `<text x="${lblA.x.toFixed(1)}" y="${lblA.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">A</text>` +
                    `<circle cx="${B.x.toFixed(1)}" cy="${B.y.toFixed(1)}" r="2.4" fill="#0f172a"/>` +
                    `<text x="${lblB.x.toFixed(1)}" y="${lblB.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">B</text>` +
                    `<circle cx="${C.x.toFixed(1)}" cy="${C.y.toFixed(1)}" r="2.4" fill="#0f172a"/>` +
                    `<text x="${lblC.x.toFixed(1)}" y="${lblC.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">C</text>` +
                    `<circle cx="${D.x.toFixed(1)}" cy="${D.y.toFixed(1)}" r="2.3" fill="#0f172a"/>` +
                    `<text x="${lblD.x.toFixed(1)}" y="${lblD.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">D</text>` +
                    `<circle cx="${E.x.toFixed(1)}" cy="${E.y.toFixed(1)}" r="2.3" fill="#0f172a"/>` +
                    `<text x="${lblE.x.toFixed(1)}" y="${lblE.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">E</text>` +
                    `<circle cx="${F.x.toFixed(1)}" cy="${F.y.toFixed(1)}" r="2.3" fill="#0f172a"/>` +
                    `<text x="${lblF.x.toFixed(1)}" y="${lblF.y.toFixed(1)}" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle" dominant-baseline="central">F</text>` +
                    `<circle cx="${P.x.toFixed(1)}" cy="${P.y.toFixed(1)}" r="2.1" fill="#0f172a"/>` +
                    '</svg></div>';

                const intro =
                    "図のように、△ABCの頂点A, B, Cから向かいの辺BC, CA, ABに引いた線分AD, BE, CFが1点で交わっている。<br>";

                let condText = "";
                let targetText = "";
                let subFormula = "";
                let ansText = "";

                if (askType === 0) {
                    condText = `AF : FB ＝ ${af} : ${fb}、BD : DC ＝ ${bd} : ${dc}`;
                    targetText = "CE : EA";
                    subFormula = `${frac(af, fb)} × ${frac(bd, dc)} × ${frac("CE", "EA")} ＝ 1`;
                    ansText = `CE : EA ＝ ${ce} : ${ea}`;
                } else if (askType === 1) {
                    condText = `AF : FB ＝ ${af} : ${fb}、CE : EA ＝ ${ce} : ${ea}`;
                    targetText = "BD : DC";
                    subFormula = `${frac(af, fb)} × ${frac("BD", "DC")} × ${frac(ce, ea)} ＝ 1`;
                    ansText = `BD : DC ＝ ${bd} : ${dc}`;
                } else {
                    condText = `BD : DC ＝ ${bd} : ${dc}、CE : EA ＝ ${ce} : ${ea}`;
                    targetText = "AF : FB";
                    subFormula = `${frac("AF", "FB")} × ${frac(bd, dc)} × ${frac(ce, ea)} ＝ 1`;
                    ansText = `AF : FB ＝ ${af} : ${fb}`;
                }

                const problem =
                    intro +
                    `${condText} のとき、<strong>${targetText}</strong> を求めなさい。` +
                    svgProblem;

                const explanation =
                    `チェバの定理より：<br>` +
                    '<div style="text-align:center; margin: 8px 0;">' +
                    `${frac("AF", "FB")} × ${frac("BD", "DC")} × ${frac("CE", "EA")} ＝ 1` +
                    '</div>' +
                    '<div style="text-align:center; margin: 8px 0;">' +
                    subFormula +
                    '</div>';

                return {
                    problem,
                    answer: ansText,
                    explanation
                };
            }
        },
"中点連結定理": {
    level: "公立",
    formula: `
        <div>三角形において以下の条件を満たす<strong>中点連結定理</strong>が成立する。</div>
        <ul style="margin: 6px 0 10px 18px; padding: 0;">
            <li>① 2辺に中点があり、中点同士を結ぶ線分がある</li>
            <li>② 中点から平行線が引かれている</li>
        </ul>
        <div style="font-weight: bold; color: #1e40af; margin-bottom: 10px;">3等分されているときは2個ずつ考えよう！</div>

        <div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #cbd5e1;">
            <div><strong>【図形1】</strong>不等辺三角形 $\\triangle \\mathrm{ABC}$ があり、辺 $\\mathrm{AB}$ と辺 $\\mathrm{AC}$ 上に中点があり、それぞれ $\\mathrm{D}$、$\\mathrm{E}$ とする。</div>
            <div style="margin: 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="0 0 260 150" width="240" height="140" style="max-width: 100%; height: auto;">
                    <polygon points="95,18 30,126 225,126" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                    <line x1="62.5" y1="72" x2="160" y2="72" stroke="#2563eb" stroke-width="2.2"/>
                    <circle cx="62.5" cy="72" r="3.5" fill="#2563eb"/>
                    <circle cx="160" cy="72" r="3.5" fill="#2563eb"/>
                    <text x="95" y="13" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
                    <text x="20" y="136" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">B</text>
                    <text x="235" y="136" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">C</text>
                    <text x="48" y="75" font-size="13" font-weight="bold" text-anchor="end" fill="#2563eb">D</text>
                    <text x="174" y="75" font-size="13" font-weight="bold" text-anchor="start" fill="#2563eb">E</text>
                </svg>
            </div>
            <div style="margin-top: 4px;">
                <strong>【中点連結定理】</strong><br>
                ・DE／／BC<br>
                ・$$\\mathrm{DE} = \\frac{1}{2}\\mathrm{BC}$$
            </div>
        </div>

        <div style="margin-top: 10px; padding-top: 8px; border-top: 1px dashed #cbd5e1;">
            <div><strong>【図形2】</strong>台形 $\\mathrm{ABCD}$（AD／／BC）があり、辺 $\\mathrm{AB}$ と辺 $\\mathrm{CD}$ 上に中点 $\\mathrm{E}$、$\\mathrm{F}$ がある。</div>
            <div style="margin: 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="0 0 260 150" width="240" height="140" style="max-width: 100%; height: auto;">
                    <polygon points="75,24 185,24 232,124 28,124" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                    <line x1="51.5" y1="74" x2="208.5" y2="74" stroke="#059669" stroke-width="2.2"/>
                    <circle cx="51.5" cy="74" r="3.5" fill="#059669"/>
                    <circle cx="208.5" cy="74" r="3.5" fill="#059669"/>
                    <text x="75" y="17" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
                    <text x="185" y="17" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">D</text>
                    <text x="20" y="136" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">B</text>
                    <text x="240" y="136" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">C</text>
                    <text x="38" y="78" font-size="13" font-weight="bold" text-anchor="end" fill="#059669">E</text>
                    <text x="222" y="78" font-size="13" font-weight="bold" text-anchor="start" fill="#059669">F</text>
                </svg>
            </div>
            <div style="margin-top: 4px;">
                <strong>【中点連結定理】</strong><br>
                ・AD／／EF／／BC<br>
                ・$$\\mathrm{EF} = \\frac{\\mathrm{AD} + \\mathrm{BC}}{2}$$
            </div>
        </div>
    `,
    selfCheck: [
        "三角形の中点連結定理で、底辺の「2倍」と「2分の1（半分）」を取り違えていないか？（中点同士を結ぶ線分は底辺の $\\frac{1}{2}$）",
        "台形の中点連結線分 $\\mathrm{EF}$ を求めるとき、上底と下底の「和の半分」になっているか？（$\\frac{\\mathrm{AD}+\\mathrm{BC}}{2}$）",
        "3等分点がある図形で、中点になる2個分の組み合わせ（$\\mathrm{E}$ は $\\mathrm{AF}$ の中点など）を見つけて適用できているか？",
        "交点 $\\mathrm{Q}$ 周辺の相似な三角形（$\\triangle \\mathrm{QPE} \\sim \\triangle \\mathrm{QCF}$ など）の対応する辺の比を正しく取れているか？"
    ],
    generateRandom: function () {
        const CX = 160;
        const CY = 130;
        const getRandomAngle = () => Math.floor(Math.random() * 360);

        const rotatePoint = (x, y, angleDeg) => {
            const rad = (angleDeg * Math.PI) / 180;
            const cos = Math.cos(rad);
            const sin = Math.sin(rad);
            const dx = x - CX;
            const dy = y - CY;
            return {
                x: Number((CX + dx * cos - dy * sin).toFixed(2)),
                y: Number((CY + dx * sin + dy * cos).toFixed(2))
            };
        };

        const normalLabel = (x, y, angleDeg, text, opts = {}) => {
            const pt = rotatePoint(x, y, angleDeg);
            const fill = opts.fill || "#0f172a";
            const anchor = opts.anchor || "middle";
            const fontSize = opts.fontSize || 13;
            return `<text x="${pt.x}" y="${pt.y}" font-size="${fontSize}" font-weight="bold" text-anchor="${anchor}" dominant-baseline="central" fill="${fill}">${text}</text>`;
        };

        const computeDynamicViewBox = (basePoints, angleDeg, pad = 22) => {
            const rotated = basePoints.map(([x, y]) => rotatePoint(x, y, angleDeg));
            let minX = Infinity;
            let maxX = -Infinity;
            let minY = Infinity;
            let maxY = -Infinity;
            rotated.forEach(p => {
                if (p.x < minX) minX = p.x;
                if (p.x > maxX) maxX = p.x;
                if (p.y < minY) minY = p.y;
                if (p.y > maxY) maxY = p.y;
            });
            const x = Math.floor(minX - pad);
            const y = Math.floor(minY - pad);
            const w = Math.ceil((maxX - minX) + pad * 2);
            const h = Math.ceil((maxY - minY) + pad * 2);
            return `${x} ${y} ${w} ${h}`;
        };

        // 線分上の点 (mx, my) を通り、線分方向 (dx, dy) に垂直な等長マークを生成
        const buildSegmentTicks = (x1, y1, x2, y2, ratio, count, halfLen = 5, gap = 3.5) => {
            const dx = x2 - x1;
            const dy = y2 - y1;
            const len = Math.hypot(dx, dy) || 1;
            const tx = dx / len;
            const ty = dy / len;
            // 法線ベクトル
            const nx = -ty;
            const ny = tx;

            const mx = x1 + dx * ratio;
            const my = y1 + dy * ratio;

            const lines = [];
            for (let i = 0; i < count; i++) {
                const shift = (i - (count - 1) / 2) * gap;
                const cx = mx + tx * shift;
                const cy = my + ty * shift;
                const sx = (cx - nx * halfLen).toFixed(2);
                const sy = (cy - ny * halfLen).toFixed(2);
                const ex = (cx + nx * halfLen).toFixed(2);
                const ey = (cy + ny * halfLen).toFixed(2);
                lines.push(`<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="#475569" stroke-width="1.5"/>`);
            }
            return lines.join("");
        };

        const buildTriangleProblemSvg = (deLabel, bcLabel, deIsTarget) => {
            const angle = getRandomAngle();
            const viewBox = computeDynamicViewBox([
                [120, 34], [38, 182], [276, 182], [70, 105], [208, 105]
            ], angle, 20);
            return `
                <div style="margin: 10px 0 4px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="${viewBox}" style="width: 100%; max-width: 300px; height: auto;">
                        <g transform="rotate(${angle} ${CX} ${CY})">
                            <polygon points="120,48 52,162 262,162" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                            <line x1="86" y1="105" x2="191" y2="105" stroke="${deIsTarget ? '#dc2626' : '#2563eb'}" stroke-width="2.2"/>
                            <circle cx="86" cy="105" r="3.5" fill="#2563eb"/>
                            <circle cx="191" cy="105" r="3.5" fill="#2563eb"/>
                            ${buildSegmentTicks(120, 48, 52, 162, 0.25, 1)}
                            ${buildSegmentTicks(120, 48, 52, 162, 0.75, 1)}
                            ${buildSegmentTicks(120, 48, 262, 162, 0.25, 2)}
                            ${buildSegmentTicks(120, 48, 262, 162, 0.75, 2)}
                        </g>
                        ${normalLabel(120, 36, angle, "A", { fill: "#0f172a", anchor: "middle" })}
                        ${normalLabel(40, 172, angle, "B", { fill: "#0f172a", anchor: "middle" })}
                        ${normalLabel(274, 172, angle, "C", { fill: "#0f172a", anchor: "middle" })}
                        ${normalLabel(71, 105, angle, "D", { fill: "#2563eb", anchor: "end" })}
                        ${normalLabel(206, 105, angle, "E", { fill: "#2563eb", anchor: "start" })}
                        ${normalLabel(138.5, 93, angle, deLabel, { fill: deIsTarget ? "#dc2626" : "#1e40af", anchor: "middle" })}
                        ${normalLabel(157, 178, angle, bcLabel, { fill: !deIsTarget ? "#dc2626" : "#0f172a", anchor: "middle" })}
                    </svg>
                </div>
            `;
        };

        const buildTrapezoidProblemSvg = (adLabel, efLabel, bcLabel, efIsTarget) => {
            const angle = getRandomAngle();
            const viewBox = computeDynamicViewBox([
                [90, 44], [230, 44], [40, 182], [280, 182], [62, 110], [258, 110]
            ], angle, 20);
            return `
                <div style="margin: 10px 0 4px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="${viewBox}" style="width: 100%; max-width: 300px; height: auto;">
                        <g transform="rotate(${angle} ${CX} ${CY})">
                            <polygon points="102,58 218,58 266,162 54,162" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                            <line x1="78" y1="110" x2="242" y2="110" stroke="${efIsTarget ? '#dc2626' : '#059669'}" stroke-width="2.2"/>
                            <circle cx="78" cy="110" r="3.5" fill="#059669"/>
                            <circle cx="242" cy="110" r="3.5" fill="#059669"/>
                            ${buildSegmentTicks(102, 58, 54, 162, 0.25, 1)}
                            ${buildSegmentTicks(102, 58, 54, 162, 0.75, 1)}
                            ${buildSegmentTicks(218, 58, 266, 162, 0.25, 2)}
                            ${buildSegmentTicks(218, 58, 266, 162, 0.75, 2)}
                        </g>
                        ${normalLabel(92, 46, angle, "A", { fill: "#0f172a", anchor: "end" })}
                        ${normalLabel(228, 46, angle, "D", { fill: "#0f172a", anchor: "start" })}
                        ${normalLabel(42, 174, angle, "B", { fill: "#0f172a", anchor: "middle" })}
                        ${normalLabel(278, 174, angle, "C", { fill: "#0f172a", anchor: "middle" })}
                        ${normalLabel(63, 110, angle, "E", { fill: "#059669", anchor: "end" })}
                        ${normalLabel(257, 110, angle, "F", { fill: "#059669", anchor: "start" })}
                        ${normalLabel(160, 44, angle, adLabel, { fill: "#0f172a", anchor: "middle" })}
                        ${normalLabel(160, 98, angle, efLabel, { fill: efIsTarget ? "#dc2626" : "#047857", anchor: "middle" })}
                        ${normalLabel(160, 179, angle, bcLabel, { fill: "#0f172a", anchor: "middle" })}
                    </svg>
                </div>
            `;
        };

        const buildTrisectPcProblemSvg = () => {
            const angle = getRandomAngle();
            const viewBox = computeDynamicViewBox([
                [120, 32], [36, 183], [280, 183], [68, 109], [169, 73], [233, 130], [175, 158]
            ], angle, 24);
            return `
                <div style="margin: 10px 0 4px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="${viewBox}" style="width: 100%; max-width: 300px; height: auto;">
                        <g transform="rotate(${angle} ${CX} ${CY})">
                            <polygon points="120,46 50,172 266,172" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                            <line x1="50" y1="172" x2="217.3" y2="130" stroke="#0f172a" stroke-width="1.8"/>
                            <line x1="85" y1="109" x2="266" y2="172" stroke="#2563eb" stroke-width="1.8"/>
                            <line x1="85" y1="109" x2="168.7" y2="88" stroke="#059669" stroke-width="2.2"/>
                            <circle cx="175.5" cy="140.5" r="3.8" fill="#dc2626"/>
                            <circle cx="85" cy="109" r="3.5" fill="#2563eb"/>
                            <circle cx="168.7" cy="88" r="3.5" fill="#059669"/>
                            <circle cx="217.3" cy="130" r="3.2" fill="#475569"/>
                            <!-- AB中点等長記号（AP・PB の各中点上に正確に配置） -->
                            ${buildSegmentTicks(120, 46, 50, 172, 0.25, 1)}
                            ${buildSegmentTicks(120, 46, 50, 172, 0.75, 1)}
                            <!-- AC3等分（AE = EF = FC）の等長記号：各2本線を各中点上に正確に配置 -->
                            ${buildSegmentTicks(120, 46, 266, 172, 1 / 6, 2)}
                            ${buildSegmentTicks(120, 46, 266, 172, 3 / 6, 2)}
                            ${buildSegmentTicks(120, 46, 266, 172, 5 / 6, 2)}
                        </g>
                        ${normalLabel(120, 34, angle, "A", { fill: "#0f172a", anchor: "middle" })}
                        ${normalLabel(38, 181, angle, "B", { fill: "#0f172a", anchor: "middle" })}
                        ${normalLabel(278, 181, angle, "C", { fill: "#0f172a", anchor: "middle" })}
                        ${normalLabel(70, 109, angle, "P", { fill: "#2563eb", anchor: "end" })}
                        ${normalLabel(169, 75, angle, "E", { fill: "#059669", anchor: "middle" })}
                        ${normalLabel(231, 130, angle, "F", { fill: "#475569", anchor: "start" })}
                        ${normalLabel(175, 156, angle, "Q", { fill: "#dc2626", anchor: "middle" })}
                    </svg>
                </div>
            `;
        };

        const patterns = [
            () => {
                const de = (Math.floor(Math.random() * 6) + 3) * 2;
                const bc = de * 2;
                return {
                    problem: `
                        <div>下の図で、辺 $\\mathrm{AB}$、$\\mathrm{AC}$ の中点をそれぞれ $\\mathrm{D}$、$\\mathrm{E}$ とするとき、$x$ の値を求めなさい。</div>
                        ${buildTriangleProblemSvg(`${de} cm`, `x cm`, false)}
                    `,
                    answer: `$x = ${bc}$`,
                    explanation: `
                        $\\triangle \\mathrm{ABC}$ で $\\mathrm{D}$、$\\mathrm{E}$ はそれぞれ $\\mathrm{AB}$、$\\mathrm{AC}$ の中点なので、中点連結定理より<br>
                        $$\\mathrm{DE} = \\frac{1}{2}\\mathrm{BC}$$<br>
                        よって $x = 2 \\times ${de} = ${bc}$ です。<br>
                        <strong>$x = ${bc}$</strong>
                    `
                };
            },
            () => {
                const de = Math.floor(Math.random() * 8) + 4;
                const bc = de * 2;
                return {
                    problem: `
                        <div>下の図で、辺 $\\mathrm{AB}$、$\\mathrm{AC}$ の中点をそれぞれ $\\mathrm{D}$、$\\mathrm{E}$ とするとき、$x$ の値を求めなさい。</div>
                        ${buildTriangleProblemSvg(`x cm`, `${bc} cm`, true)}
                    `,
                    answer: `$x = ${de}$`,
                    explanation: `
                        中点連結定理より $\\mathrm{DE} = \\frac{1}{2}\\mathrm{BC}$ なので、<br>
                        $$x = \\frac{1}{2} \\times ${bc} = ${de}$$<br>
                        <strong>$x = ${de}$</strong>
                    `
                };
            },
            () => {
                const ad = (Math.floor(Math.random() * 5) + 2) * 2;
                const bc = ad + (Math.floor(Math.random() * 4) + 2) * 2;
                const ef = (ad + bc) / 2;
                return {
                    problem: `
                        <div>下の台形 $\\mathrm{ABCD}$（AD／／BC）で、辺 $\\mathrm{AB}$、$\\mathrm{CD}$ の中点をそれぞれ $\\mathrm{E}$、$\\mathrm{F}$ とするとき、$x$ の値を求めなさい。</div>
                        ${buildTrapezoidProblemSvg(`${ad} cm`, `x cm`, `${bc} cm`, true)}
                    `,
                    answer: `$x = ${ef}$`,
                    explanation: `
                        台形の中点連結定理より、$\\mathrm{EF}$ は $\\mathrm{AD}$ と $\\mathrm{BC}$ の平均（和の半分）になる。<br>
                        $$x = \\frac{${ad} + ${bc}}{2} = ${ef}$$<br>
                        <strong>$x = ${ef}$</strong>
                    `
                };
            },
            () => {
                const qf = Math.floor(Math.random() * 4) + 2;
                const bq = qf * 3;
                const bf = qf + bq;
                return {
                    problem: `
                        <div>下の不等辺三角形 $\\triangle \\mathrm{ABC}$ で、点 $\\mathrm{P}$ は辺 $\\mathrm{AB}$ の中点、点 $\\mathrm{E}$、$\\mathrm{F}$ は辺 $\\mathrm{AC}$ を3等分する点（$\\mathrm{AE}=\\mathrm{EF}=\\mathrm{FC}$）である。$\\mathrm{PC}$ と $\\mathrm{BF}$ の交点を $\\mathrm{Q}$ とし、$\\mathrm{BF} = ${bf}\\text{ cm}$ のとき、$\\mathrm{BQ}$ の長さ $x$ を求めなさい。</div>
                        ${buildTrisectPcProblemSvg()}
                    `,
                    answer: `$x = ${bq}$`,
                    explanation: `
                        $\\triangle \\mathrm{ABF}$ で $\\mathrm{P}$ は $\\mathrm{AB}$ の中点、$\\mathrm{E}$ は $\\mathrm{AF}$ の中点なので、中点連結定理より $\\mathrm{PE} = \\frac{1}{2}\\mathrm{BF}$ かつ PE／／FC。<br>
                        $\\triangle \\mathrm{QPE} \\sim \\triangle \\mathrm{QCF}$ であり、$\\mathrm{PE} = \\frac{1}{2}\\mathrm{BF}$ かつ $\\mathrm{FC} = \\frac{1}{3}\\mathrm{AC}$ より、比を整理すると $\\mathrm{BQ} : \\mathrm{QF} = 3 : 1$ となる。<br>
                        よって $x = \\mathrm{BQ} = \\frac{3}{4}\\mathrm{BF} = \\frac{3}{4} \\times ${bf} = ${bq}$ です。<br>
                        <strong>$x = ${bq}$</strong>
                    `
                };
            },
            () => {
                return {
                    problem: `
                        <div>下の不等辺三角形 $\\triangle \\mathrm{ABC}$ で、点 $\\mathrm{P}$ は辺 $\\mathrm{AB}$ の中点、点 $\\mathrm{E}$、$\\mathrm{F}$ は辺 $\\mathrm{AC}$ を3等分する点（$\\mathrm{AE}=\\mathrm{EF}=\\mathrm{FC}$）である。$\\mathrm{PC}$ と $\\mathrm{BF}$ の交点を $\\mathrm{Q}$ とするとき、線分の比 $\\mathrm{PE} : \\mathrm{BQ}$ を最も簡単な整数の比で表しなさい。</div>
                        ${buildTrisectPcProblemSvg()}
                    `,
                    answer: `$\\mathrm{PE} : \\mathrm{BQ} = 2 : 3$`,
                    explanation: `
                        $\\triangle \\mathrm{ABF}$ において $\\mathrm{P}$ は $\\mathrm{AB}$ の中点、$\\mathrm{E}$ は $\\mathrm{AF}$ の中点なので、中点連結定理より $\\mathrm{PE} = \\frac{1}{2}\\mathrm{BF}$。<br>
                        また、PE／／FC より $\\triangle \\mathrm{QPE} \\sim \\triangle \\mathrm{QCF}$ で、$\\mathrm{BQ} : \\mathrm{QF} = 3 : 1$ なので $\\mathrm{BQ} = \\frac{3}{4}\\mathrm{BF}$。<br>
                        したがって $\\mathrm{PE} : \\mathrm{BQ} = \\frac{1}{2}\\mathrm{BF} : \\frac{3}{4}\\mathrm{BF} = 2 : 3$ です。<br>
                        <strong>$\\mathrm{PE} : \\mathrm{BQ} = 2 : 3$</strong>
                    `
                };
            }
        ];

        const pick = patterns[Math.floor(Math.random() * patterns.length)];
        return pick();
    }
},
// formulaData["平面図形"] の中に以下の単元を追加してください
"三角形の重心": {
    level: "公立",
    formula: `
        <div>三角形の1つの頂点から反対の辺の中点を結ぶ線分を<strong>中線</strong>と呼ぶ。中線同士の交点は1点で交わり、その点を<strong>重心</strong>という。</div>

        <div style="margin: 10px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
            <svg viewBox="0 0 280 175" width="260" height="162" style="max-width: 100%; height: auto;">
                <!-- △AGE を薄く赤く塗る -->
                <polygon points="105,22 127,106 174.5,85" fill="#fecaca" fill-opacity="0.7" stroke="none"/>
                <!-- 外枠 △ABC -->
                <polygon points="105,22 32,148 244,148" fill="none" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                <!-- 3本の中線 AD, BE, CF -->
                <line x1="105" y1="22" x2="138" y2="148" stroke="#2563eb" stroke-width="1.8"/>
                <line x1="32" y1="148" x2="174.5" y2="85" stroke="#2563eb" stroke-width="1.8"/>
                <line x1="244" y1="148" x2="68.5" y2="85" stroke="#2563eb" stroke-width="1.8"/>
                <!-- 中点 D, E, F -->
                <circle cx="138" cy="148" r="3.2" fill="#0f172a"/>
                <circle cx="174.5" cy="85" r="3.2" fill="#0f172a"/>
                <circle cx="68.5" cy="85" r="3.2" fill="#0f172a"/>
                <!-- 重心 G -->
                <circle cx="127" cy="106" r="4" fill="#dc2626"/>
                <!-- 頂点・中点・重心ラベル -->
                <text x="105" y="14" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
                <text x="21" y="156" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">B</text>
                <text x="255" y="156" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">C</text>
                <text x="138" y="163" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">D</text>
                <text x="186" y="83" font-size="13" font-weight="bold" text-anchor="start" fill="#0f172a">E</text>
                <text x="56" y="83" font-size="13" font-weight="bold" text-anchor="end" fill="#0f172a">F</text>
                <text x="115" y="114" font-size="13" font-weight="bold" text-anchor="end" fill="#dc2626">G</text>
            </svg>
        </div>

        <div style="margin-top: 6px; padding-top: 8px; border-top: 1px dashed #cbd5e1;">
            <div><strong>【重心の性質】</strong></div>
            <div style="margin-top: 4px;">
                <strong>① 重心 $\\mathrm{G}$ は中線を $2 : 1$ に内分する。</strong><br>
                $$\\mathrm{AG} : \\mathrm{GD} = \\mathrm{BG} : \\mathrm{GE} = \\mathrm{CG} : \\mathrm{GF} = 2 : 1$$
            </div>
            <div style="margin-top: 4px;">
                <strong>② 6つに分けた三角形は面積が全て等しい。</strong><br>
                $$\\triangle \\mathrm{AGE} = \\frac{1}{6}\\triangle \\mathrm{ABC}$$
            </div>
            <div style="margin-top: 8px; font-weight: bold; color: #1e40af;">
                ※問題の中に中点があったら重心が使えるかもしれない。
            </div>
        </div>
    `,
    selfCheck: [
        "重心 $\\mathrm{G}$ が中線を分ける比 $2 : 1$ について、「頂点側が $2$、辺（中点）側が $1$」を逆にしていないか？（例：$\\mathrm{CG}$ は中線 $\\mathrm{CF}$ 全体の $\\frac{2}{3}$）",
        "中点 $\\mathrm{D}$ が辺 $\\mathrm{AB}$ の中点であることから、$\\mathrm{AD} = \\frac{1}{2}\\mathrm{AB}$ と正しく半分にできているか？",
        "面積比を求めるとき、重心と3つの中線で分けられた6個の小三角形の面積がすべて等しい（各 $\\frac{1}{6}\\triangle \\mathrm{ABC}$）ことを使えているか？（$\\triangle \\mathrm{GBD}$ は $1$ 個分、$\\triangle \\mathrm{ACD}$ は $3$ 個分なので $1 : 3$）"
    ],
    generateRandom: function () {
        const CX = 160;
        const CY = 130;
        const getRandomAngle = () => Math.floor(Math.random() * 360);

        const rotatePoint = (x, y, angleDeg) => {
            const rad = (angleDeg * Math.PI) / 180;
            const cos = Math.cos(rad);
            const sin = Math.sin(rad);
            const dx = x - CX;
            const dy = y - CY;
            return {
                x: Number((CX + dx * cos - dy * sin).toFixed(2)),
                y: Number((CY + dx * sin + dy * cos).toFixed(2))
            };
        };

        const normalLabel = (x, y, angleDeg, text, opts = {}) => {
            const pt = rotatePoint(x, y, angleDeg);
            const fill = opts.fill || "#0f172a";
            const anchor = opts.anchor || "middle";
            const fontSize = opts.fontSize || 13;
            return `<text x="${pt.x}" y="${pt.y}" font-size="${fontSize}" font-weight="bold" text-anchor="${anchor}" dominant-baseline="central" fill="${fill}">${text}</text>`;
        };

        const computeDynamicViewBox = (basePoints, angleDeg, pad = 22) => {
            const rotated = basePoints.map(([x, y]) => rotatePoint(x, y, angleDeg));
            let minX = Infinity;
            let maxX = -Infinity;
            let minY = Infinity;
            let maxY = -Infinity;
            rotated.forEach(p => {
                if (p.x < minX) minX = p.x;
                if (p.x > maxX) maxX = p.x;
                if (p.y < minY) minY = p.y;
                if (p.y > maxY) maxY = p.y;
            });
            const x = Math.floor(minX - pad);
            const y = Math.floor(minY - pad);
            const w = Math.ceil((maxX - minX) + pad * 2);
            const h = Math.ceil((maxY - minY) + pad * 2);
            return `${x} ${y} ${w} ${h}`;
        };

        const buildSegmentTicks = (x1, y1, x2, y2, ratio, count, halfLen = 5, gap = 3.5) => {
            const dx = x2 - x1;
            const dy = y2 - y1;
            const len = Math.hypot(dx, dy) || 1;
            const tx = dx / len;
            const ty = dy / len;
            const nx = -ty;
            const ny = tx;

            const mx = x1 + dx * ratio;
            const my = y1 + dy * ratio;

            const lines = [];
            for (let i = 0; i < count; i++) {
                const shift = (i - (count - 1) / 2) * gap;
                const cx = mx + tx * shift;
                const cy = my + ty * shift;
                const sx = (cx - nx * halfLen).toFixed(2);
                const sy = (cy - ny * halfLen).toFixed(2);
                const ex = (cx + nx * halfLen).toFixed(2);
                const ey = (cy + ny * halfLen).toFixed(2);
                lines.push(`<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="#475569" stroke-width="1.5"/>`);
            }
            return lines.join("");
        };

        const buildCentroidProblemSvg = () => {
            const angle = getRandomAngle();
            const viewBox = computeDynamicViewBox([
                [105, 22], [32, 174], [274, 174], [61, 96], [153, 180], [143, 108]
            ], angle, 22);

            return `
                <div style="margin: 10px 0 4px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="${viewBox}" style="width: 100%; max-width: 300px; height: auto;">
                        <g transform="rotate(${angle} ${CX} ${CY})">
                            <polygon points="105,34 44,166 262,166" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                            <line x1="262" y1="166" x2="74.5" y2="100" stroke="#2563eb" stroke-width="1.9"/>
                            <line x1="105" y1="34" x2="153" y2="166" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3"/>
                            <line x1="137" y1="122" x2="44" y2="166" stroke="#059669" stroke-width="1.6" stroke-dasharray="4,3"/>
                            ${buildSegmentTicks(105, 34, 44, 166, 0.25, 1)}
                            ${buildSegmentTicks(105, 34, 44, 166, 0.75, 1)}
                            ${buildSegmentTicks(44, 166, 262, 166, 0.25, 2)}
                            ${buildSegmentTicks(44, 166, 262, 166, 0.75, 2)}
                            <circle cx="74.5" cy="100" r="3.4" fill="#2563eb"/>
                            <circle cx="153" cy="166" r="3.2" fill="#475569"/>
                            <circle cx="137" cy="122" r="4" fill="#dc2626"/>
                        </g>
                        ${normalLabel(105, 22, angle, "A", { fill: "#0f172a", anchor: "middle" })}
                        ${normalLabel(32, 174, angle, "B", { fill: "#0f172a", anchor: "middle" })}
                        ${normalLabel(274, 174, angle, "C", { fill: "#0f172a", anchor: "middle" })}
                        ${normalLabel(61, 96, angle, "D", { fill: "#2563eb", anchor: "end" })}
                        ${normalLabel(153, 180, angle, "E", { fill: "#475569", anchor: "middle" })}
                        ${normalLabel(143, 108, angle, "G", { fill: "#dc2626", anchor: "start" })}
                    </svg>
                </div>
            `;
        };

        const cases = [
            { ab: 8, cd: 7 },
            { ab: 10, cd: 9 },
            { ab: 12, cd: 8 },
            { ab: 6, cd: 10 },
            { ab: 14, cd: 11 }
        ];

        const chosen = cases[Math.floor(Math.random() * cases.length)];
        const ab = chosen.ab;
        const cd = chosen.cd;
        const ad = ab / 2;
        const cgNum = cd * 2;
        const cgText = (cgNum % 3 === 0) ? `${cgNum / 3}` : `\\frac{${cgNum}}{3}`;

        return {
            problem: `
                <div>$\\triangle \\mathrm{ABC}$ において，$\\mathrm{AB}=${ab}$，$\\mathrm{CD}=${cd}$，$\\mathrm{G}$ が重心であるとき，次の問いに答えなさい。</div>
                <div style="margin-top: 4px;">
                    (1) 次の線分の長さを求めなさい。<br>
                    ① $\\mathrm{AD}$　　② $\\mathrm{CG}$<br>
                    (2) 面積の比 $\\triangle \\mathrm{GBD} : \\triangle \\mathrm{ACD}$ を最も簡単な整数の比で表しなさい。
                </div>
                ${buildCentroidProblemSvg()}
            `,
            answer: `(1) ① $\\mathrm{AD} = ${ad}$　② $\\mathrm{CG} = ${cgText}$　　(2) $\\triangle \\mathrm{GBD} : \\triangle \\mathrm{ACD} = 1 : 3$`,
            explanation: `
                <strong>(1)</strong><br>
                ① $\\mathrm{G}$ は $\\triangle \\mathrm{ABC}$ の重心なので，中線 $\\mathrm{CD}$ と辺 $\\mathrm{AB}$ の交点 $\\mathrm{D}$ は $\\mathrm{AB}$ の中点である。<br>
                よって $$\\mathrm{AD} = \\frac{1}{2}\\mathrm{AB} = \\frac{1}{2} \\times ${ab} = ${ad}$$<br>
                ② 重心 $\\mathrm{G}$ は中線 $\\mathrm{CD}$ を $2 : 1$ に内分するので，$\\mathrm{CG} : \\mathrm{GD} = 2 : 1$ より $\\mathrm{CG} = \\frac{2}{3}\\mathrm{CD}$。<br>
                よって $$\\mathrm{CG} = \\frac{2}{3} \\times ${cd} = ${cgText}$$<br><br>
                <strong>(2)</strong><br>
                重心と3つの中線によって分けられる6つの三角形の面積はすべて等しく，それぞれ $\\frac{1}{6}\\triangle \\mathrm{ABC}$ である。<br>
                ・$\\triangle \\mathrm{GBD}$ はそのうちの $1$ つ分なので $\\triangle \\mathrm{GBD} = \\frac{1}{6}\\triangle \\mathrm{ABC}$<br>
                ・$\\triangle \\mathrm{ACD}$ は $\\triangle \\mathrm{ABC}$ の半分（$3$ つ分）なので $\\triangle \\mathrm{ACD} = \\frac{3}{6}\\triangle \\mathrm{ABC} = \\frac{1}{2}\\triangle \\mathrm{ABC}$<br>
                したがって $$\\triangle \\mathrm{GBD} : \\triangle \\mathrm{ACD} = \\frac{1}{6} : \\frac{3}{6} = 1 : 3$$<br>
                <strong>答え：(1) ① $${ad}$　② $${cgText}$　(2) $1 : 3$</strong>
            `
        };
    }
},
"三角形の垂心": {
    level: "難関私立",
    formula: `
        <div>三角形の頂点から引いた垂線は1点で交わり、その交点を<strong>垂心(点G)</strong>という。<br>
        垂心があると<strong>パッタンパターンの相似</strong>ができるので長さや面積比を求めることができる。</div>

        <div style="margin: 10px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
            <svg viewBox="0 0 280 184" width="280" height="184" style="max-width: 100%; height: auto;">
                <!-- 垂心 G が少し下に来る三角形: A(95,22), B(35,154), C(245,154) -->
                <!-- D(95,154), E(126.65,49.85), F(70.96,74.89), G(95,85.82) -->
                <polygon points="95,22 35,154 245,154" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                <!-- 垂線 AD, BE, CF -->
                <line x1="95" y1="22" x2="95" y2="154" stroke="#2563eb" stroke-width="1.8"/>
                <line x1="35" y1="154" x2="126.65" y2="49.85" stroke="#2563eb" stroke-width="1.8"/>
                <line x1="245" y1="154" x2="70.96" y2="74.89" stroke="#2563eb" stroke-width="1.8"/>
                <!-- 直角マーク D, E, F -->
                <polyline points="95,145.5 103.5,145.5 103.5,154" fill="none" stroke="#0f172a" stroke-width="1.3"/>
                <polyline points="121.03,56.23 127.41,61.85 133.03,55.47" fill="none" stroke="#0f172a" stroke-width="1.3"/>
                <polyline points="67.44,82.63 75.18,86.15 78.70,78.41" fill="none" stroke="#0f172a" stroke-width="1.3"/>

                <!-- 等角マーク ○（角の二等分線上にフィット配置） -->
                <!-- ∠AGE 付近 -->
                <circle cx="99.1" cy="75.1" r="2.3" fill="none" stroke="#dc2626" stroke-width="1.35"/>
                <!-- ∠BGD 付近 -->
                <circle cx="90.9" cy="96.6" r="2.3" fill="none" stroke="#dc2626" stroke-width="1.35"/>
                <!-- ∠BAD 付近 -->
                <circle cx="92.3" cy="34.7" r="2.3" fill="none" stroke="#dc2626" stroke-width="1.35"/>
                <!-- ∠BCG 付近（左へ移動して角の内側にフィット） -->
                <circle cx="224.5" cy="148.0" r="2.3" fill="none" stroke="#dc2626" stroke-width="1.35"/>

                <!-- 等角マーク ×（角の二等分線上にフィット配置） -->
                <!-- ∠AGF 付近 -->
                <g stroke="#2563eb" stroke-width="1.35">
                    <line x1="87.0" y1="74.4" x2="90.6" y2="78.0"/>
                    <line x1="90.6" y1="74.4" x2="87.0" y2="78.0"/>
                </g>
                <!-- ∠CGD 付近 -->
                <g stroke="#2563eb" stroke-width="1.35">
                    <line x1="105.0" y1="99.4" x2="108.6" y2="103.0"/>
                    <line x1="108.6" y1="99.4" x2="105.0" y2="103.0"/>
                </g>
                <!-- ∠ABD 付近 -->
                <g stroke="#2563eb" stroke-width="1.35">
                    <line x1="45.8" y1="144.1" x2="49.4" y2="147.7"/>
                    <line x1="49.4" y1="144.1" x2="45.8" y2="147.7"/>
                </g>
                <!-- ∠ACF 付近 -->
                <g stroke="#2563eb" stroke-width="1.35">
                    <line x1="224.7" y1="140.3" x2="228.3" y2="143.9"/>
                    <line x1="228.3" y1="140.3" x2="224.7" y2="143.9"/>
                </g>

                <!-- 垂線の足 D, E, F -->
                <circle cx="95" cy="154" r="3" fill="#0f172a"/>
                <circle cx="126.65" cy="49.85" r="3" fill="#0f172a"/>
                <circle cx="70.96" cy="74.89" r="3" fill="#0f172a"/>
                <!-- 垂心 G -->
                <circle cx="95" cy="85.82" r="4" fill="#dc2626"/>
                <!-- ラベル -->
                <text x="95" y="12" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
                <text x="24" y="164" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">B</text>
                <text x="256" y="164" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">C</text>
                <text x="95" y="170" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">D</text>
                <text x="136" y="45" font-size="13" font-weight="bold" text-anchor="start" fill="#0f172a">E</text>
                <text x="60" y="72" font-size="13" font-weight="bold" text-anchor="end" fill="#0f172a">F</text>
                <text x="104" y="101" font-size="13" font-weight="bold" text-anchor="start" fill="#dc2626">G</text>
            </svg>
        </div>

        <div style="margin-top: 6px; padding-top: 8px; border-top: 1px dashed #cbd5e1;">
            <div><strong>【垂心と相似のポイント】</strong></div>
            <div style="margin-top: 4px;">
                ・3本の垂線が交わる点（垂心 $\\mathrm{G}$）の周りには、直角三角形どうしの相似（パッタンパターンの相似）がいくつも生まれる。<br>
                ・たとえば $\\triangle \\mathrm{BDG} \\sim \\triangle \\mathrm{ADC}$ や $\\triangle \\mathrm{AEG} \\sim \\triangle \\mathrm{ADC}$ などを利用して、線分の長さや面積比を求める。
            </div>
        </div>
    `,
    selfCheck: [
        "「パッタンパターンの相似」で、対応する頂点・辺の順序を逆にしていないか？",
        "垂心 $\\mathrm{G}$ は中線（$2 : 1$）ではなく「垂線の交点」であることに注意し、重心と混同していないか？",
        "四角形の面積を求めるとき、全体の三角形から周りの直角三角形を引く（例：$\\text{四角形}\\mathrm{GDCE} = \\triangle \\mathrm{ADC} - \\triangle \\mathrm{AGE}$）工夫ができているか？",
        "相似な三角形の面積比は「相似比の2乗」、高さや底辺が共通な三角形の面積比は「底辺や高さの比」と使い分けられているか？"
    ],
    generateRandom: function () {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const fmtFrac = (num, den) => {
            if (num === 0) return "0";
            const g = gcd(Math.abs(num), Math.abs(den));
            const n = num / g;
            const d = den / g;
            return d === 1 ? `${n}` : `\\frac{${n}}{${d}}`;
        };

        const datasets = [
            { bd: 3, dc: 6, ad: 6 },
            { bd: 4, dc: 8, ad: 8 },
            { bd: 2, dc: 6, ad: 4 },
            { bd: 3, dc: 8, ad: 6 },
            { bd: 6, dc: 12, ad: 12 }
        ];

        const { bd, dc, ad } = datasets[Math.floor(Math.random() * datasets.length)];

        const buildExactOrthocenterSvg = (options = {}) => {
            const { showCF = false, highlightPoly = null } = options;
            const bc = bd + dc;
            const gd = (bd * dc) / ad;

            const acLen2 = dc * dc + ad * ad;
            const tE = (-bd * dc + ad * ad) / acLen2;
            const exMath = bd + tE * dc;
            const eyMath = ad - tE * ad;

            const abLen2 = bd * bd + ad * ad;
            const tF = ((bc - bd) * (-bd) + (0 - ad) * (-ad)) / abLen2;
            const fxMath = bd - tF * bd;
            const fyMath = ad - tF * ad;

            const scale = Math.min(210 / bc, 130 / ad);
            const padX = (320 - bc * scale) / 2;
            const padY = (260 - ad * scale) / 2 + ad * scale;

            const toSvg = (mx, my) => ({
                x: Number((padX + mx * scale).toFixed(2)),
                y: Number((padY - my * scale).toFixed(2))
            });

            const pA = toSvg(bd, ad);
            const pB = toSvg(0, 0);
            const pC = toSvg(bc, 0);
            const pD = toSvg(bd, 0);
            const pE = toSvg(exMath, eyMath);
            const pF = toSvg(fxMath, fyMath);
            const pG = toSvg(bd, gd);

            const rightAngleMark = (vertex, dir1Pt, dir2Pt, size = 8.5) => {
                const v1x = dir1Pt.x - vertex.x;
                const v1y = dir1Pt.y - vertex.y;
                const l1 = Math.hypot(v1x, v1y) || 1;
                const u1x = (v1x / l1) * size;
                const u1y = (v1y / l1) * size;

                const v2x = dir2Pt.x - vertex.x;
                const v2y = dir2Pt.y - vertex.y;
                const l2 = Math.hypot(v2x, v2y) || 1;
                const u2x = (v2x / l2) * size;
                const u2y = (v2y / l2) * size;

                const q1 = `${(vertex.x + u1x).toFixed(2)},${(vertex.y + u1y).toFixed(2)}`;
                const q2 = `${(vertex.x + u1x + u2x).toFixed(2)},${(vertex.y + u1y + u2y).toFixed(2)}`;
                const q3 = `${(vertex.x + u2x).toFixed(2)},${(vertex.y + u2y).toFixed(2)}`;
                return `<polyline points="${q1} ${q2} ${q3}" fill="none" stroke="#0f172a" stroke-width="1.3"/>`;
            };

            const CX = 160;
            const CY = 130;
            const angle = Math.floor(Math.random() * 360);

            const rotatePt = (x, y) => {
                const rad = (angle * Math.PI) / 180;
                const cos = Math.cos(rad);
                const sin = Math.sin(rad);
                const dx = x - CX;
                const dy = y - CY;
                return {
                    x: Number((CX + dx * cos - dy * sin).toFixed(2)),
                    y: Number((CY + dx * sin + dy * cos).toFixed(2))
                };
            };

            const triCenter = {
                x: (pA.x + pB.x + pC.x) / 3,
                y: (pA.y + pB.y + pC.y) / 3
            };
            const pushOut = (pt, dist) => {
                const vx = pt.x - triCenter.x;
                const vy = pt.y - triCenter.y;
                const l = Math.hypot(vx, vy) || 1;
                return { x: pt.x + (vx / l) * dist, y: pt.y + (vy / l) * dist };
            };

            const lblA = pushOut(pA, 15);
            const lblB = pushOut(pB, 16);
            const lblC = pushOut(pC, 16);
            const lblD = { x: pD.x, y: pD.y + 15 };
            const lblE = pushOut(pE, 14);
            const lblF = pushOut(pF, 14);
            const lblG = { x: pG.x + 11, y: pG.y + 12 };

            const allPoints = [lblA, lblB, lblC, lblD, lblE, lblG];
            if (showCF) allPoints.push(lblF);

            const rotatedAll = allPoints.map(p => rotatePt(p.x, p.y));
            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
            rotatedAll.forEach(p => {
                if (p.x < minX) minX = p.x;
                if (p.x > maxX) maxX = p.x;
                if (p.y < minY) minY = p.y;
                if (p.y > maxY) maxY = p.y;
            });
            const pad = 20;
            const viewBox = `${Math.floor(minX - pad)} ${Math.floor(minY - pad)} ${Math.ceil(maxX - minX + pad * 2)} ${Math.ceil(maxY - minY + pad * 2)}`;

            const makeLabel = (pt, text, color = "#0f172a") => {
                const r = rotatePt(pt.x, pt.y);
                return `<text x="${r.x}" y="${r.y}" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${color}">${text}</text>`;
            };

            let highlightSvg = "";
            if (highlightPoly === "GBD_ACD") {
                highlightSvg = `
                    <polygon points="${pG.x},${pG.y} ${pB.x},${pB.y} ${pD.x},${pD.y}" fill="#bbf7d0" fill-opacity="0.65"/>
                    <polygon points="${pA.x},${pA.y} ${pC.x},${pC.y} ${pD.x},${pD.y}" fill="#dbeafe" fill-opacity="0.5"/>
                `;
            } else if (highlightPoly === "GDCE") {
                highlightSvg = `
                    <polygon points="${pG.x},${pG.y} ${pD.x},${pD.y} ${pC.x},${pC.y} ${pE.x},${pE.y}" fill="#fde68a" fill-opacity="0.6"/>
                `;
            } else if (highlightPoly === "AGE_BGD") {
                highlightSvg = `
                    <polygon points="${pA.x},${pA.y} ${pG.x},${pG.y} ${pE.x},${pE.y}" fill="#fecaca" fill-opacity="0.65"/>
                    <polygon points="${pG.x},${pG.y} ${pB.x},${pB.y} ${pD.x},${pD.y}" fill="#bbf7d0" fill-opacity="0.65"/>
                `;
            } else if (highlightPoly === "AGF_ABC") {
                highlightSvg = `
                    <polygon points="${pA.x},${pA.y} ${pG.x},${pG.y} ${pF.x},${pF.y}" fill="#ddd6fe" fill-opacity="0.7"/>
                `;
            }

            return `
                <div style="margin: 10px 0 4px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="${viewBox}" style="width: 100%; max-width: 300px; height: auto;">
                        <g transform="rotate(${angle} ${CX} ${CY})">
                            ${highlightSvg}
                            <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="none" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                            <line x1="${pA.x}" y1="${pA.y}" x2="${pD.x}" y2="${pD.y}" stroke="#2563eb" stroke-width="1.8"/>
                            <line x1="${pB.x}" y1="${pB.y}" x2="${pE.x}" y2="${pE.y}" stroke="#2563eb" stroke-width="1.8"/>
                            ${showCF ? `<line x1="${pC.x}" y1="${pC.y}" x2="${pF.x}" y2="${pF.y}" stroke="#2563eb" stroke-width="1.8"/>` : ""}
                            ${rightAngleMark(pD, pA, pC)}
                            ${rightAngleMark(pE, pB, pC)}
                            ${showCF ? rightAngleMark(pF, pC, pB) : ""}
                            <circle cx="${pD.x}" cy="${pD.y}" r="3" fill="#0f172a"/>
                            <circle cx="${pE.x}" cy="${pE.y}" r="3" fill="#0f172a"/>
                            ${showCF ? `<circle cx="${pF.x}" cy="${pF.y}" r="3" fill="#0f172a"/>` : ""}
                            <circle cx="${pG.x}" cy="${pG.y}" r="4" fill="#dc2626"/>
                        </g>
                        ${makeLabel(lblA, "A")}
                        ${makeLabel(lblB, "B")}
                        ${makeLabel(lblC, "C")}
                        ${makeLabel(lblD, "D")}
                        ${makeLabel(lblE, "E")}
                        ${showCF ? makeLabel(lblF, "F") : ""}
                        ${makeLabel(lblG, "G", "#dc2626")}
                    </svg>
                </div>
            `;
        };

        const questionPatterns = [
            () => {
                const gdLatex = fmtFrac(bd * dc, ad);
                const rLeft = bd * bd;
                const rRight = ad * ad;
                const gR = gcd(rLeft, rRight);
                return {
                    problem: `
                        <div>不等辺三角形 $\\triangle \\mathrm{ABC}$ において、頂点 $\\mathrm{A}$ から辺 $\\mathrm{BC}$ に引いた垂線を $\\mathrm{AD}$、頂点 $\\mathrm{B}$ から辺 $\\mathrm{AC}$ に引いた垂線を $\\mathrm{BE}$ とし、$\\mathrm{AD}$ と $\\mathrm{BE}$ の交点を垂心 $\\mathrm{G}$ とする。<br>
                        $\\mathrm{BD} = ${bd}$、$\\mathrm{DC} = ${dc}$、$\\mathrm{AD} = ${ad}$ のとき、次の問いに答えなさい。</div>
                        <div style="margin-top: 4px;">
                            (1) 線分 $\\mathrm{GD}$ の長さを求めなさい。<br>
                            (2) 面積の比 $\\triangle \\mathrm{GBD} : \\triangle \\mathrm{ACD}$ を最も簡単な整数の比で表しなさい。
                        </div>
                        ${buildExactOrthocenterSvg({ showCF: false, highlightPoly: "GBD_ACD" })}
                    `,
                    answer: `(1) $\\mathrm{GD} = ${gdLatex}$<br>(2) $\\triangle \\mathrm{GBD} : \\triangle \\mathrm{ACD} = ${rLeft / gR} : ${rRight / gR}$`,
                    explanation: `
                        <strong>(1)</strong><br>
                        $\\triangle \\mathrm{BDG} \\sim \\triangle \\mathrm{ADC}$ より $\\mathrm{BD} : \\mathrm{AD} = \\mathrm{GD} : \\mathrm{CD}$ なので、<br>
                        $$${bd} : ${ad} = \\mathrm{GD} : ${dc} \\implies \\mathrm{GD} = ${gdLatex}$$<br>
                        <strong>(2)</strong><br>
                        $\\triangle \\mathrm{GBD} = \\frac{1}{2} \\times \\mathrm{BD} \\times \\mathrm{GD} = \\frac{1}{2} \\times ${bd} \\times ${gdLatex}$、$\\triangle \\mathrm{ACD} = \\frac{1}{2} \\times ${dc} \\times ${ad}$。<br>
                        比をとると $\\mathrm{BD}^2 : \\mathrm{AD}^2 = ${bd}^2 : ${ad}^2 = ${rLeft / gR} : ${rRight / gR}$ です。<br>
                        <strong>答え：(1) $${gdLatex}$<br>(2) $${rLeft / gR} : ${rRight / gR}$</strong>
                    `
                };
            },

            () => {
                const agNum = ad * ad - bd * dc;
                const agLatex = fmtFrac(agNum, ad);
                const ac2 = dc * dc + ad * ad;
                const qNum = dc * (ad * ad * ac2 - agNum * agNum);
                const tDen = (bd + dc) * ad * ad * ac2;
                const gQ = gcd(qNum, tDen);
                return {
                    problem: `
                        <div>不等辺三角形 $\\triangle \\mathrm{ABC}$ において、頂点 $\\mathrm{A}$ から辺 $\\mathrm{BC}$ に引いた垂線を $\\mathrm{AD}$、頂点 $\\mathrm{B}$ から辺 $\\mathrm{AC}$ に引いた垂線を $\\mathrm{BE}$ とし、$\\mathrm{AD}$ と $\\mathrm{BE}$ の交点を垂心 $\\mathrm{G}$ とする。<br>
                        $\\mathrm{BD} = ${bd}$、$\\mathrm{DC} = ${dc}$、$\\mathrm{AD} = ${ad}$ のとき、次の問いに答えなさい。</div>
                        <div style="margin-top: 4px;">
                            (1) 線分 $\\mathrm{AG}$ の長さを求めなさい。<br>
                            (2) 四角形 $\\mathrm{GDCE}$ と $\\triangle \\mathrm{ABC}$ の面積の比 $\\text{四角形}\\mathrm{GDCE} : \\triangle \\mathrm{ABC}$ を最も簡単な整数の比で表しなさい。
                        </div>
                        ${buildExactOrthocenterSvg({ showCF: false, highlightPoly: "GDCE" })}
                    `,
                    answer: `(1) $\\mathrm{AG} = ${agLatex}$<br>(2) $\\text{四角形}\\mathrm{GDCE} : \\triangle \\mathrm{ABC} = ${qNum / gQ} : ${tDen / gQ}$`,
                    explanation: `
                        <strong>(1)</strong><br>
                        $\\triangle \\mathrm{BDG} \\sim \\triangle \\mathrm{ADC}$ より $\\mathrm{GD} = \\frac{${bd} \\times ${dc}}{${ad}} = ${fmtFrac(bd * dc, ad)}$。<br>
                        よって $\\mathrm{AG} = \\mathrm{AD} - \\mathrm{GD} = ${ad} - ${fmtFrac(bd * dc, ad)} = ${agLatex}$。<br><br>
                        <strong>(2)</strong><br>
                        $\\triangle \\mathrm{AEG} \\sim \\triangle \\mathrm{ADC}$ より、面積比は $\\triangle \\mathrm{AEG} : \\triangle \\mathrm{ADC} = \\mathrm{AG}^2 : \\mathrm{AC}^2$。<br>
                        三平方の定理より $\\mathrm{AC}^2 = ${dc}^2 + ${ad}^2 = ${ac2}$ なので、$\\text{四角形}\\mathrm{GDCE} = \\triangle \\mathrm{ADC} - \\triangle \\mathrm{AEG}$ と $\\triangle \\mathrm{ABC} = \\frac{${bd + dc}}{${dc}}\\triangle \\mathrm{ADC}$ を比較すると、<br>
                        $$\\text{四角形}\\mathrm{GDCE} : \\triangle \\mathrm{ABC} = ${qNum / gQ} : ${tDen / gQ}$$<br>
                        <strong>答え：(1) $${agLatex}$<br>(2) $${qNum / gQ} : ${tDen / gQ}$</strong>
                    `
                };
            },

            () => {
                const gdLatex = fmtFrac(bd * dc, ad);
                const agNum = ad * ad - bd * dc;
                const ac2 = ad * ad + dc * dc;
                const left = agNum * agNum;
                const right = bd * bd * ac2;
                const gR = gcd(left, right);
                return {
                    problem: `
                        <div>不等辺三角形 $\\triangle \\mathrm{ABC}$ において、3つの頂点 $\\mathrm{A}$、$\\mathrm{B}$、$\\mathrm{C}$ から対辺に引いた垂線の足をそれぞれ $\\mathrm{D}$、$\\mathrm{E}$、$\\mathrm{F}$ とし、垂心を $\\mathrm{G}$ とする。<br>
                        $\\mathrm{BD} = ${bd}$、$\\mathrm{DC} = ${dc}$、$\\mathrm{AD} = ${ad}$ のとき、次の問いに答えなさい。</div>
                        <div style="margin-top: 4px;">
                            (1) 線分 $\\mathrm{GD}$ の長さを求めなさい。<br>
                            (2) 面積の比 $\\triangle \\mathrm{AGE} : \\triangle \\mathrm{BGD}$ を最も簡単な整数の比で表しなさい。
                        </div>
                        ${buildExactOrthocenterSvg({ showCF: true, highlightPoly: "AGE_BGD" })}
                    `,
                    answer: `(1) $\\mathrm{GD} = ${gdLatex}$<br>(2) $\\triangle \\mathrm{AGE} : \\triangle \\mathrm{BGD} = ${left / gR} : ${right / gR}$`,
                    explanation: `
                        <strong>(1)</strong><br>
                        $\\triangle \\mathrm{BDG} \\sim \\triangle \\mathrm{ADC}$ より $\\mathrm{BD} : \\mathrm{AD} = \\mathrm{GD} : \\mathrm{CD}$ なので $\\mathrm{GD} = \\frac{${bd} \\times ${dc}}{${ad}} = ${gdLatex}$。<br><br>
                        <strong>(2)</strong><br>
                        対頂角と直角が等しいので $\\triangle \\mathrm{AGE} \\sim \\triangle \\mathrm{BGD}$。相似比は斜辺の比 $\\mathrm{AG} : \\mathrm{BG}$ に等しい。<br>
                        $\\mathrm{AG} = ${ad} - ${gdLatex} = ${fmtFrac(agNum, ad)}$、三平方の定理より $\\mathrm{BG}^2 = ${bd}^2 + \\left(${gdLatex}\\right)^2 = ${fmtFrac(right, ad * ad)}$。<br>
                        面積比は相似比の2乗なので $\\mathrm{AG}^2 : \\mathrm{BG}^2 = ${left / gR} : ${right / gR}$ です。<br>
                        <strong>答え：(1) $${gdLatex}$<br>(2) $${left / gR} : ${right / gR}$</strong>
                    `
                };
            },

            () => {
                const agNum = ad * ad - bd * dc;
                const agLatex = fmtFrac(agNum, ad);
                const ab2 = bd * bd + ad * ad;
                const left = bd * agNum * agNum;
                const right = (bd + dc) * ad * ad * ab2;
                const gR = gcd(left, right);
                return {
                    problem: `
                        <div>不等辺三角形 $\\triangle \\mathrm{ABC}$ において、3つの頂点 $\\mathrm{A}$、$\\mathrm{B}$、$\\mathrm{C}$ から対辺に引いた垂線の足をそれぞれ $\\mathrm{D}$、$\\mathrm{E}$、$\\mathrm{F}$ とし、垂心を $\\mathrm{G}$ とする。<br>
                        $\\mathrm{BD} = ${bd}$、$\\mathrm{DC} = ${dc}$、$\\mathrm{AD} = ${ad}$ のとき、次の問いに答えなさい。</div>
                        <div style="margin-top: 4px;">
                            (1) 線分 $\\mathrm{AG}$ の長さを求めなさい。<br>
                            (2) 面積の比 $\\triangle \\mathrm{AGF} : \\triangle \\mathrm{ABC}$ を最も簡単な整数の比で表しなさい。
                        </div>
                        ${buildExactOrthocenterSvg({ showCF: true, highlightPoly: "AGF_ABC" })}
                    `,
                    answer: `(1) $\\mathrm{AG} = ${agLatex}$<br>(2) $\\triangle \\mathrm{AGF} : \\triangle \\mathrm{ABC} = ${left / gR} : ${right / gR}$`,
                    explanation: `
                        <strong>(1)</strong><br>
                        $\\triangle \\mathrm{BDG} \\sim \\triangle \\mathrm{ADC}$ より $\\mathrm{GD} = ${fmtFrac(bd * dc, ad)}$ なので、$\\mathrm{AG} = ${ad} - ${fmtFrac(bd * dc, ad)} = ${agLatex}$。<br><br>
                        <strong>(2)</strong><br>
                        $\\triangle \\mathrm{AGF} \\sim \\triangle \\mathrm{ABD}$ より、面積比は $\\triangle \\mathrm{AGF} : \\triangle \\mathrm{ABD} = \\mathrm{AG}^2 : \\mathrm{AB}^2$。<br>
                        三平方の定理より $\\mathrm{AB}^2 = ${bd}^2 + ${ad}^2 = ${ab2}$ なので、$\\triangle \\mathrm{ABD} : \\triangle \\mathrm{ABC} = ${bd} : ${bd + dc}$ と合わせると、<br>
                        $$\\triangle \\mathrm{AGF} : \\triangle \\mathrm{ABC} = ${left / gR} : ${right / gR}$$<br>
                        <strong>答え：(1) $${agLatex}$<br>(2) $${left / gR} : ${right / gR}$</strong>
                    `
                };
            }
        ];

        const pick = questionPatterns[Math.floor(Math.random() * questionPatterns.length)];
        return pick();
    }
},
"三角形の内心": {
    level: "公立",
    formula: `
        <div>三角形のそれぞれの頂点から引いた角の二等分線は1点に交わる。その点を<strong>内心</strong>と呼ぶ。<br>
        内心はその三角形の<strong>内接円の中心</strong>である。</div>

        <div style="margin: 10px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
            <svg viewBox="0 0 280 202" width="280" height="202" style="max-width: 100%; height: auto;">
                <!-- 座標: A(118,22), B(36,154), C(244,154), 内心 I(126.46,103.70), 内接円半径 r=50.30 -->
                <!-- 交点: D(80.36,82.59) on AB, E(131.66,154) on BC, F(171.88,78.45) on AC -->
                <!-- ADの中点: (99.18, 52.30) -->
                <polygon points="118,22 36,154 244,154" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                <!-- 内接円 -->
                <circle cx="126.46" cy="103.70" r="50.30" fill="#ecfdf5" fill-opacity="0.45" stroke="#059669" stroke-width="1.4" stroke-dasharray="4,3"/>

                <!-- 3本の角の二等分線（AE, BF, CD） -->
                <line x1="118" y1="22" x2="131.66" y2="154" stroke="#2563eb" stroke-width="1.5"/>
                <line x1="36" y1="154" x2="171.88" y2="78.45" stroke="#2563eb" stroke-width="1.5"/>
                <line x1="244" y1="154" x2="80.36" y2="82.59" stroke="#2563eb" stroke-width="1.5"/>

                <!-- 内心 I から辺 BC への垂線と直角マーク -->
                <line x1="126.46" y1="103.70" x2="126.46" y2="154" stroke="#059669" stroke-width="1.3" stroke-dasharray="2,2"/>
                <polyline points="126.46,146.5 133.96,146.5 133.96,154" fill="none" stroke="#0f172a" stroke-width="1.2"/>

                <!-- 等角マーク ○（∠A の二等分線の両側の半角にフィット） -->
                <circle cx="114.4" cy="37.6" r="2.2" fill="none" stroke="#dc2626" stroke-width="1.35"/>
                <circle cx="124.7" cy="36.5" r="2.2" fill="none" stroke="#dc2626" stroke-width="1.35"/>

                <!-- 等角マーク ×（∠B の二等分線の両側の半角にフィット） -->
                <g stroke="#2563eb" stroke-width="1.35">
                    <line x1="51.7" y1="147.8" x2="55.1" y2="151.2"/>
                    <line x1="55.1" y1="147.8" x2="51.7" y2="151.2"/>
                    <line x1="47.3" y1="139.9" x2="50.7" y2="143.3"/>
                    <line x1="50.7" y1="139.9" x2="47.3" y2="143.3"/>
                </g>

                <!-- 等角マーク △（∠C の各半角の二等分線上にフィット配置） -->
                <polygon points="211.7,145.6 209.9,148.8 213.5,148.8" fill="none" stroke="#d97706" stroke-width="1.3" stroke-linejoin="round"/>
                <polygon points="216.3,134.7 214.5,137.9 218.1,137.9" fill="none" stroke="#d97706" stroke-width="1.3" stroke-linejoin="round"/>

                <!-- 交点 D, E, F -->
                <circle cx="80.36" cy="82.59" r="3" fill="#0f172a"/>
                <circle cx="131.66" cy="154" r="3" fill="#0f172a"/>
                <circle cx="171.88" cy="78.45" r="3" fill="#0f172a"/>

                <!-- 内心 I -->
                <circle cx="126.46" cy="103.70" r="4" fill="#dc2626"/>

                <!-- 頂点・交点・内心ラベル -->
                <text x="118" y="11" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
                <text x="25" y="164" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">B</text>
                <text x="255" y="164" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">C</text>
                <text x="69" y="78" font-size="13" font-weight="bold" text-anchor="end" fill="#0f172a">D</text>
                <text x="131" y="169" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">E</text>
                <text x="182" y="74" font-size="13" font-weight="bold" text-anchor="start" fill="#0f172a">F</text>
                <text x="137" y="101" font-size="13" font-weight="bold" text-anchor="start" fill="#dc2626">I</text>

                <!-- 辺の中央からさらに外側に a, b, c、ADの中点の左上に x -->
                <text x="52" y="92" font-size="13" font-style="italic" font-weight="bold" text-anchor="end" fill="#0f172a">a</text>
                <text x="204" y="88" font-size="13" font-style="italic" font-weight="bold" text-anchor="start" fill="#0f172a">b</text>
                <text x="140" y="182" font-size="13" font-style="italic" font-weight="bold" text-anchor="middle" fill="#0f172a">c</text>
                <text x="91" y="45" font-size="13" font-style="italic" font-weight="bold" text-anchor="end" fill="#2563eb">x</text>
            </svg>
        </div>

        <div style="margin-top: 6px; padding-top: 8px; border-top: 1px dashed #cbd5e1;">
            <div><strong>【内心の性質のポイント】</strong></div>
            <div style="margin-top: 4px;">
                ・3つの<strong>角の二等分線</strong>が交わる点なので、内心から三角形の3辺までの距離はすべて等しい（内接円の半径になる）。<br>
                ・$\\triangle \\mathrm{ABC}$ の内心を $\\mathrm{I}$ とすると、$\\angle \\mathrm{BIC} = 90^\\circ + \\frac{1}{2}\\angle \\mathrm{A}$ が成り立つ。<br>
                ・接線の長さ $x = \\frac{a + b - c}{2}$<br>
                ・三角形 $\\mathrm{ABC}$ の面積を $S$ とすると、次が成り立つ。<br>
                $$\\frac{1}{2}r(a + b + c) = S$$<br>
                ※各辺を底辺、内接円の半径が高さとした三角形を3つ合わせると $\\triangle \\mathrm{ABC}$ になる。
            </div>
        </div>
    `,
    selfCheck: [
        "内心は「角の二等分線の交点（内接円の中心）」であり、垂直二等分線の交点（外心）や中線の交点（重心）と混同していないか？",
        "角の二等分線によって角が半分になっていることを正しく使い、$\\angle \\mathrm{BIC} = 90^\\circ + \\frac{1}{2}\\angle \\mathrm{A}$ や内角の和（$180^\\circ$）から正確に角度を求められているか？",
        "円の外部の1点から引いた2本の接線の長さは等しいことを使い、頂点から接点までの長さを $x, y, z$ とおいて連立・整理できているか？",
        "直角三角形の直角の頂点付近では、2本の接線と2本の半径が作る四角形が「正方形」になるため、接線の長さがそのまま内接円の半径 $r$ に一致することを活かせているか？",
        "$\\frac{1}{2}r(a + b + c) = S$ で、3辺の和 $(a + b + c)$ と面積 $S$ の関係から内接円の半径 $r$ を正確に計算できているか？"
    ],
    generateRandom: function () {
        const CX = 160;
        const CY = 130;
        const angle = Math.floor(Math.random() * 360);

        const rotatePt = (x, y) => {
            const rad = (angle * Math.PI) / 180;
            const cos = Math.cos(rad);
            const sin = Math.sin(rad);
            const dx = x - CX;
            const dy = y - CY;
            return {
                x: Number((CX + dx * cos - dy * sin).toFixed(2)),
                y: Number((CY + dx * sin + dy * cos).toFixed(2))
            };
        };

        const makeLabel = (pt, text, color = "#0f172a") => {
            const r = rotatePt(pt.x, pt.y);
            return `<text x="${r.x}" y="${r.y}" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${color}">${text}</text>`;
        };

        const rightAngleMark = (vertex, dir1Pt, dir2Pt, size = 7.5) => {
            const v1x = dir1Pt.x - vertex.x;
            const v1y = dir1Pt.y - vertex.y;
            const l1 = Math.hypot(v1x, v1y) || 1;
            const u1x = (v1x / l1) * size;
            const u1y = (v1y / l1) * size;

            const v2x = dir2Pt.x - vertex.x;
            const v2y = dir2Pt.y - vertex.y;
            const l2 = Math.hypot(v2x, v2y) || 1;
            const u2x = (v2x / l2) * size;
            const u2y = (v2y / l2) * size;

            const q1 = `${(vertex.x + u1x).toFixed(2)},${(vertex.y + u1y).toFixed(2)}`;
            const q2 = `${(vertex.x + u1x + u2x).toFixed(2)},${(vertex.y + u1y + u2y).toFixed(2)}`;
            const q3 = `${(vertex.x + u2x).toFixed(2)},${(vertex.y + u2y).toFixed(2)}`;
            return `<polyline points="${q1} ${q2} ${q3}" fill="none" stroke="#0f172a" stroke-width="1.2"/>`;
        };

        const buildTriangleSvg = (bcLen, caLen, abLen, sNum, isRightC) => {
            const cosC = (bcLen * bcLen + caLen * caLen - abLen * abLen) / (2 * bcLen * caLen);
            const sinC = Math.sqrt(Math.max(0, 1 - cosC * cosC));
            const axMath = caLen * cosC;
            const ayMath = caLen * sinC;

            const perim = bcLen + caLen + abLen;
            const rMath = (2 * sNum) / perim;

            const ixMath = (bcLen * axMath + caLen * bcLen + abLen * 0) / perim;
            const iyMath = (bcLen * ayMath + caLen * 0 + abLen * 0) / perim;

            const zLen = (caLen + bcLen - abLen) / 2;
            const pMath = { x: zLen, y: 0 };
            const qMath = { x: zLen * cosC, y: zLen * sinC };

            const xLen = (abLen + caLen - bcLen) / 2;
            const abDx = (bcLen - axMath) / abLen;
            const abDy = (0 - ayMath) / abLen;
            const rMathPt = {
                x: axMath + xLen * abDx,
                y: ayMath + xLen * abDy
            };

            const minXMath = Math.min(0, axMath, bcLen);
            const maxXMath = Math.max(0, axMath, bcLen);
            const minYMath = Math.min(0, ayMath);
            const maxYMath = Math.max(0, ayMath);
            const wMath = Math.max(maxXMath - minXMath, 1);
            const hMath = Math.max(maxYMath - minYMath, 1);

            const scale = Math.min(180 / wMath, 130 / hMath);
            const drawW = wMath * scale;
            const drawH = hMath * scale;
            const padX = (320 - drawW) / 2 - minXMath * scale;
            const padY = (260 - drawH) / 2 + maxYMath * scale;

            const toSvg = (mx, my) => ({
                x: Number((padX + mx * scale).toFixed(2)),
                y: Number((padY - my * scale).toFixed(2))
            });

            const pC = toSvg(0, 0);
            const pB = toSvg(bcLen, 0);
            const pA = toSvg(axMath, ayMath);
            const pI = toSvg(ixMath, iyMath);
            const pP = toSvg(pMath.x, pMath.y);
            const pQ = toSvg(qMath.x, qMath.y);
            const pR = toSvg(rMathPt.x, rMathPt.y);
            const rSvg = Number((rMath * scale).toFixed(2));

            const triCenter = { x: (pA.x + pB.x + pC.x) / 3, y: (pA.y + pB.y + pC.y) / 3 };
            const pushOut = (pt, dist) => {
                const vx = pt.x - triCenter.x;
                const vy = pt.y - triCenter.y;
                const l = Math.hypot(vx, vy) || 1;
                return { x: pt.x + (vx / l) * dist, y: pt.y + (vy / l) * dist };
            };

            const lblA = pushOut(pA, 15);
            const lblB = pushOut(pB, 16);
            const lblC = pushOut(pC, 16);
            const lblP = pushOut(pP, 12);
            const lblQ = pushOut(pQ, 12);
            const lblR = pushOut(pR, 12);
            const lblI = { x: pI.x + 10, y: pI.y - 8 };

            const rotatedAll = [lblA, lblB, lblC, lblP, lblQ, lblR, lblI].map(p => rotatePt(p.x, p.y));
            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
            rotatedAll.forEach(p => {
                if (p.x < minX) minX = p.x;
                if (p.x > maxX) maxX = p.x;
                if (p.y < minY) minY = p.y;
                if (p.y > maxY) maxY = p.y;
            });
            const pad = 22;
            const viewBox = `${Math.floor(minX - pad)} ${Math.floor(minY - pad)} ${Math.ceil(maxX - minX + pad * 2)} ${Math.ceil(maxY - minY + pad * 2)}`;

            return `
                <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="${viewBox}" style="width: 100%; max-width: 300px; height: auto;">
                        <g transform="rotate(${angle} ${CX} ${CY})">
                            <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                            <circle cx="${pI.x}" cy="${pI.y}" r="${rSvg}" fill="#ecfdf5" fill-opacity="0.5" stroke="#059669" stroke-width="1.4"/>
                            <line x1="${pA.x}" y1="${pA.y}" x2="${pI.x}" y2="${pI.y}" stroke="#2563eb" stroke-width="1.35"/>
                            <line x1="${pB.x}" y1="${pB.y}" x2="${pI.x}" y2="${pI.y}" stroke="#2563eb" stroke-width="1.35"/>
                            <line x1="${pC.x}" y1="${pC.y}" x2="${pI.x}" y2="${pI.y}" stroke="#2563eb" stroke-width="1.35"/>
                            <line x1="${pI.x}" y1="${pI.y}" x2="${pP.x}" y2="${pP.y}" stroke="#059669" stroke-width="1.2" stroke-dasharray="3,2"/>
                            <line x1="${pI.x}" y1="${pI.y}" x2="${pQ.x}" y2="${pQ.y}" stroke="#059669" stroke-width="1.2" stroke-dasharray="3,2"/>
                            <line x1="${pI.x}" y1="${pI.y}" x2="${pR.x}" y2="${pR.y}" stroke="#059669" stroke-width="1.2" stroke-dasharray="3,2"/>
                            ${isRightC ? rightAngleMark(pC, pA, pB, 7) : ""}
                            ${rightAngleMark(pP, pI, pB, 6.5)}
                            ${rightAngleMark(pQ, pI, pA, 6.5)}
                            ${rightAngleMark(pR, pI, pB, 6.5)}
                            <circle cx="${pP.x}" cy="${pP.y}" r="2.8" fill="#0f172a"/>
                            <circle cx="${pQ.x}" cy="${pQ.y}" r="2.8" fill="#0f172a"/>
                            <circle cx="${pR.x}" cy="${pR.y}" r="2.8" fill="#0f172a"/>
                            <circle cx="${pI.x}" cy="${pI.y}" r="3.8" fill="#dc2626"/>
                        </g>
                        ${makeLabel(lblA, "A")}
                        ${makeLabel(lblB, "B")}
                        ${makeLabel(lblC, "C")}
                        ${makeLabel(lblP, "P")}
                        ${makeLabel(lblQ, "Q")}
                        ${makeLabel(lblR, "R")}
                        ${makeLabel(lblI, "I", "#dc2626")}
                    </svg>
                </div>
            `;
        };

        const rightTriCases = [
            { bc: 3, ca: 4, ab: 5 },
            { bc: 6, ca: 8, ab: 10 },
            { bc: 5, ca: 12, ab: 13 },
            { bc: 9, ca: 12, ab: 15 }
        ];

        const nonRightTriCases = [
            { bc: 13, ca: 14, ab: 15, sNum: 84, areaTex: "84", rTex: "4" },
            { bc: 7, ca: 15, ab: 20, sNum: 42, areaTex: "42", rTex: "2" },
            { bc: 11, ca: 13, ab: 20, sNum: 66, areaTex: "66", rTex: "3" },
            { bc: 25, ca: 29, ab: 36, sNum: 360, areaTex: "360", rTex: "8" }
        ];

        const angleCases = [
            { angA: 50, angB: 70 },
            { angA: 60, angB: 68 },
            { angA: 40, angB: 80 },
            { angA: 70, angB: 54 },
            { angA: 80, angB: 50 }
        ];

        const { angA, angB } = angleCases[Math.floor(Math.random() * angleCases.length)];
        const angC = 180 - angA - angB;
        const angIBC = angB / 2;
        const angICB = angC / 2;
        const angBIC = 90 + angA / 2;

        const useNonRight = Math.random() < 0.5;

        if (!useNonRight) {
            const { bc, ca, ab } = rightTriCases[Math.floor(Math.random() * rightTriCases.length)];
            const s = (bc + ca + ab) / 2;
            const lenA = s - bc;
            const rVal = s - ab;
            const areaS = (bc * ca) / 2;

            return {
                problem: `
                    <div>
                        図は $\\angle \\mathrm{C} = 90^\\circ$ の三角形 $\\triangle \\mathrm{ABC}$ であり、$\\angle \\mathrm{A} = ${angA}^\\circ$、$\\angle \\mathrm{B} = ${angB}^\\circ$、$\\mathrm{BC} = ${bc}$、$\\mathrm{CA} = ${ca}$、$\\mathrm{AB} = ${ab}$ とする。$\\triangle \\mathrm{ABC}$ の内心を $\\mathrm{I}$、内接円と辺 $\\mathrm{BC}$、$\\mathrm{CA}$、$\\mathrm{AB}$ との接点をそれぞれ $\\mathrm{P}$、$\\mathrm{Q}$、$\\mathrm{R}$ とするとき、次の問いに答えなさい。
                    </div>
                    ${buildTriangleSvg(bc, ca, ab, areaS, true)}
                    <div style="margin-top: 4px;">
                        (1) $\\angle \\mathrm{IBC}$ の大きさを求めなさい。<br>
                        (2) $\\angle \\mathrm{BIC}$ の大きさを求めなさい。<br>
                        (3) 頂点 $\\mathrm{A}$ から接点までの長さ（$\\mathrm{AQ}$、$\\mathrm{AR}$ の長さ）を求めなさい。<br>
                        (4) 内接円の半径を求めなさい。
                    </div>
                `,
                answer: `(1) $\\angle \\mathrm{IBC} = ${angIBC}^\\circ$<br>(2) $\\angle \\mathrm{BIC} = ${angBIC}^\\circ$<br>(3) $\\mathrm{AQ} = \\mathrm{AR} = ${lenA}$<br>(4) 内接円の半径 $= ${rVal}$`,
                explanation: `
                    <strong>(1)</strong><br>
                    内心 $\\mathrm{I}$ は $\\angle \\mathrm{B}$ の二等分線上にあるので、<br>
                    $$\\angle \\mathrm{IBC} = \\frac{1}{2}\\angle \\mathrm{B} = \\frac{1}{2} \\times ${angB}^\\circ = ${angIBC}^\\circ$$<br><br>

                    <strong>(2)</strong><br>
                    $\\angle \\mathrm{C} = 180^\\circ - (${angA}^\\circ + ${angB}^\\circ) = ${angC}^\\circ$ より、$\\angle \\mathrm{ICB} = \\frac{1}{2}\\angle \\mathrm{C} = ${angICB}^\\circ$。<br>
                    $\\triangle \\mathrm{IBC}$ の内角の和は $180^\\circ$ なので、<br>
                    $$\\angle \\mathrm{BIC} = 180^\\circ - (${angIBC}^\\circ + ${angICB}^\\circ) = ${angBIC}^\\circ$$<br><br>

                    <strong>(3)</strong><br>
                    頂点 $\\mathrm{A}$、$\\mathrm{B}$、$\\mathrm{C}$ から内接円に引いた接線の長さをそれぞれ $x = \\mathrm{AQ} = \\mathrm{AR}$、$y = \\mathrm{BP} = \\mathrm{BR}$、$z = \\mathrm{CP} = \\mathrm{CQ}$ とすると、<br>
                    $x + y = ${ab}$、$y + z = ${bc}$、$z + x = ${ca}$。<br>
                    3式をたすと $2(x + y + z) = ${ab + bc + ca}$ より $x + y + z = ${s}$。<br>
                    よって $x = ${s} - ${bc} = ${lenA}$ なので、$\\mathrm{AQ} = \\mathrm{AR} = ${lenA}$ です。<br><br>

                    <strong>(4)</strong><br>
                    $\\triangle \\mathrm{ABC}$ の面積は $S = \\frac{1}{2} \\times ${bc} \\times ${ca} = ${areaS}$。<br>
                    $\\frac{1}{2}r(${bc} + ${ca} + ${ab}) = ${areaS}$ より、$\\frac{1}{2}r \\times ${bc + ca + ab} = ${areaS}$ なので、<br>
                    $$r = ${rVal}$$<br>
                    <strong>答え：(1) $${angIBC}^\\circ$　(2) $${angBIC}^\\circ$　(3) $${lenA}$　(4) ${rVal}</strong>
                `
            };
        }

        const { bc, ca, ab, sNum, areaTex, rTex } = nonRightTriCases[Math.floor(Math.random() * nonRightTriCases.length)];
        const s = (bc + ca + ab) / 2;
        const lenA = s - bc;
        const perim = bc + ca + ab;

        return {
            problem: `
                <div>
                    図は三角形 $\\triangle \\mathrm{ABC}$ であり、$\\angle \\mathrm{A} = ${angA}^\\circ$、$\\angle \\mathrm{B} = ${angB}^\\circ$、$\\mathrm{BC} = ${bc}$、$\\mathrm{CA} = ${ca}$、$\\mathrm{AB} = ${ab}$、面積 $S = ${areaTex}$ とする。$\\triangle \\mathrm{ABC}$ の内心を $\\mathrm{I}$、内接円と辺 $\\mathrm{BC}$、$\\mathrm{CA}$、$\\mathrm{AB}$ との接点をそれぞれ $\\mathrm{P}$、$\\mathrm{Q}$、$\\mathrm{R}$ とするとき、次の問いに答えなさい。
                </div>
                ${buildTriangleSvg(bc, ca, ab, sNum, false)}
                <div style="margin-top: 4px;">
                    (1) $\\angle \\mathrm{IBC}$ の大きさを求めなさい。<br>
                    (2) $\\angle \\mathrm{BIC}$ の大きさを求めなさい。<br>
                    (3) 頂点 $\\mathrm{A}$ から接点までの長さ（$\\mathrm{AQ}$、$\\mathrm{AR}$ の長さ）を求めなさい。<br>
                    (4) 内接円の半径を求めなさい。
                </div>
            `,
            answer: `(1) $\\angle \\mathrm{IBC} = ${angIBC}^\\circ$<br>(2) $\\angle \\mathrm{BIC} = ${angBIC}^\\circ$<br>(3) $\\mathrm{AQ} = \\mathrm{AR} = ${lenA}$<br>(4) 内接円の半径 $= ${rTex}$`,
            explanation: `
                <strong>(1)</strong><br>
                内心 $\\mathrm{I}$ は $\\angle \\mathrm{B}$ の二等分線上にあるので、<br>
                $$\\angle \\mathrm{IBC} = \\frac{1}{2}\\angle \\mathrm{B} = \\frac{1}{2} \\times ${angB}^\\circ = ${angIBC}^\\circ$$<br><br>

                <strong>(2)</strong><br>
                $\\angle \\mathrm{C} = 180^\\circ - (${angA}^\\circ + ${angB}^\\circ) = ${angC}^\\circ$ より、$\\angle \\mathrm{ICB} = \\frac{1}{2}\\angle \\mathrm{C} = ${angICB}^\\circ$。<br>
                $\\triangle \\mathrm{IBC}$ の内角の和は $180^\\circ$ なので、<br>
                $$\\angle \\mathrm{BIC} = 180^\\circ - (${angIBC}^\\circ + ${angICB}^\\circ) = ${angBIC}^\\circ$$<br><br>

                <strong>(3)</strong><br>
                頂点 $\\mathrm{A}$、$\\mathrm{B}$、$\\mathrm{C}$ から内接円に引いた接線の長さをそれぞれ $x = \\mathrm{AQ} = \\mathrm{AR}$、$y = \\mathrm{BP} = \\mathrm{BR}$、$z = \\mathrm{CP} = \\mathrm{CQ}$ とすると、<br>
                $x + y = ${ab}$、$y + z = ${bc}$、$z + x = ${ca}$。<br>
                3式をたすと $2(x + y + z) = ${perim}$ より $x + y + z = ${s}$。<br>
                よって $x = ${s} - ${bc} = ${lenA}$ なので、$\\mathrm{AQ} = \\mathrm{AR} = ${lenA}$ です。<br><br>

                <strong>(4)</strong><br>
                $\\triangle \\mathrm{ABC}$ の面積は $S = ${areaTex}$ であり、$\\frac{1}{2}r(${bc} + ${ca} + ${ab}) = S$ が成り立つので、<br>
                $$\\frac{1}{2}r \\times ${perim} = ${areaTex}$$<br>
                よって $r = ${rTex}$ です。<br>
                <strong>答え：(1) $${angIBC}^\\circ$　(2) $${angBIC}^\\circ$　(3) $${lenA}$　(4) ${rTex}</strong>
            `
        };
    }
},
"三角形の外心": {
    level: "難関私立",
    formula: `
        <div>三角形の3つの辺の<strong>垂直二等分線</strong>は1点に交わる。その点を<strong>外心</strong>と呼ぶ。<br>
        外心はその三角形の<strong>外接円の中心</strong>であり、3つの頂点までの距離がすべて等しい。</div>

        <div style="margin: 10px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
            <svg viewBox="0 0 280 206" width="280" height="206" style="max-width: 100%; height: auto;">
                <!--
                    厳密座標（O=(140, 106), 外接円半径 R=82）:
                    A = (111.95, 28.95)
                    B = (65.68, 140.65)
                    C = (214.32, 140.65)
                    中点:
                    D (BC中点) = (140.00, 140.65)
                    E (AC中点) = (163.14, 84.80)
                    F (AB中点) = (88.82, 84.80)
                -->
                <circle cx="140" cy="106" r="82" fill="#eff6ff" fill-opacity="0.35" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4,3"/>
                <polygon points="111.95,28.95 65.68,140.65 214.32,140.65" fill="#f8fafc" fill-opacity="0.85" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>

                <!-- 外心 O から各頂点 A, B, C への線分（外接円の半径 R） -->
                <line x1="140" y1="106" x2="111.95" y2="28.95" stroke="#059669" stroke-width="1.3" stroke-dasharray="3,2"/>
                <line x1="140" y1="106" x2="65.68" y2="140.65" stroke="#059669" stroke-width="1.3" stroke-dasharray="3,2"/>
                <line x1="140" y1="106" x2="214.32" y2="140.65" stroke="#059669" stroke-width="1.3" stroke-dasharray="3,2"/>

                <!-- 3本の垂直二等分線（各辺の中点 D, E, F を通り、各辺に直交して外心 O で交わる） -->
                <line x1="140" y1="162" x2="140" y2="82" stroke="#2563eb" stroke-width="1.5"/>
                <line x1="181.65" y1="67.84" x2="121.48" y2="122.96" stroke="#2563eb" stroke-width="1.5"/>
                <line x1="68.34" y1="76.32" x2="160.47" y2="114.48" stroke="#2563eb" stroke-width="1.5"/>

                <!-- 中点 D, E, F での直角マーク -->
                <polyline points="140,133.65 147,133.65 147,140.65" fill="none" stroke="#0f172a" stroke-width="1.2"/>
                <polyline points="158.41,79.64 153.25,84.37 157.98,89.53" fill="none" stroke="#0f172a" stroke-width="1.2"/>
                <polyline points="95.29,87.48 97.97,81.01 91.50,78.33" fill="none" stroke="#0f172a" stroke-width="1.2"/>

                <!-- 外心 O -->
                <circle cx="140" cy="106" r="4" fill="#dc2626"/>

                <!-- ラベル -->
                <text x="109" y="18" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
                <text x="53" y="147" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">B</text>
                <text x="227" y="147" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">C</text>
                <text x="148" y="103" font-size="13" font-weight="bold" text-anchor="start" fill="#dc2626">O</text>
                <text x="119" y="68" font-size="12" font-style="italic" font-weight="bold" text-anchor="end" fill="#059669">R</text>
            </svg>
        </div>

        <div style="margin-top: 6px; padding-top: 8px; border-top: 1px dashed #cbd5e1;">
            <div><strong>【外心の性質のポイント】</strong></div>
            <div style="margin-top: 4px;">
                ・外心 $\\mathrm{O}$ から3つの頂点までの距離はすべて等しい（$\\mathrm{OA} = \\mathrm{OB} = \\mathrm{OC} = R$：外接円の半径）。<br>
                ・$\\triangle \\mathrm{OAB}$、$\\triangle \\mathrm{OBC}$、$\\triangle \\mathrm{OCA}$ はすべて<strong>二等辺三角形</strong>になる。<br>
                ・外接円の中心角と円周角の関係より、鋭角三角形では $\\angle \\mathrm{BOC} = 2\\angle \\mathrm{BAC}$ が成り立つ（$\\angle \\mathrm{BAC}$ が鈍角のときは、小さい方の $\\angle \\mathrm{BOC}$ を求め、$360^\\circ$ から引いた大きい方の中心角の $\\frac{1}{2}$ が $\\angle \\mathrm{BAC}$ になる）。<br>
                ・<strong>三角形の種類と外心の位置</strong>：<br>
                　鋭角三角形：三角形の<strong>内部</strong> ／ 直角三角形：<strong>斜辺の中点</strong> ／ 鈍角三角形：三角形の<strong>外部</strong><br>
                ・外接円の半径 $R$ の求め方：$R = \\frac{a \\times b}{2h}$（※$h$ は三角形の高さ、$a, b$ は高さを挟む2辺の長さ）
            </div>
        </div>
    `,
    selfCheck: [
        "外心は「辺の垂直二等分線の交点（外接円の中心）」であり、角の二等分線の交点（内心）や中線の交点（重心）と混同していないか？",
        "OB = OC（外接円の半径）から、△OBC が二等辺三角形になることを使って ∠OCB = ∠OBC とできているか？",
        "△OBC の内角の和から中心角 ∠BOC を求め、円周角の定理（∠A が鋭角なら ∠BAC = 1/2∠BOC、鈍角なら 360° から小さい方の ∠BOC を引いた大きい方の中心角の 1/2）を正しく適用できているか？",
        "外接円の半径 R = (a × b) / 2h を計算するとき、2辺の積を高さ h の2倍（2h）で正しく割れているか？",
        "直角三角形の外心は「斜辺の中点」にあり、外接円の半径 R が斜辺の半分になることを理解しているか？"
    ],
    generateRandom: function () {
        const CX = 160;
        const CY = 130;
        const angle = Math.floor(Math.random() * 360);

        const rotatePt = (x, y) => {
            const rad = (angle * Math.PI) / 180;
            const cos = Math.cos(rad);
            const sin = Math.sin(rad);
            const dx = x - CX;
            const dy = y - CY;
            return {
                x: Number((CX + dx * cos - dy * sin).toFixed(2)),
                y: Number((CY + dx * sin + dy * cos).toFixed(2))
            };
        };

        const makeLabel = (pt, text, color = "#0f172a", italic = false) => {
            const r = rotatePt(pt.x, pt.y);
            const styleAttr = italic ? 'font-style="italic"' : "";
            return `<text x="${r.x}" y="${r.y}" font-size="13" ${styleAttr} font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${color}">${text}</text>`;
        };

        const rightAngleMark = (vertex, dir1Pt, dir2Pt, size = 6.5) => {
            const v1x = dir1Pt.x - vertex.x;
            const v1y = dir1Pt.y - vertex.y;
            const l1 = Math.hypot(v1x, v1y) || 1;
            const u1x = (v1x / l1) * size;
            const u1y = (v1y / l1) * size;

            const v2x = dir2Pt.x - vertex.x;
            const v2y = dir2Pt.y - vertex.y;
            const l2 = Math.hypot(v2x, v2y) || 1;
            const u2x = (v2x / l2) * size;
            const u2y = (v2y / l2) * size;

            const q1 = `${(vertex.x + u1x).toFixed(2)},${(vertex.y + u1y).toFixed(2)}`;
            const q2 = `${(vertex.x + u1x + u2x).toFixed(2)},${(vertex.y + u1y + u2y).toFixed(2)}`;
            const q3 = `${(vertex.x + u2x).toFixed(2)},${(vertex.y + u2y).toFixed(2)}`;
            return `<polyline points="${q1} ${q2} ${q3}" fill="none" stroke="#0f172a" stroke-width="1.2"/>`;
        };

        // 小さい方の ∠BOC < 150°（angOBC > 15°）、1〜2辺が整数・残りが √ の単項式、BC が直径にならない条件
        // 外心 O が辺 BC に近づきすぎてほぼ直線（180°）に見えすぎないケースを収録
        const cases = [
            {
                isObtuseA: false,
                angOBC: 28,
                sideATex: "2\\sqrt{10}",
                sideBTex: "6\\sqrt{2}",
                bcTex: "8",
                sideANum: 2 * Math.sqrt(10),
                sideBNum: 6 * Math.sqrt(2),
                bcNum: 8,
                xTex: "6",
                chTex: "2",
                chExprTex: "8 - x",
                bSqTex: "(6\\sqrt{2})^2",
                aSqTex: "(2\\sqrt{10})^2",
                chSqTex: "2^2",
                hSqValTex: "36",
                hTex: "6",
                rCalc: "\\frac{2\\sqrt{10} \\times 6\\sqrt{2}}{2 \\times 6} = \\frac{12\\sqrt{20}}{12} = 2\\sqrt{5}",
                rTex: "2\\sqrt{5}"
            },
            {
                isObtuseA: false,
                angOBC: 35,
                sideATex: "10",
                sideBTex: "4\\sqrt{5}",
                bcTex: "10",
                sideANum: 10,
                sideBNum: 4 * Math.sqrt(5),
                bcNum: 10,
                xTex: "4",
                chTex: "6",
                chExprTex: "10 - x",
                bSqTex: "(4\\sqrt{5})^2",
                aSqTex: "10^2",
                chSqTex: "6^2",
                hSqValTex: "64",
                hTex: "8",
                rCalc: "\\frac{10 \\times 4\\sqrt{5}}{2 \\times 8} = \\frac{40\\sqrt{5}}{16} = \\frac{5\\sqrt{5}}{2}",
                rTex: "\\frac{5\\sqrt{5}}{2}"
            },
            {
                isObtuseA: false,
                angOBC: 30,
                sideATex: "2\\sqrt{13}",
                sideBTex: "2\\sqrt{10}",
                bcTex: "6",
                sideANum: 2 * Math.sqrt(13),
                sideBNum: 2 * Math.sqrt(10),
                bcNum: 6,
                xTex: "2",
                chTex: "4",
                chExprTex: "6 - x",
                bSqTex: "(2\\sqrt{10})^2",
                aSqTex: "(2\\sqrt{13})^2",
                chSqTex: "4^2",
                hSqValTex: "36",
                hTex: "6",
                rCalc: "\\frac{2\\sqrt{13} \\times 2\\sqrt{10}}{2 \\times 6} = \\frac{4\\sqrt{130}}{12} = \\frac{\\sqrt{130}}{3}",
                rTex: "\\frac{\\sqrt{130}}{3}"
            },
            {
                // 角Aが鈍角（∠BAC > 90°）: C=(0,0), B=(6,0), A=(2,1) -> AC=√5, AB=√17, BC=6
                isObtuseA: true,
                angOBC: 20,
                sideATex: "\\sqrt{5}",
                sideBTex: "\\sqrt{17}",
                bcTex: "6",
                sideANum: Math.sqrt(5),
                sideBNum: Math.sqrt(17),
                bcNum: 6,
                xTex: "4",
                chTex: "2",
                chExprTex: "6 - x",
                bSqTex: "(\\sqrt{17})^2",
                aSqTex: "(\\sqrt{5})^2",
                chSqTex: "2^2",
                hSqValTex: "1",
                hTex: "1",
                rCalc: "\\frac{\\sqrt{5} \\times \\sqrt{17}}{2 \\times 1} = \\frac{\\sqrt{85}}{2}",
                rTex: "\\frac{\\sqrt{85}}{2}"
            },
            {
                // 角Aが鈍角（∠BAC > 90°）: C=(0,0), B=(8,0), A=(2,2) -> AC=2√2, AB=2√10, BC=8
                isObtuseA: true,
                angOBC: 25,
                sideATex: "2\\sqrt{2}",
                sideBTex: "2\\sqrt{10}",
                bcTex: "8",
                sideANum: 2 * Math.sqrt(2),
                sideBNum: 2 * Math.sqrt(10),
                bcNum: 8,
                xTex: "6",
                chTex: "2",
                chExprTex: "8 - x",
                bSqTex: "(2\\sqrt{10})^2",
                aSqTex: "(2\\sqrt{2})^2",
                chSqTex: "2^2",
                hSqValTex: "4",
                hTex: "2",
                rCalc: "\\frac{2\\sqrt{2} \\times 2\\sqrt{10}}{2 \\times 2} = \\frac{4\\sqrt{20}}{4} = 2\\sqrt{5}",
                rTex: "2\\sqrt{5}"
            }
        ].filter(c => (180 - 2 * c.angOBC) < 150);

        const chosen = cases[Math.floor(Math.random() * cases.length)];
        const {
            isObtuseA, angOBC, sideATex, sideBTex, bcTex,
            sideANum, sideBNum, bcNum,
            xTex, chTex, chExprTex, bSqTex, aSqTex, chSqTex, hSqValTex, hTex,
            rCalc, rTex
        } = chosen;

        const smallBOC = 180 - 2 * angOBC;
        const largeBOC = 360 - smallBOC;
        const angBAC = isObtuseA ? (largeBOC / 2) : (smallBOC / 2);

        const cosC = (bcNum * bcNum + sideANum * sideANum - sideBNum * sideBNum) / (2 * bcNum * sideANum);
        const clampedCosC = Math.max(-0.99, Math.min(0.99, cosC));
        const sinC = Math.sqrt(Math.max(0.01, 1 - clampedCosC * clampedCosC));
        const axMath = sideANum * clampedCosC;
        const ayMath = sideANum * sinC;

        const oxMath = bcNum / 2;
        const oyMath = (axMath * axMath + ayMath * ayMath - bcNum * axMath) / (2 * ayMath);
        const rMath = Math.hypot(oxMath - axMath, oyMath - ayMath);

        const rSvg = 74;
        const scale = rSvg / (rMath || 1);
        const toSvg = (mx, my) => ({
            x: Number((CX + (mx - oxMath) * scale).toFixed(2)),
            y: Number((CY - (my - oyMath) * scale).toFixed(2))
        });

        const pO = { x: CX, y: CY };
        const pC = toSvg(0, 0);
        const pB = toSvg(bcNum, 0);
        const pA = toSvg(axMath, ayMath);
        const pH = toSvg(axMath, 0);

        const dirSidePt = axMath >= bcNum / 2 ? pB : pC;

        const pushOut = (pt, dist) => {
            const vx = pt.x - CX;
            const vy = pt.y - CY;
            const l = Math.hypot(vx, vy) || 1;
            return { x: pt.x + (vx / l) * dist, y: pt.y + (vy / l) * dist };
        };

        const lblA = pushOut(pA, 16);
        const lblB = pushOut(pB, 17);
        const lblC = pushOut(pC, 17);
        const lblO = { x: pO.x + 12, y: pO.y + (isObtuseA ? 8 : -6) };
        const lblH = { x: (pA.x + pH.x) / 2 - 10, y: (pA.y + pH.y) / 2 };

        const circleSamplePts = [];
        for (let deg = 0; deg < 360; deg += 22.5) {
            const rad = (deg * Math.PI) / 180;
            circleSamplePts.push({
                x: Number((CX + rSvg * Math.cos(rad)).toFixed(2)),
                y: Number((CY + rSvg * Math.sin(rad)).toFixed(2))
            });
        }

        const rotatedAll = [lblA, lblB, lblC, lblO, lblH, pH, ...circleSamplePts].map(p => rotatePt(p.x, p.y));
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        rotatedAll.forEach(p => {
            if (p.x < minX) minX = p.x;
            if (p.x > maxX) maxX = p.x;
            if (p.y < minY) minY = p.y;
            if (p.y > maxY) maxY = p.y;
        });
        const pad = 24;
        const viewBox = `${Math.floor(minX - pad)} ${Math.floor(minY - pad)} ${Math.ceil(maxX - minX + pad * 2)} ${Math.ceil(maxY - minY + pad * 2)}`;

        const extLineSvg = (axMath < 0 || axMath > bcNum)
            ? `<line x1="${axMath < 0 ? pH.x : pB.x}" y1="${axMath < 0 ? pH.y : pB.y}" x2="${axMath < 0 ? pC.x : pH.x}" y2="${axMath < 0 ? pC.y : pH.y}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="2,2"/>`
            : "";

        const step1Html = isObtuseA
            ? `
                <strong>(1)</strong><br>
                $\\mathrm{OB} = \\mathrm{OC}$（外接円の半径）より、$\\triangle \\mathrm{OBC}$ は $\\mathrm{OB} = \\mathrm{OC}$ の二等辺三角形なので $\\angle \\mathrm{OCB} = \\angle \\mathrm{OBC} = ${angOBC}^\\circ$。<br>
                よって、$\\triangle \\mathrm{OBC}$ の内角の和より、小さい方の $\\angle \\mathrm{BOC}$ は、<br>
                $$180^\\circ - 2 \\times ${angOBC}^\\circ = ${smallBOC}^\\circ$$<br>
                したがって、大きい方の $\\angle \\mathrm{BOC}$ は $360^\\circ$ から引いて、<br>
                $$360^\\circ - ${smallBOC}^\\circ = ${largeBOC}^\\circ$$<br>
                円周角の定理より、円周角 $\\angle \\mathrm{BAC}$ は中心角（大きい方の $\\angle \\mathrm{BOC} = ${largeBOC}^\\circ$）の $\\frac{1}{2}$ なので、<br>
                $$\\angle \\mathrm{BAC} = \\frac{1}{2} \\times ${largeBOC}^\\circ = ${angBAC}^\\circ$$<br><br>
            `
            : `
                <strong>(1)</strong><br>
                $\\mathrm{OB} = \\mathrm{OC}$（外接円の半径）より、$\\triangle \\mathrm{OBC}$ は $\\mathrm{OB} = \\mathrm{OC}$ の二等辺三角形なので $\\angle \\mathrm{OCB} = \\angle \\mathrm{OBC} = ${angOBC}^\\circ$。<br>
                よって、$\\triangle \\mathrm{OBC}$ の内角の和より、<br>
                $$\\angle \\mathrm{BOC} = 180^\\circ - 2 \\times ${angOBC}^\\circ = ${smallBOC}^\\circ$$<br>
                外接円の中心角と円周角の関係（円周角の定理）より $\\angle \\mathrm{BOC} = 2\\angle \\mathrm{BAC}$ なので、<br>
                $$\\angle \\mathrm{BAC} = \\frac{1}{2}\\angle \\mathrm{BOC} = \\frac{1}{2} \\times ${smallBOC}^\\circ = ${angBAC}^\\circ$$<br><br>
            `;

        return {
            problem: `
                <div>
                    図は三角形 $\\triangle \\mathrm{ABC}$ とその外心 $\\mathrm{O}$ であり、$\\angle \\mathrm{OBC} = ${angOBC}^\\circ$、$\\mathrm{AB} = ${sideBTex}$、$\\mathrm{AC} = ${sideATex}$、$\\mathrm{BC} = ${bcTex}$ とする。このとき、次の問いに答えなさい。
                </div>
                <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="${viewBox}" style="width: 100%; max-width: 300px; height: auto;">
                        <g transform="rotate(${angle} ${CX} ${CY})">
                            <circle cx="${pO.x}" cy="${pO.y}" r="${rSvg}" fill="#eff6ff" fill-opacity="0.35" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="4,3"/>
                            ${extLineSvg}
                            <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" fill-opacity="0.85" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                            <line x1="${pA.x}" y1="${pA.y}" x2="${pH.x}" y2="${pH.y}" stroke="#d97706" stroke-width="1.3" stroke-dasharray="3,2"/>
                            ${rightAngleMark(pH, pA, dirSidePt, 6.5)}
                            <line x1="${pO.x}" y1="${pO.y}" x2="${pB.x}" y2="${pB.y}" stroke="#059669" stroke-width="1.3" stroke-dasharray="3,2"/>
                            <line x1="${pO.x}" y1="${pO.y}" x2="${pC.x}" y2="${pC.y}" stroke="#059669" stroke-width="1.3" stroke-dasharray="3,2"/>
                            <circle cx="${pO.x}" cy="${pO.y}" r="3.8" fill="#dc2626"/>
                        </g>
                        ${makeLabel(lblA, "A")}
                        ${makeLabel(lblB, "B")}
                        ${makeLabel(lblC, "C")}
                        ${makeLabel(lblO, "O", "#dc2626")}
                        ${makeLabel(lblH, "h", "#d97706", true)}
                    </svg>
                </div>
                <div style="margin-top: 4px;">
                    (1) $\\angle \\mathrm{BAC}$ の大きさを求めなさい。<br>
                    (2) $\\triangle \\mathrm{ABC}$ の外接円の半径 $R$ を求めなさい。
                </div>
            `,
            answer: `(1) $\\angle \\mathrm{BAC} = ${angBAC}^\\circ$<br>(2) $R = ${rTex}$`,
            explanation: `
                ${step1Html}

                <strong>(2)</strong><br>
                頂点 $\\mathrm{A}$ から辺 $\\mathrm{BC}$ に下ろした垂線の足を $\\mathrm{H}$、高さを $h = \\mathrm{AH}$ とする。<br>
                $\\mathrm{BH} = x$ とおくと $\\mathrm{CH} = ${chExprTex}$。<br>
                左側の直角三角形と右側の直角三角形それぞれで三平方の定理より $h^2$ を表すと、<br>
                ・左側：$h^2 = ${bSqTex} - x^2$<br>
                ・右側：$h^2 = ${aSqTex} - (${chExprTex})^2$<br>
                $h^2$ が等しいので、<br>
                $$${bSqTex} - x^2 = ${aSqTex} - (${chExprTex})^2$$<br>
                これを解くと $x = ${xTex}$。よって、$\\mathrm{BH} = ${xTex}$、$\\mathrm{CH} = ${chTex}$ となり、<br>
                $$h^2 = ${aSqTex} - ${chSqTex} = ${hSqValTex}$$<br>
                $h > 0$ より $h = ${hTex}$。<br><br>
                したがって、外接円の半径の公式 $R = \\frac{a \\times b}{2h}$（$a = \\mathrm{AC} = ${sideATex}$、$b = \\mathrm{AB} = ${sideBTex}$、$h = ${hTex}$）に代入すると、<br>
                $$R = ${rCalc}$$<br>
                <strong>答え：(1) $${angBAC}^\\circ$　(2) $${rTex}$</strong>
            `
        };
    }
},
"三角形の傍心": {
    level: "難関私立",
    formula: `
        <div>三角形の1つの<strong>内角の二等分線</strong>と、他の2つの<strong>外角の二等分線</strong>は1点に交わる。その点を<strong>傍心</strong>と呼ぶ。<br>
        傍心はその三角形の1辺と他の2辺の延長線に接する<strong>傍接円の中心</strong>である。</div>

        <div style="margin: 10px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
            <svg viewBox="0 -116 385 296" width="385" height="296" style="max-width: 100%; height: auto;">
                <!--
                    厳密SVG座標（y軸下向き正）:
                    A = (100, 36), B = (50, 146), C = (182, 146)
                    内接円: 中心 I = (107.81, 108.77), 半径 r = 37.23, BC上の垂線の足 P = (107.81, 146)
                    辺 AC に接する傍接円: 中心 Ib = (245.03, 20.43), 半径 rb = 125.57, BC延長線上の垂線の足 Q = (245.03, 146)
                -->
                <!-- 辺 BC とその延長線 -->
                <line x1="28" y1="146" x2="360" y2="146" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>

                <!-- 辺 BA の延長線 -->
                <line x1="50" y1="146" x2="155" y2="-85" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="2,2"/>

                <!-- 角の二等分線（すべて黒の破線；角 A の外角の二等分線は頂点 A からの半直線） -->
                <line x1="50" y1="146" x2="270" y2="4.35" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="4,3"/>
                <line x1="100" y1="36" x2="275" y2="17.21" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="4,3"/>
                <line x1="182" y1="146" x2="260" y2="-9.38" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="4,3"/>

                <!-- 内接円（濃い青の実線） -->
                <circle cx="107.81" cy="108.77" r="37.23" fill="#dbeafe" fill-opacity="0.35" stroke="#1e3a8a" stroke-width="2.2"/>

                <!-- 傍接円（赤の実線） -->
                <circle cx="245.03" cy="20.43" r="125.57" fill="#fef2f2" fill-opacity="0.35" stroke="#dc2626" stroke-width="1.4"/>

                <!-- 不等辺三角形 ABC -->
                <polygon points="100,36 50,146 182,146" fill="#f8fafc" fill-opacity="0.7" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>

                <!-- 垂線 IP（足 P）と垂線 IbQ（足 Q） -->
                <line x1="107.81" y1="108.77" x2="107.81" y2="146" stroke="#1e3a8a" stroke-width="1.4"/>
                <polyline points="107.81,139.5 114.31,139.5 114.31,146" fill="none" stroke="#1e3a8a" stroke-width="1.2"/>

                <line x1="245.03" y1="20.43" x2="245.03" y2="146" stroke="#dc2626" stroke-width="1.3"/>
                <polyline points="245.03,139.5 251.53,139.5 251.53,146" fill="none" stroke="#dc2626" stroke-width="1.1"/>

                <!-- 等角マーク：角 B の二等分線（・マーク） -->
                <circle cx="61.77" cy="132.38" r="2" fill="#0f172a"/>
                <circle cx="67.27" cy="140.92" r="2" fill="#0f172a"/>

                <!-- 等角マーク：角 A の外角の二等分線（×マーク：上下それぞれの角の二等分線上に配置） -->
                <g transform="translate(117.83, 23.12)" stroke="#0f172a" stroke-width="1.2">
                    <line x1="-2.2" y1="-2.2" x2="2.2" y2="2.2"/>
                    <line x1="2.2" y1="-2.2" x2="-2.2" y2="2.2"/>
                </g>
                <g transform="translate(120.16, 44.81)" stroke="#0f172a" stroke-width="1.2">
                    <line x1="-2.2" y1="-2.2" x2="2.2" y2="2.2"/>
                    <line x1="2.2" y1="-2.2" x2="-2.2" y2="2.2"/>
                </g>

                <!-- 等角マーク：角 C の外角の二等分線（△マーク） -->
                <polygon points="195.62,135.35 193.02,139.85 198.22,139.85" fill="none" stroke="#0f172a" stroke-width="1.1"/>
                <polygon points="180.60,127.81 178.00,132.31 183.20,132.31" fill="none" stroke="#0f172a" stroke-width="1.1"/>

                <!-- 点 I, Ib, P, Q -->
                <circle cx="107.81" cy="108.77" r="3" fill="#1e3a8a"/>
                <circle cx="245.03" cy="20.43" r="3.5" fill="#dc2626"/>
                <circle cx="107.81" cy="146" r="2.6" fill="#1e3a8a"/>
                <circle cx="245.03" cy="146" r="2.6" fill="#dc2626"/>

                <!-- ラベル -->
                <text x="88" y="32" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
                <text x="38" y="142" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">B</text>
                <text x="182" y="162" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">C</text>
                <text x="99" y="106" font-size="12" font-weight="bold" text-anchor="end" fill="#1e3a8a">I</text>
                <text x="107.81" y="159" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e3a8a">P</text>
                <text x="254" y="18" font-size="12" font-weight="bold" text-anchor="start" fill="#dc2626">I<tspan dy="3" font-size="9">b</tspan></text>
                <text x="245.03" y="159" font-size="12" font-weight="bold" text-anchor="middle" fill="#dc2626">Q</text>
            </svg>
        </div>

        <div style="margin-top: 6px; padding-top: 8px; border-top: 1px dashed #cbd5e1;">
            <div><strong>【傍心の性質と半径の求め方のポイント】</strong></div>
            <div style="margin-top: 4px;">
                ・円の外部の1点から円に引いた2本の接線の長さは等しいので $\\mathrm{AB}=a$、$\\mathrm{BC}=b$、$\\mathrm{AC}=c$ とすると $\\mathrm{BQ}=\\frac{a+b+c}{2}$ となる。<br>
                ・傍接円半径 $R$ は $\\triangle \\mathrm{ABC}+\\triangle \\mathrm{I}_b\\mathrm{AC}=\\triangle \\mathrm{I}_b\\mathrm{AB}+\\triangle \\mathrm{I}_b\\mathrm{BC}$ より<br>
                　$\\frac{1}{2}R(a+b-c)=\\triangle \\mathrm{ABC}$ で求めることができる。<br>
                また内接円の中心 $\\mathrm{I}$ から下ろした垂線と傍接円の中心 $\\mathrm{I}_b$ から下ろした垂線との相似から、内接円半径 $r$ と傍接円半径 $R$ を結びつけられる。<br>
                よって内接円半径を $r$ とすると $\\triangle \\mathrm{BIP}\\sim\\triangle \\mathrm{BI}_b\\mathrm{Q}$ と接線の公式より $r:R=\\mathrm{BP}:\\mathrm{BQ}=\\frac{a+b-c}{2}:\\frac{a+b+c}{2}$
            </div>
        </div>
    `,
    selfCheck: [
        '内接円の接線の公式 AF = (AB + AC - BC) / 2 を使って、頂点 A からの接線の長さ AF を素早く求められているか？',
        '内接円までの接線の長さの公式において、頂点 A をはさむ2辺を足して向かい合う対辺 BC を引く対応を正しく覚えられているか？',
        '傍接円の接線の公式（傍接円と接しない頂点から傍接円の接点までの長さ AQ / BP / CP が半周長 (AB + BC + CA) / 2 と一致すること）を使えているか？',
        '相似な直角三角形（△AIF ∽ △AI_aQ、△BIF ∽ △BI_bP、△CID ∽ △CI_cP）の相似比を最も簡単な整数の比にして、内接円半径 r から傍接円半径 R を計算できているか？'
    ],
    generateRandom: function () {
        const fracHtml = (num, den) =>
            `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

        // 最大公約数と分数の約分ヘルパー
        const gcd = (x, y) => {
            x = Math.abs(x);
            y = Math.abs(y);
            while (y) {
                const t = y;
                y = x % y;
                x = t;
            }
            return x || 1;
        };

        const formatReducedFraction = (coeffNum, radPart, denNum) => {
            const g = gcd(coeffNum, denNum);
            const n = coeffNum / g;
            const d = denNum / g;
            const numStr = radPart ? (n === 1 ? radPart : `${n}${radPart}`) : `${n}`;
            if (d === 1) return numStr;
            return fracHtml(numStr, `${d}`);
        };

        // 相似比を最も簡単な整数の比で表すヘルパー
        const formatRatioSteps = (leftVal, rightVal) => {
            const g = gcd(leftVal, rightVal);
            const simpLeft = leftVal / g;
            const simpRight = rightVal / g;
            const text = g > 1
                ? `${leftVal} : ${rightVal} = ${simpLeft} : ${simpRight}`
                : `${leftVal} : ${rightVal}`;
            return { simpLeft, simpRight, text };
        };

        const triCases = [
            {
                aNum: 5, bNum: 12, cNum: 13, sVal: 15, areaStr: "30",
                rCoeff: 2, rDen: 1, radStr: "",
                areaCalcHtml: `5² + 12² = 13² より ∠C = 90° の直角三角形なので、辺 BC を底辺、辺 AC を高さとして<br>S = 5 × 12 × ${fracHtml("1", "2")} = <strong>30</strong>`
            },
            {
                aNum: 8, bNum: 15, cNum: 17, sVal: 20, areaStr: "60",
                rCoeff: 3, rDen: 1, radStr: "",
                areaCalcHtml: `8² + 15² = 17² より ∠C = 90° の直角三角形なので、辺 BC を底辺、辺 AC を高さとして<br>S = 8 × 15 × ${fracHtml("1", "2")} = <strong>60</strong>`
            },
            {
                aNum: 10, bNum: 17, cNum: 21, sVal: 24, areaStr: "84",
                rCoeff: 7, rDen: 2, radStr: "",
                areaCalcHtml: `頂点 A から辺 BC に垂線 AH を下ろし、BH = x とすると CH = 10 - x。<br>21² - x² = 17² - (10 - x)² より 441 - x² = 289 - (100 - 20x + x²) → 20x = 252 → x = ${fracHtml("63", "5")}<br>直角三角形 ABH において BH : AB = ${fracHtml("63", "5")} : 21 = 3 : 5 なので、三平方の定理より AH の比は √(5² - 3²) = 4（BH : AH : AB = 3 : 4 : 5）。<br>よって、AH = 21 × ${fracHtml("4", "5")} = ${fracHtml("84", "5")} となり、S = 10 × ${fracHtml("84", "5")} × ${fracHtml("1", "2")} = <strong>84</strong>`
            },
            {
                aNum: 6, bNum: 25, cNum: 29, sVal: 30, areaStr: "60",
                rCoeff: 2, rDen: 1, radStr: "",
                areaCalcHtml: `頂点 A から辺 BC の延長線上に垂線 AH を下ろし、CH = x とすると BH = 6 + x。<br>25² - x² = 29² - (6 + x)² より 625 - x² = 841 - (36 + 12x + x²) → 12x = 180 → x = 15<br>直角三角形 ACH において CH : AC = 15 : 25 = 3 : 5 なので、三平方の定理より AH の比は √(5² - 3²) = 4（CH : AH : AC = 3 : 4 : 5）。<br>よって、AH = 25 × ${fracHtml("4", "5")} = 20 となり、S = 6 × 20 × ${fracHtml("1", "2")} = <strong>60</strong>`
            },
            {
                aNum: 7, bNum: 8, cNum: 9, sVal: 12, areaStr: "12√5",
                rCoeff: 1, rDen: 1, radStr: "√5",
                areaCalcHtml: `頂点 A から辺 BC に垂線 AH を下ろし、BH = x とすると CH = 7 - x。<br>9² - x² = 8² - (7 - x)² より 81 - x² = 64 - (49 - 14x + x²) → 14x = 66 → x = ${fracHtml("33", "7")}<br>直角三角形 ABH において BH : AB = ${fracHtml("33", "7")} : 9 = 11 : 21 なので、三平方の定理より AH の比は √(21² - 11²) = √(441 - 121) = 8√5（BH : AH : AB = 11 : 8√5 : 21）。<br>よって、AH = 9 × ${fracHtml("8√5", "21")} = ${fracHtml("24√5", "7")} となり、S = 7 × ${fracHtml("24√5", "7")} × ${fracHtml("1", "2")} = <strong>12√5</strong>`
            }
        ];

        // 傍接円が接する辺の3パターン（BC / AC / AB）
        // それぞれ「傍接円と接しない頂点（A / B / C）から傍接円の接点（Q / P / P）までの長さ」を求める
        const touchModes = ["BC", "AC", "AB"];
        const touchSide = touchModes[Math.floor(Math.random() * touchModes.length)];
        const tri = triCases[Math.floor(Math.random() * triCases.length)];
        const { aNum, bNum, cNum, sVal, areaStr, rCoeff, rDen, radStr, areaCalcHtml } = tri;

        const aTex = `${aNum}`;
        const bTex = `${bNum}`;
        const cTex = `${cNum}`;
        const rStr = formatReducedFraction(rCoeff, radStr, rDen);

        // 数学座標: C=(0,0), B=(aNum,0), A=(axMath, ayMath) (ayMath > 0)
        const cosC = (aNum * aNum + bNum * bNum - cNum * cNum) / (2 * aNum * bNum);
        const clampedCosC = Math.max(-0.95, Math.min(0.95, cosC));
        const sinC = Math.sqrt(Math.max(0.05, 1 - clampedCosC * clampedCosC));
        const axMath = bNum * clampedCosC;
        const ayMath = bNum * sinC;

        const pAMath = { x: axMath, y: ayMath };
        const pBMath = { x: aNum, y: 0 };
        const pCMath = { x: 0, y: 0 };

        // 内心 I と半径 r
        const perimeter = aNum + bNum + cNum;
        const ixMath = (aNum * axMath + bNum * aNum + cNum * 0) / perimeter;
        const iyMath = (aNum * ayMath) / perimeter;
        const rMath = iyMath;

        // 点から直線への正射影（垂線の足）
        const projectOntoLine = (pt, lineP1, lineP2) => {
            const dx = lineP2.x - lineP1.x;
            const dy = lineP2.y - lineP1.y;
            const lenSq = dx * dx + dy * dy || 1;
            const t = ((pt.x - lineP1.x) * dx + (pt.y - lineP1.y) * dy) / lenSq;
            return {
                x: lineP1.x + t * dx,
                y: lineP1.y + t * dy
            };
        };

        // 内接円と辺 AB の接点 F、および辺 BC の接点 D
        const fMath = projectOntoLine({ x: ixMath, y: iyMath }, pAMath, pBMath);
        const dMath = projectOntoLine({ x: ixMath, y: iyMath }, pBMath, pCMath);
        const afVal = sVal - aNum; // (AB + AC - BC) / 2
        const bfVal = sVal - bNum; // (AB + BC - AC) / 2
        const cdVal = sVal - cNum; // (BC + CA - AB) / 2

        // 傍接円ごとの中心・半径・接点設定
        let exSub = "a";
        let rExSymbol = "r_a";
        let iExSubHtml = `I<tspan dy="3" font-size="9">a</tspan>`;
        let iExTextHtml = `I<sub>a</sub>`;
        let rExTextHtml = `r<sub>a</sub>`;
        let iaxMath = 0;
        let iayMath = 0;
        let raMath = 0;

        // (3) で求める接線名（AQ / BP / CP）とその値（いずれも半周長 sVal）
        let targetSegName = "AQ";
        const targetSegVal = sVal;
        let q3QuestionHtml = "";
        let q3ExplainHtml = "";
        let q4ExplainHtml = "";
        let raFinalStr = "";
        let raCalcHtml = "";
        let showIncenterD = false;

        if (touchSide === "BC") {
            exSub = "a";
            rExSymbol = "r_a";
            iExSubHtml = `I<tspan dy="3" font-size="9">a</tspan>`;
            iExTextHtml = `I<sub>a</sub>`;
            rExTextHtml = `r<sub>a</sub>`;

            const denom = -aNum + bNum + cNum;
            iaxMath = (-aNum * axMath + bNum * aNum + cNum * 0) / denom;
            iayMath = (-aNum * ayMath) / denom;
            raMath = Math.abs(iayMath);

            targetSegName = "AQ";
            const ratioInfo = formatRatioSteps(afVal, targetSegVal);
            raFinalStr = formatReducedFraction(rCoeff * ratioInfo.simpRight, radStr, rDen * ratioInfo.simpLeft);
            const simpFrac = fracHtml(`${ratioInfo.simpRight}`, `${ratioInfo.simpLeft}`);
            raCalcHtml = `${rStr} × ${simpFrac} = ${raFinalStr}`;

            q3QuestionHtml = `(3) 辺 $\\mathrm{BC}$ に接する傍接円と辺 $\\mathrm{AB}$ の延長線との接点を $\\mathrm{Q}$ とするとき、$\\mathrm{AQ}$ の長さを求めなさい。`;
            q3ExplainHtml = `
                傍接円の接線の公式より、辺 BC に接する傍接円において、傍接円と接しない頂点 A から接点 Q までの長さ AQ は半周長と等しくなる。<br>
                AQ = ${fracHtml("AB + BC + CA", "2")} = ${fracHtml(`${cTex} + ${aTex} + ${bTex}`, "2")} = ${fracHtml(`${2 * sVal}`, "2")} = <strong>${targetSegVal}</strong>。
            `;
            q4ExplainHtml = `
                内接円の中心 I から辺 AB に下ろした垂線の足を F（IF = r = ${rStr}）、傍接円の中心 ${iExTextHtml} から辺 AB の延長線に下ろした垂線の足を Q（${iExTextHtml}Q = ${rExTextHtml}）とすると、<br>
                △AIF ∽ △A${iExTextHtml}Q であり、相似比は接線の長さより<br>
                AF : AQ = ${ratioInfo.text}<br>
                よって、r : ${rExTextHtml} = ${ratioInfo.simpLeft} : ${ratioInfo.simpRight} となるので、<br>
                ${rExTextHtml} = ${raCalcHtml}
            `;
        } else if (touchSide === "AC") {
            exSub = "b";
            rExSymbol = "r_b";
            iExSubHtml = `I<tspan dy="3" font-size="9">b</tspan>`;
            iExTextHtml = `I<sub>b</sub>`;
            rExTextHtml = `r<sub>b</sub>`;

            const denom = aNum - bNum + cNum;
            iaxMath = (aNum * axMath - bNum * aNum + cNum * 0) / denom;
            iayMath = (aNum * ayMath) / denom;
            raMath = Math.abs(iayMath);

            targetSegName = "BP";
            showIncenterD = true;
            const ratioInfo = formatRatioSteps(bfVal, targetSegVal);
            raFinalStr = formatReducedFraction(rCoeff * ratioInfo.simpRight, radStr, rDen * ratioInfo.simpLeft);
            const simpFrac = fracHtml(`${ratioInfo.simpRight}`, `${ratioInfo.simpLeft}`);
            raCalcHtml = `${rStr} × ${simpFrac} = ${raFinalStr}`;

            q3QuestionHtml = `(3) 辺 $\\mathrm{AC}$ に接する傍接円と辺 $\\mathrm{BC}$ の延長線との接点を $\\mathrm{P}$ とするとき、$\\mathrm{BP}$ の長さを求めなさい。`;
            q3ExplainHtml = `
                傍接円の接線の公式より、辺 AC に接する傍接円において、傍接円と接しない頂点 B から接点 P までの長さ BP は半周長と等しくなる。<br>
                BP = ${fracHtml("AB + BC + CA", "2")} = ${fracHtml(`${cTex} + ${aTex} + ${bTex}`, "2")} = ${fracHtml(`${2 * sVal}`, "2")} = <strong>${targetSegVal}</strong>。
            `;
            q4ExplainHtml = `
                内接円の接線の公式より、頂点 B から辺 BC 上の接点 D までの長さは BD = ${fracHtml("AB + BC - AC", "2")} = ${fracHtml(`${cTex} + ${aTex} - ${bTex}`, "2")} = ${bfVal}（または BD = BF = AB - AF = ${cTex} - ${afVal} = ${bfVal}）。<br>
                内接円の中心 I から辺 BC に下ろした垂線の足を D（ID = r = ${rStr}）、傍接円の中心 ${iExTextHtml} から辺 BC の延長線に下ろした垂線の足を P（${iExTextHtml}P = ${rExTextHtml}）とすると、<br>
                △BID ∽ △B${iExTextHtml}P であり、相似比は接線の長さより<br>
                BD : BP = ${ratioInfo.text}<br>
                よって、r : ${rExTextHtml} = ${ratioInfo.simpLeft} : ${ratioInfo.simpRight} となるので、<br>
                ${rExTextHtml} = ${raCalcHtml}
            `;
        } else {
            exSub = "c";
            rExSymbol = "r_c";
            iExSubHtml = `I<tspan dy="3" font-size="9">c</tspan>`;
            iExTextHtml = `I<sub>c</sub>`;
            rExTextHtml = `r<sub>c</sub>`;

            const denom = aNum + bNum - cNum;
            iaxMath = (aNum * axMath + bNum * aNum - cNum * 0) / denom;
            iayMath = (aNum * ayMath) / denom;
            raMath = Math.abs(iayMath);

            targetSegName = "CP";
            showIncenterD = true;
            const ratioInfo = formatRatioSteps(cdVal, targetSegVal);
            raFinalStr = formatReducedFraction(rCoeff * ratioInfo.simpRight, radStr, rDen * ratioInfo.simpLeft);
            const simpFrac = fracHtml(`${ratioInfo.simpRight}`, `${ratioInfo.simpLeft}`);
            raCalcHtml = `${rStr} × ${simpFrac} = ${raFinalStr}`;

            q3QuestionHtml = `(3) 辺 $\\mathrm{AB}$ に接する傍接円と辺 $\\mathrm{BC}$ の延長線との接点を $\\mathrm{P}$ とするとき、$\\mathrm{CP}$ の長さを求めなさい。`;
            q3ExplainHtml = `
                傍接円の接線の公式より、辺 AB に接する傍接円において、傍接円と接しない頂点 C から接点 P までの長さ CP は半周長と等しくなる。<br>
                CP = ${fracHtml("AB + BC + CA", "2")} = ${fracHtml(`${cTex} + ${aTex} + ${bTex}`, "2")} = ${fracHtml(`${2 * sVal}`, "2")} = <strong>${targetSegVal}</strong>。
            `;
            q4ExplainHtml = `
                内接円の接線の公式より、頂点 C から辺 BC 上の接点 D までの長さは CD = ${fracHtml("BC + CA - AB", "2")} = ${fracHtml(`${aTex} + ${bTex} - ${cTex}`, "2")} = ${cdVal}。<br>
                内接円の中心 I から辺 BC に下ろした垂線の足を D（ID = r = ${rStr}）、傍接円の中心 ${iExTextHtml} から辺 BC の延長線に下ろした垂線の足を P（${iExTextHtml}P = ${rExTextHtml}）とすると、<br>
                △CID ∽ △C${iExTextHtml}P であり、相似比は接線の長さより<br>
                CD : CP = ${ratioInfo.text}<br>
                よって、r : ${rExTextHtml} = ${ratioInfo.simpLeft} : ${ratioInfo.simpRight} となるので、<br>
                ${rExTextHtml} = ${raCalcHtml}
            `;
        }

        // 傍接円の各辺（またはその延長）との接点
        const pContactMath = projectOntoLine({ x: iaxMath, y: iayMath }, pBMath, pCMath);
        const qContactMath = projectOntoLine({ x: iaxMath, y: iayMath }, pAMath, pBMath);
        const rContactMath = projectOntoLine({ x: iaxMath, y: iayMath }, pAMath, pCMath);

        // 三角形 ABC をしっかり大きく表示するため、スケールは三角形＋接点・傍心を中心に算出
        const focusPtsMath = [
            pAMath, pBMath, pCMath,
            fMath, dMath, pContactMath, qContactMath, rContactMath,
            { x: ixMath, y: iyMath },
            { x: iaxMath, y: iayMath }
        ];
        let minMX = Infinity, maxMX = -Infinity, minMY = Infinity, maxMY = -Infinity;
        focusPtsMath.forEach(p => {
            if (p.x < minMX) minMX = p.x;
            if (p.x > maxMX) maxMX = p.x;
            if (p.y < minMY) minMY = p.y;
            if (p.y > maxMY) maxMY = p.y;
        });

        const triMinX = Math.min(pAMath.x, pBMath.x, pCMath.x);
        const triMaxX = Math.max(pAMath.x, pBMath.x, pCMath.x);
        const triMinY = Math.min(pAMath.y, pBMath.y, pCMath.y);
        const triMaxY = Math.max(pAMath.y, pBMath.y, pCMath.y);
        const triSpanX = Math.max(1, triMaxX - triMinX);
        const triSpanY = Math.max(1, triMaxY - triMinY);

        const spanX = Math.max(1, maxMX - minMX);
        const spanY = Math.max(1, maxMY - minMY);

        const scaleFromTri = Math.min(220 / triSpanX, 165 / triSpanY);
        const scaleFromAll = Math.min(280 / spanX, 200 / spanY);
        const scale = Math.max(scaleFromAll, scaleFromTri * 0.85);

        const centerMX = (minMX + maxMX) / 2;
        const centerMY = (minMY + maxMY) / 2;
        const SVG_CX = 190;
        const SVG_CY = 140;

        const toSvg = (mx, my) => ({
            x: Number((SVG_CX + (mx - centerMX) * scale).toFixed(2)),
            y: Number((SVG_CY - (my - centerMY) * scale).toFixed(2))
        });

        const pA = toSvg(axMath, ayMath);
        const pB = toSvg(aNum, 0);
        const pC = toSvg(0, 0);
        const pI = toSvg(ixMath, iyMath);
        const pIa = toSvg(iaxMath, iayMath);
        const pF = toSvg(fMath.x, fMath.y);
        const pD = toSvg(dMath.x, dMath.y);
        const pP = toSvg(pContactMath.x, pContactMath.y);
        const pQ = toSvg(qContactMath.x, qContactMath.y);
        const pR = toSvg(rContactMath.x, rContactMath.y);

        const rSvg = Number((rMath * scale).toFixed(2));
        const raSvg = Number((raMath * scale).toFixed(2));

        // 直線 AB・直線 AC の延長線
        const buildLineSegment = (ptsOnLine, extraPx = 14) => {
            let pMin = ptsOnLine[0];
            let pMax = ptsOnLine[0];
            let maxDist = -1;
            for (let i = 0; i < ptsOnLine.length; i++) {
                for (let j = i + 1; j < ptsOnLine.length; j++) {
                    const d = Math.hypot(ptsOnLine[j].x - ptsOnLine[i].x, ptsOnLine[j].y - ptsOnLine[i].y);
                    if (d > maxDist) {
                        maxDist = d;
                        pMin = ptsOnLine[i];
                        pMax = ptsOnLine[j];
                    }
                }
            }
            const dx = pMax.x - pMin.x;
            const dy = pMax.y - pMin.y;
            const len = Math.hypot(dx, dy) || 1;
            return {
                x1: Number((pMin.x - (dx / len) * extraPx).toFixed(2)),
                y1: Number((pMin.y - (dy / len) * extraPx).toFixed(2)),
                x2: Number((pMax.x + (dx / len) * extraPx).toFixed(2)),
                y2: Number((pMax.y + (dy / len) * extraPx).toFixed(2))
            };
        };

        const lineABSeg = buildLineSegment([pA, pB, pQ], 14);
        const lineACSeg = buildLineSegment([pA, pC, pR], 14);
        const minBcX = Math.min(pB.x, pC.x, pP.x) - 16;
        const maxBcX = Math.max(pB.x, pC.x, pP.x) + 16;

        // 直角マーク生成ヘルパー
        const rightAngleMark = (vertex, pt1, pt2, size = 5.5, color = "#0f172a") => {
            const v1x = pt1.x - vertex.x;
            const v1y = pt1.y - vertex.y;
            const l1 = Math.hypot(v1x, v1y) || 1;
            const u1x = (v1x / l1) * size;
            const u1y = (v1y / l1) * size;

            const v2x = pt2.x - vertex.x;
            const v2y = pt2.y - vertex.y;
            const l2 = Math.hypot(v2x, v2y) || 1;
            const u2x = (v2x / l2) * size;
            const u2y = (v2y / l2) * size;

            const q1 = `${(vertex.x + u1x).toFixed(2)},${(vertex.y + u1y).toFixed(2)}`;
            const q2 = `${(vertex.x + u1x + u2x).toFixed(2)},${(vertex.y + u1y + u2y).toFixed(2)}`;
            const q3 = `${(vertex.x + u2x).toFixed(2)},${(vertex.y + u2y).toFixed(2)}`;
            return `<polyline points="${q1} ${q2} ${q3}" fill="none" stroke="${color}" stroke-width="1.1"/>`;
        };

        // ラベルを直線 AB / AC / BC の外側にずらすヘルパー
        const offsetFromLine = (pt, lineStart, lineEnd, dist = 11) => {
            const lx = lineEnd.x - lineStart.x;
            const ly = lineEnd.y - lineStart.y;
            const llen = Math.hypot(lx, ly) || 1;
            let nx = -ly / llen;
            let ny = lx / llen;
            const gx = (pA.x + pB.x + pC.x) / 3;
            const gy = (pA.y + pB.y + pC.y) / 3;
            const dotToG = (pt.x + nx * 5 - gx) * nx + (pt.y + ny * 5 - gy) * ny;
            if (dotToG > 0) {
                nx = -nx;
                ny = -ny;
            }
            return {
                x: Number((pt.x + nx * dist).toFixed(2)),
                y: Number((pt.y + ny * dist).toFixed(2))
            };
        };

        const lblF = offsetFromLine(pF, pA, pB, 10);
        const lblD = { x: pD.x, y: Number((pD.y + 11).toFixed(2)) };
        const lblQ = offsetFromLine(pQ, pA, pB, 11);
        const lblR = offsetFromLine(pR, pA, pC, 11);
        const lblP = { x: pP.x, y: Number((pP.y + (touchSide === "BC" ? -11 : 12)).toFixed(2)) };

        // 傍心ラベル位置（円の中心から外側寄り）
        const lblIa = {
            x: pIa.x,
            y: Number((pIa.y + (touchSide === "BC" ? 13 : -12)).toFixed(2))
        };

        // viewBox を全描画要素・円周・ラベルから動的に算出して見切れを防止
        const viewBoxPts = [
            { x: minBcX, y: pB.y },
            { x: maxBcX, y: pB.y },
            { x: lineABSeg.x1, y: lineABSeg.y1 },
            { x: lineABSeg.x2, y: lineABSeg.y2 },
            { x: lineACSeg.x1, y: lineACSeg.y1 },
            { x: lineACSeg.x2, y: lineACSeg.y2 },
            pA, pB, pC, pI, pIa, pF, pD, pP, pQ, pR,
            lblF, lblD, lblQ, lblR, lblP, lblIa,
            { x: pI.x - rSvg, y: pI.y - rSvg },
            { x: pI.x + rSvg, y: pI.y + rSvg },
            { x: pIa.x - raSvg, y: pIa.y - raSvg },
            { x: pIa.x + raSvg, y: pIa.y + raSvg },
            { x: pA.x, y: pA.y - 18 },
            { x: pB.x + 18, y: pB.y + 16 },
            { x: pC.x - 18, y: pC.y + 16 }
        ];
        let minVX = Infinity, maxVX = -Infinity, minVY = Infinity, maxVY = -Infinity;
        viewBoxPts.forEach(p => {
            if (p.x < minVX) minVX = p.x;
            if (p.x > maxVX) maxVX = p.x;
            if (p.y < minVY) minVY = p.y;
            if (p.y > maxVY) maxVY = p.y;
        });
        const pad = 16;
        const viewBox = `${Math.floor(minVX - pad)} ${Math.floor(minVY - pad)} ${Math.ceil(maxVX - minVX + pad * 2)} ${Math.ceil(maxVY - minVY + pad * 2)}`;

        // 相似の基準頂点（接しない頂点 A / B / C）への補助線
        const simVertex = touchSide === "BC" ? pA : (touchSide === "AC" ? pB : pC);
        const aRefForQ = Math.hypot(pQ.x - pA.x, pQ.y - pA.y) > 4 ? pA : pB;
        const bRefForP = Math.hypot(pP.x - pB.x, pP.y - pB.y) > 4 ? pB : pC;

        const incenterDElements = showIncenterD
            ? `
                <line x1="${pI.x}" y1="${pI.y}" x2="${pD.x}" y2="${pD.y}" stroke="#2563eb" stroke-width="1.3"/>
                ${rightAngleMark(pD, pI, pB, 5, "#2563eb")}
                <circle cx="${pD.x}" cy="${pD.y}" r="2.8" fill="#2563eb"/>
                <text x="${lblD.x}" y="${lblD.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">D</text>
            `
            : "";

        return {
            problem: `
                <div>
                    図は $\\triangle \\mathrm{ABC}$ と、その内接円（中心 $\\mathrm{I}$、半径 $r$）および辺 $\\mathrm{${touchSide}}$ に接する傍接円（中心 $\\mathrm{I}_${exSub}$、半径 $${rExSymbol}$）である。<br>
                    $\\mathrm{BC} = ${aTex}$、$\\mathrm{AC} = ${bTex}$、$\\mathrm{AB} = ${cTex}$ とするとき、次の問いに答えなさい。
                </div>
                <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="${viewBox}" style="width: 100%; max-width: 380px; height: auto;">
                        <!-- 辺 BC とその延長線 -->
                        <line x1="${minBcX}" y1="${pB.y}" x2="${maxBcX}" y2="${pB.y}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>

                        <!-- 直線 AB, AC とその延長線 -->
                        <line x1="${lineABSeg.x1}" y1="${lineABSeg.y1}" x2="${lineABSeg.x2}" y2="${lineABSeg.y2}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="2,2"/>
                        <line x1="${lineACSeg.x1}" y1="${lineACSeg.y1}" x2="${lineACSeg.x2}" y2="${lineACSeg.y2}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="2,2"/>

                        <!-- 内接円 -->
                        <circle cx="${pI.x}" cy="${pI.y}" r="${rSvg}" fill="#eff6ff" fill-opacity="0.4" stroke="#2563eb" stroke-width="1.4"/>

                        <!-- 傍接円 -->
                        <circle cx="${pIa.x}" cy="${pIa.y}" r="${raSvg}" fill="#fef2f2" fill-opacity="0.35" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>

                        <!-- 相似三角形の補助線（接しない頂点から中心 I, I_ex へ） -->
                        <line x1="${simVertex.x}" y1="${simVertex.y}" x2="${pI.x}" y2="${pI.y}" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="2,2"/>
                        <line x1="${simVertex.x}" y1="${simVertex.y}" x2="${pIa.x}" y2="${pIa.y}" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="2,2"/>
                        <line x1="${pI.x}" y1="${pI.y}" x2="${pF.x}" y2="${pF.y}" stroke="#2563eb" stroke-width="1.3"/>
                        ${incenterDElements}
                        <line x1="${pIa.x}" y1="${pIa.y}" x2="${pQ.x}" y2="${pQ.y}" stroke="#dc2626" stroke-width="${touchSide === "BC" ? "1.3" : "1.2"}" ${touchSide === "BC" ? "" : 'stroke-dasharray="2,2"'}/>
                        <line x1="${pIa.x}" y1="${pIa.y}" x2="${pP.x}" y2="${pP.y}" stroke="#dc2626" stroke-width="${touchSide === "BC" ? "1.2" : "1.3"}" ${touchSide === "BC" ? 'stroke-dasharray="2,2"' : ""}/>
                        <line x1="${pIa.x}" y1="${pIa.y}" x2="${pR.x}" y2="${pR.y}" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="2,2"/>

                        <!-- 直角マーク（F, Q, P） -->
                        ${rightAngleMark(pF, pI, pA, 5, "#2563eb")}
                        ${rightAngleMark(pQ, pIa, aRefForQ, 5.5, "#dc2626")}
                        ${rightAngleMark(pP, pIa, bRefForP, 5, "#dc2626")}

                        <!-- 三角形 ABC -->
                        <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" fill-opacity="0.75" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>

                        <!-- 接点 P, Q, R, F と中心 I, I_ex -->
                        <circle cx="${pF.x}" cy="${pF.y}" r="2.8" fill="#2563eb"/>
                        <circle cx="${pP.x}" cy="${pP.y}" r="2.8" fill="#dc2626"/>
                        <circle cx="${pQ.x}" cy="${pQ.y}" r="2.8" fill="#dc2626"/>
                        <circle cx="${pR.x}" cy="${pR.y}" r="2.8" fill="#dc2626"/>
                        <circle cx="${pI.x}" cy="${pI.y}" r="3.2" fill="#2563eb"/>
                        <circle cx="${pIa.x}" cy="${pIa.y}" r="3.5" fill="#dc2626"/>

                        <!-- 頂点・中心ラベル -->
                        <text x="${pA.x}" y="${pA.y - 11}" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="${pB.x + 10}" y="${pB.y + 10}" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="${pC.x - 10}" y="${pC.y + 10}" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <text x="${pI.x - 7}" y="${pI.y - 6}" font-size="12" font-weight="bold" text-anchor="end" dominant-baseline="central" fill="#2563eb">I</text>
                        <text x="${lblIa.x}" y="${lblIa.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">${iExSubHtml}</text>

                        <!-- 接点ラベル F, P, Q, R -->
                        <text x="${lblF.x}" y="${lblF.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">F</text>
                        <text x="${lblP.x}" y="${lblP.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">P</text>
                        <text x="${lblQ.x}" y="${lblQ.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">Q</text>
                        <text x="${lblR.x}" y="${lblR.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">R</text>
                    </svg>
                </div>
                <div style="margin-top: 4px;">
                    (1) 内接円と辺 $\\mathrm{AB}$ の接点を $\\mathrm{F}$ とするとき、$\\mathrm{AF}$ の長さを求めなさい。<br>
                    (2) 内接円の半径 $r$ を求めなさい。<br>
                    ${q3QuestionHtml}<br>
                    (4) 辺 $\\mathrm{${touchSide}}$ に接する傍接円の半径 $${rExSymbol}$ を求めなさい。
                </div>
            `,
            answer: `(1) AF = ${afVal}<br>(2) r = ${rStr}<br>(3) ${targetSegName} = ${targetSegVal}<br>(4) ${rExTextHtml} = ${raFinalStr}`,
            explanation: `
                <strong>(1)</strong><br>
                内接円の接線の公式より、頂点 A から接点 F までの長さ AF は「頂点 A をはさむ2辺の和から向かい合う辺 BC を引いて 2 で割った値」になる。<br>
                AF = ${fracHtml("AB + AC - BC", "2")} = ${fracHtml(`${cTex} + ${bTex} - ${aTex}`, "2")} = ${fracHtml(`${2 * afVal}`, "2")} = <strong>${afVal}</strong>。<br><br>

                <strong>(2)</strong><br>
                ${areaCalcHtml}。<br>
                △ABC の面積を S とすると、内接円の中心 I から各辺への垂線の長さ（＝半径 r）を用いて<br>
                S = ${fracHtml("1", "2")} × r × (AB + BC + CA) = ${fracHtml("1", "2")} × r × (${cTex} + ${aTex} + ${bTex}) = ${sVal}r<br>
                S = ${areaStr} なので、${sVal}r = ${areaStr} より <strong>r = ${rStr}</strong>。<br><br>

                <strong>(3)</strong><br>
                ${q3ExplainHtml}<br><br>

                <strong>(4)</strong><br>
                内接円の中心 I から下ろした垂線と傍接円の中心 ${iExTextHtml} から下ろした垂線との相似から、内接円半径 r と傍接円半径 ${rExTextHtml} を結びつけることができる。<br>
                ${q4ExplainHtml}<br>
                <strong>答え：(1) AF = ${afVal}　(2) r = ${rStr}　(3) ${targetSegName} = ${targetSegVal}　(4) ${rExTextHtml} = ${raFinalStr}</strong>
            `
        };
    }
},
"自己相似（フラクタル）": {
    level: "公立",
    formula: `
        <div>④ <strong>連なる図形や複数の円での相似比</strong>：二等辺三角形の中に相似な円が順に並ぶ場合など、相似な図形が連なるときは、隣り合う図形（または三角形と円）の<strong>相似比 $1 : r$</strong> を見つけて、半径・長さ・面積を順に求める（相似比が $1 : r$ のとき、面積比は <strong>$1 : r^2$</strong> になる）。</div>
    `,
    selfCheck: [
        '直角三角形 ABM の辺の比から三平方の定理を使って高さ AM を求め、内接円の公式から円 O1 の半径を出せているか？',
        '円 O1 の高さ（直径）を使って残りの高さを求め、全体の高さとの比から相似比を正しく導けているか？',
        '求めた相似比（倍率）を使って、円 O2 → 円 O3 と順に半径を計算できているか？'
    ],
    generateRandom: function () {
        const fracHtml = (num, den) =>
            `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

        const gcd = (a, b) => {
            a = Math.abs(a); b = Math.abs(b);
            while (b) { const t = b; b = a % b; a = t; }
            return a || 1;
        };

        // 平方根 n * sqrt(rad) を簡約する（rad >= 1, rad は平方因子を持たない形に正規化）
        const simplifySqrt = (coeff, rad) => {
            let c = coeff;
            let r = rad;
            for (let d = Math.floor(Math.sqrt(r)); d >= 2; d--) {
                if (r % (d * d) === 0) {
                    c *= d;
                    r /= (d * d);
                    break;
                }
            }
            return { c, r };
        };

        // (coeff * sqrt(rad)) / den を約分して HTML 文字列を作る
        const formatSqrtFrac = (coeff, rad, den) => {
            const s = simplifySqrt(coeff, rad);
            if (s.c === 0) return { html: "0", s: { c: 0, r: 1 }, den: 1 };
            const g = gcd(Math.abs(s.c), Math.abs(den));
            const n = s.c / g;
            const d = den / g;
            const rootPart = s.r === 1 ? "" : `√${s.r}`;
            const numStr = (s.r > 1 && Math.abs(n) === 1)
                ? `${n < 0 ? "−" : ""}${rootPart}`
                : `${n}${rootPart}`;
            const html = d === 1 ? `${numStr}` : `${fracHtml(`${numStr}`, `${d}`)}`;
            return { html, s: { c: n, r: s.r }, den: d };
        };

        // 2つの同じ平方根を持つ項の差を計算
        const addSubSameRootFrac = (a, da, b, db, rad, sign) => {
            const lcmD = (da * db) / gcd(da, db);
            const numA = a * (lcmD / da);
            const numB = b * (lcmD / db);
            const resNum = sign === "+" ? numA + numB : numA - numB;
            return formatSqrtFrac(resNum, rad, lcmD);
        };

        // 2つの同じ平方根を持つ項の比を整数比 m : n に直す
        const ratioSameRootFrac = (a, da, b, db) => {
            const lcmD = (da * db) / gcd(da, db);
            const left = Math.abs(a * (lcmD / da));
            const right = Math.abs(b * (lcmD / db));
            const g = gcd(left, right);
            return { m: left / g, n: right / g };
        };

        // AB = AC = side, BC = base, 高さ h = hCoeff * sqrt(hRad)
        // ratioBase, ratioSide は直角三角形 ABM における BM : AB の比（または三辺の比の基準）
        const cases = [
            // 整数高さ（ピタゴラス数）
            { side: 5,  base: 6,  hCoeff: 4,  hRad: 1, rBm: 3, rSide: 5, rHStr: "4" },
            { side: 10, base: 12, hCoeff: 8,  hRad: 1, rBm: 3, rSide: 5, rHStr: "4" },
            { side: 15, base: 18, hCoeff: 12, hRad: 1, rBm: 3, rSide: 5, rHStr: "4" },
            { side: 13, base: 10, hCoeff: 12, hRad: 1, rBm: 5, rSide: 13, rHStr: "12" },
            { side: 17, base: 16, hCoeff: 15, hRad: 1, rBm: 8, rSide: 17, rHStr: "15" },
            { side: 17, base: 30, hCoeff: 8,  hRad: 1, rBm: 15, rSide: 17, rHStr: "8" },
            // 正三角形ベース（高さが √3）
            { side: 6,  base: 6,  hCoeff: 3,  hRad: 3, rBm: 1, rSide: 2, rHStr: "√3" },
            { side: 8,  base: 8,  hCoeff: 4,  hRad: 3, rBm: 1, rSide: 2, rHStr: "√3" },
            { side: 10, base: 10, hCoeff: 5,  hRad: 3, rBm: 1, rSide: 2, rHStr: "√3" },
            { side: 12, base: 12, hCoeff: 6,  hRad: 3, rBm: 1, rSide: 2, rHStr: "√3" },
            // √2 や √5 を含むバリエーション
            { side: 3,  base: 4,  hCoeff: 1,  hRad: 5, rBm: 2, rSide: 3, rHStr: "√5" },
            { side: 6,  base: 8,  hCoeff: 2,  hRad: 5, rBm: 2, rSide: 3, rHStr: "√5" },
            { side: 6,  base: 4,  hCoeff: 4,  hRad: 2, rBm: 1, rSide: 3, rHStr: "2√2" },
            { side: 9,  base: 6,  hCoeff: 6,  hRad: 2, rBm: 1, rSide: 3, rHStr: "2√2" }
        ];
        const c = cases[Math.floor(Math.random() * cases.length)];
        const { side, base, hCoeff, hRad, rBm, rSide, rHStr } = c;

        const halfBase = base / 2;
        const hNorm = simplifySqrt(hCoeff, hRad);
        const hStr = formatSqrtFrac(hNorm.c, hNorm.r, 1).html;

        // 比の1あたりを求める倍率（例：AB = 10 で比が 5 なら 2倍）
        const unitMul = side / rSide;
        const unitMulStr = Number.isInteger(unitMul) ? `${unitMul}` : formatSqrtFrac(unitMul, 1, 1).html;

        // △ABC の面積 = (1/2) * base * h
        const areaInfo = formatSqrtFrac(halfBase * hNorm.c, hNorm.r, 1);
        const perimAbc = side + side + base;

        // 内接円の公式: area = (1/2) * r1 * perimAbc => r1 = (2 * area) / perimAbc
        const r1Info = formatSqrtFrac(2 * areaInfo.s.c, areaInfo.s.r, perimAbc);

        // 直径 2 * r1
        const diam1Info = formatSqrtFrac(2 * r1Info.s.c, r1Info.s.r, r1Info.den);

        // 上側残余の二等辺三角形の高さ h2 = h - 2*r1
        const h2Info = (diam1Info.s.r === hNorm.r)
            ? addSubSameRootFrac(hNorm.c, 1, diam1Info.s.c, diam1Info.den, hNorm.r, "-")
            : formatSqrtFrac(hNorm.c * diam1Info.den - diam1Info.s.c, hNorm.r, diam1Info.den);

        // 全体の高さ h と上側の高さ h2 の比（相似比 simM : simN）
        const simRatio = ratioSameRootFrac(hNorm.c, 1, h2Info.s.c, h2Info.den);
        const simM = simRatio.m;
        const simN = simRatio.n;

        // (2) 円 O2 の半径 r2 = r1 * (simN / simM)
        const r2Info = formatSqrtFrac(r1Info.s.c * simN, r1Info.s.r, r1Info.den * simM);

        // (3) 円 O3 の半径 r3 = r2 * (simN / simM)
        const r3Info = formatSqrtFrac(r2Info.s.c * simN, r2Info.s.r, r2Info.den * simM);

        // SVG描画：実際の (side, base, h) の比率に合わせて二等辺三角形 ABC と垂線 AM、内接円 O1, O2, O3 を厳密配置
        const actualH = hNorm.c * Math.sqrt(hNorm.r);
        const actualHalfBase = base / 2;
        const actualSlant = Math.hypot(actualHalfBase, actualH);
        // sin(半頂角 α) = (BC/2) / AB
        const sinAlpha = actualHalfBase / actualSlant;

        // viewBox [0, 0, 300, 210] 内に収まるように底辺幅と高さをスケーリング
        const maxWidth = 190;
        const maxHeight = 152;
        const scale = Math.min(maxWidth / (2 * actualHalfBase), maxHeight / actualH);

        const cxMid = 150;
        const yBase = 182;
        const halfBaseSvg = actualHalfBase * scale;
        const heightSvg = actualH * scale;
        const yTop = yBase - heightSvg;

        const A = { x: cxMid, y: Number(yTop.toFixed(2)) };
        const B = { x: Number((cxMid - halfBaseSvg).toFixed(2)), y: yBase };
        const C = { x: Number((cxMid + halfBaseSvg).toFixed(2)), y: yBase };
        const M = { x: cxMid, y: yBase };

        // 垂線 AM 上で辺 AB, AC からの垂直距離が r となる点の y 座標：
        // 頂点 A からの距離 d = r / sin(α) なので、y = yTop + r / sin(α)
        // 底辺 BC に接する円 O1 の半径：r1 + r1 / sin(α) = heightSvg  =>  r1 = heightSvg * sin(α) / (1 + sin(α))
        const r1Svg = Number(((heightSvg * sinAlpha) / (1 + sinAlpha)).toFixed(2));
        const cy1Svg = Number((yBase - r1Svg).toFixed(2));

        // 隣り合う円が辺 AB, AC および直前の円と外接するときの半径比 k = (1 - sinα) / (1 + sinα)
        const kSvg = (1 - sinAlpha) / (1 + sinAlpha);
        const r2Svg = Number((r1Svg * kSvg).toFixed(2));
        const cy2Svg = Number((cy1Svg - (r1Svg + r2Svg)).toFixed(2));

        const r3Svg = Number((r2Svg * kSvg).toFixed(2));
        const cy3Svg = Number((cy2Svg - (r2Svg + r3Svg)).toFixed(2));

        // 直角記号（点 M 付近、三角形の向き・大きさに合わせて調整）
        const sq = Math.min(7, Math.max(4.5, halfBaseSvg * 0.08, heightSvg * 0.06));
        const rightAngleMark = `<polyline points="${(M.x - sq).toFixed(2)},${M.y} ${(M.x - sq).toFixed(2)},${(M.y - sq).toFixed(2)} ${M.x},${(M.y - sq).toFixed(2)}" fill="none" stroke="#64748b" stroke-width="1.2"/>`;

        // ラベル O2, O3 は円の右外側（辺 AC との間に十分な余白がある場合）または円内に配置
        const labelO2X = Math.min(C.x - 14, cxMid + r2Svg + 11);
        const labelO3X = Math.min(C.x - 14, cxMid + r3Svg + 11);

        const svgHtml = `
            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="0 0 300 210" style="width: 100%; max-width: 300px; height: auto;">
                    <polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                    <line x1="${A.x}" y1="${A.y}" x2="${M.x}" y2="${M.y}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,3"/>
                    ${rightAngleMark}
                    <circle cx="${cxMid}" cy="${cy1Svg}" r="${r1Svg}" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.6"/>
                    <circle cx="${cxMid}" cy="${cy2Svg}" r="${r2Svg}" fill="#fef3c7" fill-opacity="0.85" stroke="#d97706" stroke-width="1.5"/>
                    <circle cx="${cxMid}" cy="${cy3Svg}" r="${r3Svg}" fill="#dcfce7" fill-opacity="0.85" stroke="#16a34a" stroke-width="1.4"/>
                    <text x="${A.x}" y="${(A.y - 11).toFixed(2)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                    <text x="${(B.x - 11).toFixed(2)}" y="${(B.y + 8).toFixed(2)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                    <text x="${(C.x + 11).toFixed(2)}" y="${(C.y + 8).toFixed(2)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                    <text x="${M.x}" y="${(M.y + 11).toFixed(2)}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#64748b">M</text>
                    <text x="${cxMid}" y="${cy1Svg}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#1e3a8a">O<tspan dy="3" font-size="8.5">1</tspan></text>
                    <text x="${labelO2X.toFixed(2)}" y="${cy2Svg}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#92400e">O<tspan dy="3" font-size="8">2</tspan></text>
                    <text x="${labelO3X.toFixed(2)}" y="${cy3Svg}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#166534">O<tspan dy="3" font-size="7.5">3</tspan></text>
                </svg>
            </div>
        `;

        return {
            problem: `
                <div>
                    AB = ${side} cm、AC = ${side} cm、BC = ${base} cm の二等辺三角形 ABC がある。<br>
                    図のように、二等辺三角形 ABC の辺 AB、AC に接しながら順に小さくなる相似な円を並べ、中心をそれぞれ O<sub>1</sub>、O<sub>2</sub>、O<sub>3</sub> とする。<br>
                    次の問いに答えなさい。
                </div>
                ${svgHtml}
                <div style="margin-top: 4px;">
                    (1) 円 O<sub>1</sub> の半径を求めなさい。<br>
                    (2) 円 O<sub>2</sub> の半径を求めなさい。<br>
                    (3) 円 O<sub>3</sub> の半径を求めなさい。
                </div>
            `,
            answer: `(1) ${r1Info.html} cm<br>(2) ${r2Info.html} cm<br>(3) ${r3Info.html} cm`,
            explanation: `
                <strong>(1)</strong><br>
                頂点 A から底辺 BC へ垂線 AM を引くと、BM = MC = ${halfBase} cm となる。<br>
                直角三角形 ABM において、BM : AB = ${halfBase} : ${side} = <strong>${rBm} : ${rSide}</strong> なので、三辺の比（BM : AM : AB）を考え、三平方の定理より高さの比は <strong>${rHStr}</strong> となる。<br>
                比の1あたりは ${side} ÷ ${rSide} = ${unitMulStr} 倍なので、高さ AM は<br>
                AM = ${rHStr} × ${unitMulStr} = <strong>${hStr} cm</strong><br>
                △ABC の面積は ${fracHtml("1", "2")} × ${base} × ${hStr} = ${areaInfo.html} cm<sup>2</sup>、周りの長さは ${side} + ${side} + ${base} = ${perimAbc} cm。<br>
                円 O<sub>1</sub> の半径を r<sub>1</sub> とすると、内接円の公式（面積 = ${fracHtml("1", "2")} × r<sub>1</sub> × 周りの長さ）より、<br>
                ${areaInfo.html} = ${fracHtml("1", "2")} × r<sub>1</sub> × ${perimAbc} &nbsp;⇒&nbsp; r<sub>1</sub> = <strong>${r1Info.html} cm</strong><br><br>

                <strong>(2)</strong><br>
                円 O<sub>1</sub> は底辺 BC に接しているので、底辺 BC から円 O<sub>1</sub> の頂点 A 側の端までの高さは 2r<sub>1</sub> = ${diam1Info.html} cm。<br>
                よって、その上側の小さな二等辺三角形の高さは<br>
                ${hStr} − ${diam1Info.html} = ${h2Info.html} cm<br>
                全体の高さ ${hStr} cm と上側の高さ ${h2Info.html} cm の比から、相似比は <strong>${simM} : ${simN}</strong> となる。<br>
                公式④より、円 O<sub>2</sub> の半径は円 O<sub>1</sub> の半径の ${fracHtml(`${simN}`, `${simM}`)} 倍なので、<br>
                ${r1Info.html} × ${fracHtml(`${simN}`, `${simM}`)} = <strong>${r2Info.html} cm</strong><br><br>

                <strong>(3)</strong><br>
                隣り合う円の相似比は ${simM} : ${simN} なので、円 O<sub>3</sub> の半径は円 O<sub>2</sub> の半径の ${fracHtml(`${simN}`, `${simM}`)} 倍となる。<br>
                よって、<br>
                ${r2Info.html} × ${fracHtml(`${simN}`, `${simM}`)} = <strong>${r3Info.html} cm</strong>
            `
        };
    }
},
 "三平方の定理": {
    category: "図形",
    level: "公立",
    formula: "<strong>【三平方の定理】</strong><br>" +
             "直角三角形の直角をはさむ2辺の長さを \\(a, b\\)、斜辺の長さを \\(c\\) とすると、<br>" +
             "\\(a^2 + b^2 = c^2\\) が成り立ちます。<br>" +
             "・斜辺を求めるとき：\\(c = \\sqrt{a^2 + b^2}\\)<br>" +
             "・その他の1辺を求めるとき：\\(a = \\sqrt{c^2 - b^2}\\)、\\(b = \\sqrt{c^2 - a^2}\\)<br>" +
             "・2辺以上に文字が含まれるとき：\\(a^2 + b^2 = c^2\\) をそのまま用いて方程式を立てます。",
    generateRandom: function() {
        // 求める対象をランダム選択 ("a", "b", "c")
        const targetSide = ["a", "b", "c"][Math.floor(Math.random() * 3)];
        
        let a, b, c;
        let insideVal = 0;

        // ルートを簡約化するヘルパー関数 (例: 20 -> {coef: 2, inside: 5})
        const simplifyRoot = (n) => {
            let coef = 1;
            let inside = n;
            for (let i = 2; i * i <= inside; i++) {
                while (inside % (i * i) === 0) {
                    coef *= i;
                    inside /= (i * i);
                }
            }
            return { coef, inside };
        };

        const formatRoot = (coef, inside) => {
            if (inside === 1) return `${coef}`;
            if (coef === 1) return `\\sqrt{${inside}}`;
            return `${coef}\\sqrt{${inside}}`;
        };
        
        if (targetSide === "c") {
            // 斜辺 c を求める（整数にならない組み合わせ）
            do {
                a = Math.floor(Math.random() * 6) + 2; // 2〜7
                b = Math.floor(Math.random() * 6) + 2; // 2〜7
                insideVal = a * a + b * b;
            } while (Number.isInteger(Math.sqrt(insideVal)));
        } else if (targetSide === "a") {
            // 辺 a を求める
            do {
                c = Math.floor(Math.random() * 7) + 5; // 5〜11
                b = Math.floor(Math.random() * (c - 2)) + 2; // 2〜c-2
                insideVal = c * c - b * b;
            } while (Number.isInteger(Math.sqrt(insideVal)) || insideVal <= 0);
        } else {
            // 辺 b を求める
            do {
                c = Math.floor(Math.random() * 7) + 5; // 5〜11
                a = Math.floor(Math.random() * (c - 2)) + 2; // 2〜c-2
                insideVal = c * c - a * a;
            } while (Number.isInteger(Math.sqrt(insideVal)) || insideVal <= 0);
        }

        const simplified = simplifyRoot(insideVal);
        const finalAnsText = formatRoot(simplified.coef, simplified.inside);
        const expansionStep = simplified.coef > 1 ? ` = ${finalAnsText}` : "";

        // --- 1°単位の精密ランダム回転 ＆ 外側ラベル配置 ---
        const angleDeg = Math.floor(Math.random() * 360); // 0〜359度
        const angleRad = (angleDeg * Math.PI) / 180;

        const baseC = { x: 0, y: 0 };
        const baseA = { x: 0, y: 60 }; // 縦辺
        const baseB = { x: 80, y: 0 }; // 横辺

        const rotatePoint = (pt, rad) => ({
            x: pt.x * Math.cos(rad) - pt.y * Math.sin(rad),
            y: pt.x * Math.sin(rad) + pt.y * Math.cos(rad)
        });

        const rC = rotatePoint(baseC, angleRad);
        const rA = rotatePoint(baseA, angleRad);
        const rB = rotatePoint(baseB, angleRad);

        const svgW = 220, svgH = 180;
        const allX = [rC.x, rA.x, rB.x];
        const allY = [rC.y, rA.y, rB.y];
        const minX = Math.min(...allX), maxX = Math.max(...allX);
        const minY = Math.min(...allY), maxY = Math.max(...allY);
        
        const centerX = (minX + maxX) / 2;
        const centerY = (minY + maxY) / 2;

        const offsetX = svgW / 2 - centerX;
        const offsetY = svgH / 2 - centerY;

        const tx = (pt) => ({ x: pt.x + offsetX, y: pt.y + offsetY });

        const pC = tx(rC);
        const pA = tx(rA);
        const pB = tx(rB);

        const gX = (pC.x + pA.x + pB.x) / 3;
        const gY = (pC.y + pA.y + pB.y) / 3;

        const getOuterLabelPos = (p1, p2, dist) => {
            const midX = (p1.x + p2.x) / 2;
            const midY = (p1.y + p2.y) / 2;
            let vx = midX - gX;
            let vy = midY - gY;
            const len = Math.hypot(vx, vy) || 1;
            return {
                x: midX + (vx / len) * dist,
                y: midY + (vy / len) * dist + 4
            };
        };

        const posA = getOuterLabelPos(pC, pA, 16);
        const posB = getOuterLabelPos(pC, pB, 16);
        const posC = getOuterLabelPos(pA, pB, 18);

        const vCAx = (pA.x - pC.x) / Math.hypot(pA.x - pC.x, pA.y - pC.y);
        const vCAy = (pA.y - pC.y) / Math.hypot(pA.x - pC.x, pA.y - pC.y);
        const vCBx = (pB.x - pC.x) / Math.hypot(pB.x - pC.x, pB.y - pC.y);
        const vCBy = (pB.y - pC.y) / Math.hypot(pB.x - pC.x, pB.y - pC.y);
        const rLen = 10;

        const q1 = { x: pC.x + vCAx * rLen, y: pC.y + vCAy * rLen };
        const q2 = { x: q1.x + vCBx * rLen, y: q1.y + vCBy * rLen };
        const q3 = { x: pC.x + vCBx * rLen, y: pC.y + vCBy * rLen };

        // 表示用ラベル用（ダミーとして値を入れる。実際のルート表示は問題文と解説で組み立てる）
        let labelA_val, labelB_val, labelC_val;
        if (targetSide === "a") {
            labelA_val = "x";
            labelB_val = `${b}`;
            labelC_val = targetSide === "c" ? "x" : `${c}`; // cは数値
        } else if (targetSide === "b") {
            labelA_val = `${a}`;
            labelB_val = "x";
            labelC_val = `${c}`;
        } else {
            labelA_val = `${a}`;
            labelB_val = `${b}`;
            labelC_val = "x";
        }

        // 三角形上の表示が数値になる部分はそのまま、未知数は "x"
        let svgGraph = `<svg viewBox="0 0 ${svgW} ${svgH}" style="background: #fff; border: 1px solid #ccc; border-radius: 4px; display: block; margin: 10px auto; width: 100%; max-width: 220px;">` +
                       `<style>.svg-text { font-family: sans-serif; font-size: 12px; fill: #000; font-weight: bold; }</style>` +
                       `<polygon points="${pC.x},${pC.y} ${pB.x},${pB.y} ${pA.x},${pA.y}" fill="#eef2f7" stroke="#333" stroke-width="2" />` +
                       `<path d="M ${q1.x} ${q1.y} L ${q2.x} ${q2.y} L ${q3.x} ${q3.y}" fill="none" stroke="#e74c3c" stroke-width="1.5" />` +
                       `<text x="${posA.x}" y="${posA.y}" class="svg-text" text-anchor="middle">${targetSide === "a" ? "x" : a}</text>` +
                       `<text x="${posB.x}" y="${posB.y}" class="svg-text" text-anchor="middle">${targetSide === "b" ? "x" : b}</text>` +
                       `<text x="${posC.x}" y="${posC.y}" class="svg-text" text-anchor="middle" fill="#27ae60">${targetSide === "c" ? "x" : c}</text>` +
                       `</svg>`;

        let problemText = "";
        let explanationText = "";

        if (targetSide === "c") {
            problemText = `直角をはさむ2辺の長さが \\(${a}\\text{cm}\\) と \\(${b}\\text{cm}\\) である直角三角形の斜辺の長さ \\(x\\) を求めなさい。<br>` + svgGraph;
            explanationText = `【解説】<br>` +
                              `1. <strong>斜辺 \\(c\\) を求める公式 \\(c = \\sqrt{a^2 + b^2}\\) にあてはめます。</strong><br>` +
                              `　\\(x = \\sqrt{${a}^2 + ${b}^2}\\)<br>` +
                              `2. <strong>根号の中を計算し、できるだけ簡単な形に変形します。</strong><br>` +
                              `　\\(x = \\sqrt{${a*a} + ${b*b}} = \\sqrt{${insideVal}}${expansionStep}\\)<br>` +
                              `3. <strong>したがって、求める斜辺の長さは \\(\\mathbf{${finalAnsText}\\text{cm}}\\) です。</strong>`;
        } else if (targetSide === "a") {
            problemText = `斜辺の長さが \\(${c}\\text{cm}\\)、直角をはさむ1辺の長さが \\(${b}\\text{cm}\\) である直角三角形の、もう1つの直角をはさむ辺の長さ \\(x\\) を求めなさい。<br>` + svgGraph;
            explanationText = `【解説】<br>` +
                              `1. <strong>直角をはさむ辺 \\(a\\) を求める公式 \\(a = \\sqrt{c^2 - b^2}\\) にあてはめます。</strong><br>` +
                              `　\\(x = \\sqrt{${c}^2 - ${b}^2}\\)<br>` +
                              `2. <strong>根号の中を計算し、できるだけ簡単な形に変形します。</strong><br>` +
                              `　\\(x = \\sqrt{${c*c} - ${b*b}} = \\sqrt{${insideVal}}${expansionStep}\\)<br>` +
                              `3. <strong>したがって、求める辺 \\(a\\) の長さは \\(\\mathbf{${finalAnsText}\\text{cm}}\\) です。</strong>`;
        } else {
            problemText = `斜辺の長さが \\(${c}\\text{cm}\\)、直角をはさむ1辺の長さが \\(${a}\\text{cm}\\) である直角三角形の、もう1つの直角をはさむ辺の長さ \\(x\\) を求めなさい。<br>` + svgGraph;
            explanationText = `【解説】<br>` +
                              `1. <strong>直角をはさむ辺 \\(b\\) を求める公式 \\(b = \\sqrt{c^2 - a^2}\\) にあてはめます。</strong><br>` +
                              `　\\(x = \\sqrt{${c}^2 - ${a}^2}\\)<br>` +
                              `2. <strong>根号の中を計算し、できるだけ簡単な形に変形します。</strong><br>` +
                              `　\\(x = \\sqrt{${c*c} - ${a*a}} = \\sqrt{${insideVal}}${expansionStep}\\)<br>` +
                              `3. <strong>したがって、求める辺 \\(b\\) の長さは \\(\\mathbf{${finalAnsText}\\text{cm}}\\) です。</strong>`;
        }

        return {
            problem: problemText,
            explanation: explanationText
        };
    }
},
"ピタゴラス数": {
    level: "基礎",
    formula: `
        <div><strong>ピタゴラス数</strong>：$a^2 + b^2 = c^2$ において、$(a, b, c)$ が全て整数になる数の組をピタゴラス数という。この辺の比は出題されることが多く、覚えておくと便利である。</div>
        <div style="margin-top: 6px;"><strong>【小さいものから5つのピタゴラス数】</strong><br>
        ① $(3, 4, 5)$ ／ ② $(5, 12, 13)$ ／ ③ $(8, 15, 17)$ ／ ④ $(7, 24, 25)$ ／ ⑤ $(20, 21, 29)$</div>
        <div style="margin-top: 6px;"><strong>【ピタゴラス数の探し方】</strong><br>
        ・<strong>最小の辺が奇数のとき（3, 5, 7, …）</strong>：その奇数の2乗を、差が $1$ になる連続する2つの整数に分ける（例：$5^2 = 25 = 12 + 13$ ⇒ $(5, 12, 13)$）。<br>
        ・<strong>2つの整数 $m &gt; n$ を使う方法</strong>：$m^2 - n^2$、$2mn$、$m^2 + n^2$ に当てはめるとピタゴラス数を作れる（例：$m = 4, n = 1$ ⇒ $15, 8, 17$）。</div>
    `,
    selfCheck: [
        '図形が回転していても、直角（90°）の向かい側にある「一番長い辺（斜辺）」を正しく見分けられているか？（斜辺の比と他の辺の比を入れ替えていないか？）',
        '与えられた2辺の比（または最大公約数・√や分数）からピタゴラス数の比を見つけたあと、最後に「比の1あたり（倍率）」を掛け忘れて比の数のまま答えていないか？',
        '直角を挟む2辺のうち1つを求めるのに、斜辺の2乗と足し算をしていないか？（斜辺² − 他の辺² で引き算をする）'
    ],
    generateRandom: function () {
        const fracHtml = (num, den) =>
            `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

        const gcd = (a, b) => {
            a = Math.abs(a); b = Math.abs(b);
            while (b) { const t = b; b = a % b; a = t; }
            return a || 1;
        };

        const simplifySqrt = (coeff, rad) => {
            let c = coeff;
            let r = rad;
            for (let d = Math.floor(Math.sqrt(r)); d >= 2; d--) {
                if (r % (d * d) === 0) {
                    c *= d;
                    r /= (d * d);
                    break;
                }
            }
            return { c, r };
        };

        const makeTerm = (coeff, rad, den) => {
            const s = simplifySqrt(coeff, rad);
            const g = gcd(Math.abs(s.c), Math.abs(den));
            const n = s.c / g;
            const d = den / g;
            const rootPart = s.r === 1 ? "" : `√${s.r}`;
            const numStr = (s.r > 1 && Math.abs(n) === 1)
                ? `${n < 0 ? "−" : ""}${rootPart}`
                : `${n}${rootPart}`;
            const html = d === 1 ? `${numStr}` : `${fracHtml(`${numStr}`, `${d}`)}`;
            const plainStr = d === 1 ? `${numStr}` : `${numStr}/${d}`;
            return {
                html,
                plainStr,
                numStr,
                denStr: `${d}`,
                isFrac: d !== 1
            };
        };

        const triples = [
            { a: 3,  b: 4,  c: 5  },
            { a: 5,  b: 12, c: 13 },
            { a: 8,  b: 15, c: 17 },
            { a: 7,  b: 24, c: 25 },
            { a: 20, b: 21, c: 29 }
        ];
        const t = triples[Math.floor(Math.random() * triples.length)];

        const mulOptions = [
            { kNum: 2, kRad: 1, kDen: 1 },
            { kNum: 3, kRad: 1, kDen: 1 },
            { kNum: 4, kRad: 1, kDen: 1 },
            { kNum: 5, kRad: 1, kDen: 1 },
            { kNum: 1, kRad: 1, kDen: 2 },
            { kNum: 3, kRad: 1, kDen: 2 },
            { kNum: 5, kRad: 1, kDen: 2 },
            { kNum: 1, kRad: 2, kDen: 1 },
            { kNum: 2, kRad: 2, kDen: 1 },
            { kNum: 1, kRad: 3, kDen: 1 },
            { kNum: 1, kRad: 5, kDen: 1 },
            { kNum: 1, kRad: 2, kDen: 2 }
        ];
        const mOpt = mulOptions[Math.floor(Math.random() * mulOptions.length)];

        const mulTerm = makeTerm(mOpt.kNum, mOpt.kRad, mOpt.kDen);
        const sideATerm = makeTerm(t.a * mOpt.kNum, mOpt.kRad, mOpt.kDen);
        const sideBTerm = makeTerm(t.b * mOpt.kNum, mOpt.kRad, mOpt.kDen);
        const sideCTerm = makeTerm(t.c * mOpt.kNum, mOpt.kRad, mOpt.kDen);

        const askType = Math.floor(Math.random() * 3);

        let svgSpecA, svgSpecB, svgSpecC, ansTerm, ratioStepText, pythStepText;
        if (askType === 0) {
            svgSpecA = { term: sideATerm, isX: false };
            svgSpecB = { term: sideBTerm, isX: false };
            svgSpecC = { term: null, isX: true };
            ansTerm = sideCTerm;
            ratioStepText = `直角を挟む2辺の比は ${sideATerm.html} : ${sideBTerm.html} = <strong>${t.a} : ${t.b}</strong> なので、ピタゴラス数 (${t.a}, ${t.b}, ${t.c}) より斜辺の比は <strong>${t.c}</strong> となる。<br>比の1あたり（倍率）は ${mulTerm.html} なので、x = ${t.c} × ${mulTerm.html} = <strong>${ansTerm.html} cm</strong>`;
            pythStepText = `x<sup>2</sup> = (${sideATerm.html})<sup>2</sup> + (${sideBTerm.html})<sup>2</sup> ⇒ x = <strong>${ansTerm.html} cm</strong>`;
        } else if (askType === 1) {
            svgSpecA = { term: null, isX: true };
            svgSpecB = { term: sideBTerm, isX: false };
            svgSpecC = { term: sideCTerm, isX: false };
            ansTerm = sideATerm;
            ratioStepText = `分かっている2辺の比は ${sideBTerm.html} : ${sideCTerm.html} = <strong>${t.b} : ${t.c}</strong> なので、ピタゴラス数 (${t.a}, ${t.b}, ${t.c}) より残りの辺の比は <strong>${t.a}</strong> となる。<br>比の1あたり（倍率）は ${mulTerm.html} なので、x = ${t.a} × ${mulTerm.html} = <strong>${ansTerm.html} cm</strong>`;
            pythStepText = `x<sup>2</sup> = (${sideCTerm.html})<sup>2</sup> − (${sideBTerm.html})<sup>2</sup> ⇒ x = <strong>${ansTerm.html} cm</strong>`;
        } else {
            svgSpecA = { term: sideATerm, isX: false };
            svgSpecB = { term: null, isX: true };
            svgSpecC = { term: sideCTerm, isX: false };
            ansTerm = sideBTerm;
            ratioStepText = `分かっている2辺の比は ${sideATerm.html} : ${sideCTerm.html} = <strong>${t.a} : ${t.c}</strong> なので、ピタゴラス数 (${t.a}, ${t.b}, ${t.c}) より残りの辺の比は <strong>${t.b}</strong> となる。<br>比の1あたり（倍率）は ${mulTerm.html} なので、x = ${t.b} × ${mulTerm.html} = <strong>${ansTerm.html} cm</strong>`;
            pythStepText = `x<sup>2</sup> = (${sideCTerm.html})<sup>2</sup> − (${sideATerm.html})<sup>2</sup> ⇒ x = <strong>${ansTerm.html} cm</strong>`;
        }

        // 1°単位で 0°〜359° のランダム回転角度を決定
        const rotDeg = Math.floor(Math.random() * 360);
        const rotRad = (rotDeg * Math.PI) / 180;

        const visA = Math.max(48, Math.min(92, t.a * 5.0));
        const visB = Math.max(70, Math.min(126, t.b * 5.0));
        const scaleVis = 122 / Math.hypot(visA, visB);
        const w0 = visB * scaleVis;
        const h0 = visA * scaleVis;

        const rawPts = [
            { x: 0,  y: 0 },
            { x: w0, y: 0 },
            { x: 0,  y: -h0 }
        ];
        const gx = (rawPts[0].x + rawPts[1].x + rawPts[2].x) / 3;
        const gy = (rawPts[0].y + rawPts[1].y + rawPts[2].y) / 3;

        const cx = 155;
        const cy = 120;
        const rotatePt = (pt) => {
            const dx = pt.x - gx;
            const dy = pt.y - gy;
            return {
                x: Number((cx + dx * Math.cos(rotRad) - dy * Math.sin(rotRad)).toFixed(2)),
                y: Number((cy + dx * Math.sin(rotRad) + dy * Math.cos(rotRad)).toFixed(2))
            };
        };

        const P0 = rotatePt(rawPts[0]);
        const P1 = rotatePt(rawPts[1]);
        const P2 = rotatePt(rawPts[2]);

        const sq = 8;
        const u1 = { x: (P1.x - P0.x) / w0, y: (P1.y - P0.y) / w0 };
        const u2 = { x: (P2.x - P0.x) / h0, y: (P2.y - P0.y) / h0 };
        const rA = { x: (P0.x + u1.x * sq).toFixed(2), y: (P0.y + u1.y * sq).toFixed(2) };
        const rB = { x: (P0.x + (u1.x + u2.x) * sq).toFixed(2), y: (P0.y + (u1.y + u2.y) * sq).toFixed(2) };
        const rC = { x: (P0.x + u2.x * sq).toFixed(2), y: (P0.y + u2.y * sq).toFixed(2) };
        const rightAngleMark = `<polyline points="${rA.x},${rA.y} ${rB.x},${rB.y} ${rC.x},${rC.y}" fill="none" stroke="#64748b" stroke-width="1.3"/>`;

        const placeEdgeLabel = (M1, M2, oppVertex, dist) => {
            const mx = (M1.x + M2.x) / 2;
            const my = (M1.y + M2.y) / 2;
            const ex = M2.x - M1.x;
            const ey = M2.y - M1.y;
            const len = Math.hypot(ex, ey) || 1;
            let nx = -ey / len;
            let ny = ex / len;
            if (nx * (oppVertex.x - mx) + ny * (oppVertex.y - my) > 0) {
                nx = -nx;
                ny = -ny;
            }
            return {
                x: Number((mx + nx * dist).toFixed(2)),
                y: Number((my + ny * dist).toFixed(2))
            };
        };

        const renderSvgEdgeLabel = (pos, spec) => {
            const color = spec.isX ? "#2563eb" : "#0f172a";
            if (spec.isX) {
                return `<text x="${pos.x}" y="${pos.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${color}">x cm</text>`;
            }
            const term = spec.term;
            if (!term.isFrac) {
                return `<text x="${pos.x}" y="${pos.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${color}">${term.numStr} cm</text>`;
            }
            const maxChars = Math.max(term.numStr.length, term.denStr.length, 1);
            const barHalfW = Math.max(7, maxChars * 3.3 + 2);
            const xFrac = Number((pos.x - 7).toFixed(2));
            const yNum = Number((pos.y - 7.5).toFixed(2));
            const yDen = Number((pos.y + 8).toFixed(2));
            const xUnit = Number((xFrac + barHalfW + 11).toFixed(2));
            return `
                <g fill="${color}">
                    <text x="${xFrac}" y="${yNum}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central">${term.numStr}</text>
                    <line x1="${(xFrac - barHalfW).toFixed(2)}" y1="${pos.y}" x2="${(xFrac + barHalfW).toFixed(2)}" y2="${pos.y}" stroke="${color}" stroke-width="1.1"/>
                    <text x="${xFrac}" y="${yDen}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central">${term.denStr}</text>
                    <text x="${xUnit}" y="${pos.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central">cm</text>
                </g>
            `;
        };

        const posLabelB = placeEdgeLabel(P0, P1, P2, 20);
        const posLabelA = placeEdgeLabel(P0, P2, P1, 20);
        const posLabelC = placeEdgeLabel(P1, P2, P0, 22);

        const svgHtml = `
            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="0 0 310 240" style="width: 100%; max-width: 325px; height: auto;">
                    <polygon points="${P0.x},${P0.y} ${P1.x},${P1.y} ${P2.x},${P2.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                    ${rightAngleMark}
                    ${renderSvgEdgeLabel(posLabelA, svgSpecA)}
                    ${renderSvgEdgeLabel(posLabelB, svgSpecB)}
                    ${renderSvgEdgeLabel(posLabelC, svgSpecC)}
                </svg>
            </div>
        `;

        return {
            problem: `
                <div>
                    次の直角三角形において、$x$ の値を求めなさい。
                </div>
                ${svgHtml}
            `,
            answer: `${ansTerm.html} cm`,
            explanation: `
                <strong>【解法1：ピタゴラス数の比を使う】</strong><br>
                ${ratioStepText}<br><br>
                <strong>【解法2：三平方の定理】</strong><br>
                ${pythStepText}
            `
        };
    }
},
"特別角の直角三角形": {
    level: "基礎",
    formula: `
        <div><strong>特別角の直角三角形</strong>：30°、45°、60°をもつ直角三角形は3辺の比が決定される。<br>
        ★三平方の定理は2辺から1辺を求めるものだが、特別角を持っている場合、<strong>1辺から2辺</strong>を求めることができる。<br>
        ★座標平面や角度のない平面図形において、<strong>3辺比から角度</strong>を求めることがある。</div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 8px; margin-top: 8px;">
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 8px;">
                <div style="font-weight: bold; font-size: 0.92em; color: #0f172a;">① 60°定規（60°側から 1：2：√3）</div>
                <svg viewBox="0 0 210 128" style="width: 100%; max-width: 215px; height: auto; display: block; margin: 2px auto 0;">
                    <polygon points="54,104 102,104 54,21" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
                    <polyline points="54,96 62,96 62,104" fill="none" stroke="#64748b" stroke-width="1.2"/>
                    <path d="M 88 104 A 14 14 0 0 0 95.0 91.9" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                    <text x="81" y="96" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">60°</text>
                    <path d="M 54 37 A 16 16 0 0 0 62.0 34.9" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                    <text x="64" y="51" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">30°</text>
                    <text x="78" y="116" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">①</text>
                    <text x="92" y="60" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">②</text>
                    <g transform="translate(33, 66)">
                        <circle cx="0" cy="0" r="8.5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
                        <text x="0" y="0.5" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">√3</text>
                    </g>
                </svg>
            </div>

            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 8px;">
                <div style="font-weight: bold; font-size: 0.92em; color: #0f172a;">② 45°定規（45°側から 1：1：√2）</div>
                <svg viewBox="0 0 210 128" style="width: 100%; max-width: 215px; height: auto; display: block; margin: 2px auto 0;">
                    <polygon points="52,104 128,104 52,28" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
                    <polyline points="52,96 60,96 60,104" fill="none" stroke="#64748b" stroke-width="1.2"/>
                    <path d="M 112 104 A 16 16 0 0 0 116.7 92.7" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                    <text x="100" y="96" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">45°</text>
                    <path d="M 52 44 A 16 16 0 0 0 63.3 39.3" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                    <text x="63" y="54" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">45°</text>
                    <text x="90" y="116" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">①</text>
                    <text x="34" y="70" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">①</text>
                    <g transform="translate(105, 57)">
                        <circle cx="0" cy="0" r="8.5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
                        <text x="0" y="0.5" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">√2</text>
                    </g>
                </svg>
            </div>

            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 8px;">
                <div style="font-weight: bold; font-size: 0.92em; color: #0f172a;">③ 間違えやすい比（1：2：√5）</div>
                <svg viewBox="0 0 210 128" style="width: 100%; max-width: 215px; height: auto; display: block; margin: 2px auto 0;">
                    <polygon points="36,102 132,102 36,54" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
                    <polyline points="36,94 44,94 44,102" fill="none" stroke="#64748b" stroke-width="1.2"/>
                    <text x="21" y="78" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">①</text>
                    <text x="84" y="115" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">②</text>
                    <g transform="translate(92, 69)">
                        <circle cx="0" cy="0" r="8.5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
                        <text x="0" y="0.5" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">√5</text>
                    </g>
                    <text x="158" y="78" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#64748b">※特別角なし</text>
                </svg>
            </div>

            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 8px;">
                <div style="font-weight: bold; font-size: 0.92em; color: #0f172a;">④ 立方体内でよく出る比（1：√2：√3）</div>
                <svg viewBox="0 0 210 128" style="width: 100%; max-width: 215px; height: auto; display: block; margin: 2px auto 0;">
                    <polygon points="40,102 134,102 40,36" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
                    <polyline points="40,94 48,94 48,102" fill="none" stroke="#64748b" stroke-width="1.2"/>
                    <text x="24" y="69" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669">①</text>
                    <g transform="translate(87, 114)">
                        <circle cx="0" cy="0" r="8.5" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/>
                        <text x="0" y="0.5" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669">√2</text>
                    </g>
                    <g transform="translate(97, 60)">
                        <circle cx="0" cy="0" r="8.5" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/>
                        <text x="0" y="0.5" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669">√3</text>
                    </g>
                    <text x="163" y="78" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#64748b">※特別角なし</text>
                </svg>
            </div>
        </div>
    `,
    selfCheck: [
        '図形が回転していても、「直角の向かい側＝一番長い辺（② や √2）」と「与えられた角度（60°・30°・45°）の向かい側の辺」を正しく対応づけられているか？',
        '直角を挟む2辺の比が 1 : 2 のとき、斜辺を √3 ではなく √5 と見分けて、特別角の 1 : 2 : √3（斜辺が 2）と混同していないか？',
        '√2 や √3 で割る計算のあと、分母の有理化と約分を正しく行えているか？（求めた3辺を2乗して a² + b² = c² が成り立つかで検算する）'
    ],
    generateRandom: function () {
        const fracHtml = (num, den) =>
            `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

        const gcd = (a, b) => {
            a = Math.abs(a); b = Math.abs(b);
            while (b) { const t = b; b = a % b; a = t; }
            return a || 1;
        };

        const simplifySqrt = (coeff, rad) => {
            let c = coeff;
            let r = rad;
            for (let d = Math.floor(Math.sqrt(r)); d >= 2; d--) {
                if (r % (d * d) === 0) {
                    c *= d;
                    r /= (d * d);
                    break;
                }
            }
            return { c, r };
        };

        const makeTerm = (coeff, rad, den) => {
            const s = simplifySqrt(coeff, rad);
            const g = gcd(Math.abs(s.c), Math.abs(den));
            const n = s.c / g;
            const d = den / g;
            const rootPart = s.r === 1 ? "" : `√${s.r}`;
            const numStr = (s.r > 1 && Math.abs(n) === 1)
                ? `${n < 0 ? "−" : ""}${rootPart}`
                : `${n}${rootPart}`;
            const html = d === 1 ? `${numStr}` : `${fracHtml(`${numStr}`, `${d}`)}`;
            return {
                html,
                numStr,
                denStr: `${d}`,
                isFrac: d !== 1,
                c: n,
                r: s.r,
                d
            };
        };

        const multiplyTerm = (term, mCoeff, mRad, mDen) =>
            makeTerm(term.c * mCoeff, term.r * mRad, term.d * mDen);

        const triType = Math.floor(Math.random() * 2);

        const unitPool = [
            { c: 3, r: 1, d: 1 },
            { c: 4, r: 1, d: 1 },
            { c: 5, r: 1, d: 1 },
            { c: 6, r: 1, d: 1 },
            { c: 3, r: 1, d: 2 },
            { c: 5, r: 1, d: 2 },
            { c: 2, r: 1, d: 3 },
            { c: 1, r: 2, d: 1 },
            { c: 2, r: 2, d: 1 },
            { c: 1, r: 3, d: 1 },
            { c: 2, r: 3, d: 1 },
            { c: 1, r: 6, d: 1 },
            { c: 1, r: 2, d: 2 },
            { c: 1, r: 3, d: 2 }
        ];
        const uRaw = unitPool[Math.floor(Math.random() * unitPool.length)];
        const unitTerm = makeTerm(uRaw.c, uRaw.r, uRaw.d);

        let w0, h0, givenAngleDeg, angleAtVertex, givenAngleName;
        let termAB, termAC, termBC;

        if (triType === 0) {
            w0 = 76;
            h0 = Number((76 * Math.sqrt(3)).toFixed(2));
            termAB = unitTerm;
            termBC = multiplyTerm(unitTerm, 2, 1, 1);
            termAC = multiplyTerm(unitTerm, 1, 3, 1);
            if (Math.random() < 0.5) {
                givenAngleDeg = 60;
                angleAtVertex = "B";
                givenAngleName = "∠B = 60°";
            } else {
                givenAngleDeg = 30;
                angleAtVertex = "C";
                givenAngleName = "∠C = 30°";
            }
        } else {
            w0 = 102;
            h0 = 102;
            termAB = unitTerm;
            termAC = unitTerm;
            termBC = multiplyTerm(unitTerm, 1, 2, 1);
            if (Math.random() < 0.5) {
                givenAngleDeg = 45;
                angleAtVertex = "B";
                givenAngleName = "∠B = 45°";
            } else {
                givenAngleDeg = 45;
                angleAtVertex = "C";
                givenAngleName = "∠C = 45°";
            }
        }

        const knownEdge = Math.floor(Math.random() * 3);

        let specAB, specAC, specBC, xTerm, yTerm, givenText, stepText;
        if (knownEdge === 0) {
            specAB = { term: termAB, varName: null };
            specBC = { term: null, varName: "x" };
            specAC = { term: null, varName: "y" };
            xTerm = termBC;
            yTerm = termAC;
            givenText = `AB = ${termAB.html} cm`;
            if (triType === 0) {
                stepText = `∠A = 90°、${givenAngleName} より、3辺の比は <strong>AB : BC : AC = 1 : 2 : √3</strong> である。<br>
                    AB = ${termAB.html} cm が比の ① にあたるので、<br>
                    x = BC = ${termAB.html} × 2 = <strong>${xTerm.html} cm</strong><br>
                    y = AC = ${termAB.html} × √3 = <strong>${yTerm.html} cm</strong>`;
            } else {
                stepText = `∠A = 90°、${givenAngleName} より、直角二等辺三角形で3辺の比は <strong>AB : AC : BC = 1 : 1 : √2</strong> である。<br>
                    AB = ${termAB.html} cm が比の ① にあたるので、<br>
                    x = BC = ${termAB.html} × √2 = <strong>${xTerm.html} cm</strong><br>
                    y = AC = AB = <strong>${yTerm.html} cm</strong>`;
            }
        } else if (knownEdge === 1) {
            specAB = { term: null, varName: "x" };
            specBC = { term: termBC, varName: null };
            specAC = { term: null, varName: "y" };
            xTerm = termAB;
            yTerm = termAC;
            givenText = `BC = ${termBC.html} cm`;
            if (triType === 0) {
                stepText = `∠A = 90°、${givenAngleName} より、3辺の比は <strong>AB : BC : AC = 1 : 2 : √3</strong> である。<br>
                    斜辺 BC = ${termBC.html} cm が比の ② にあたるので、比の ① は ${termBC.html} ÷ 2 = ${unitTerm.html} cm となる。<br>
                    x = AB = <strong>${xTerm.html} cm</strong><br>
                    y = AC = ${unitTerm.html} × √3 = <strong>${yTerm.html} cm</strong>`;
            } else {
                stepText = `∠A = 90°、${givenAngleName} より、直角二等辺三角形で3辺の比は <strong>AB : AC : BC = 1 : 1 : √2</strong> である。<br>
                    斜辺 BC = ${termBC.html} cm が比の √2 にあたるので、比の ① は ${termBC.html} ÷ √2 = ${unitTerm.html} cm となる。<br>
                    x = AB = <strong>${xTerm.html} cm</strong><br>
                    y = AC = <strong>${yTerm.html} cm</strong>`;
            }
        } else {
            specAB = { term: null, varName: "x" };
            specBC = { term: null, varName: "y" };
            specAC = { term: termAC, varName: null };
            xTerm = termAB;
            yTerm = termBC;
            givenText = `AC = ${termAC.html} cm`;
            if (triType === 0) {
                stepText = `∠A = 90°、${givenAngleName} より、3辺の比は <strong>AB : BC : AC = 1 : 2 : √3</strong> である。<br>
                    AC = ${termAC.html} cm が比の √3 にあたるので、比の ① は ${termAC.html} ÷ √3 = ${unitTerm.html} cm となる。<br>
                    x = AB = <strong>${xTerm.html} cm</strong><br>
                    y = BC = ${unitTerm.html} × 2 = <strong>${yTerm.html} cm</strong>`;
            } else {
                stepText = `∠A = 90°、${givenAngleName} より、直角二等辺三角形で3辺の比は <strong>AB : AC : BC = 1 : 1 : √2</strong> である。<br>
                    AC = ${termAC.html} cm が比の ① にあたるので、<br>
                    x = AB = AC = <strong>${xTerm.html} cm</strong><br>
                    y = BC = ${termAC.html} × √2 = <strong>${yTerm.html} cm</strong>`;
            }
        }

        const rotDeg = Math.floor(Math.random() * 360);
        const rotRad = (rotDeg * Math.PI) / 180;

        const rawA = { x: 0,  y: 0 };
        const rawB = { x: w0, y: 0 };
        const rawC = { x: 0,  y: -h0 };
        const gx = (rawA.x + rawB.x + rawC.x) / 3;
        const gy = (rawA.y + rawB.y + rawC.y) / 3;

        const cx = 160;
        const cy = 128;
        const rotatePt = (pt) => {
            const dx = pt.x - gx;
            const dy = pt.y - gy;
            return {
                x: Number((cx + dx * Math.cos(rotRad) - dy * Math.sin(rotRad)).toFixed(2)),
                y: Number((cy + dx * Math.sin(rotRad) + dy * Math.cos(rotRad)).toFixed(2))
            };
        };

        const A = rotatePt(rawA);
        const B = rotatePt(rawB);
        const C = rotatePt(rawC);
        const G = { x: cx, y: cy };

        const sq = 8;
        const uAB = { x: (B.x - A.x) / w0, y: (B.y - A.y) / w0 };
        const uAC = { x: (C.x - A.x) / h0, y: (C.y - A.y) / h0 };
        const r1 = { x: (A.x + uAB.x * sq).toFixed(2), y: (A.y + uAB.y * sq).toFixed(2) };
        const r2 = { x: (A.x + (uAB.x + uAC.x) * sq).toFixed(2), y: (A.y + (uAB.y + uAC.y) * sq).toFixed(2) };
        const r3 = { x: (A.x + uAC.x * sq).toFixed(2), y: (A.y + uAC.y * sq).toFixed(2) };
        const rightAngleSvg = `<polyline points="${r1.x},${r1.y} ${r2.x},${r2.y} ${r3.x},${r3.y}" fill="none" stroke="#64748b" stroke-width="1.3"/>`;

        const V = angleAtVertex === "B" ? B : C;
        const V1 = angleAtVertex === "B" ? A : A;
        const V2 = angleAtVertex === "B" ? C : B;
        const ang1 = Math.atan2(V1.y - V.y, V1.x - V.x);
        const ang2 = Math.atan2(V2.y - V.y, V2.x - V.x);
        let dAng = ang2 - ang1;
        while (dAng <= -Math.PI) dAng += 2 * Math.PI;
        while (dAng > Math.PI) dAng -= 2 * Math.PI;
        const sweepFlag = dAng >= 0 ? 1 : 0;
        const arcR = givenAngleDeg === 30 ? 22 : 17;
        const aStart = {
            x: Number((V.x + arcR * Math.cos(ang1)).toFixed(2)),
            y: Number((V.y + arcR * Math.sin(ang1)).toFixed(2))
        };
        const aEnd = {
            x: Number((V.x + arcR * Math.cos(ang2)).toFixed(2)),
            y: Number((V.y + arcR * Math.sin(ang2)).toFixed(2))
        };
        const angMid = ang1 + dAng / 2;
        const angLabelPos = {
            x: Number((V.x + (arcR + 13) * Math.cos(angMid)).toFixed(2)),
            y: Number((V.y + (arcR + 13) * Math.sin(angMid)).toFixed(2))
        };

        const placeVertexLabel = (P, dist) => {
            const vx = P.x - G.x;
            const vy = P.y - G.y;
            const len = Math.hypot(vx, vy) || 1;
            return {
                x: Number((P.x + (vx / len) * dist).toFixed(2)),
                y: Number((P.y + (vy / len) * dist).toFixed(2))
            };
        };
        const posA = placeVertexLabel(A, 14);
        const posB = placeVertexLabel(B, 14);
        const posC = placeVertexLabel(C, 14);

        const placeEdgeLabel = (M1, M2, oppVertex, dist) => {
            const mx = (M1.x + M2.x) / 2;
            const my = (M1.y + M2.y) / 2;
            const ex = M2.x - M1.x;
            const ey = M2.y - M1.y;
            const len = Math.hypot(ex, ey) || 1;
            let nx = -ey / len;
            let ny = ex / len;
            if (nx * (oppVertex.x - mx) + ny * (oppVertex.y - my) > 0) {
                nx = -nx;
                ny = -ny;
            }
            return {
                x: Number((mx + nx * dist).toFixed(2)),
                y: Number((my + ny * dist).toFixed(2))
            };
        };

        const renderSvgEdgeLabel = (pos, spec) => {
            if (spec.varName) {
                return `<text x="${pos.x}" y="${pos.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">${spec.varName} cm</text>`;
            }
            const term = spec.term;
            if (!term.isFrac) {
                return `<text x="${pos.x}" y="${pos.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${term.numStr} cm</text>`;
            }
            const maxChars = Math.max(term.numStr.length, term.denStr.length, 1);
            const barHalfW = Math.max(7, maxChars * 3.3 + 2);
            const xFrac = Number((pos.x - 7).toFixed(2));
            const yNum = Number((pos.y - 7.5).toFixed(2));
            const yDen = Number((pos.y + 8).toFixed(2));
            const xUnit = Number((xFrac + barHalfW + 11).toFixed(2));
            return `
                <g fill="#0f172a">
                    <text x="${xFrac}" y="${yNum}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central">${term.numStr}</text>
                    <line x1="${(xFrac - barHalfW).toFixed(2)}" y1="${pos.y}" x2="${(xFrac + barHalfW).toFixed(2)}" y2="${pos.y}" stroke="#0f172a" stroke-width="1.1"/>
                    <text x="${xFrac}" y="${yDen}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central">${term.denStr}</text>
                    <text x="${xUnit}" y="${pos.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central">cm</text>
                </g>
            `;
        };

        const posLabelAB = placeEdgeLabel(A, B, C, 21);
        const posLabelAC = placeEdgeLabel(A, C, B, 21);
        const posLabelBC = placeEdgeLabel(B, C, A, 22);

        const svgHtml = `
            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="0 0 320 256" style="width: 100%; max-width: 330px; height: auto;">
                    <polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                    ${rightAngleSvg}
                    <path d="M ${aStart.x} ${aStart.y} A ${arcR} ${arcR} 0 0 ${sweepFlag} ${aEnd.x} ${aEnd.y}" fill="none" stroke="#d97706" stroke-width="1.5"/>
                    <text x="${angLabelPos.x}" y="${angLabelPos.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#b45309">${givenAngleDeg}°</text>
                    <text x="${posA.x}" y="${posA.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                    <text x="${posB.x}" y="${posB.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                    <text x="${posC.x}" y="${posC.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                    ${renderSvgEdgeLabel(posLabelAB, specAB)}
                    ${renderSvgEdgeLabel(posLabelAC, specAC)}
                    ${renderSvgEdgeLabel(posLabelBC, specBC)}
                </svg>
            </div>
        `;

        return {
            problem: `
                <div>
                    次の直角三角形 ABC（∠A = 90°、${givenAngleName}、${givenText}）において、$x$ と $y$ の値を求めなさい。
                </div>
                ${svgHtml}
            `,
            answer: `x = ${xTerm.html} cm, &nbsp; y = ${yTerm.html} cm`,
            explanation: `
                ${stepText}
            `
        };
    }
},
"15°、75°の直角三角形": {
    level: "難関私立",
    formula: `
        <div><strong>15°、75°の直角三角形</strong>：15°、75°、90°をもつ直角三角形の3辺の比は、15°の対辺から順に <strong>√6 − √2 ： √6 + √2 ： 4</strong> となる。</div>
        <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
            <svg viewBox="0 0 265 138" style="width: 100%; max-width: 290px; height: auto; display: block; margin: 0 auto;">
                <!-- 直角 P0(56, 102), 右下頂点 P1(196, 102), 上頂点 P2(56, 64.49) -->
                <polygon points="56,102 196,102 56,64.49" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                <!-- 直角記号（P0） -->
                <polyline points="56,94 64,94 64,102" fill="none" stroke="#64748b" stroke-width="1.2"/>

                <!-- P1(196, 102) の 15° 弧 -->
                <path d="M 178 102 A 18 18 0 0 1 178.6 97.3" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                <text x="150" y="96.5" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">15°</text>

                <!-- P2(56, 64.49) の 75° 弧 -->
                <path d="M 56 82.49 A 18 18 0 0 0 73.39 69.12" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                <text x="77" y="83.5" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">75°</text>

                <!-- 短い辺（P0-P2）の比：√6−√2（楕円で囲む） -->
                <g transform="translate(27, 83)">
                    <ellipse cx="0" cy="0" rx="25" ry="9.5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
                    <text x="0" y="0.5" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">√6−√2</text>
                </g>

                <!-- 長い辺（P0-P1）の比：√6＋√2（楕円で囲む） -->
                <g transform="translate(126, 118)">
                    <ellipse cx="0" cy="0" rx="25" ry="9.5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
                    <text x="0" y="0.5" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">√6＋√2</text>
                </g>

                <!-- 斜辺（P1-P2）の比：青丸に普通の数字 4 -->
                <g transform="translate(134, 73)">
                    <circle cx="0" cy="0" r="9.5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
                    <text x="0" y="0.5" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">4</text>
                </g>
            </svg>
        </div>
    `,
    selfCheck: [
        '15°の向かい側が「√6 − √2」、75°の向かい側が「√6 + √2」、90°の向かい側（斜辺）が「4」であることを逆にしていないか？',
        '15°と75°の直角三角形の比を使うとき、√6 − √2 と √6 + √2 の掛け算・割り算・有理化の符号（＋と−）を間違えていないか？',
        '頂角150°や頂角30°の二等辺三角形で、底辺の半分（1/2）や高さの計算を途中で飛ばしたり、三平方の定理の平方根を取り忘れたりしていないか？'
    ],
    generateRandom: function () {
        const fracHtml = (num, den) =>
            `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

        const pType = Math.floor(Math.random() * 3);

        // ============================================================
        // ① 3辺比の証明（△AEG の 60°定規と △CEG の 45°定規を利用）
        // ============================================================
        if (pType === 0) {
            const sideOpts = [2, 4, 6];
            const sideLen = sideOpts[Math.floor(Math.random() * sideOpts.length)];

            const svgHtml = `
                <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="0 0 230 220" style="width: 100%; max-width: 265px; height: auto;">
                        <polygon points="55,35 195,35 195,175 55,175" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <line x1="55" y1="35" x2="195" y2="175" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
                        <polygon points="55,35 92.51,175 195,72.51" fill="rgba(37,99,235,0.08)" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
                        <polyline points="138.8,118.8 133.85,123.75 138.8,128.7" fill="none" stroke="#dc2626" stroke-width="1.2"/>
                        <circle cx="92.51" cy="175" r="2.8" fill="#2563eb"/>
                        <circle cx="195" cy="72.51" r="2.8" fill="#2563eb"/>
                        <circle cx="143.76" cy="123.76" r="2.8" fill="#dc2626"/>
                        <text x="43" y="28" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="43" y="184" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="207" y="184" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <text x="207" y="28" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                        <text x="92.51" y="191" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#1d4ed8">E</text>
                        <text x="208" y="72.51" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#1d4ed8">F</text>
                        <text x="155" y="121" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">G</text>
                    </svg>
                </div>
            `;

            const unitNote = sideLen === 4
                ? `正三角形の1辺が <strong>4 cm</strong> なので、そのまま AE = 4 cm とおくと、`
                : `辺の比を求めるので、正三角形の1辺（${sideLen} cm）を基準に <strong>AE = 4</strong> としても比は変わらない。AE = 4 とおくと、`;

            return {
                problem: `
                    <div>
                        正方形 ABCD に対角線 AC を引き、辺 BC 上に点 E、辺 CD 上に点 F をとる。<br>
                        △AEF が1辺 <strong>${sideLen} cm</strong> の正三角形であり、対角線 AC と辺 EF の交点を G とするとき、<br>
                        <strong>BE ： AB ： AE ＝ √6 − √2 ： √6 ＋ √2 ： 4</strong> を証明しなさい。
                    </div>
                    ${svgHtml}
                `,
                answer: `【証明】△ABE ≡ △ADF から ∠EAG = 30°・∠AGE = 90° を導き、△AEG（60°定規）と △CEG（45°定規）より AG = 2√3、CG = EG = 2、CE = 2√2 を求めて BE : AB : AE = √6 − √2 : √6 + √2 : 4 を示す。`,
                explanation: `
                    <strong>【証明】</strong><br>
                    正方形 ABCD より、AB = AD、∠B = ∠D = 90°、∠BAC = ∠DAC = 45° である。<br>
                    △AEF は正三角形なので、AE = AF、∠EAF = 60° である。<br>
                    直角三角形 ABE と直角三角形 ADF において、斜辺と他の1辺がそれぞれ等しいので<br>
                    <strong>△ABE ≡ △ADF</strong> となり、∠BAE = ∠DAF である。<br>
                    ∠BAD = 90° より、∠BAE = ∠DAF = (90° − 60°) ÷ 2 ＝ <strong>15°</strong> となる。<br>
                    よって、∠EAG = ∠BAC − ∠BAE = 45° − 15° ＝ <strong>30°</strong> であり、△AEG において ∠AGE = 180° − (30° + 60°) ＝ <strong>90°</strong> となる。<br><br>

                    ${unitNote}<br>
                    <strong>① △AEG（30°、60°、90° の 60°定規：1 ： 2 ： √3）より</strong><br>
                    AE ： EG ： AG ＝ 2 ： 1 ： √3 なので、<br>
                    <strong>EG ＝ 2</strong>、<strong>AG ＝ 2√3</strong><br><br>

                    <strong>② △CEG（∠ECG = 45°、∠EGC = 90° の 45°定規：1 ： 1 ： √2）より</strong><br>
                    EG ： CG ： CE ＝ 1 ： 1 ： √2 なので、<br>
                    <strong>CG ＝ 2</strong>、<strong>CE ＝ 2√2</strong><br><br>

                    <strong>③ 正方形の1辺 AB（＝ BC）と BE を求める</strong><br>
                    対角線 AC ＝ AG ＋ CG ＝ <strong>2√3 ＋ 2</strong> である。<br>
                    直角二等辺三角形 ABC（1 ： 1 ： √2）より、AB ＝ BC ＝ AC ÷ √2 ＝ ${fracHtml("2√3 ＋ 2", "√2")} ＝ <strong>√6 ＋ √2</strong><br>
                    また、BE ＝ BC − CE ＝ (√6 ＋ √2) − 2√2 ＝ <strong>√6 − √2</strong><br><br>

                    以上より、<br>
                    <strong>BE ： AB ： AE ＝ √6 − √2 ： √6 ＋ √2 ： 4</strong>（証明終わり）
                `
            };
        }

        // ============================================================
        // ② 頂角150°の二等辺三角形の面積を求める（下側角度弧・3辺比で高さ算出）
        // ============================================================
        if (pType === 1) {
            const intOptions150 = [
                { b: 2, bh: "1", ah: "2 − √3",  area: "2 − √3" },
                { b: 4, bh: "2", ah: "4 − 2√3", area: "8 − 4√3" },
                { b: 6, bh: "3", ah: "6 − 3√3", area: "18 − 9√3" },
                { b: 8, bh: "4", ah: "8 − 4√3", area: "32 − 16√3" }
            ];
            const opt150 = intOptions150[Math.floor(Math.random() * intOptions150.length)];

            const svg150Html = `
                <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="0 0 280 155" style="width: 100%; max-width: 300px; height: auto;">
                        <polygon points="140,78 56,105 224,105" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                        <!-- 頂点 A の 150° 角度弧（下側） -->
                        <path d="M 122.86 83.55 A 18 18 0 0 0 157.14 83.55" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                        <text x="140" y="88.5" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">150°</text>
                        <!-- 頂点ラベル -->
                        <text x="140" y="63" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="43" y="109" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="237" y="109" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <!-- 底辺の長さのみ表記 -->
                        <text x="140" y="126" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">${opt150.b} cm</text>
                    </svg>
                </div>
            `;

            return {
                problem: `
                    <div>
                        AB = AC、∠BAC = 150° の二等辺三角形 ABC において、底辺 BC = <strong>${opt150.b} cm</strong> である。<br>
                        △ABC の面積を求めなさい。
                    </div>
                    ${svg150Html}
                `,
                answer: `<strong>${opt150.area} cm<sup>2</sup></strong>`,
                explanation: `
                    頂点 A から底辺 BC に垂線 AH を下ろすと、二等辺三角形の性質より BH = CH = <strong>${opt150.bh} cm</strong> となる。<br>
                    また、∠BAH = 150° ÷ 2 ＝ <strong>75°</strong>、∠ABH = 90° − 75° ＝ <strong>15°</strong> なので、<br>
                    直角三角形 ABH（∠AHB = 90°）は <strong>15°、75°、90°</strong> の直角三角形である。<br><br>

                    15°、75°、90° の直角三角形の3辺の比（15°の対辺 ： 75°の対辺 ： 斜辺 ＝ √6 − √2 ： √6 + √2 ： 4）より、<br>
                    AH ： BH ＝ (√6 − √2) ： (√6 + √2) ＝ (2 − √3) ： 1<br>
                    よって、高さ AH ＝ ${opt150.bh} × (2 − √3) ＝ <strong>${opt150.ah} cm</strong> である。<br><br>

                    したがって、△ABC の面積は<br>
                    ${fracHtml("1", "2")} × ${opt150.b} × (${opt150.ah}) ＝ <strong>${opt150.area} cm<sup>2</sup></strong>
                `
            };
        }

        // ============================================================
        // ③ 頂角30°の二等辺三角形の1辺の長さを求める（整数・√2倍の両方に対応）
        // ============================================================
        const options30 = [
            // 整数パターン（BC = 2, 4, 6, 8）
            { b: "2",   ch: "1",   oh: "√3",   ah: "2 ＋ √3",    ac2: "8 ＋ 4√3",     acExpr: "√(8 ＋ 2√12)",     twoRoot: "2√12",  sumVal: 8,   prodVal: 12,  ab: "√6 ＋ √2" },
            { b: "4",   ch: "2",   oh: "2√3",  ah: "4 ＋ 2√3",   ac2: "32 ＋ 16√3",   acExpr: "√(32 ＋ 2√192)",   twoRoot: "2√192", sumVal: 32,  prodVal: 192, ab: "2√6 ＋ 2√2" },
            { b: "6",   ch: "3",   oh: "3√3",  ah: "6 ＋ 3√3",   ac2: "72 ＋ 36√3",   acExpr: "√(72 ＋ 2√432)",   twoRoot: "2√432", sumVal: 72,  prodVal: 432, ab: "3√6 ＋ 3√2" },
            { b: "8",   ch: "4",   oh: "4√3",  ah: "8 ＋ 4√3",   ac2: "128 ＋ 64√3",  acExpr: "√(128 ＋ 2√768)",  twoRoot: "2√768", sumVal: 128, prodVal: 768, ab: "4√6 ＋ 4√2" },
            // 二重根号が解きやすい √2 倍パターン（BC = 2√2, 4√2, 6√2, 8√2）
            { b: "2√2", ch: "√2",  oh: "√6",   ah: "2√2 ＋ √6",  ac2: "4(4 ＋ 2√3)",    acExpr: "2√(4 ＋ 2√3)",     twoRoot: "2√3",   sumVal: 4,   prodVal: 3,   ab: "2√3 ＋ 2" },
            { b: "4√2", ch: "2√2", oh: "2√6",  ah: "4√2 ＋ 2√6", ac2: "16(4 ＋ 2√3)",   acExpr: "4√(4 ＋ 2√3)",     twoRoot: "2√3",   sumVal: 4,   prodVal: 3,   ab: "4√3 ＋ 4" },
            { b: "6√2", ch: "3√2", oh: "3√6",  ah: "6√2 ＋ 3√6", ac2: "36(4 ＋ 2√3)",   acExpr: "6√(4 ＋ 2√3)",     twoRoot: "2√3",   sumVal: 4,   prodVal: 3,   ab: "6√3 ＋ 6" },
            { b: "8√2", ch: "4√2", oh: "4√6",  ah: "8√2 ＋ 4√6", ac2: "64(4 ＋ 2√3)",   acExpr: "8√(4 ＋ 2√3)",     twoRoot: "2√3",   sumVal: 4,   prodVal: 3,   ab: "8√3 ＋ 8" }
        ];
        const opt30 = options30[Math.floor(Math.random() * options30.length)];

        const svg30Html = `
            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="0 0 280 212" style="width: 100%; max-width: 300px; height: auto;">
                    <polygon points="140,24 98,180.75 182,180.75" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                    <!-- 破線 AH（A から BC への垂線） -->
                    <line x1="140" y1="24" x2="140" y2="180.75" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
                    <!-- 破線 OB, OC（外接円の中心 O と B, C を結ぶ線分） -->
                    <line x1="98" y1="180.75" x2="140" y2="108" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,3"/>
                    <line x1="182" y1="180.75" x2="140" y2="108" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,3"/>
                    <!-- 外接円の中心 O -->
                    <circle cx="140" cy="108" r="3" fill="#2563eb"/>
                    <!-- 垂線 H の直角記号 -->
                    <polyline points="140,172.75 148,172.75 148,180.75" fill="none" stroke="#64748b" stroke-width="1.2"/>
                    <!-- 頂点 A の 30° 角度弧 -->
                    <path d="M 133.79 47.18 A 24 24 0 0 0 146.21 47.18" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                    <text x="140" y="58" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">30°</text>
                    <!-- 点ラベル -->
                    <text x="140" y="11" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                    <text x="85" y="185" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                    <text x="195" y="185" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                    <text x="140" y="192" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">H</text>
                    <text x="150" y="108" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">O</text>
                    <!-- 底辺の長さのみ表記 -->
                    <text x="140" y="203" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">${opt30.b} cm</text>
                </svg>
            </div>
        `;

        return {
            problem: `
                <div>
                    AB = AC、∠BAC = 30° の二等辺三角形 ABC において、底辺 BC = <strong>${opt30.b} cm</strong> である。<br>
                    等しい辺 AB の長さを求めなさい。
                </div>
                ${svg30Html}
            `,
            answer: `AB ＝ <strong>${opt30.ab} cm</strong>`,
            explanation: `
                頂点 A から底辺 BC に垂線 AH を下ろし、△ABC の外接円の中心（A、B、C を通る円の中心）を O とする。<br>
                <strong>① 円周角の定理より ∠BOC ＝ 60° として OH を求める</strong><br>
                ∠BAC = 30° であるから、円周角の定理より中心角 ∠BOC = 60° となり、OB = OC なので △OBC は1辺 ${opt30.b} cm の正三角形である。<br>
                OH は正三角形 OBC の高さ（30°、60°、90° の直角三角形）なので、<strong>OH ＝ ${opt30.oh} cm</strong>。<br><br>

                <strong>② OC ＝ OA より AH の長さを求める</strong><br>
                O は外接円の中心なので OA ＝ OB ＝ OC ＝ ${opt30.b} cm であり、O は線分 AH 上にある。<br>
                よって、<strong>AH ＝ OA ＋ OH ＝ ${opt30.b} ＋ ${opt30.oh} ＝ ${opt30.ah} cm</strong>。<br><br>

                <strong>③ △ACH で三平方の定理を用いて AB（＝ AC）を求める</strong><br>
                CH ＝ ${fracHtml(`${opt30.b}`, "2")} ＝ ${opt30.ch} cm であるから、直角三角形 ACH で三平方の定理より、<br>
                AC<sup>2</sup> ＝ CH<sup>2</sup> ＋ AH<sup>2</sup> ＝ (${opt30.ch})<sup>2</sup> ＋ (${opt30.ah})<sup>2</sup> ＝ <strong>${opt30.ac2}</strong>。<br>
                AB ＝ AC なので、したがって <strong>AB ＝ ${opt30.ab} cm</strong>。<br><br>

                <div style="background: #f8fafc; border-left: 3px solid #2563eb; padding: 6px 8px; border-radius: 4px;">
                    <strong>【補足：二重根号の解き方】</strong><br>
                    √(A ± 2√B) は、<strong>足して A、掛けて B になる2つの正の数 p、q（p ＞ q）</strong>を見つけて <strong>√p ± √q</strong> に直す。<br>
                    たとえば AC ＝ ${opt30.acExpr} のように「<strong>${opt30.twoRoot}</strong>」の形に整えたら、<strong>足して ${opt30.sumVal}、掛けて ${opt30.prodVal}</strong> になる2数を探すことで二重根号を外すことができる。<br><br>

                    <strong>【別解：15°、75°、90° の3辺比で AC を求める】</strong><br>
                    直角三角形 ACH は ∠CAH = 15°、∠ACH = 75°、∠AHC = 90° であり、15° の対辺 CH ＝ ${opt30.ch} cm である。<br>
                    3辺の比（15°の対辺 ： 75°の対辺 ： 斜辺 ＝ √6 − √2 ： √6 + √2 ： 4）より、<br>
                    CH ： AC ＝ (√6 − √2) ： 4 なので、<br>
                    AC ＝ ${opt30.ch} × ${fracHtml("4", "√6 − √2")} ＝ ${opt30.ch} × (√6 ＋ √2) ＝ <strong>${opt30.ab} cm</strong>。<br>
                    このように、外接円や二重根号を経由するよりも、<strong>15°、75°、90° の3辺比（√6 − √2 ： √6 + √2 ： 4）を覚えた方が圧倒的に簡単で速く解ける</strong>。
                </div>
            `
        };
    }
},
// カテゴリ：平面図形
"外角の利用": {
    category: "平面図形",
    level: "公立",
    formula: `
        <div><strong>外角の利用</strong>：<strong>120°、135°、150°</strong> が条件にあるとき、隣り合う<strong>外角（60°、45°、30°）</strong>を作って直角三角形（三角定規の形）を利用できる。</div>
        <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 8px;">
            <!-- ① 120°の場合（外角 60°・右下頂点 H2(108,86.64) が 90°） -->
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px; text-align: center;">
                <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 2px;">120° の場合（外角 60°）</div>
                <svg viewBox="0 0 210 126" style="width: 100%; max-width: 210px; height: auto; display: block; margin: 0 auto;">
                    <polygon points="88,52 168,52 108,86.64" fill="rgba(37, 99, 235, 0.14)" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <polygon points="88,52 60,3.5 60,52" fill="rgba(220, 38, 38, 0.16)" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <polygon points="88,52 60,3.5 168,52" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                    <polyline points="60,45 67,45 67,52" fill="none" stroke="#dc2626" stroke-width="1.1"/>
                    <polyline points="104.75,80.14 110.38,76.89 113.63,82.52" fill="none" stroke="#2563eb" stroke-width="1.2"/>
                    <path d="M 81.5 40.74 A 13 13 0 0 1 101 52" fill="none" stroke="#0f172a" stroke-width="1.3"/>
                    <text x="103" y="32" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">120°</text>
                    <path d="M 75 52 A 13 13 0 0 1 81.5 40.74" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                    <text x="68" y="42" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">60°</text>
                    <path d="M 101 52 A 13 13 0 0 1 94.5 63.26" fill="none" stroke="#2563eb" stroke-width="1.4"/>
                    <text x="110" y="65" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">60°</text>
                </svg>
            </div>

            <!-- ② 135°の場合（外角 45°・右下頂点 H2(132,92) が 90°） -->
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px; text-align: center;">
                <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 2px;">135° の場合（外角 45°）</div>
                <svg viewBox="0 0 210 126" style="width: 100%; max-width: 210px; height: auto; display: block; margin: 0 auto;">
                    <polygon points="92,52 172,52 132,92" fill="rgba(37, 99, 235, 0.14)" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <polygon points="92,52 54,14 54,52" fill="rgba(220, 38, 38, 0.16)" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <polygon points="92,52 54,14 172,52" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                    <polyline points="54,45 61,45 61,52" fill="none" stroke="#dc2626" stroke-width="1.1"/>
                    <polyline points="127.4,87.4 132,82.8 136.6,87.4" fill="none" stroke="#2563eb" stroke-width="1.2"/>
                    <path d="M 82.81 42.81 A 13 13 0 0 1 105 52" fill="none" stroke="#0f172a" stroke-width="1.3"/>
                    <text x="104" y="32" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">135°</text>
                    <path d="M 79 52 A 13 13 0 0 1 82.81 42.81" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                    <text x="68" y="43" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">45°</text>
                    <path d="M 105 52 A 13 13 0 0 1 101.19 61.19" fill="none" stroke="#2563eb" stroke-width="1.4"/>
                    <text x="115" y="63" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">45°</text>
                </svg>
            </div>

            <!-- ③ 150°の場合（外角 30°・右下頂点 H2(156,86.64) が 90°） -->
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px; text-align: center;">
                <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 2px;">150° の場合（外角 30°）</div>
                <svg viewBox="0 0 210 126" style="width: 100%; max-width: 210px; height: auto; display: block; margin: 0 auto;">
                    <polygon points="96,52 176,52 156,86.64" fill="rgba(37, 99, 235, 0.14)" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <polygon points="96,52 46,23.13 46,52" fill="rgba(220, 38, 38, 0.16)" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <polygon points="96,52 46,23.13 176,52" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                    <polyline points="46,45 53,45 53,52" fill="none" stroke="#dc2626" stroke-width="1.1"/>
                    <polyline points="150.37,83.39 153.62,77.76 159.25,81.01" fill="none" stroke="#2563eb" stroke-width="1.2"/>
                    <path d="M 84.74 45.5 A 13 13 0 0 1 109 52" fill="none" stroke="#0f172a" stroke-width="1.3"/>
                    <text x="106" y="32" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">150°</text>
                    <path d="M 83 52 A 13 13 0 0 1 84.74 45.5" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                    <text x="69" y="45" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">30°</text>
                    <path d="M 109 52 A 13 13 0 0 1 107.26 58.5" fill="none" stroke="#2563eb" stroke-width="1.4"/>
                    <text x="120" y="61" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">30°</text>
                </svg>
            </div>
        </div>
    `,
    selfCheck: [
        '120°・135°・150° の隣にある外角（60°・45°・30°）を正しく求め、三角定規の辺の比（1：2：√3 や 1：1：√2）を当てはめたか？',
        '垂線を下ろすとき、2辺のうち「斜辺が2の倍数（または√2の倍数）になる側」に外角の直角三角形を作ると計算がラクになることに気づけたか？',
        'BCの長さを求めるときは外側の大きな直角三角形で三平方の定理を使い、面積を求めるときは「底辺 × 垂線の高さ ÷ 2」で計算したか？'
    ],
    generateRandom: function () {
        // 更新のたびに 0〜359° の 1° 単位の整数でランダム回転
        const rotDeg = Math.floor(Math.random() * 360);
        const cx = 132;
        const cy = 92;

        const rotPt = (x, y) => {
            const rad = (rotDeg * Math.PI) / 180;
            const dx = x - cx;
            const dy = y - cy;
            return {
                x: +(cx + dx * Math.cos(rad) - dy * Math.sin(rad)).toFixed(2),
                y: +(cy + dx * Math.sin(rad) + dy * Math.cos(rad)).toFixed(2)
            };
        };

        const calcViewBox = (pts, pad = 22) => {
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
            const w = Math.max(120, Math.ceil(maxX - minX + pad * 2));
            const h = Math.max(100, Math.ceil(maxY - minY + pad * 2));
            return `${x0} ${y0} ${w} ${h}`;
        };

        const fracHtml = (num, den) =>
            `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

        // 内角が 15° と 120° の鈍角三角形の面積を求めるパターン（確率 1/3 で出題）
        if (Math.random() < 1 / 3) {
            const obt15_120 = [
                { ab: "2",   abNum: 2,     ah: "1",   bh: "√3",  ch: "√3",  ac: "√3 − 1",  area: `${fracHtml("3 − √3", "2")}` },
                { ab: "4",   abNum: 4,     ah: "2",   bh: "2√3", ch: "2√3", ac: "2√3 − 2", area: `6 − 2√3` },
                { ab: "2√2", abNum: 2.828, ah: "√2",  bh: "√6",  ch: "√6",  ac: "√6 − √2", area: `3 − √3` }
            ];
            const item = obt15_120[Math.floor(Math.random() * obt15_120.length)];

            const rawLenAB = item.abNum * 24;
            const rawLenAC = rawLenAB * (Math.sin((15 * Math.PI) / 180) / Math.sin((45 * Math.PI) / 180));
            const minTargetLen = 58;
            const scaleBoost = Math.max(1, minTargetLen / Math.min(rawLenAB, rawLenAC), 155 / Math.max(rawLenAB + rawLenAC * 0.5, 1));
            const lenAB = rawLenAB * scaleBoost;
            const lenAC = rawLenAC * scaleBoost;

            const ax = 126, ay = 122;
            const bx = ax + lenAB * Math.cos((-120 * Math.PI) / 180);
            const by = ay + lenAB * Math.sin((-120 * Math.PI) / 180);
            const cxPt = ax + lenAC;
            const cyPt = ay;

            const pA = rotPt(ax, ay);
            const pB = rotPt(bx, by);
            const pC = rotPt(cxPt, cyPt);

            // 120° の角度弧とラベル（弧の半径外側に余裕を持たせて配置）
            const arcR = Math.min(18, Math.max(13, Math.min(lenAB, lenAC) * 0.24));
            const arcP1 = rotPt(ax + arcR * Math.cos((-120 * Math.PI) / 180), ay + arcR * Math.sin((-120 * Math.PI) / 180));
            const arcP2 = rotPt(ax + arcR, ay);
            const degALabel = rotPt(ax + (arcR + 14) * Math.cos((-60 * Math.PI) / 180), ay + (arcR + 14) * Math.sin((-60 * Math.PI) / 180));

            // 15° の角度弧とラベル（狭い角度なので弧の外側へ十分にオフセット）
            const bArcR = Math.min(15, Math.max(11, lenAB * 0.16));
            const bArcP1 = rotPt(bx + bArcR * Math.cos((60 * Math.PI) / 180), by + bArcR * Math.sin((60 * Math.PI) / 180));
            const bAngC = Math.atan2(cyPt - by, cxPt - bx);
            const bArcP2 = rotPt(bx + bArcR * Math.cos(bAngC), by + bArcR * Math.sin(bAngC));
            const degBLabel = rotPt(bx + (bArcR + 16) * Math.cos((60 + 7.5) * Math.PI / 180), by + (bArcR + 16) * Math.sin((60 + 7.5) * Math.PI / 180));

            const lA = rotPt(ax, ay + 15);
            const lB = rotPt(bx - 15, by - 8);
            const lC = rotPt(cxPt + 15, cyPt + 4);
            const lAB = rotPt((ax + bx) / 2 - 17, (ay + by) / 2);

            const probVb = calcViewBox([pA, pB, pC, arcP1, arcP2, degALabel, bArcP1, bArcP2, degBLabel, lA, lB, lC, lAB], 24);

            // 解説図：CA延長線上にBから垂線H（x = bx, y = ay）
            const hx = bx, hy = ay;
            const eA = rotPt(ax, ay);
            const eB = rotPt(bx, by);
            const eC = rotPt(cxPt, cyPt);
            const eH = rotPt(hx, hy);
            const eExtEnd = rotPt(hx - 14, hy);

            const hSq1 = rotPt(hx + 7, hy);
            const hSq2 = rotPt(hx + 7, hy - 7);
            const hSq3 = rotPt(hx, hy - 7);

            // 頂点 C における 45° の角度弧と、重ならない位置へ配置した 45° ラベル
            const cArcR = Math.min(16, Math.max(12, lenAC * 0.2));
            const cAngH = Math.atan2(hy - cyPt, hx - cxPt);
            const cAngB = Math.atan2(by - cyPt, bx - cxPt);
            const cArcP1 = rotPt(cxPt + cArcR * Math.cos(cAngH), cyPt + cArcR * Math.sin(cAngH));
            const cArcP2 = rotPt(cxPt + cArcR * Math.cos(cAngB), cyPt + cArcR * Math.sin(cAngB));
            const cMidAng = (-157.5 * Math.PI) / 180;
            const c45LabelPt = rotPt(cxPt + (cArcR + 16) * Math.cos(cMidAng), cyPt + (cArcR + 16) * Math.sin(cMidAng));
            const c45TextAngle = ((180 + rotDeg + 540) % 360) - 180;
            const fitted45Angle = Math.abs(c45TextAngle) > 90
                ? (((c45TextAngle + 180 + 540) % 360) - 180)
                : c45TextAngle;

            // 点ラベル
            const elA = rotPt(ax, ay + 13);
            const elB = rotPt(bx - 12, by - 8);
            const elC = rotPt(cxPt + 13, cyPt + 3);
            const elH = rotPt(hx, hy + 13);
            const elExt60 = rotPt(ax - 17, ay - 9);

            // 長さラベル：
            // 1. 元から分かっている長さ AB（黒字）
            const lenABPt = rotPt((ax + bx) / 2 + 13, (ay + by) / 2 - 4);
            // 2. 60°定規でわかる長さ（赤字）：BH・AH
            const lenBHPt = rotPt(hx - 15, (by + hy) / 2);
            const lenAHPt = rotPt((hx + ax) / 2, hy + 14);
            // 3. 45°定規でわかる長さ（青字）：CH
            const chDimY = hy + 26;
            const chDimL1 = rotPt(hx, hy + 19);
            const chDimL2 = rotPt(hx, chDimY + 3);
            const chDimR1 = rotPt(cxPt, cyPt + 10);
            const chDimR2 = rotPt(cxPt, chDimY + 3);
            const chDimBarL = rotPt(hx, chDimY);
            const chDimBarR = rotPt(cxPt, chDimY);
            const lenCHPt = rotPt((hx + cxPt) / 2, chDimY + 11);

            const expVb = calcViewBox([
                eA, eB, eC, eH, eExtEnd,
                hSq1, hSq2, hSq3,
                cArcP1, cArcP2, c45LabelPt,
                elA, elB, elC, elH, elExt60,
                lenABPt, lenBHPt, lenAHPt,
                chDimL2, chDimR2, lenCHPt
            ], 24);

            const svgObtHtml = `
                <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="${probVb}" style="width: 100%; max-width: 295px; height: auto; display: block; margin: 0 auto;">
                        <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                        <path d="M ${arcP1.x} ${arcP1.y} A ${arcR} ${arcR} 0 0 1 ${arcP2.x} ${arcP2.y}" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                        <text x="${degALabel.x}" y="${degALabel.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">120°</text>
                        <path d="M ${bArcP1.x} ${bArcP1.y} A ${bArcR} ${bArcR} 0 0 0 ${bArcP2.x} ${bArcP2.y}" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                        <text x="${degBLabel.x}" y="${degBLabel.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">15°</text>
                        <text x="${lA.x}" y="${lA.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="${lB.x}" y="${lB.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="${lC.x}" y="${lC.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <text x="${lAB.x}" y="${lAB.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">${item.ab}</text>
                    </svg>
                </div>
            `;

            const expSvgHtml = `
                <div style="margin: 8px 0 6px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="${expVb}" style="width: 100%; max-width: 295px; height: auto; display: block; margin: 0 auto;">
                        <!-- 60°定規（△ABH）を赤く薄く塗る -->
                        <polygon points="${eA.x},${eA.y} ${eB.x},${eB.y} ${eH.x},${eH.y}" fill="rgba(220, 38, 38, 0.15)" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <!-- 45°定規（△BCH）を赤く薄く塗り、青枠で囲む -->
                        <polygon points="${eB.x},${eB.y} ${eC.x},${eC.y} ${eH.x},${eH.y}" fill="rgba(220, 38, 38, 0.15)" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round"/>
                        <!-- 元の三角形 ABC -->
                        <polygon points="${eA.x},${eA.y} ${eB.x},${eB.y} ${eC.x},${eC.y}" fill="rgba(248, 250, 252, 0.45)" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                        <!-- CA 延長線と垂線 BH -->
                        <line x1="${eExtEnd.x}" y1="${eExtEnd.y}" x2="${eA.x}" y2="${eA.y}" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <line x1="${eB.x}" y1="${eB.y}" x2="${eH.x}" y2="${eH.y}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
                        <!-- 直角記号 H -->
                        <polyline points="${hSq1.x},${hSq1.y} ${hSq2.x},${hSq2.y} ${hSq3.x},${hSq3.y}" fill="none" stroke="#dc2626" stroke-width="1.2"/>
                        <!-- 45° 弧とフィット角度ラベル -->
                        <path d="M ${cArcP1.x} ${cArcP1.y} A ${cArcR} ${cArcR} 0 0 1 ${cArcP2.x} ${cArcP2.y}" fill="none" stroke="#2563eb" stroke-width="1.4"/>
                        <text x="${c45LabelPt.x}" y="${c45LabelPt.y}" transform="rotate(${fitted45Angle.toFixed(1)}, ${c45LabelPt.x}, ${c45LabelPt.y})" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">45°</text>
                        <!-- 45°定規でわかる長さ CH の補助線（青） -->
                        <line x1="${chDimL1.x}" y1="${chDimL1.y}" x2="${chDimL2.x}" y2="${chDimL2.y}" stroke="#2563eb" stroke-width="0.9" stroke-dasharray="2,2"/>
                        <line x1="${chDimR1.x}" y1="${chDimR1.y}" x2="${chDimR2.x}" y2="${chDimR2.y}" stroke="#2563eb" stroke-width="0.9" stroke-dasharray="2,2"/>
                        <line x1="${chDimBarL.x}" y1="${chDimBarL.y}" x2="${chDimBarR.x}" y2="${chDimBarR.y}" stroke="#2563eb" stroke-width="1.1"/>
                        <!-- 点ラベル -->
                        <text x="${elA.x}" y="${elA.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="${elB.x}" y="${elB.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="${elC.x}" y="${elC.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <text x="${elH.x}" y="${elH.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">H</text>
                        <text x="${elExt60.x}" y="${elExt60.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">60°</text>
                        <!-- 長さラベル：黒（既知 AB）、赤（60°定規 BH・AH）、青（45°定規 CH） -->
                        <text x="${lenABPt.x}" y="${lenABPt.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${item.ab}</text>
                        <text x="${lenBHPt.x}" y="${lenBHPt.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">${item.bh}</text>
                        <text x="${lenAHPt.x}" y="${lenAHPt.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">${item.ah}</text>
                        <text x="${lenCHPt.x}" y="${lenCHPt.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">${item.ch}</text>
                    </svg>
                </div>
            `;

            return {
                problem: `
                    <div>
                        ∠BAC = 120°、∠ABC = 15°、AB = ${item.ab} の △ABC において、△ABC の面積を求めなさい。
                    </div>
                    ${svgObtHtml}
                `,
                answer: `<strong>${item.area}</strong>`,
                explanation: `
                    三角形の内角の和は 180° なので、∠ACB ＝ 180° − (120° ＋ 15°) ＝ <strong>45°</strong> である。<br>
                    辺 CA を A の方向に延長した直線上に、頂点 B から垂線 BH を下ろす。<br>
                    ${expSvgHtml}
                    <strong>① 外角を利用して60°定規（△ABH）の辺を求める</strong><br>
                    ∠BAC ＝ 120° より、外角 ∠BAH ＝ 180° − 120° ＝ <strong>60°</strong>、∠ABH ＝ 30° である。<br>
                    30°、60°、90° の辺の比（AH ： BH ： AB ＝ 1 ： √3 ： 2）より、<br>
                    <strong>AH ＝ ${item.ah}</strong>、<strong>BH ＝ ${item.bh}</strong> となる。<br><br>

                    <strong>② 45°定規（△BCH）から底辺 AC を求める</strong><br>
                    ∠BCH ＝ 45°、∠BHC ＝ 90° より △BCH は直角二等辺三角形なので、<strong>CH ＝ BH ＝ ${item.ch}</strong>。<br>
                    よって、底辺 <strong>AC ＝ CH − AH ＝ ${item.ch} − ${item.ah} ＝ ${item.ac}</strong> である。<br><br>

                    <strong>③ 底辺 AC × 高さ BH ÷ 2 で面積を求める</strong><br>
                    △ABC の面積 ＝ ${fracHtml("1", "2")} × (${item.ac}) × (${item.bh}) ＝ <strong>${item.area}</strong>
                `
            };
        }

        const scenarios = [
            // --- 120°（外角 60° → 1 : 2 : √3）---
            { deg: 120, extDeg: 60, ab: "2", abNum: 2, ac: "4", acNum: 4, ah: "1", bh: "√3", ch: "5", bc: "2√7", bcSq: "28", area: "2√3", ratioDesc: "1 ： 2 ： √3（AH ： AB ： BH ＝ 1 ： 2 ： √3）" },
            { deg: 120, extDeg: 60, ab: "4", abNum: 4, ac: "6", acNum: 6, ah: "2", bh: "2√3", ch: "8", bc: "2√19", bcSq: "76", area: "6√3", ratioDesc: "1 ： 2 ： √3（AH ： AB ： BH ＝ 1 ： 2 ： √3）" },
            { deg: 120, extDeg: 60, ab: "6", abNum: 6, ac: "8", acNum: 8, ah: "3", bh: "3√3", ch: "11", bc: "2√37", bcSq: "148", area: "12√3", ratioDesc: "1 ： 2 ： √3（AH ： AB ： BH ＝ 1 ： 2 ： √3）" },

            // --- 135°（外角 45° → 1 : 1 : √2）---
            { deg: 135, extDeg: 45, ab: "2√2", abNum: 2.828, ac: "4", acNum: 4, ah: "2", bh: "2", ch: "6", bc: "2√10", bcSq: "40", area: "4", ratioDesc: "1 ： 1 ： √2（AH ： BH ： AB ＝ 1 ： 1 ： √2）" },
            { deg: 135, extDeg: 45, ab: "3√2", abNum: 4.243, ac: "5", acNum: 5, ah: "3", bh: "3", ch: "8", bc: "√73", bcSq: "73", area: `${fracHtml("15", "2")}`, ratioDesc: "1 ： 1 ： √2（AH ： BH ： AB ＝ 1 ： 1 ： √2）" },

            // --- 150°（外角 30° → 1 : 2 : √3）---
            { deg: 150, extDeg: 30, ab: "4", abNum: 4, ac: "6", acNum: 6, ah: "2√3", bh: "2", ch: "6 ＋ 2√3", bc: "2√(13 ＋ 6√3)", bcSq: "52 ＋ 24√3", area: "6", ratioDesc: "1 ： 2 ： √3（BH ： AB ： AH ＝ 1 ： 2 ： √3）" },
            { deg: 150, extDeg: 30, ab: "6", abNum: 6, ac: "8", acNum: 8, ah: "3√3", bh: "3", ch: "8 ＋ 3√3", bc: "√(100 ＋ 48√3)", bcSq: "100 ＋ 48√3", area: "12", ratioDesc: "1 ： 2 ： √3（BH ： AB ： AH ＝ 1 ： 2 ： √3）" }
        ];

        const sc = scenarios[Math.floor(Math.random() * scenarios.length)];
        const askType = sc.deg === 150 ? "area" : (Math.random() < 0.65 ? "length" : "area");

        const radDeg = (-sc.deg * Math.PI) / 180;
        const unitAB = sc.abNum;
        const unitAC = sc.acNum;
        const spanX = Math.max(unitAC, Math.abs(unitAB * Math.cos(radDeg)));
        const spanY = Math.max(2.2, Math.abs(unitAB * Math.sin(radDeg)));
        const dynScale = Math.min(28, Math.max(16, Math.min(130 / Math.max(spanX, 1), 72 / Math.max(spanY, 1))));

        const lenAB = unitAB * dynScale;
        const lenAC = unitAC * dynScale;
        const ax = 104, ay = 116;
        const bx = ax + lenAB * Math.cos(radDeg);
        const by = ay + lenAB * Math.sin(radDeg);
        const cxPt = ax + lenAC;
        const cyPt = ay;

        const pA = rotPt(ax, ay);
        const pB = rotPt(bx, by);
        const pC = rotPt(cxPt, cyPt);

        // 角度弧と角度ラベルの距離を広げて重なりを回避
        const arcR = Math.min(18, Math.max(13, Math.min(lenAB, lenAC) * 0.22));
        const arcP1 = rotPt(ax + arcR * Math.cos(radDeg), ay + arcR * Math.sin(radDeg));
        const arcP2 = rotPt(ax + arcR, ay);
        const midRad = ((-sc.deg / 2) * Math.PI) / 180;
        const degLabelPt = rotPt(ax + (arcR + 14) * Math.cos(midRad), ay + (arcR + 14) * Math.sin(midRad));

        const lA = rotPt(ax, ay + 15);
        const lB = rotPt(bx - 14, by - 7);
        const lC = rotPt(cxPt + 14, cyPt + 4);
        const lAB = rotPt((ax + bx) / 2 - 16, (ay + by) / 2 - 2);
        const lAC = rotPt((ax + cxPt) / 2, ay + 16);

        const dynVb = calcViewBox([pA, pB, pC, arcP1, arcP2, degLabelPt, lA, lB, lC, lAB, lAC], 24);

        const svgHtml = `
            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="${dynVb}" style="width: 100%; max-width: 295px; height: auto; display: block; margin: 0 auto;">
                    <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                    <path d="M ${arcP1.x} ${arcP1.y} A ${arcR} ${arcR} 0 0 1 ${arcP2.x} ${arcP2.y}" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                    <text x="${degLabelPt.x}" y="${degLabelPt.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">${sc.deg}°</text>
                    <text x="${lA.x}" y="${lA.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                    <text x="${lB.x}" y="${lB.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                    <text x="${lC.x}" y="${lC.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                    <text x="${lAB.x}" y="${lAB.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">${sc.ab}</text>
                    <text x="${lAC.x}" y="${lAC.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">${sc.ac}</text>
                </svg>
            </div>
        `;

        if (askType === "length") {
            return {
                problem: `
                    <div>
                        AB = ${sc.ab}、AC = ${sc.ac}、∠BAC = ${sc.deg}° の △ABC において、辺 BC の長さを求めなさい。
                    </div>
                    ${svgHtml}
                `,
                answer: `BC ＝ <strong>${sc.bc}</strong>`,
                explanation: `
                    辺 CA を A の方向に延長した直線上に、頂点 B から垂線 BH を下ろす。<br>
                    <strong>① 外角を利用して直角三角形 ABH の辺の長さを求める</strong><br>
                    ∠BAC ＝ ${sc.deg}° より、その外角は ∠BAH ＝ 180° − ${sc.deg}° ＝ <strong>${sc.extDeg}°</strong> である。<br>
                    直角三角形 ABH（∠AHB ＝ 90°）で辺の比 <strong>${sc.ratioDesc}</strong> を用いると、<br>
                    <strong>AH ＝ ${sc.ah}</strong>、<strong>BH ＝ ${sc.bh}</strong> となる。<br><br>

                    <strong>② 直角三角形 BCH で三平方の定理を使う</strong><br>
                    CH ＝ CA ＋ AH ＝ ${sc.ac} ＋ ${sc.ah} ＝ <strong>${sc.ch}</strong> である。<br>
                    直角三角形 BCH において三平方の定理より、<br>
                    BC<sup>2</sup> ＝ CH<sup>2</sup> ＋ BH<sup>2</sup> ＝ ${sc.ch}<sup>2</sup> ＋ (${sc.bh})<sup>2</sup> ＝ ${sc.bcSq}<br>
                    BC ＞ 0 より、<strong>BC ＝ ${sc.bc}</strong>
                `
            };
        }

        return {
            problem: `
                <div>
                    AB = ${sc.ab}、AC = ${sc.ac}、∠BAC = ${sc.deg}° の △ABC において、△ABC の面積を求めなさい。
                </div>
                ${svgHtml}
            `,
            answer: `<strong>${sc.area}</strong>`,
            explanation: `
                辺 CA を A の方向に延長した直線上に、頂点 B から垂線 BH を下ろす。<br>
                <strong>① 外角を利用して高さ BH を求める</strong><br>
                ∠BAC ＝ ${sc.deg}° より、その外角は ∠BAH ＝ 180° − ${sc.deg}° ＝ <strong>${sc.extDeg}°</strong> である。<br>
                直角三角形 ABH（∠AHB ＝ 90°）で辺の比 <strong>${sc.ratioDesc}</strong> を用いると、<br>
                高さ <strong>BH ＝ ${sc.bh}</strong> となる。<br><br>

                <strong>② 底辺 AC × 高さ BH ÷ 2 で面積を求める</strong><br>
                △ABC の面積は、底辺を AC ＝ ${sc.ac}、高さを BH ＝ ${sc.bh} とみると、<br>
                ${fracHtml("1", "2")} × ${sc.ac} × ${sc.bh} ＝ <strong>${sc.area}</strong>
            `
        };
    }
},
// カテゴリ：平面図形
"七五三": {
    category: "平面図形",
    level: "難関私立",
    formula: `
        <div><strong>七五三（7：5：3 の三角形）</strong>：3辺の比が <strong>7：5：3</strong> である三角形は、<strong>「5」と「3」の間の角が必ず 120°</strong> になる。</div>
        <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
            <svg viewBox="0 0 240 124" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                <!-- 7 : 5 : 3 の本体三角形（頂点: (74,88), (44,36.04), (174,88)） -->
                <polygon points="74,88 44,36.04 174,88" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                <!-- 120° 弧とラベル -->
                <path d="M 67.5 76.74 A 13 13 0 0 1 87 88" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                <text x="89" y="68" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">120°</text>
                <!-- 3辺比ラベル（3・5・7） -->
                <text x="50" y="61" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">3</text>
                <text x="124" y="102" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">5</text>
                <text x="114" y="53" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">7</text>
            </svg>
        </div>
    `,
    selfCheck: [
        '与えられた3辺の長さの比が「7：5：3」になっていることに気づき、「5」と「3」の間の角を 120° と特定できたか？',
        '120° の隣にできる外角 60° の直角三角形（辺の比 1：2：√3）を使って、底辺に対する高さを素早く求められたか？',
        '「底辺 × 高さ ÷ 2」の計算で、√ や分数の約分をミスなく処理できたか？'
    ],
    generateRandom: function () {
        // 更新のたびに 0〜359° の 1° 単位の整数でランダム回転
        const rotDeg = Math.floor(Math.random() * 360);
        const cx = 132;
        const cy = 88;

        const rotPt = (x, y) => {
            const rad = (rotDeg * Math.PI) / 180;
            const dx = x - cx;
            const dy = y - cy;
            return {
                x: +(cx + dx * Math.cos(rad) - dy * Math.sin(rad)).toFixed(2),
                y: +(cy + dx * Math.sin(rad) + dy * Math.cos(rad)).toFixed(2)
            };
        };

        const calcViewBox = (pts, pad = 24) => {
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
            const w = Math.max(120, Math.ceil(maxX - minX + pad * 2));
            const h = Math.max(100, Math.ceil(maxY - minY + pad * 2));
            return `${x0} ${y0} ${w} ${h}`;
        };

        const fracHtml = (num, den) =>
            `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

        // 7 : 5 : 3 の相似バリエーション（s3 = 3倍側, s5 = 5倍側, s7 = 7倍側）
        const patterns = [
            {
                s3: "3", s5: "5", s7: "7",
                scaleText: "1倍（そのまま 7：5：3）",
                ah: `${fracHtml("3", "2")}`,
                bh: `${fracHtml("3√3", "2")}`,
                area: `${fracHtml("15√3", "4")}`,
                areaCalc: `${fracHtml("1", "2")} × 5 × ${fracHtml("3√3", "2")}`
            },
            {
                s3: "6", s5: "10", s7: "14",
                scaleText: "2倍（14：10：6 ＝ 7：5：3）",
                ah: "3",
                bh: "3√3",
                area: "15√3",
                areaCalc: `${fracHtml("1", "2")} × 10 × 3√3`
            },
            {
                s3: "9", s5: "15", s7: "21",
                scaleText: "3倍（21：15：9 ＝ 7：5：3）",
                ah: `${fracHtml("9", "2")}`,
                bh: `${fracHtml("9√3", "2")}`,
                area: `${fracHtml("135√3", "4")}`,
                areaCalc: `${fracHtml("1", "2")} × 15 × ${fracHtml("9√3", "2")}`
            },
            {
                s3: "3√2", s5: "5√2", s7: "7√2",
                scaleText: "√2倍（7√2：5√2：3√2 ＝ 7：5：3）",
                ah: `${fracHtml("3√2", "2")}`,
                bh: `${fracHtml("3√6", "2")}`,
                area: `${fracHtml("15√3", "2")}`,
                areaCalc: `${fracHtml("1", "2")} × 5√2 × ${fracHtml("3√6", "2")}`
            },
            {
                s3: "3√3", s5: "5√3", s7: "7√3",
                scaleText: "√3倍（7√3：5√3：3√3 ＝ 7：5：3）",
                ah: `${fracHtml("3√3", "2")}`,
                bh: `${fracHtml("9", "2")}`,
                area: `${fracHtml("45√3", "4")}`,
                areaCalc: `${fracHtml("1", "2")} × 5√3 × ${fracHtml("9", "2")}`
            }
        ];

        const p = patterns[Math.floor(Math.random() * patterns.length)];

        // 120°になる頂点（A / B / C）をランダムに割り当て
        const vertexConfigs = [
            { v120: "A", v5: "C", v3: "B", sideAB: p.s3, sideAC: p.s5, sideBC: p.s7 },
            { v120: "B", v5: "A", v3: "C", sideAB: p.s5, sideAC: p.s7, sideBC: p.s3 },
            { v120: "C", v5: "B", v3: "A", sideAB: p.s7, sideAC: p.s3, sideBC: p.s5 }
        ];
        const vc = vertexConfigs[Math.floor(Math.random() * vertexConfigs.length)];

        // 基準図形座標（v120 が左下付近 (92, 114)、長さ3が左上方向 (-120°)、長さ5が右方向 (0°)）
        const unit = 22;
        const ax = 92, ay = 114;
        const bx = ax + 3 * unit * Math.cos((-120 * Math.PI) / 180);
        const by = ay + 3 * unit * Math.sin((-120 * Math.PI) / 180);
        const cxPt = ax + 5 * unit;
        const cyPt = ay;

        const p120 = rotPt(ax, ay);
        const p3 = rotPt(bx, by);
        const p5 = rotPt(cxPt, cyPt);

        // 頂点ラベルと3辺の長さラベル（問題図）
        const l120 = rotPt(ax, ay + 15);
        const l3 = rotPt(bx - 13, by - 8);
        const l5 = rotPt(cxPt + 14, cyPt + 4);
        const len3Pt = rotPt((ax + bx) / 2 - 16, (ay + by) / 2);
        const len5Pt = rotPt((ax + cxPt) / 2, ay + 16);
        const len7Pt = rotPt((bx + cxPt) / 2 + 11, (by + cyPt) / 2 - 10);

        const probVb = calcViewBox([p120, p3, p5, l120, l3, l5, len3Pt, len5Pt, len7Pt], 24);

        const probSvgHtml = `
            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="${probVb}" style="width: 100%; max-width: 295px; height: auto; display: block; margin: 0 auto;">
                    <polygon points="${p120.x},${p120.y} ${p3.x},${p3.y} ${p5.x},${p5.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                    <text x="${l120.x}" y="${l120.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${vc.v120}</text>
                    <text x="${l3.x}" y="${l3.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${vc.v3}</text>
                    <text x="${l5.x}" y="${l5.y}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${vc.v5}</text>
                    <text x="${len3Pt.x}" y="${len3Pt.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">${p.s3}</text>
                    <text x="${len5Pt.x}" y="${len5Pt.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">${p.s5}</text>
                    <text x="${len7Pt.x}" y="${len7Pt.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${p.s7}</text>
                </svg>
            </div>
        `;

        // 解説図：120° と外角 60° の直角三角形（垂線 H）を追加
        const hx = bx, hy = ay;
        const eH = rotPt(hx, hy);
        const eExtEnd = rotPt(hx - 12, hy);
        const hSq1 = rotPt(hx + 7, hy);
        const hSq2 = rotPt(hx + 7, hy - 7);
        const hSq3 = rotPt(hx, hy - 7);

        // 120° 弧とラベル（重ならないよう弧の外側へ配置）
        const arcR = 14;
        const arc120P1 = rotPt(ax + arcR * Math.cos((-120 * Math.PI) / 180), ay + arcR * Math.sin((-120 * Math.PI) / 180));
        const arc120P2 = rotPt(ax + arcR, ay);
        const deg120Pt = rotPt(ax + (arcR + 15) * Math.cos((-60 * Math.PI) / 180), ay + (arcR + 15) * Math.sin((-60 * Math.PI) / 180));

        // 外角 60° 弧とラベル
        const arc60P1 = rotPt(ax - arcR, ay);
        const deg60Pt = rotPt(ax + (arcR + 14) * Math.cos((-150 * Math.PI) / 180), ay + (arcR + 14) * Math.sin((-150 * Math.PI) / 180));

        const elH = rotPt(hx, hy + 15);
        const expLen3Pt = rotPt((ax + bx) / 2 + 13, (ay + by) / 2 - 4);
        const expLen5Pt = rotPt((ax + cxPt) / 2, ay + 16);

        const expVb = calcViewBox([
            p120, p3, p5, eH, eExtEnd,
            hSq1, hSq2, hSq3,
            arc120P1, arc120P2, deg120Pt, arc60P1, deg60Pt,
            l120, l3, l5, elH, expLen3Pt, expLen5Pt, len7Pt
        ], 24);

        const expSvgHtml = `
            <div style="margin: 8px 0 6px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="${expVb}" style="width: 100%; max-width: 295px; height: auto; display: block; margin: 0 auto;">
                    <!-- 外角60°の直角三角形 -->
                    <polygon points="${p120.x},${p120.y} ${p3.x},${p3.y} ${eH.x},${eH.y}" fill="rgba(220, 38, 38, 0.15)" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <!-- 本体三角形 -->
                    <polygon points="${p120.x},${p120.y} ${p3.x},${p3.y} ${p5.x},${p5.y}" fill="rgba(248, 250, 252, 0.55)" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                    <!-- 延長線と直角記号 -->
                    <line x1="${eExtEnd.x}" y1="${eExtEnd.y}" x2="${p120.x}" y2="${p120.y}" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <polyline points="${hSq1.x},${hSq1.y} ${hSq2.x},${hSq2.y} ${hSq3.x},${hSq3.y}" fill="none" stroke="#dc2626" stroke-width="1.2"/>
                    <!-- 120° 弧とラベル -->
                    <path d="M ${arc120P1.x} ${arc120P1.y} A ${arcR} ${arcR} 0 0 1 ${arc120P2.x} ${arc120P2.y}" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                    <text x="${deg120Pt.x}" y="${deg120Pt.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">120°</text>
                    <!-- 外角 60° 弧とラベル -->
                    <path d="M ${arc60P1.x} ${arc60P1.y} A ${arcR} ${arcR} 0 0 1 ${arc120P1.x} ${arc120P1.y}" fill="none" stroke="#dc2626" stroke-width="1.3"/>
                    <text x="${deg60Pt.x}" y="${deg60Pt.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">60°</text>
                    <!-- 頂点・辺ラベル -->
                    <text x="${l120.x}" y="${l120.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${vc.v120}</text>
                    <text x="${l3.x}" y="${l3.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${vc.v3}</text>
                    <text x="${l5.x}" y="${l5.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${vc.v5}</text>
                    <text x="${elH.x}" y="${elH.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">H</text>
                    <text x="${expLen3Pt.x}" y="${expLen3Pt.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${p.s3}</text>
                    <text x="${expLen5Pt.x}" y="${expLen5Pt.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${p.s5}</text>
                    <text x="${len7Pt.x}" y="${len7Pt.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${p.s7}</text>
                </svg>
            </div>
        `;

        return {
            problem: `
                <div>
                    AB = ${vc.sideAB}、BC = ${vc.sideBC}、CA = ${vc.sideAC} の △ABC において、△ABC の面積を求めなさい。
                </div>
                ${probSvgHtml}
            `,
            answer: `<strong>${p.area}</strong>`,
            explanation: `
                <strong>① 3辺の比から 120° の角を特定する</strong><br>
                3辺の長さを比べると、${p.s7} ： ${p.s5} ： ${p.s3} ＝ <strong>7 ： 5 ： 3</strong>（${p.scaleText}）になっている。<br>
                「7：5：3」の三角形では <strong>「5」と「3」の間の角が 120°</strong> になるため、<strong>∠${vc.v3}${vc.v120}${vc.v5} ＝ 120°</strong> である。<br>
                ${expSvgHtml}
                <strong>② 外角 60° の直角三角形を作って高さを求める</strong><br>
                辺 ${vc.v5}${vc.v120} を ${vc.v120} の方向に延長した直線上に、頂点 ${vc.v3} から垂線 ${vc.v3}H を下ろす。<br>
                外角 ∠${vc.v3}${vc.v120}H ＝ 180° − 120° ＝ <strong>60°</strong> より、直角三角形 ${vc.v3}${vc.v120}H は 30°・60°・90° の直角三角形（辺の比 1 ： 2 ： √3）になる。<br>
                斜辺 ${vc.v3}${vc.v120} ＝ ${p.s3} より、高さ <strong>${vc.v3}H ＝ ${p.bh}</strong> である。<br><br>

                <strong>③ 底辺 × 高さ ÷ 2 で面積を求める</strong><br>
                底辺を ${vc.v120}${vc.v5} ＝ ${p.s5}、高さを ${vc.v3}H ＝ ${p.bh} とみると、<br>
                △ABC の面積 ＝ ${p.areaCalc} ＝ <strong>${p.area}</strong>
            `
        };
    }
},
// カテゴリ：平面図形
"正方形内の直交": {
    category: "平面図形",
    level: "難関私立",
    formula: `
        <div><strong>正方形内の直交</strong>：正方形の中で<strong>直交する線分</strong>があると、<strong>直角三角形の合同</strong>が成り立ち、対応する辺の長さや角が等しくなる。</div>
        <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
            <svg viewBox="0 0 240 150" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                <!-- 正方形 ABCD: A(60,20), B(60,120), C(160,120), D(160,20), E(100,120), F(160,80) -->
                <polygon points="60,20 160,20 160,120 60,120" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                <!-- 薄く青く塗る：△ABE -->
                <polygon points="60,20 60,120 100,120" fill="rgba(37, 99, 235, 0.16)" stroke="#2563eb" stroke-width="1.3" stroke-linejoin="round"/>
                <!-- 薄く赤く塗る：Fを頂点とした△ABEと合同な直角三角形 △BCF -->
                <polygon points="60,120 160,120 160,80" fill="rgba(220, 38, 38, 0.16)" stroke="#dc2626" stroke-width="1.3" stroke-linejoin="round"/>
                <!-- 直交する2線分 AE・BF（交点 P(94.48, 106.21)） -->
                <line x1="60" y1="20" x2="100" y2="120" stroke="#2563eb" stroke-width="1.8"/>
                <line x1="60" y1="120" x2="160" y2="80" stroke="#dc2626" stroke-width="1.8"/>
                <!-- 直角記号（角B・角C・交点P） -->
                <polyline points="60,113 67,113 67,120" fill="none" stroke="#2563eb" stroke-width="1.1"/>
                <polyline points="153,120 153,113 160,113" fill="none" stroke="#dc2626" stroke-width="1.1"/>
                <polyline points="92.25,100.64 97.82,98.41 100.05,103.98" fill="none" stroke="#0f172a" stroke-width="1.1"/>
                <!-- 頂点ラベル -->
                <text x="50" y="18" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                <text x="50" y="126" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                <text x="170" y="126" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                <text x="170" y="18" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                <text x="100" y="132" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">E</text>
                <text x="171" y="80" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">F</text>
            </svg>
        </div>
    `,
    selfCheck: [
        '直交する2線分を見つけたとき、直角三角形の合同（△ABE ≡ △BCF）をすぐに見抜けたか？',
        '短辺 CF が直接書かれていなくても、合同な三角形の対応する辺から CF ＝ BE と特定できたか？',
        '直角三角形 BCF で三平方の定理を使い、斜辺 BF の長さを正しく計算できたか？'
    ],
    generateRandom: function () {
        // 更新のたびに 0〜359° の 1° 単位の整数でランダム回転
        const rotDeg = Math.floor(Math.random() * 360);
        const cx = 120;
        const cy = 90;

        const rotPt = (x, y) => {
            const rad = (rotDeg * Math.PI) / 180;
            const dx = x - cx;
            const dy = y - cy;
            return {
                x: +(cx + dx * Math.cos(rad) - dy * Math.sin(rad)).toFixed(2),
                y: +(cy + dx * Math.sin(rad) + dy * Math.cos(rad)).toFixed(2)
            };
        };

        const calcViewBox = (pts, pad = 24) => {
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
            const w = Math.max(120, Math.ceil(maxX - minX + pad * 2));
            const h = Math.max(100, Math.ceil(maxY - minY + pad * 2));
            return `${x0} ${y0} ${w} ${h}`;
        };

        // パターン①のみ：短辺 CF が不明な直角三角形 BCF の斜辺 BF を求める
        const cases = [
            { side: 6,  be: 2,  bfSq: 40,  bf: "2√10" },
            { side: 6,  be: 3,  bfSq: 45,  bf: "3√5" },
            { side: 8,  be: 3,  bfSq: 73,  bf: "√73" },
            { side: 8,  be: 4,  bfSq: 80,  bf: "4√5" },
            { side: 8,  be: 6,  bfSq: 100, bf: "10" },
            { side: 9,  be: 3,  bfSq: 90,  bf: "3√10" },
            { side: 10, be: 4,  bfSq: 116, bf: "2√29" },
            { side: 12, be: 5,  bfSq: 169, bf: "13" }
        ];
        const c = cases[Math.floor(Math.random() * cases.length)];

        const sPx = 90;
        const ax = 75, ay = 45;
        const bx = ax, by = ay + sPx;
        const cxPt = ax + sPx, cyPt = ay + sPx;
        const dxPt = ax + sPx, dyPt = ay;
        const ex = ax + (sPx * c.be) / c.side, ey = by;
        const fx = cxPt, fy = cyPt - (sPx * c.be) / c.side;

        // AE と BF の交点 P
        const t = (sPx * sPx) / (sPx * sPx + ((sPx * c.be) / c.side) ** 2);
        const px = ax + t * (ex - ax);
        const py = ay + t * (ey - ay);

        // 交点 P における直交記号（AE 方向と BF 方向）
        const aeLen = Math.hypot(ex - ax, ey - ay);
        const ux = (ex - ax) / aeLen;
        const uy = (ey - ay) / aeLen;
        // BF 方向の単位ベクトル (sPx, -(sPx * c.be / c.side)) / aeLen
        const vx = sPx / aeLen;
        const vy = -((sPx * c.be) / c.side) / aeLen;
        const sqSize = 6.5;

        const pSq1 = rotPt(px - ux * sqSize, py - uy * sqSize);
        const pSq2 = rotPt(px - ux * sqSize + vx * sqSize, py - uy * sqSize + vy * sqSize);
        const pSq3 = rotPt(px + vx * sqSize, py + vy * sqSize);

        const pts = [
            rotPt(ax, ay), rotPt(bx, by), rotPt(cxPt, cyPt), rotPt(dxPt, dyPt),
            rotPt(ex, ey), rotPt(fx, fy)
        ];
        const lA = rotPt(ax - 11, ay - 8);
        const lB = rotPt(bx - 11, by + 11);
        const lC = rotPt(cxPt + 11, cyPt + 11);
        const lD = rotPt(dxPt + 11, dyPt - 8);
        const lE = rotPt(ex, ey + 13);
        const lF = rotPt(fx + 13, fy);
        const lSide = rotPt((ax + dxPt) / 2, ay - 13);
        const lBE = rotPt((bx + ex) / 2, by + 13);

        const vb = calcViewBox([...pts, pSq1, pSq2, pSq3, lA, lB, lC, lD, lE, lF, lSide, lBE], 24);

        const svgHtml = `
            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="${vb}" style="width: 100%; max-width: 280px; height: auto; display: block; margin: 0 auto;">
                    <polygon points="${pts[0].x},${pts[0].y} ${pts[1].x},${pts[1].y} ${pts[2].x},${pts[2].y} ${pts[3].x},${pts[3].y}" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                    <line x1="${pts[0].x}" y1="${pts[0].y}" x2="${pts[4].x}" y2="${pts[4].y}" stroke="#0f172a" stroke-width="1.6"/>
                    <line x1="${pts[1].x}" y1="${pts[1].y}" x2="${pts[5].x}" y2="${pts[5].y}" stroke="#0f172a" stroke-width="1.6"/>
                    <polyline points="${pSq1.x},${pSq1.y} ${pSq2.x},${pSq2.y} ${pSq3.x},${pSq3.y}" fill="none" stroke="#0f172a" stroke-width="1.2"/>
                    <text x="${lA.x}" y="${lA.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                    <text x="${lB.x}" y="${lB.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                    <text x="${lC.x}" y="${lC.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                    <text x="${lD.x}" y="${lD.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                    <text x="${lE.x}" y="${lE.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">E</text>
                    <text x="${lF.x}" y="${lF.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">F</text>
                    <text x="${lSide.x}" y="${lSide.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${c.side}</text>
                    <text x="${lBE.x}" y="${lBE.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${c.be}</text>
                </svg>
            </div>
        `;

        return {
            problem: `<div>1辺が ${c.side} の正方形 ABCD において、辺 BC 上に BE = ${c.be} となる点 E をとり、AE ⊥ BF となる点 F を辺 CD 上にとる。線分 BF の長さを求めなさい。</div>${svgHtml}`,
            answer: `BF ＝ <strong>${c.bf}</strong>`,
            explanation: `
                <strong>① 直角三角形の合同から短辺 CF の長さを求める</strong><br>
                △ABE と △BCF において、∠ABE ＝ ∠BCF ＝ 90°、AB ＝ BC である。<br>
                AE ⊥ BF より ∠BAE ＋ ∠AEB ＝ 90°、また ∠CBF ＋ ∠AEB ＝ 90° なので ∠BAE ＝ ∠CBF となる。<br>
                1組の辺とその両端の角がそれぞれ等しいので、<strong>△ABE ≡ △BCF</strong> である。<br>
                対応する辺の長さは等しいので、直角三角形 BCF の短辺は <strong>CF ＝ BE ＝ ${c.be}</strong> となる。<br><br>

                <strong>② 直角三角形 BCF で三平方の定理を使って斜辺 BF を求める</strong><br>
                BC ＝ ${c.side}、CF ＝ ${c.be}、∠BCF ＝ 90° の直角三角形 BCF において、<br>
                BF<sup>2</sup> ＝ BC<sup>2</sup> ＋ CF<sup>2</sup> ＝ ${c.side}<sup>2</sup> ＋ ${c.be}<sup>2</sup> ＝ ${c.side * c.side} ＋ ${c.be * c.be} ＝ ${c.bfSq}<br>
                BF ＞ 0 より、<strong>BF ＝ ${c.bf}</strong> となる。
            `
        };
    }
},
// カテゴリ：平面図形
"相似な図形の面積比": {
    category: "平面図形",
    level: "基礎",
    formula: `
        <div><strong>相似な図形の面積比</strong>：<strong>△ABC ∽ △ADE</strong> のとき、相似比が <strong>a：b</strong> なら面積比は <strong>a<sup>2</sup>：b<sup>2</sup></strong> になる。例えば底辺が 3 倍大きくなるなら高さも 3 倍で面積は 9 倍となる。</div>
        <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
            <svg viewBox="0 0 250 142" style="width: 100%; max-width: 250px; height: auto; display: block; margin: 0 auto;">
                <!-- 大きな三角形 ADE: A(115,18), D(42,118), E(205,118) -->
                <polygon points="115,18 42,118 205,118" fill="rgba(220, 38, 38, 0.12)" stroke="#dc2626" stroke-width="1.6" stroke-linejoin="round"/>
                <!-- 重なる小さな三角形 ABC: A(115,18), B(85.8,58), C(151,58) -->
                <polygon points="115,18 85.8,58 151,58" fill="rgba(37, 99, 235, 0.18)" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round"/>
                <!-- 平行マーク (BC // DE) -->
                <polyline points="114,55 119,58 114,61" fill="none" stroke="#2563eb" stroke-width="1.2"/>
                <polyline points="118,115 123,118 118,121" fill="none" stroke="#dc2626" stroke-width="1.2"/>
                <!-- 頂点ラベル -->
                <text x="115" y="10" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                <text x="76" y="57" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">B</text>
                <text x="161" y="57" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">C</text>
                <text x="33" y="122" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">D</text>
                <text x="214" y="122" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">E</text>
                <!-- 相似比・面積比の注釈 -->
                <text x="64" y="36" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">a</text>
                <text x="45" y="72" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">b</text>
                <text x="118" y="45" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">面積 a²</text>
                <text x="122" y="92" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">全体面積 b²</text>
            </svg>
        </div>
    `,
    selfCheck: [
        '(1) 相似比を求めるとき、AB と BD（部分どうし）の比ではなく、AB と AD（全体の長さ）の比をとれたか？',
        '(2) 相似比 a：b をそれぞれ2乗して、面積比を a²：b² と求められたか？',
        '(3) 2つの三角形が重ならない部分（台形 DBCE）の面積を求めるために、全体の面積比 b² から重なる部分の a² を引いた（b² − a²）か？'
    ],
    generateRandom: function () {
        // 更新のたびに 0〜359° の 1° 単位の整数でランダム回転
        const rotDeg = Math.floor(Math.random() * 360);
        const cx = 125;
        const cy = 80;

        const rotPt = (x, y) => {
            const rad = (rotDeg * Math.PI) / 180;
            const dx = x - cx;
            const dy = y - cy;
            return {
                x: +(cx + dx * Math.cos(rad) - dy * Math.sin(rad)).toFixed(2),
                y: +(cy + dx * Math.sin(rad) + dy * Math.cos(rad)).toFixed(2)
            };
        };

        const calcViewBox = (pts, pad = 24) => {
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
            const w = Math.max(120, Math.ceil(maxX - minX + pad * 2));
            const h = Math.max(100, Math.ceil(maxY - minY + pad * 2));
            return `${x0} ${y0} ${w} ${h}`;
        };

        // 出題バリエーション（AB と BD を与えて、AD = AB + BD から相似比 a : b を作る）
        const scenarios = [
            { ab: 2, bd: 1, a: 2, b: 3, areaABC: 12, areaADE: 27, areaDiff: 15 },
            { ab: 3, bd: 2, a: 3, b: 5, areaABC: 18, areaADE: 50, areaDiff: 32 },
            { ab: 4, bd: 2, a: 2, b: 3, areaABC: 16, areaADE: 36, areaDiff: 20 },
            { ab: 2, bd: 2, a: 1, b: 2, areaABC: 9,  areaADE: 36, areaDiff: 27 },
            { ab: 6, bd: 2, a: 3, b: 4, areaABC: 27, areaADE: 48, areaDiff: 21 },
            { ab: 4, bd: 6, a: 2, b: 5, areaABC: 12, areaADE: 75, areaDiff: 63 }
        ];
        const sc = scenarios[Math.floor(Math.random() * scenarios.length)];
        const ad = sc.ab + sc.bd;
        const ratio = sc.a / sc.b;

        // 基準三角形座標（ADE が外側、ABC が内側に重なる）
        const ax = 118, ay = 26;
        const dxPt = 48, dyPt = 132;
        const exPt = 204, eyPt = 132;
        const bx = ax + (dxPt - ax) * ratio;
        const by = ay + (dyPt - ay) * ratio;
        const cxPt = ax + (exPt - ax) * ratio;
        const cyPt = ay + (eyPt - ay) * ratio;

        const pA = rotPt(ax, ay);
        const pB = rotPt(bx, by);
        const pC = rotPt(cxPt, cyPt);
        const pD = rotPt(dxPt, dyPt);
        const pE = rotPt(exPt, eyPt);

        // 平行記号（BC と DE の中点付近）
        const bcMidX = (bx + cxPt) / 2, bcMidY = (by + cyPt) / 2;
        const deMidX = (dxPt + exPt) / 2, deMidY = (dyPt + eyPt) / 2;
        const parBC1 = rotPt(bcMidX - 3, bcMidY - 3);
        const parBC2 = rotPt(bcMidX + 2, bcMidY);
        const parBC3 = rotPt(bcMidX - 3, bcMidY + 3);
        const parDE1 = rotPt(deMidX - 3, deMidY - 3);
        const parDE2 = rotPt(deMidX + 2, deMidY);
        const parDE3 = rotPt(deMidX - 3, deMidY + 3);

        // 頂点ラベル・辺の長さラベル
        const lA = rotPt(ax, ay - 12);
        const lB = rotPt(bx - 13, by - 2);
        const lC = rotPt(cxPt + 13, cyPt - 2);
        const lD = rotPt(dxPt - 12, dyPt + 8);
        const lE = rotPt(exPt + 12, eyPt + 8);
        const lAB = rotPt((ax + bx) / 2 - 14, (ay + by) / 2 - 3);
        const lBD = rotPt((bx + dxPt) / 2 - 14, (by + dyPt) / 2 + 2);

        const vb = calcViewBox([pA, pB, pC, pD, pE, lA, lB, lC, lD, lE, lAB, lBD], 24);

        const svgHtml = `
            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="${vb}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                    <polygon points="${pA.x},${pA.y} ${pD.x},${pD.y} ${pE.x},${pE.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                    <line x1="${pB.x}" y1="${pB.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="1.8"/>
                    <polyline points="${parBC1.x},${parBC1.y} ${parBC2.x},${parBC2.y} ${parBC3.x},${parBC3.y}" fill="none" stroke="#0f172a" stroke-width="1.2"/>
                    <polyline points="${parDE1.x},${parDE1.y} ${parDE2.x},${parDE2.y} ${parDE3.x},${parDE3.y}" fill="none" stroke="#0f172a" stroke-width="1.2"/>
                    <text x="${lA.x}" y="${lA.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                    <text x="${lB.x}" y="${lB.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                    <text x="${lC.x}" y="${lC.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                    <text x="${lD.x}" y="${lD.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                    <text x="${lE.x}" y="${lE.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">E</text>
                    <text x="${lAB.x}" y="${lAB.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${sc.ab}cm</text>
                    <text x="${lBD.x}" y="${lBD.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${sc.bd}cm</text>
                </svg>
            </div>
        `;

        return {
            problem: `
                <div>
                    下の図のように、△ADE の辺 AD、AE 上にそれぞれ点 B、C をとり、BC // DE とする。AB = ${sc.ab}cm、BD = ${sc.bd}cm であるとき、次の問いに答えなさい。<br>
                    (1) △ABC と △ADE の相似比を求めなさい。<br>
                    (2) △ABC と △ADE の面積比を求めなさい。<br>
                    (3) △ABC の面積が ${sc.areaABC}cm<sup>2</sup> のとき、2つの三角形が重ならない部分（四角形 DBCE）の面積を求めなさい。
                </div>
                ${svgHtml}
            `,
            answer: `
                (1) <strong>${sc.a} ： ${sc.b}</strong><br>
                (2) <strong>${sc.a * sc.a} ： ${sc.b * sc.b}</strong><br>
                (3) <strong>${sc.areaDiff}cm<sup>2</sup></strong>
            `,
            explanation: `
                <strong>(1) 対応する辺の長さから相似比を求める</strong><br>
                BC // DE より、同位角が等しいので △ABC ∽ △ADE である。<br>
                AD ＝ AB ＋ BD ＝ ${sc.ab} ＋ ${sc.bd} ＝ ${ad}cm なので、<br>
                相似比は AB ： AD ＝ ${sc.ab} ： ${ad} ＝ <strong>${sc.a} ： ${sc.b}</strong> となる。<br><br>

                <strong>(2) 相似比を 2 乗して面積比を求める</strong><br>
                相似な図形の面積比は相似比の 2 乗に等しいので、<br>
                △ABC ： △ADE ＝ ${sc.a}<sup>2</sup> ： ${sc.b}<sup>2</sup> ＝ <strong>${sc.a * sc.a} ： ${sc.b * sc.b}</strong> である。<br><br>

                <strong>(3) 面積比の差から重ならない部分の面積を求める</strong><br>
                (2)より、△ABC の面積を ${sc.a * sc.a} とすると、△ADE 全体の面積は ${sc.b * sc.b} にあたる。<br>
                よって、重ならない部分（四角形 DBCE）の面積の比は ${sc.b * sc.b} − ${sc.a * sc.a} ＝ <strong>${sc.b * sc.b - sc.a * sc.a}</strong> となる。<br>
                △ABC ： 四角形 DBCE ＝ ${sc.a * sc.a} ： ${sc.b * sc.b - sc.a * sc.a} ＝ ${sc.areaABC} ： x より、<br>
                x ＝ ${sc.areaABC} × ${sc.b * sc.b - sc.a * sc.a} ÷ ${sc.a * sc.a} ＝ <strong>${sc.areaDiff}cm<sup>2</sup></strong>
            `
        };
    }
},
// カテゴリ：平面図形
"高さが等しい面積比": {
    category: "平面図形",
    level: "基礎",
    formula: `
        <div><strong>高さが等しい面積比</strong>：平行線に挟まれたり、隣り合う三角形同士や四角形同士は<strong>高さが等しい</strong>。なので面積比は<strong>底辺</strong>または<strong>上底＋下底</strong>で比べることができる。</div>
        <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(185px, 1fr)); gap: 8px;">
            <!-- ① 隣り合う三角形（高さ共通・底辺比 a : b） -->
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px; text-align: center;">
                <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 2px;">隣り合う三角形（底辺比 a：b）</div>
                <svg viewBox="0 0 215 120" style="width: 100%; max-width: 215px; height: auto; display: block; margin: 0 auto;">
                    <polygon points="95,20 35,95 125,95" fill="rgba(37, 99, 235, 0.16)" stroke="#2563eb" stroke-width="1.6" stroke-linejoin="round"/>
                    <polygon points="95,20 125,95 190,95" fill="rgba(220, 38, 38, 0.15)" stroke="#dc2626" stroke-width="1.6" stroke-linejoin="round"/>
                    <line x1="95" y1="20" x2="95" y2="95" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
                    <polyline points="95,89 101,89 101,95" fill="none" stroke="#64748b" stroke-width="1.1"/>
                    <text x="80" y="106" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">a</text>
                    <text x="157" y="106" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">b</text>
                    <text x="80" y="68" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">面積 a</text>
                    <text x="136" y="68" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">面積 b</text>
                </svg>
            </div>

            <!-- ② 平行線に挟まれた図形（高さ一定） -->
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px; text-align: center;">
                <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 2px;">平行線に挟まれた図形（高さ一定）</div>
                <svg viewBox="0 0 215 120" style="width: 100%; max-width: 215px; height: auto; display: block; margin: 0 auto;">
                    <line x1="18" y1="26" x2="198" y2="26" stroke="#0f172a" stroke-width="1.6"/>
                    <line x1="18" y1="94" x2="198" y2="94" stroke="#0f172a" stroke-width="1.6"/>
                    <polygon points="48,26 102,26 36,94" fill="rgba(37, 99, 235, 0.16)" stroke="#2563eb" stroke-width="1.6" stroke-linejoin="round"/>
                    <polygon points="118,26 176,26 184,94 86,94" fill="rgba(220, 38, 38, 0.14)" stroke="#dc2626" stroke-width="1.6" stroke-linejoin="round"/>
                    <line x1="68" y1="26" x2="68" y2="94" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
                    <text x="75" y="16" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">底辺 a</text>
                    <text x="147" y="16" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">上底</text>
                    <text x="135" y="106" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">下底</text>
                    <text x="80" y="60" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#64748b">高さ共通</text>
                </svg>
            </div>
        </div>
    `,
    selfCheck: [
        '2つの三角形や四角形の「高さ」が等しいかどうかを、頂点の共有や平行線から確かめられたか？',
        '高さが等しい三角形の面積比は「底辺の比」そのものになることを使えたか？',
        '全体の面積が分かっているとき、「求めたい部分の底辺 ÷ 全体の底辺」の割合を掛けて内側の三角形の面積を求められたか？'
    ],
    generateRandom: function () {
        // 更新のたびに 0〜359° の 1° 単位の整数でランダム回転
        const rotDeg = Math.floor(Math.random() * 360);
        const cx = 125;
        const cy = 85;

        const rotPt = (x, y) => {
            const rad = (rotDeg * Math.PI) / 180;
            const dx = x - cx;
            const dy = y - cy;
            return {
                x: +(cx + dx * Math.cos(rad) - dy * Math.sin(rad)).toFixed(2),
                y: +(cy + dx * Math.sin(rad) + dy * Math.cos(rad)).toFixed(2)
            };
        };

        const calcViewBox = (pts, pad = 24) => {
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
            const w = Math.max(120, Math.ceil(maxX - minX + pad * 2));
            const h = Math.max(100, Math.ceil(maxY - minY + pad * 2));
            return `${x0} ${y0} ${w} ${h}`;
        };

        const fracHtml = (num, den) =>
            `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

        const scenarios = [
            { bd: 3, dc: 5, areaABC: 32, areaABD: 12, areaADC: 20 },
            { bd: 2, dc: 4, areaABC: 30, areaABD: 10, areaADC: 20 },
            { bd: 4, dc: 6, areaABC: 40, areaABD: 16, areaADC: 24 },
            { bd: 3, dc: 2, areaABC: 30, areaABD: 18, areaADC: 12 },
            { bd: 5, dc: 3, areaABC: 40, areaABD: 25, areaADC: 15 },
            { bd: 2, dc: 5, areaABC: 35, areaABD: 10, areaADC: 25 }
        ];
        const sc = scenarios[Math.floor(Math.random() * scenarios.length)];

        // △ABD と △ADC のどちらを求めるかをランダム決定
        const askLeft = Math.random() < 0.5;
        const targetTri = askLeft ? "△ABD" : "△ADC";
        const targetSegName = askLeft ? "BD" : "DC";
        const targetSegLen = askLeft ? sc.bd : sc.dc;
        const targetArea = askLeft ? sc.areaABD : sc.areaADC;
        const totalBase = sc.bd + sc.dc;

        // 基準三角形 ABC（底辺 BC 上に点 D、頂点 A から高さ共通）
        const ax = 112, ay = 32;
        const bx = 52, by = 126;
        const cxPt = 196, cyPt = 126;
        const dxPt = bx + ((cxPt - bx) * sc.bd) / totalBase;
        const dyPt = by;

        const pA = rotPt(ax, ay);
        const pB = rotPt(bx, by);
        const pC = rotPt(cxPt, cyPt);
        const pD = rotPt(dxPt, dyPt);

        const lA = rotPt(ax, ay - 13);
        const lB = rotPt(bx - 12, by + 11);
        const lC = rotPt(cxPt + 12, cyPt + 11);
        const lD = rotPt(dxPt, dyPt + 13);
        const lBD = rotPt((bx + dxPt) / 2, by + 13);
        const lDC = rotPt((dxPt + cxPt) / 2, dyPt + 13);

        const vb = calcViewBox([pA, pB, pC, pD, lA, lB, lC, lD, lBD, lDC], 24);

        const svgHtml = `
            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="${vb}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                    <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                    <line x1="${pA.x}" y1="${pA.y}" x2="${pD.x}" y2="${pD.y}" stroke="#0f172a" stroke-width="1.6"/>
                    <text x="${lA.x}" y="${lA.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                    <text x="${lB.x}" y="${lB.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                    <text x="${lC.x}" y="${lC.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                    <text x="${lD.x}" y="${lD.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                    <text x="${lBD.x}" y="${lBD.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${sc.bd}cm</text>
                    <text x="${lDC.x}" y="${lDC.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${sc.dc}cm</text>
                </svg>
            </div>
        `;

        return {
            problem: `
                <div>
                    下の図のように、△ABC の辺 BC 上に点 D をとり、BD = ${sc.bd}cm、DC = ${sc.dc}cm とする。△ABC 全体の面積が ${sc.areaABC}cm<sup>2</sup> のとき、${targetTri} の面積を求めなさい。
                </div>
                ${svgHtml}
            `,
            answer: `<strong>${targetArea}cm<sup>2</sup></strong>`,
            explanation: `
                <strong>① 高さが等しいことを確認する</strong><br>
                △ABD と △ADC は頂点 A を共有しており、底辺 BD、DC は一直線 BC 上にあるため、<strong>高さが等しい</strong>。<br><br>
                <strong>② 底辺の長さの比から面積の割合を求める</strong><br>
                高さが等しい三角形の面積比は底辺の比と等しいので、<br>
                △ABD ： △ADC ＝ BD ： DC ＝ ${sc.bd} ： ${sc.dc} となる。<br>
                底辺 BC 全体の長さは ${sc.bd} ＋ ${sc.dc} ＝ ${totalBase}cm なので、${targetTri} の面積は △ABC 全体の ${fracHtml(targetSegName, "BC")} ＝ ${fracHtml(targetSegLen, totalBase)} にあたる。<br><br>
                <strong>③ ${targetTri} の面積を計算する</strong><br>
                ${targetTri} ＝ ${sc.areaABC} × ${fracHtml(targetSegLen, totalBase)} ＝ <strong>${targetArea}cm<sup>2</sup></strong> である。
            `
        };
    }
},
// カテゴリ：平面図形
"底辺の等しい三角形の面積比": {
    category: "平面図形",
    level: "基礎",
    formula: `
        <div><strong>底辺の等しい三角形の面積比</strong>：2つの三角形で<strong>底辺が等しい</strong>（または底辺を共有する）とき、面積比は<strong>高さの比</strong>と等しくなる。高さが <strong>a：b</strong> なら面積比も <strong>a：b</strong> である。</div>
        <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 8px;">
            <!-- ① でっぱり型（△ABCと△DBCを濃く、チョウチョ型の相似は緑で強調） -->
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px; text-align: center;">
                <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 2px;">でっぱり型（△ABC と △DBC）</div>
                <svg viewBox="0 0 250 146" style="width: 100%; max-width: 250px; height: auto; display: block; margin: 0 auto;">
                    <polygon points="156,18 44,76 206,76" fill="rgba(37, 99, 235, 0.24)" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round"/>
                    <polygon points="100,113.2 44,76 206,76" fill="rgba(220, 38, 38, 0.24)" stroke="#dc2626" stroke-width="1.8" stroke-linejoin="round"/>
                    <line x1="44" y1="76" x2="206" y2="76" stroke="#0f172a" stroke-width="2.2"/>
                    <polygon points="156,18 156,76 122,76" fill="rgba(22, 163, 74, 0.22)" stroke="#16a34a" stroke-width="1.6" stroke-linejoin="round"/>
                    <polygon points="100,113.2 100,76 122,76" fill="rgba(22, 163, 74, 0.22)" stroke="#16a34a" stroke-width="1.6" stroke-linejoin="round"/>
                    <line x1="156" y1="18" x2="100" y2="113.2" stroke="#15803d" stroke-width="1.6"/>
                    <polyline points="150,76 150,70 156,70" fill="none" stroke="#16a34a" stroke-width="1.1"/>
                    <polyline points="100,82 106,82 106,76" fill="none" stroke="#16a34a" stroke-width="1.1"/>
                    <text x="163" y="13" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">A</text>
                    <text x="95" y="124" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">D</text>
                    <text x="35" y="76" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                    <text x="215" y="76" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                    <text x="131" y="66" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#15803d">P</text>
                    <text x="174" y="88" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">共通底辺 BC</text>
                </svg>
                <div style="margin-top: 4px; font-size: 11px; font-weight: bold; color: #0f172a;">△ABC：△DBC＝AP：DP</div>
            </div>

            <!-- ② へっこみ上下型（△ABCと△DBCを濃く、ピラミッド型の相似は緑で強調） -->
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px; text-align: center;">
                <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 2px;">へっこみ上下型（△ABC と △DBC）</div>
                <svg viewBox="0 0 250 146" style="width: 100%; max-width: 250px; height: auto; display: block; margin: 0 auto;">
                    <polygon points="156,16 44,116 206,116" fill="rgba(37, 99, 235, 0.22)" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round"/>
                    <polygon points="127,65.5 44,116 206,116" fill="rgba(220, 38, 38, 0.24)" stroke="#dc2626" stroke-width="1.8" stroke-linejoin="round"/>
                    <line x1="44" y1="116" x2="206" y2="116" stroke="#0f172a" stroke-width="2.2"/>
                    <polygon points="156,16 156,116 102,116" fill="none" stroke="#16a34a" stroke-width="1.7" stroke-linejoin="round"/>
                    <polygon points="127,65.5 127,116 102,116" fill="rgba(22, 163, 74, 0.22)" stroke="#16a34a" stroke-width="1.7" stroke-linejoin="round"/>
                    <line x1="156" y1="16" x2="102" y2="116" stroke="#15803d" stroke-width="1.7"/>
                    <polyline points="150,116 150,110 156,110" fill="none" stroke="#16a34a" stroke-width="1.1"/>
                    <polyline points="121,116 121,110 127,110" fill="none" stroke="#16a34a" stroke-width="1.1"/>
                    <text x="163" y="12" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">A</text>
                    <text x="118" y="61" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">D</text>
                    <text x="35" y="116" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                    <text x="215" y="116" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                    <text x="95" y="126" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#15803d">P</text>
                    <text x="172" y="127" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">共通底辺 BC</text>
                </svg>
                <div style="margin-top: 4px; font-size: 11px; font-weight: bold; color: #0f172a;">△ABC：△DBC＝AP：DP</div>
            </div>

            <!-- ③ へっこみ左右型（A(158,18), B(58,116), C(204,116), D(140.72,49.36), P(104,116), H_B(93.29,135.44), H_C(127.29,73.73)） -->
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px; text-align: center;">
                <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 2px;">へっこみ左右型（△ABD と △ACD）</div>
                <svg viewBox="0 0 250 158" style="width: 100%; max-width: 250px; height: auto; display: block; margin: 0 auto;">
                    <polygon points="158,18 58,116 140.72,49.36" fill="rgba(37, 99, 235, 0.24)" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round"/>
                    <polygon points="158,18 204,116 140.72,49.36" fill="rgba(220, 38, 38, 0.24)" stroke="#dc2626" stroke-width="1.8" stroke-linejoin="round"/>
                    <line x1="58" y1="116" x2="204" y2="116" stroke="#0f172a" stroke-width="2"/>
                    <line x1="58" y1="116" x2="140.72" y2="49.36" stroke="#94a3b8" stroke-width="1.1"/>
                    <line x1="204" y1="116" x2="140.72" y2="49.36" stroke="#94a3b8" stroke-width="1.1"/>
                    <line x1="158" y1="18" x2="93.29" y2="135.44" stroke="#15803d" stroke-width="1.6" stroke-dasharray="3.5,2.5"/>
                    <polygon points="58,116 93.29,135.44 104,116" fill="rgba(22, 163, 74, 0.22)" stroke="#16a34a" stroke-width="1.6" stroke-linejoin="round"/>
                    <polygon points="204,116 127.29,73.73 104,116" fill="rgba(22, 163, 74, 0.22)" stroke="#16a34a" stroke-width="1.6" stroke-linejoin="round"/>
                    <line x1="58" y1="116" x2="93.29" y2="135.44" stroke="#16a34a" stroke-width="1.6"/>
                    <line x1="204" y1="116" x2="127.29" y2="73.73" stroke="#16a34a" stroke-width="1.6"/>
                    <polyline points="89.35,133.27 91.52,129.33 95.46,131.50" fill="none" stroke="#16a34a" stroke-width="1.1"/>
                    <polyline points="131.23,75.90 133.40,71.96 129.46,69.79" fill="none" stroke="#16a34a" stroke-width="1.1"/>
                    <text x="165" y="13" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                    <text x="150" y="47" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                    <text x="48" y="116" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">B</text>
                    <text x="214" y="116" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">C</text>
                    <text x="109" y="124" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#15803d">P</text>
                    <text x="86" y="64" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">△ABD</text>
                    <text x="174" y="64" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">△ACD</text>
                </svg>
                <div style="margin-top: 4px; font-size: 11px; font-weight: bold; color: #0f172a;">△ABD：△ACD＝BP：CP</div>
            </div>
        </div>
    `,
    selfCheck: [
        '2つの三角形の「底辺」が等しい（または共有している）ことを確かめられたか？',
        '底辺が等しいとき、面積比は「高さの比」と一致することを使えたか？',
        '与えられた面積や比から、面積の計算だけでなく「面積比 → 高さ比 → 線分比」の逆向きでも正しく求められたか？'
    ],
    generateRandom: function () {
        // 更新のたびに 0〜359° の 1° 単位の整数でランダム回転
        const rotDeg = Math.floor(Math.random() * 360);
        const cx = 125;
        const cy = 85;

        const rotPt = (x, y) => {
            const rad = (rotDeg * Math.PI) / 180;
            const dx = x - cx;
            const dy = y - cy;
            return {
                x: +(cx + dx * Math.cos(rad) - dy * Math.sin(rad)).toFixed(2),
                y: +(cy + dx * Math.sin(rad) + dy * Math.cos(rad)).toFixed(2)
            };
        };

        const calcViewBox = (pts, pad = 24) => {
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
            const w = Math.max(120, Math.ceil(maxX - minX + pad * 2));
            const h = Math.max(100, Math.ceil(maxY - minY + pad * 2));
            return `${x0} ${y0} ${w} ${h}`;
        };

        const patterns = ["deppari", "hekkomi_ud", "hekkomi_lr"];
        const pat = patterns[Math.floor(Math.random() * patterns.length)];
        // 順方向（比・長さ → 面積）と逆方向（面積 → 面積比 → 線分比）をランダム選択
        const isInverse = Math.random() < 0.5;

        // ① でっぱり型：△ABC と △DBC が底辺 BC を共有、線分 AD と BC の交点 P
        if (pat === "deppari") {
            const list = [
                { a: 6, b: 2, ratioA: 3, ratioB: 1, areaABC: 24, areaDBC: 8 },
                { a: 5, b: 3, ratioA: 5, ratioB: 3, areaABC: 20, areaDBC: 12 },
                { a: 4, b: 2, ratioA: 2, ratioB: 1, areaABC: 18, areaDBC: 9 },
                { a: 7, b: 3, ratioA: 7, ratioB: 3, areaABC: 28, areaDBC: 12 }
            ];
            const sc = list[Math.floor(Math.random() * list.length)];

            const bx = 48, by = 78;
            const cxPt = 202, cyPt = 78;
            const px = 124, py = 78;
            const ax = 156, ay = 22;
            const t = sc.b / sc.a;
            const dxPt = px + (px - ax) * t;
            const dyPt = py + (py - ay) * t;

            const pts = [
                rotPt(ax, ay), rotPt(bx, by), rotPt(cxPt, cyPt), rotPt(dxPt, dyPt), rotPt(px, py),
                rotPt(ax + 10, ay - 6), rotPt(bx - 11, by), rotPt(cxPt + 11, cyPt),
                rotPt(dxPt - 8, dyPt + 10), rotPt(px + 8, py - 9)
            ];
            const [pA, pB, pC, pD, pP, lA, lB, lC, lD, lP] = pts;
            const vb = calcViewBox(pts, 24);

            const svgHtml = `
                <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="${vb}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                        <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <polygon points="${pD.x},${pD.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <line x1="${pB.x}" y1="${pB.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="2.2"/>
                        <line x1="${pA.x}" y1="${pA.y}" x2="${pD.x}" y2="${pD.y}" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="3.5,2.5"/>
                        <text x="${lA.x}" y="${lA.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="${lB.x}" y="${lB.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="${lC.x}" y="${lC.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <text x="${lD.x}" y="${lD.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                        <text x="${lP.x}" y="${lP.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">P</text>
                    </svg>
                </div>
            `;

            if (isInverse) {
                return {
                    problem: `
                        <div>
                            下の図のように、底辺 BC を共有する △ABC と △DBC があり、線分 AD と辺 BC の交点を P とする。△ABC の面積が ${sc.areaABC}cm<sup>2</sup>、△DBC の面積が ${sc.areaDBC}cm<sup>2</sup> のとき、線分の比 AP ： DP を最も簡単な整数の比で表しなさい。
                        </div>
                        ${svgHtml}
                    `,
                    answer: `<strong>${sc.ratioA} ： ${sc.ratioB}</strong>`,
                    explanation: `
                        <strong>① 2つの三角形の面積比を求める</strong><br>
                        △ABC ＝ ${sc.areaABC}cm<sup>2</sup>、△DBC ＝ ${sc.areaDBC}cm<sup>2</sup> なので、<br>
                        △ABC ： △DBC ＝ ${sc.areaABC} ： ${sc.areaDBC} ＝ <strong>${sc.ratioA} ： ${sc.ratioB}</strong> である。<br><br>
                        <strong>② 面積比から高さの比を求める</strong><br>
                        △ABC と △DBC は<strong>底辺 BC が共通</strong>なので、面積比は高さの比と等しい。<br>
                        よって、高さの比も <strong>${sc.ratioA} ： ${sc.ratioB}</strong> となる。<br><br>
                        <strong>③ 高さの比から線分比 AP ： DP を求める</strong><br>
                        A、P、D を頂点とするチョウチョ型の相似から、高さの比は線分の比 AP ： DP と等しい。<br>
                        したがって、AP ： DP ＝ <strong>${sc.ratioA} ： ${sc.ratioB}</strong> である。
                    `
                };
            }

            const askDBC = Math.random() < 0.65;
            const givenTri = askDBC ? "△ABC" : "△DBC";
            const givenArea = askDBC ? sc.areaABC : sc.areaDBC;
            const targetTri = askDBC ? "△DBC" : "△ABC";
            const targetArea = askDBC ? sc.areaDBC : sc.areaABC;

            return {
                problem: `
                    <div>
                        下の図のように、底辺 BC を共有する △ABC と △DBC があり、線分 AD と辺 BC の交点を P とすると、AP = ${sc.a}cm、DP = ${sc.b}cm となった。${givenTri} の面積が ${givenArea}cm<sup>2</sup> のとき、${targetTri} の面積を求めなさい。
                    </div>
                    ${svgHtml}
                `,
                answer: `<strong>${targetArea}cm<sup>2</sup></strong>`,
                explanation: `
                    <strong>① 底辺が等しいことを確認する</strong><br>
                    △ABC と △DBC はどちらも<strong>底辺 BC が共通</strong>である。<br><br>
                    <strong>② 高さの比（＝面積比）を求める</strong><br>
                    △ABC と △DBC の高さの比は、A、P、D を頂点とするチョウチョ型の相似から AP ： DP ＝ ${sc.a} ： ${sc.b} となる。<br>
                    底辺が等しい三角形の面積比は高さの比と等しいので、<br>
                    △ABC ： △DBC ＝ AP ： DP ＝ ${sc.a} ： ${sc.b} である。<br><br>
                    <strong>③ ${targetTri} の面積を計算する</strong><br>
                    ${givenTri} ＝ ${givenArea}cm<sup>2</sup> より、${targetTri} の面積は <strong>${targetArea}cm<sup>2</sup></strong> である。
                `
            };
        }

        // ② へっこみ上下型：△ABC 内部に点 D、AD を延長して BC 上の P へ
        if (pat === "hekkomi_ud") {
            const list = [
                { a: 6, b: 2, ratioA: 3, ratioB: 1, areaABC: 24, areaDBC: 8 },
                { a: 8, b: 2, ratioA: 4, ratioB: 1, areaABC: 32, areaDBC: 8 },
                { a: 6, b: 3, ratioA: 2, ratioB: 1, areaABC: 18, areaDBC: 9 },
                { a: 9, b: 3, ratioA: 3, ratioB: 1, areaABC: 27, areaDBC: 9 }
            ];
            const sc = list[Math.floor(Math.random() * list.length)];

            const bx = 48, by = 116;
            const cxPt = 202, cyPt = 116;
            const ax = 156, ay = 20;
            const px = 104, py = 116;
            const ratioDP = sc.b / sc.a;
            const dxPt = px + (ax - px) * ratioDP;
            const dyPt = py + (ay - py) * ratioDP;

            const pts = [
                rotPt(ax, ay), rotPt(bx, by), rotPt(cxPt, cyPt), rotPt(dxPt, dyPt), rotPt(px, py),
                rotPt(ax + 10, ay - 6), rotPt(bx - 11, by), rotPt(cxPt + 11, cyPt),
                rotPt(dxPt + 11, dyPt - 4), rotPt(px - 6, py + 11)
            ];
            const [pA, pB, pC, pD, pP, lA, lB, lC, lD, lP] = pts;
            const vb = calcViewBox(pts, 24);

            const svgHtml = `
                <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                    <svg viewBox="${vb}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                        <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <polygon points="${pD.x},${pD.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <line x1="${pB.x}" y1="${pB.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="2.2"/>
                        <line x1="${pA.x}" y1="${pA.y}" x2="${pP.x}" y2="${pP.y}" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="3.5,2.5"/>
                        <text x="${lA.x}" y="${lA.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="${lB.x}" y="${lB.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="${lC.x}" y="${lC.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <text x="${lD.x}" y="${lD.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                        <text x="${lP.x}" y="${lP.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">P</text>
                    </svg>
                </div>
            `;

            if (isInverse) {
                return {
                    problem: `
                        <div>
                            下の図のように、△ABC の内部に点 D をとり、AD を延長して辺 BC と交わる点を P とする。△ABC の面積が ${sc.areaABC}cm<sup>2</sup>、△DBC の面積が ${sc.areaDBC}cm<sup>2</sup> のとき、線分の比 AP ： DP を最も簡単な整数の比で表しなさい。
                        </div>
                        ${svgHtml}
                    `,
                    answer: `<strong>${sc.ratioA} ： ${sc.ratioB}</strong>`,
                    explanation: `
                        <strong>① 2つの三角形の面積比を求める</strong><br>
                        △ABC ＝ ${sc.areaABC}cm<sup>2</sup>、△DBC ＝ ${sc.areaDBC}cm<sup>2</sup> なので、<br>
                        △ABC ： △DBC ＝ ${sc.areaABC} ： ${sc.areaDBC} ＝ <strong>${sc.ratioA} ： ${sc.ratioB}</strong> である。<br><br>
                        <strong>② 面積比から高さの比を求める</strong><br>
                        △ABC と △DBC は<strong>底辺 BC が共通</strong>なので、面積比は高さの比と等しい。<br>
                        よって、高さの比も <strong>${sc.ratioA} ： ${sc.ratioB}</strong> となる。<br><br>
                        <strong>③ 高さの比から線分比 AP ： DP を求める</strong><br>
                        A、P、D を含むピラミッド型の相似から、高さの比は線分の比 AP ： DP と等しい。<br>
                        したがって、AP ： DP ＝ <strong>${sc.ratioA} ： ${sc.ratioB}</strong> である。
                    `
                };
            }

            const askDBC = Math.random() < 0.65;
            const givenTri = askDBC ? "△ABC" : "△DBC";
            const givenArea = askDBC ? sc.areaABC : sc.areaDBC;
            const targetTri = askDBC ? "△DBC" : "△ABC";
            const targetArea = askDBC ? sc.areaDBC : sc.areaABC;

            return {
                problem: `
                    <div>
                        下の図のように、△ABC の内部に点 D をとり、AD を延長して辺 BC と交わる点を P とすると、AP = ${sc.a}cm、DP = ${sc.b}cm となった。${givenTri} の面積が ${givenArea}cm<sup>2</sup> のとき、${targetTri} の面積を求めなさい。
                    </div>
                    ${svgHtml}
                `,
                answer: `<strong>${targetArea}cm<sup>2</sup></strong>`,
                explanation: `
                    <strong>① 底辺が等しいことを確認する</strong><br>
                    △ABC と △DBC はどちらも<strong>底辺 BC が共通</strong>である。<br><br>
                    <strong>② 高さの比（＝面積比）を求める</strong><br>
                    △ABC と △DBC の高さの比は、A、P、D を含むピラミッド型の相似から AP ： DP ＝ ${sc.a} ： ${sc.b} となる。<br>
                    底辺が等しい三角形の面積比は高さの比と等しいので、<br>
                    △ABC ： △DBC ＝ AP ： DP ＝ ${sc.a} ： ${sc.b} である。<br><br>
                    <strong>③ ${targetTri} の面積を計算する</strong><br>
                    ${givenTri} ＝ ${givenArea}cm<sup>2</sup> より、${targetTri} の面積は <strong>${targetArea}cm<sup>2</sup></strong> である。
                `
            };
        }

        // ③ へっこみ左右型：へっこみ上下型と同じ図形で、△ABD と △ACD を比較
        const list = [
            { bp: 3, cp: 5, ratioB: 3, ratioC: 5, areaABD: 15, areaACD: 25 },
            { bp: 2, cp: 4, ratioB: 1, ratioC: 2, areaABD: 10, areaACD: 20 },
            { bp: 4, cp: 6, ratioB: 2, ratioC: 3, areaABD: 16, areaACD: 24 },
            { bp: 5, cp: 3, ratioB: 5, ratioC: 3, areaABD: 25, areaACD: 15 }
        ];
        const sc = list[Math.floor(Math.random() * list.length)];

        const bx = 58, by = 116;
        const cxPt = 204, cyPt = 116;
        const px = 104, py = 116;
        const ax = 158, ay = 18;
        const dxPt = 140.72, dyPt = 49.36;

        const pts = [
            rotPt(ax, ay), rotPt(bx, by), rotPt(cxPt, cyPt), rotPt(dxPt, dyPt), rotPt(px, py),
            rotPt(ax + 10, ay - 6), rotPt(bx - 11, by), rotPt(cxPt + 11, cyPt),
            rotPt(dxPt + 11, dyPt - 3), rotPt(px + 6, py + 11)
        ];
        const [pA, pB, pC, pD, pP, lA, lB, lC, lD, lP] = pts;
        const vb = calcViewBox(pts, 24);

        const svgHtml = `
            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                <svg viewBox="${vb}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                    <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                    <line x1="${pB.x}" y1="${pB.y}" x2="${pD.x}" y2="${pD.y}" stroke="#0f172a" stroke-width="1.6"/>
                    <line x1="${pC.x}" y1="${pC.y}" x2="${pD.x}" y2="${pD.y}" stroke="#0f172a" stroke-width="1.6"/>
                    <line x1="${pA.x}" y1="${pA.y}" x2="${pP.x}" y2="${pP.y}" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="3.5,2.5"/>
                    <text x="${lA.x}" y="${lA.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                    <text x="${lB.x}" y="${lB.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                    <text x="${lC.x}" y="${lC.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                    <text x="${lD.x}" y="${lD.y}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                    <text x="${lP.x}" y="${lP.y}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">P</text>
                </svg>
            </div>
        `;

        if (isInverse) {
            return {
                problem: `
                    <div>
                        下の図のように、△ABC の内部に点 D をとり、AD を延長して辺 BC と交わる点を P とする。△ABD の面積が ${sc.areaABD}cm<sup>2</sup>、△ACD の面積が ${sc.areaACD}cm<sup>2</sup> のとき、線分の比 BP ： CP を最も簡単な整数の比で表しなさい。
                    </div>
                    ${svgHtml}
                `,
                answer: `<strong>${sc.ratioB} ： ${sc.ratioC}</strong>`,
                explanation: `
                    <strong>① 2つの三角形の面積比を求める</strong><br>
                    △ABD ＝ ${sc.areaABD}cm<sup>2</sup>、△ACD ＝ ${sc.areaACD}cm<sup>2</sup> なので、<br>
                    △ABD ： △ACD ＝ ${sc.areaABD} ： ${sc.areaACD} ＝ <strong>${sc.ratioB} ： ${sc.ratioC}</strong> である。<br><br>
                    <strong>② 面積比から高さの比を求める</strong><br>
                    △ABD と △ACD は<strong>底辺 AD が共通</strong>なので、面積比は高さの比と等しい。<br>
                    よって、B、C から直線 AP に下ろした垂線の長さの比も <strong>${sc.ratioB} ： ${sc.ratioC}</strong> となる。<br><br>
                    <strong>③ 高さの比から線分比 BP ： CP を求める</strong><br>
                    2本の垂線と直線 AP で作られるチョウチョ型の相似から、高さの比は線分の比 BP ： CP と等しい。<br>
                    したがって、BP ： CP ＝ <strong>${sc.ratioB} ： ${sc.ratioC}</strong> である。
                `
            };
        }

        const askACD = Math.random() < 0.5;
        const givenTri = askACD ? "△ABD" : "△ACD";
        const givenArea = askACD ? sc.areaABD : sc.areaACD;
        const targetTri = askACD ? "△ACD" : "△ABD";
        const targetArea = askACD ? sc.areaACD : sc.areaABD;

        return {
            problem: `
                <div>
                    下の図のように、△ABC の内部に点 D をとり、AD を延長して辺 BC と交わる点を P とすると、BP = ${sc.bp}cm、CP = ${sc.cp}cm となった。${givenTri} の面積が ${givenArea}cm<sup>2</sup> のとき、${targetTri} の面積を求めなさい。
                </div>
                ${svgHtml}
            `,
            answer: `<strong>${targetArea}cm<sup>2</sup></strong>`,
            explanation: `
                <strong>① 底辺が等しいことを確認する</strong><br>
                △ABD と △ACD はどちらも<strong>底辺 AD が共通</strong>である。<br><br>
                <strong>② 高さの比（＝面積比）を求める</strong><br>
                B、C から直線 AP に下ろした垂線の長さの比は、チョウチョ型の相似から BP ： CP ＝ ${sc.bp} ： ${sc.cp} となる。<br>
                底辺が等しい三角形の面積比は高さの比と等しいので、<br>
                △ABD ： △ACD ＝ BP ： CP ＝ ${sc.bp} ： ${sc.cp} である。<br><br>
                <strong>③ ${targetTri} の面積を計算する</strong><br>
                ${givenTri} ＝ ${givenArea}cm<sup>2</sup> より、${targetTri} の面積は <strong>${targetArea}cm<sup>2</sup></strong> である。
            `
        };
    }
},
    "台形4分割": {
        category: "平面図形",
        level: "応用",
        formula: `
            <div><strong>台形4分割（対角線による面積比）</strong>：上底と下底の比が <strong>a ： b</strong> の台形を対角線で4つの三角形に分けると、上下の三角形は相似なので面積比は <strong>a<sup>2</sup> ： b<sup>2</sup></strong>、左右の三角形は高さが等しいので面積比はそれぞれ <strong>ab</strong> になる。まとめると上△：左△：右△：下△＝a²：ab：ab：b²となる。</div>
            <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 8px;">
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">台形の4分割（上底 a ：下底 b）</div>
                    <svg viewBox="0 0 240 155" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                        <!-- 対角線 (72,28)-(192,126) と (168,28)-(48,126) の交点: x=120, y=67.07 -->
                        <polygon points="72,28 168,28 120,67.07" fill="rgba(220, 38, 38, 0.14)" stroke="none"/>
                        <polygon points="48,126 192,126 120,67.07" fill="rgba(37, 99, 235, 0.14)" stroke="none"/>
                        <polygon points="72,28 48,126 120,67.07" fill="rgba(217, 119, 6, 0.16)" stroke="none"/>
                        <polygon points="168,28 192,126 120,67.07" fill="rgba(13, 148, 136, 0.15)" stroke="none"/>

                        <polygon points="72,28 168,28 192,126 48,126" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <line x1="72" y1="28" x2="192" y2="126" stroke="#0f172a" stroke-width="1.4"/>
                        <line x1="168" y1="28" x2="48" y2="126" stroke="#0f172a" stroke-width="1.4"/>

                        <text x="120" y="16" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">a</text>
                        <text x="120" y="140" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">b</text>
                        <text x="120" y="45" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">a²</text>
                        <text x="120" y="103" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">b²</text>
                        <text x="76" y="76" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#b45309">ab</text>
                        <text x="164" y="76" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">ab</text>
                    </svg>
                </div>
            </div>
        `,
        selfCheck: [
            '上底と下底の比 a ： b を求める前に、公約数で割って最も簡単な整数の比に直せたか？',
            '上下の三角形の面積比を a ： b のままにせず、相似比の2乗である a² ： b² にできたか？',
            '左右の三角形の面積比がそれぞれ ab になること、および台形全体の比の合計が a² + 2ab + b² = (a + b)² になることを使えたか？',
            '問題文で問われている三角形の並び順（例：△OAB、△OBC、△OCD、△ODA）と、公式の並び順（上：左：右：下）を混同せずに対応させられたか？'
        ],
        generateRandom: function () {
            const { rotatePoints, getViewBox } = window.createFigureRotator({ cx: 125, cy: 78, pad: 22 });

            const fracHtml = (num, den) =>
                `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

            const gcd = (x, y) => {
                let m = Math.abs(x), n = Math.abs(y);
                while (n !== 0) {
                    const t = m % n;
                    m = n;
                    n = t;
                }
                return m || 1;
            };

            const drawTrapezoidSvg = (ratioA, ratioB, skew, topLabel, botLabel, labels) => {
                const topY = 28, botY = 128, botW = 164;
                const topW = +(botW * (ratioA / ratioB)).toFixed(2);
                const botMidX = 125, topMidX = 125 + skew;

                const A = { x: +(topMidX - topW / 2).toFixed(2), y: topY };
                const D = { x: +(topMidX + topW / 2).toFixed(2), y: topY };
                const B = { x: +(botMidX - botW / 2).toFixed(2), y: botY };
                const C = { x: +(botMidX + botW / 2).toFixed(2), y: botY };

                const t = ratioA / (ratioA + ratioB);
                const O = {
                    x: +(A.x + (C.x - A.x) * t).toFixed(2),
                    y: +(A.y + (C.y - A.y) * t).toFixed(2)
                };

                const center = { x: (topMidX + botMidX) / 2, y: (topY + botY) / 2 };
                const outward = (pt, dist) => {
                    const vx = pt.x - center.x, vy = pt.y - center.y;
                    const len = Math.hypot(vx, vy) || 1;
                    return { x: +(pt.x + (vx / len) * dist).toFixed(2), y: +(pt.y + (vy / len) * dist).toFixed(2) };
                };
                const centroid = (p1, p2, p3) => ({
                    x: +((p1.x + p2.x + p3.x) / 3).toFixed(2),
                    y: +((p1.y + p2.y + p3.y) / 3).toFixed(2)
                });

                const rawPts = [
                    A, D, B, C, O,
                    outward(A, 13), outward(D, 13), outward(B, 13), outward(C, 13),
                    { x: O.x, y: +(O.y + 11).toFixed(2) },
                    { x: topMidX, y: topY - 13 },
                    { x: botMidX, y: botY + 13 },
                    centroid(A, D, O),
                    centroid(B, C, O),
                    centroid(A, B, O),
                    centroid(D, C, O)
                ];

                const [pA, pD, pB, pC, pO, lA, lD, lB, lC, lO, lTop, lBot, lAreaTop, lAreaBot, lAreaLeft, lAreaRight] = rotatePoints(rawPts);

                const activePts = [pA, pD, pB, pC, pO, lA, lD, lB, lC, lO];
                if (topLabel) activePts.push(lTop);
                if (botLabel) activePts.push(lBot);
                if (labels.top) activePts.push(lAreaTop);
                if (labels.bot) activePts.push(lAreaBot);
                if (labels.left) activePts.push(lAreaLeft);
                if (labels.right) activePts.push(lAreaRight);

                const txt = (pt, val) => val
                    ? `<text x="${pt.x}" y="${pt.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${val}</text>`
                    : "";

                return `
                    <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                        <svg viewBox="${getViewBox(activePts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                            <polygon points="${pA.x},${pA.y} ${pD.x},${pD.y} ${pC.x},${pC.y} ${pB.x},${pB.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                            <line x1="${pA.x}" y1="${pA.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="1.4"/>
                            <line x1="${pD.x}" y1="${pD.y}" x2="${pB.x}" y2="${pB.y}" stroke="#0f172a" stroke-width="1.4"/>
                            ${txt(lA, "A")}${txt(lD, "D")}${txt(lB, "B")}${txt(lC, "C")}${txt(lO, "O")}
                            ${txt(lTop, topLabel)}${txt(lBot, botLabel)}
                            ${txt(lAreaTop, labels.top)}${txt(lAreaBot, labels.bot)}${txt(lAreaLeft, labels.left)}${txt(lAreaRight, labels.right)}
                        </svg>
                    </div>
                `;
            };

            const pattern = Math.floor(Math.random() * 3);

            // パターン1：辺の長さから4つの三角形の面積比を求める
            if (pattern === 0) {
                const p1Cases = [
                    { ad: "6cm", bc: "10cm", a: 3, b: 5, skew: -10 },
                    { ad: "4cm", bc: "6cm", a: 2, b: 3, skew: 12 },
                    { ad: "8cm", bc: "12cm", a: 2, b: 3, skew: -8 },
                    { ad: "3cm", bc: "9cm", a: 1, b: 3, skew: 14 },
                    { ad: "10cm", bc: "15cm", a: 2, b: 3, skew: -12 }
                ];
                const c = p1Cases[Math.floor(Math.random() * p1Cases.length)];
                const rTop = c.a * c.a, rSide = c.a * c.b, rBot = c.b * c.b;
                const g = gcd(gcd(rTop, rSide), rBot);

                return {
                    problem: `
                        <div>
                            台形 ABCD（AD // BC）の対角線 AC と BD の交点を O とする。AD ＝ ${c.ad}、BC ＝ ${c.bc} のとき、△OAD、△OAB、△OCD、△OBC の面積比を最も簡単な整数の比で表しなさい。
                        </div>
                        ${drawTrapezoidSvg(c.a, c.b, c.skew, c.ad, c.bc, {})}
                    `,
                    answer: `<strong>${rTop / g} ： ${rSide / g} ： ${rSide / g} ： ${rBot / g}</strong>`,
                    explanation: `
                        <strong>① 上底と下底の比を求める</strong><br>
                        AD ： BC ＝ ${c.ad} ： ${c.bc} ＝ <strong>${c.a} ： ${c.b}</strong> である。<br><br>
                        <strong>② 台形4分割の公式に当てはめる</strong><br>
                        上△（△OAD）：左△（△OAB）：右△（△OCD）：下△（△OBC）＝ a² ： ab ： ab ： b² ＝ ${rTop} ： ${rSide} ： ${rSide} ： ${rBot}。<br><br>
                        <strong>③ 最も簡単な整数の比にする</strong><br>
                        すべてを ${g} でわると、<strong>${rTop / g} ： ${rSide / g} ： ${rSide / g} ： ${rBot / g}</strong> となる。
                    `,
                    selfCheck: [
                        '上底と下底の長さの比を、先に最も簡単な整数の比に直してから代入できたか？',
                        '上下の三角形の比を 2 乗（a² ： b²）し忘れなかったか？',
                        '問題文の三角形の順番（△OAD、△OAB、△OCD、△OBC）と、公式の順番（上：左：右：下）を正しく合わせられたか？'
                    ]
                };
            }

            // パターン2：一部の面積と比から、台形全体の面積を求める
            if (pattern === 1) {
                const p2Cases = [
                    { a: 2, b: 3, unitArea: 3, skew: -10 },
                    { a: 1, b: 3, unitArea: 4, skew: 12 },
                    { a: 2, b: 5, unitArea: 2, skew: -14 },
                    { a: 3, b: 4, unitArea: 2, skew: 8 },
                    { a: 1, b: 2, unitArea: 5, skew: -8 }
                ];
                const c = p2Cases[Math.floor(Math.random() * p2Cases.length)];
                const rTop = c.a * c.a, rSide = c.a * c.b, rBot = c.b * c.b;
                const rTotal = (c.a + c.b) * (c.a + c.b);
                const areaTop = rTop * c.unitArea;
                const areaTotal = rTotal * c.unitArea;

                return {
                    problem: `
                        <div>
                            台形 ABCD（AD // BC）の対角線 AC と BD の交点を O とする。AD ： BC ＝ ${c.a} ： ${c.b} で、△OAD の面積が ${areaTop}cm<sup>2</sup> のとき、台形 ABCD 全体の面積を求めなさい。
                        </div>
                        ${drawTrapezoidSvg(c.a, c.b, c.skew, "", "", { top: `${areaTop}cm²` })}
                    `,
                    answer: `<strong>${areaTotal}cm<sup>2</sup></strong>`,
                    explanation: `
                        <strong>① 4つの三角形の面積比を求める</strong><br>
                        上△：左△：右△：下△ ＝ a² ： ab ： ab ： b² ＝ ${rTop} ： ${rSide} ： ${rSide} ： ${rBot}。合計は (${c.a} ＋ ${c.b})² ＝ <strong>${rTotal}</strong>。<br><br>
                        <strong>② 全体の面積を計算する</strong><br>
                        △OAD（比の ${rTop}）が ${areaTop}cm<sup>2</sup> なので比の 1 あたりは ${c.unitArea}cm<sup>2</sup>。よって全体は ${c.unitArea} × ${rTotal} ＝ <strong>${areaTotal}cm<sup>2</sup></strong>。
                    `,
                    selfCheck: [
                        '台形全体の比の合計を求めるとき、左右の ab を 2 つとも足して (a + b)² にできたか？',
                        '与えられた面積（△OAD）が「比の 1 あたり」ではなく「比の a² あたり」であることを踏まえて計算できたか？',
                        '最後に「1 あたりの面積 × 全体の比の合計」で台形全体を出せたか？'
                    ]
                };
            }

            // パターン3：上下の三角形の面積から、辺の比と左右の三角形の面積を逆算する
            const p3Cases = [
                { a: 3, b: 4, unitArea: 1, skew: -8 },
                { a: 2, b: 3, unitArea: 2, skew: 10 },
                { a: 1, b: 3, unitArea: 3, skew: -12 },
                { a: 2, b: 5, unitArea: 1, skew: 14 },
                { a: 3, b: 5, unitArea: 1, skew: -10 }
            ];
            const c = p3Cases[Math.floor(Math.random() * p3Cases.length)];
            const areaTop = c.a * c.a * c.unitArea;
            const areaBot = c.b * c.b * c.unitArea;
            const areaSide = c.a * c.b * c.unitArea;

            return {
                problem: `
                    <div>
                        台形 ABCD（AD // BC）の対角線 AC と BD の交点を O とする。△OAD の面積が ${areaTop}cm<sup>2</sup>、△OBC の面積が ${areaBot}cm<sup>2</sup> のとき、△OAB の面積と、辺の比 AD ： BC をそれぞれ求めなさい。
                    </div>
                    ${drawTrapezoidSvg(c.a, c.b, c.skew, "", "", { top: `${areaTop}cm²`, bot: `${areaBot}cm²` })}
                `,
                answer: `<strong>△OAB ＝ ${areaSide}cm<sup>2</sup>、AD ： BC ＝ ${c.a} ： ${c.b}</strong>`,
                explanation: `
                    <strong>① 面積比から上底と下底の比を求める</strong><br>
                    △OAD ： △OBC ＝ ${areaTop} ： ${areaBot} ＝ ${c.a}² ： ${c.b}² より、<strong>AD ： BC ＝ ${c.a} ： ${c.b}</strong>。<br><br>
                    <strong>② △OAB の面積を求める</strong><br>
                    △OAB ＝ ${areaTop} × ${fracHtml(c.b, c.a)} ＝ <strong>${areaSide}cm<sup>2</sup></strong>。
                `,
                selfCheck: [
                    '面積比（a² ： b²）をそのまま辺の比にせず、平方根をとって a ： b に直せたか？',
                    '△OAB の比を求めるとき、a + b ではなく掛け算の ab にできたか？',
                    '問題文で問われている「△OAB の面積」と「辺の比 AD ： BC」の 2 つとも答えに書けているか？'
                ]
            };
        }
    },
    "正三角形": {
        category: "直線図形",
        level: "公立",
        formula: `
            <div><strong>正三角形の高さと面積</strong>：1辺の長さが <strong>a</strong> の正三角形では、頂点から底辺へおろした垂線が底辺を二等分し、<strong>1 ： 2 ： √3</strong> の直角三角形ができる。よって、<strong>高さ ＝ <span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">√3</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">2</span></span>a</strong>、<strong>面積 ＝ <span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">√3</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">4</span></span>a<sup>2</sup></strong> となる。</div>
            <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 8px;">
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">正三角形の高さと面積（1辺 a）</div>
                    <svg viewBox="0 0 240 178" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                        <!-- 左半分の直角三角形（1 : 2 : √3）を薄く色付け -->
                        <polygon points="120,22 58,128 120,128" fill="rgba(37, 99, 235, 0.14)" stroke="none"/>
                        <!-- 正三角形全体の薄い塗りつぶし -->
                        <polygon points="120,22 58,128 182,128" fill="rgba(13, 148, 136, 0.08)" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <!-- 高さ（垂線）と直角記号 -->
                        <line x1="120" y1="22" x2="120" y2="128" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2"/>
                        <polyline points="120,120 128,120 128,128" fill="none" stroke="#dc2626" stroke-width="1.2"/>

                        <!-- 頂点ラベル -->
                        <text x="120" y="11" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="48" y="135" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="192" y="135" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <text x="120" y="138" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">H</text>

                        <!-- 1辺 a（AB側の丸付き比「2」の左側に配置） -->
                        <text x="58" y="68" font-size="10.5" font-weight="bold" text-anchor="end" dominant-baseline="central" fill="#0f172a">a</text>

                        <!-- 丸付き比ラベル（②：斜辺AB、①：底辺BH、√3：高さAH） -->
                        <circle cx="72" cy="68" r="7.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.2"/>
                        <text x="72" y="68" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">2</text>

                        <circle cx="89" cy="141" r="7.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.2"/>
                        <text x="89" y="141" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">1</text>

                        <circle cx="107" cy="84" r="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.2"/>
                        <text x="107" y="84" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">√3</text>

                        <!-- 高さ h=(√3/2)a（分数表示） -->
                        <text x="132" y="76" font-size="10" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#dc2626">h ＝</text>
                        <text x="163" y="69" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">√3</text>
                        <line x1="154" y1="76" x2="172" y2="76" stroke="#dc2626" stroke-width="1.1"/>
                        <text x="163" y="84" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">2</text>
                        <text x="175" y="76" font-size="10" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#dc2626">a</text>

                        <!-- 三角形の下に面積 S=(√3/4)a²（分数表示） -->
                        <text x="95" y="162" font-size="10.5" font-weight="bold" text-anchor="end" dominant-baseline="central" fill="#0f766e">S ＝</text>
                        <text x="108" y="155" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">√3</text>
                        <line x1="99" y1="162" x2="117" y2="162" stroke="#0f766e" stroke-width="1.1"/>
                        <text x="108" y="170" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">4</text>
                        <text x="120" y="162" font-size="10.5" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#0f766e">a²</text>
                    </svg>
                </div>
            </div>
        `,
        selfCheck: [
            '高さは (√3/2)a、面積は (√3/4)a² と、分母（2 と 4）や a の指数（1乗 と 2乗）を混同していないか？見直しでは「1辺が 2 の正三角形（高さ √3、面積 √3）」を当てはめて検算しよう。',
            '辺の長さや面積から1辺 a を逆算するとき、√3 や 2乗の扱いを誤っていないか？見直しでは求めた a を公式に代入して、問題文の数値に戻るか確認しよう。',
            '展開図や切断・回転など複合問題でも、正三角形の角が 60° であることと 1 ： 2 ： √3 の比を正確に読み取れているか？見直しでは図の 60° と垂線（90°）に印をつけて確認しよう。'
        ],
        generateRandom: function () {
            const { rotatePoints, getViewBox } = window.createFigureRotator({ cx: 125, cy: 80, pad: 22 });

            const fracHtml = (num, den) =>
                `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

            // 問題図形：色なし・文字は頂点ラベルのみ（？や長さ・面積表記はなし）
            const drawEquilateralSvg = (sideValue, showHeightLine) => {
                const baseSide = Math.min(136, Math.max(96, 86 + sideValue * 4.5));
                const hPx = +(baseSide * (Math.sqrt(3) / 2)).toFixed(2);
                const midX = 125;
                const topY = +(80 - hPx / 2).toFixed(2);
                const botY = +(80 + hPx / 2).toFixed(2);
                const leftX = +(midX - baseSide / 2).toFixed(2);
                const rightX = +(midX + baseSide / 2).toFixed(2);

                const A = { x: midX, y: topY };
                const B = { x: leftX, y: botY };
                const C = { x: rightX, y: botY };
                const H = { x: midX, y: botY };

                const center = { x: midX, y: +(topY + hPx * (2 / 3)).toFixed(2) };
                const outward = (pt, dist) => {
                    const vx = pt.x - center.x;
                    const vy = pt.y - center.y;
                    const len = Math.hypot(vx, vy) || 1;
                    return {
                        x: +(pt.x + (vx / len) * dist).toFixed(2),
                        y: +(pt.y + (vy / len) * dist).toFixed(2)
                    };
                };

                const rawPts = [
                    A, B, C, H,
                    outward(A, 13),
                    outward(B, 14),
                    outward(C, 14),
                    { x: midX, y: +(botY + 13).toFixed(2) }
                ];

                const [pA, pB, pC, pH, lA, lB, lC, lH] = rotatePoints(rawPts);

                const activePts = [pA, pB, pC, lA, lB, lC];
                if (showHeightLine) activePts.push(pH, lH);

                const txt = (pt, val) => val
                    ? `<text x="${pt.x}" y="${pt.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${val}</text>`
                    : "";

                return `
                    <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                        <svg viewBox="${getViewBox(activePts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                            <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                            ${showHeightLine ? `<line x1="${pA.x}" y1="${pA.y}" x2="${pH.x}" y2="${pH.y}" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,2"/>` : ""}
                            ${txt(lA, "A")}${txt(lB, "B")}${txt(lC, "C")}
                            ${showHeightLine ? txt(lH, "H") : ""}
                        </svg>
                    </div>
                `;
            };

            const pattern = Math.floor(Math.random() * 3);

            // パターン1：1辺の長さから高さと面積を求める
            if (pattern === 0) {
                const cases = [
                    { a: 6, hStr: "3√3cm", areaStr: "9√3cm²", hNum: "3√3" },
                    { a: 8, hStr: "4√3cm", areaStr: "16√3cm²", hNum: "4√3" },
                    { a: 4, hStr: "2√3cm", areaStr: "4√3cm²", hNum: "2√3" },
                    { a: 10, hStr: "5√3cm", areaStr: "25√3cm²", hNum: "5√3" }
                ];
                const c = cases[Math.floor(Math.random() * cases.length)];

                return {
                    problem: `
                        <div>
                            1辺の長さが ${c.a}cm の正三角形 ABC がある。この正三角形の高さと面積をそれぞれ求めなさい。
                        </div>
                        ${drawEquilateralSvg(c.a, true)}
                    `,
                    answer: `<strong>高さ ＝ ${c.hStr}、面積 ＝ ${c.areaStr}</strong>`,
                    explanation: `
                        <strong>① 高さを求める</strong><br>
                        1辺が a ＝ ${c.a}cm の正三角形の高さは ${fracHtml("√3", "2")}a なので、<br>
                        高さ ＝ ${fracHtml("√3", "2")} × ${c.a} ＝ <strong>${c.hStr}</strong> である。<br><br>
                        <strong>② 面積を求める</strong><br>
                        正三角形の面積は ${fracHtml("√3", "4")}a<sup>2</sup> なので、<br>
                        面積 ＝ ${fracHtml("√3", "4")} × ${c.a}<sup>2</sup> ＝ ${fracHtml("√3", "4")} × ${c.a * c.a} ＝ <strong>${c.areaStr}</strong> である。<br>
                        （底辺 ${c.a}cm × 高さ ${c.hNum}cm × ${fracHtml("1", "2")} ＝ ${c.areaStr} でも同じ結果になる）
                    `,
                    selfCheck: [
                        `高さの公式 ${fracHtml("√3", "2")}a と面積の公式 ${fracHtml("√3", "4")}a<sup>2</sup> の分母（2 と 4）を逆にしていないか？見直しでは「底辺×高さ÷2」でも同じ面積になるか確認しよう。`,
                        `1辺の2乗を計算するとき、a<sup>2</sup> を 2a と間違えていないか？見直しでは ${c.a} × ${c.a} ＝ ${c.a * c.a} になっているか確かめよう。`
                    ]
                };
            }

            // パターン2：高さから1辺の長さと面積を求める
            if (pattern === 1) {
                const cases = [
                    { a: 6, hStr: "3√3cm", areaStr: "9√3cm²", hCoeff: 3 },
                    { a: 8, hStr: "4√3cm", areaStr: "16√3cm²", hCoeff: 4 },
                    { a: 4, hStr: "2√3cm", areaStr: "4√3cm²", hCoeff: 2 },
                    { a: 12, hStr: "6√3cm", areaStr: "36√3cm²", hCoeff: 6 }
                ];
                const c = cases[Math.floor(Math.random() * cases.length)];

                return {
                    problem: `
                        <div>
                            高さが ${c.hStr} の正三角形 ABC がある。この正三角形の1辺の長さと面積をそれぞれ求めなさい。
                        </div>
                        ${drawEquilateralSvg(c.a, true)}
                    `,
                    answer: `<strong>1辺の長さ ＝ ${c.a}cm、面積 ＝ ${c.areaStr}</strong>`,
                    explanation: `
                        <strong>① 1辺の長さを求める</strong><br>
                        1辺を a cm とすると、高さは ${fracHtml("√3", "2")}a ＝ ${c.hCoeff}√3。<br>
                        両辺に ${fracHtml("2", "√3")} を掛けると、a ＝ ${c.hCoeff}√3 × ${fracHtml("2", "√3")} ＝ <strong>${c.a}cm</strong> である。<br><br>
                        <strong>② 面積を求める</strong><br>
                        1辺が ${c.a}cm なので、面積は ${fracHtml("√3", "4")} × ${c.a}<sup>2</sup> ＝ <strong>${c.areaStr}</strong> である。
                    `,
                    selfCheck: [
                        `高さ ${fracHtml("√3", "2")}a から a を求めるとき、${fracHtml("√3", "2")} を掛けてしまわず逆数（${fracHtml("2", "√3")}）を掛けられたか？見直しでは求めた1辺 ${c.a}cm から高さが ${c.hStr} に戻るか逆算しよう。`,
                        `1辺の長さと面積の2つが問われているとき、片方だけで終わっていないか？見直しでは問題文の「〜と〜をそれぞれ求めなさい」に印をつけて確認しよう。`
                    ]
                };
            }

            // パターン3：面積から1辺の長さと高さを求める
            const cases = [
                { a: 6, areaStr: "9√3cm²", areaCoeff: 9, hStr: "3√3cm" },
                { a: 8, areaStr: "16√3cm²", areaCoeff: 16, hStr: "4√3cm" },
                { a: 4, areaStr: "4√3cm²", areaCoeff: 4, hStr: "2√3cm" },
                { a: 10, areaStr: "25√3cm²", areaCoeff: 25, hStr: "5√3cm" }
            ];
            const c = cases[Math.floor(Math.random() * cases.length)];

            return {
                problem: `
                    <div>
                        面積が ${c.areaStr} の正三角形 ABC がある。この正三角形の1辺の長さと高さをそれぞれ求めなさい。
                    </div>
                    ${drawEquilateralSvg(c.a, false)}
                `,
                answer: `<strong>1辺の長さ ＝ ${c.a}cm、高さ ＝ ${c.hStr}</strong>`,
                explanation: `
                    <strong>① 1辺の長さを逆算する</strong><br>
                    1辺を a cm とすると、面積は ${fracHtml("√3", "4")}a<sup>2</sup> ＝ ${c.areaCoeff}√3。<br>
                    両辺に ${fracHtml("4", "√3")} を掛けると、a<sup>2</sup> ＝ ${c.areaCoeff * 4}。<br>
                    a ＞ 0 なので、a ＝ <strong>${c.a}cm</strong> である。<br><br>
                    <strong>② 高さを求める</strong><br>
                    高さは ${fracHtml("√3", "2")} × ${c.a} ＝ <strong>${c.hStr}</strong> である。
                `,
                selfCheck: [
                    `a<sup>2</sup> ＝ ${c.areaCoeff * 4} が出たあと、平方根をとるのを忘れて ${c.areaCoeff * 4} のまま答えにしていないか？見直しでは ${c.a}<sup>2</sup> ＝ ${c.a * c.a} か確かめよう。`,
                    `面積（${fracHtml("√3", "4")}a<sup>2</sup>）から逆算するとき、√3 を消す計算を間違えていないか？見直しでは a ＝ ${c.a}cm を ${fracHtml("√3", "4")}a<sup>2</sup> に代入して ${c.areaStr} になるか確認しよう。`
                ]
            };
        }
    },
    "正六角形": {
        category: "直線図形",
        level: "公立",
        formula: `
            <div><strong>正六角形の性質と面積</strong>：1辺の長さが <strong>a</strong> の正六角形は、<strong>内角の1つが 120°</strong>、<strong>外角の1つが 60°</strong> であり、中心から各頂点へ線を引くと<strong>合同な正三角形が 6 個</strong>できる。よって、<strong>面積 ＝ <span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">√3</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">4</span></span>a<sup>2</sup> × 6</strong>（＝ <span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">3√3</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">2</span></span>a<sup>2</sup>）となる。また、<strong>上下の辺を延長して正三角形を2つ加えると全体が大きなひし形</strong>（正三角形8個分）になり、<strong>正多角形は円周を等分した点をつなぐことでできる</strong>。</div>
            <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 8px;">
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">正三角形×6（内角120°・外角60°）</div>
                    <svg viewBox="0 0 230 165" style="width: 100%; max-width: 230px; height: auto; display: block; margin: 0 auto;">
                        <polygon points="115,76 157,76 136,112.37" fill="rgba(37, 99, 235, 0.16)" stroke="none"/>
                        <polygon points="115,76 136,112.37 94,112.37" fill="rgba(13, 148, 136, 0.14)" stroke="none"/>
                        <polygon points="115,76 94,112.37 73,76" fill="rgba(37, 99, 235, 0.10)" stroke="none"/>
                        <polygon points="115,76 73,76 94,39.63" fill="rgba(13, 148, 136, 0.10)" stroke="none"/>
                        <polygon points="115,76 94,39.63 136,39.63" fill="rgba(37, 99, 235, 0.10)" stroke="none"/>
                        <polygon points="115,76 136,39.63 157,76" fill="rgba(13, 148, 136, 0.10)" stroke="none"/>

                        <polygon points="157,76 136,112.37 94,112.37 73,76 94,39.63 136,39.63" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <line x1="157" y1="76" x2="73" y2="76" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>
                        <line x1="136" y1="39.63" x2="94" y2="112.37" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>
                        <line x1="94" y1="39.63" x2="136" y2="112.37" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>

                        <line x1="136" y1="112.37" x2="178" y2="112.37" stroke="#dc2626" stroke-width="1.4"/>
                        <path d="M 151,112.37 A 15,15 0 0,0 143.5,99.38" fill="none" stroke="#dc2626" stroke-width="1.3"/>
                        <text x="157" y="102" font-size="9" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#dc2626">60°</text>

                        <text x="98" y="50" font-size="9" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#2563eb">120°</text>
                        <text x="152" y="52" font-size="10.5" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#0f172a">a</text>
                        <text x="115" y="124" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">△×6</text>

                        <text x="72" y="148" font-size="10" font-weight="bold" text-anchor="end" dominant-baseline="central" fill="#0f766e">S ＝</text>
                        <text x="85" y="141" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">√3</text>
                        <line x1="76" y1="148" x2="94" y2="148" stroke="#0f766e" stroke-width="1.1"/>
                        <text x="85" y="155" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">4</text>
                        <text x="116" y="148" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">a² × 6</text>
                    </svg>
                </div>

                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">上下の延長でできるひし形・円周等分</div>
                    <svg viewBox="0 0 230 165" style="width: 100%; max-width: 230px; height: auto; display: block; margin: 0 auto;">
                        <polygon points="147,76 131,103.71 99,103.71 83,76 99,48.29 131,48.29" fill="rgba(37, 99, 235, 0.11)" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>

                        <polygon points="115,20.57 99,48.29 131,48.29" fill="rgba(220, 38, 38, 0.14)" stroke="none"/>
                        <polygon points="115,131.43 99,103.71 131,103.71" fill="rgba(220, 38, 38, 0.14)" stroke="none"/>

                        <polyline points="99,48.29 115,20.57 131,48.29" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2" stroke-linejoin="round"/>
                        <polyline points="99,103.71 115,131.43 131,103.71" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2" stroke-linejoin="round"/>

                        <circle cx="115" cy="76" r="32" fill="none" stroke="#64748b" stroke-width="1.2"/>

                        <circle cx="147" cy="76" r="2.3" fill="#0f172a"/>
                        <circle cx="131" cy="103.71" r="2.3" fill="#0f172a"/>
                        <circle cx="99" cy="103.71" r="2.3" fill="#0f172a"/>
                        <circle cx="83" cy="76" r="2.3" fill="#0f172a"/>
                        <circle cx="99" cy="48.29" r="2.3" fill="#0f172a"/>
                        <circle cx="131" cy="48.29" r="2.3" fill="#0f172a"/>

                        <text x="115" y="38" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">△</text>
                        <text x="115" y="114" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">△</text>
                        <text x="115" y="153" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">円周6等分 → 正六角形</text>
                    </svg>
                </div>
            </div>
        `,
        selfCheck: [
            '正六角形の内角が 120°、外角が 60° であることと、面積が正三角形 6 個分（(√3/4)a² × 6）であることを混同していないか？見直しでは「中心角 360° ÷ 6 ＝ 60°」から各角を計算し直そう。',
            '1辺の長さや面積から逆算するとき、6 倍するタイミングや √3、2乗の扱いを間違えていないか？見直しでは求めた1辺 a を公式に代入して元の数値に戻るか確認しよう。',
            '辺の延長でできるひし形や円周等分の性質を使うとき、どの三角形が正三角形になるかを見落としていないか？見直しでは 60° の角をすべて図に書き込んで確かめよう。'
        ],
        generateRandom: function () {
            const { rotatePoints, getViewBox } = window.createFigureRotator({ cx: 125, cy: 80, pad: 22 });

            const fracHtml = (num, den) =>
                `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

            const drawHexagonSvg = (sideValue, showDiagonals) => {
                const r = Math.min(54, Math.max(38, 34 + sideValue * 2.2));
                const cx = 125;
                const cy = 80;
                const labels = ["A", "B", "C", "D", "E", "F"];
                const rawVertices = [];
                const rawLabelPts = [];

                for (let i = 0; i < 6; i++) {
                    const deg = -90 + i * 60;
                    const rad = (deg * Math.PI) / 180;
                    const vx = +(cx + r * Math.cos(rad)).toFixed(2);
                    const vy = +(cy + r * Math.sin(rad)).toFixed(2);
                    const lx = +(cx + (r + 13) * Math.cos(rad)).toFixed(2);
                    const ly = +(cy + (r + 13) * Math.sin(rad)).toFixed(2);
                    rawVertices.push({ x: vx, y: vy });
                    rawLabelPts.push({ x: lx, y: ly });
                }

                const centerPt = { x: cx, y: cy };
                const rotVerts = rotatePoints(rawVertices);
                const rotLabels = rotatePoints(rawLabelPts);
                const [rotCenter] = rotatePoints([centerPt]);

                const activePts = [...rotVerts, ...rotLabels];
                if (showDiagonals) activePts.push(rotCenter);

                const polyPointsStr = rotVerts.map(p => `${p.x},${p.y}`).join(" ");

                let diagSvg = "";
                if (showDiagonals) {
                    for (let i = 0; i < 6; i++) {
                        diagSvg += `<line x1="${rotCenter.x}" y1="${rotCenter.y}" x2="${rotVerts[i].x}" y2="${rotVerts[i].y}" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="3,2"/>`;
                    }
                }

                const vertexTexts = rotLabels
                    .map((pt, idx) => `<text x="${pt.x}" y="${pt.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${labels[idx]}</text>`)
                    .join("");

                return `
                    <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                        <svg viewBox="${getViewBox(activePts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                            <polygon points="${polyPointsStr}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                            ${diagSvg}
                            ${vertexTexts}
                        </svg>
                    </div>
                `;
            };

            const pattern = Math.floor(Math.random() * 3);

            if (pattern === 0) {
                const cases = [
                    { a: 2, triArea: "√3cm²", hexArea: "6√3cm²" },
                    { a: 4, triArea: "4√3cm²", hexArea: "24√3cm²" },
                    { a: 6, triArea: "9√3cm²", hexArea: "54√3cm²" },
                    { a: 8, triArea: "16√3cm²", hexArea: "96√3cm²" }
                ];
                const c = cases[Math.floor(Math.random() * cases.length)];

                return {
                    problem: `
                        <div>
                            1辺の長さが ${c.a}cm の正六角形 ABCDEF がある。対角線で分けた正三角形1つの面積と、正六角形全体の面積をそれぞれ求めなさい。
                        </div>
                        ${drawHexagonSvg(c.a, true)}
                    `,
                    answer: `<strong>正三角形1つ ＝ ${c.triArea}、正六角形全体 ＝ ${c.hexArea}</strong>`,
                    explanation: `
                        <strong>① 正三角形1つの面積を求める</strong><br>
                        1辺が a ＝ ${c.a}cm の正三角形の面積は ${fracHtml("√3", "4")}a<sup>2</sup> なので、<br>
                        ${fracHtml("√3", "4")} × ${c.a}<sup>2</sup> ＝ ${fracHtml("√3", "4")} × ${c.a * c.a} ＝ <strong>${c.triArea}</strong> である。<br><br>
                        <strong>② 正六角形全体の面積を求める</strong><br>
                        正六角形は合同な正三角形 6 個分なので、<br>
                        ${c.triArea} × 6 ＝ <strong>${c.hexArea}</strong> である。
                    `,
                    selfCheck: [
                        `正三角形1つの面積 ${fracHtml("√3", "4")}a<sup>2</sup> を求めたあと、最後に 6 倍し忘れていないか？見直しでは「正三角形1つの面積 × 6」を指差し確認しよう。`,
                        `1辺 ${c.a}cm の2乗を ${c.a * 2} と間違えていないか？見直しでは ${c.a} × ${c.a} ＝ ${c.a * c.a} を計算し直そう。`
                    ]
                };
            }

            if (pattern === 1) {
                const cases = [
                    { a: 4, triStr: "4√3cm²", hexStr: "24√3cm²" },
                    { a: 6, triStr: "9√3cm²", hexStr: "54√3cm²" },
                    { a: 2, triStr: "√3cm²", hexStr: "6√3cm²" },
                    { a: 10, triStr: "25√3cm²", hexStr: "150√3cm²" }
                ];
                const c = cases[Math.floor(Math.random() * cases.length)];

                return {
                    problem: `
                        <div>
                            正六角形 ABCDEF の中心を O とする。△OAB の面積が ${c.triStr} のとき、正六角形 ABCDEF 全体の面積を求めなさい。
                        </div>
                        ${drawHexagonSvg(c.a, true)}
                    `,
                    answer: `<strong>${c.hexStr}</strong>`,
                    explanation: `
                        <strong>① △OAB と正六角形全体の関係を確認する</strong><br>
                        正六角形 ABCDEF は、中心 O を頂点とする合同な正三角形 6 個に分かれる。△OAB はそのうちの 1 個分である。<br><br>
                        <strong>② 全体の面積を計算する</strong><br>
                        △OAB の面積が ${c.triStr} なので、正六角形全体の面積は<br>
                        ${c.triStr} × 6 ＝ <strong>${c.hexStr}</strong> である。
                    `,
                    selfCheck: [
                        '正六角形が正三角形何個分かを 6 個ではなく 4 個や 3 個と間違えていないか？見直しでは頂点 A〜F に対応する 6 個の三角形を数えよう。',
                        'ルートの係数や単位（cm<sup>2</sup>）を書き落としていないか？見直しでは問題文の単位と一致しているか確認しよう。'
                    ]
                };
            }

            const cases = [
                { a: 2, triCoeff: 1, hexStr: "6√3cm²" },
                { a: 4, triCoeff: 4, hexStr: "24√3cm²" },
                { a: 6, triCoeff: 9, hexStr: "54√3cm²" },
                { a: 8, triCoeff: 16, hexStr: "96√3cm²" }
            ];
            const c = cases[Math.floor(Math.random() * cases.length)];

            return {
                problem: `
                    <div>
                        面積が ${c.hexStr} の正六角形 ABCDEF がある。この正六角形の1辺の長さを求めなさい。
                    </div>
                    ${drawHexagonSvg(c.a, false)}
                `,
                answer: `<strong>${c.a}cm</strong>`,
                explanation: `
                    <strong>① 正三角形1つ分の面積を求める</strong><br>
                    正六角形全体の面積が ${c.hexStr} なので、正三角形 1 個分の面積は<br>
                    ${c.triCoeff * 6}√3 ÷ 6 ＝ ${c.triCoeff}√3（cm<sup>2</sup>）である。<br><br>
                    <strong>② 1辺の長さを逆算する</strong><br>
                    1辺を a cm とすると、正三角形 1 個分の面積は ${fracHtml("√3", "4")}a<sup>2</sup> ＝ ${c.triCoeff}√3。<br>
                    両辺に ${fracHtml("4", "√3")} を掛けると、a<sup>2</sup> ＝ ${c.triCoeff * 4}。<br>
                    a ＞ 0 なので、a ＝ <strong>${c.a}cm</strong> である。
                `,
                selfCheck: [
                    `a<sup>2</sup> ＝ ${c.triCoeff * 4} を求めたあと、平方根をとるのを忘れて ${c.triCoeff * 4} のままにしていないか？見直しでは ${c.a}<sup>2</sup> ＝ ${c.a * c.a} か確かめよう。`,
                    `最初に 6 で割るのを忘れて 6 倍してしまっていないか？見直しでは求めた 1辺 ${c.a}cm から面積 ${fracHtml("√3", "4")} × ${c.a}<sup>2</sup> × 6 ＝ ${c.hexStr} になるか逆算しよう。`
                ]
            };
        }
    },
    "正八角形": {
        category: "直線図形",
        level: "公立",
        formula: `
            <div><strong>正八角形の性質と面積</strong>：1辺の長さが <strong>a</strong> の正八角形は、<strong>内角の1つが 135°</strong>、<strong>外角の1つが 45°</strong> であり、中心から各頂点へ線を引くと<strong>中心角 45° の合同な二等辺三角形が 8 個</strong>できる。また、<strong>正多角形は円周を等分した点をつなぐことでできる</strong>（正八角形は円周 8 等分）。面積は <strong>三角形×8、または正方形から四隅の直角二等辺三角形 4 個を引いて求める</strong>こととなる。</div>
            <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 8px;">
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">二等辺三角形×8（内角135°・外角45°）</div>
                    <svg viewBox="0 0 230 165" style="width: 100%; max-width: 230px; height: auto; display: block; margin: 0 auto;">
                        <polygon points="112,74 150.8,57.93 150.8,90.07" fill="rgba(37, 99, 235, 0.16)" stroke="none"/>
                        <polygon points="112,74 150.8,90.07 128.09,112.78" fill="rgba(13, 148, 136, 0.14)" stroke="none"/>
                        <polygon points="112,74 128.09,112.78 95.91,112.78" fill="rgba(37, 99, 235, 0.10)" stroke="none"/>
                        <polygon points="112,74 95.91,112.78 73.2,90.07" fill="rgba(13, 148, 136, 0.10)" stroke="none"/>
                        <polygon points="112,74 73.2,90.07 73.2,57.93" fill="rgba(37, 99, 235, 0.10)" stroke="none"/>
                        <polygon points="112,74 73.2,57.93 95.91,35.22" fill="rgba(13, 148, 136, 0.10)" stroke="none"/>
                        <polygon points="112,74 95.91,35.22 128.09,35.22" fill="rgba(37, 99, 235, 0.10)" stroke="none"/>
                        <polygon points="112,74 128.09,35.22 150.8,57.93" fill="rgba(13, 148, 136, 0.10)" stroke="none"/>

                        <polygon points="150.8,57.93 150.8,90.07 128.09,112.78 95.91,112.78 73.2,90.07 73.2,57.93 95.91,35.22 128.09,35.22" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <line x1="150.8" y1="57.93" x2="73.2" y2="90.07" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>
                        <line x1="150.8" y1="90.07" x2="73.2" y2="57.93" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>
                        <line x1="128.09" y1="35.22" x2="95.91" y2="112.78" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>
                        <line x1="95.91" y1="35.22" x2="128.09" y2="112.78" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>

                        <line x1="150.8" y1="90.07" x2="150.8" y2="122" stroke="#dc2626" stroke-width="1.5"/>
                        <path d="M 140.19,100.68 A 15,15 0 0,0 150.8,105.07" fill="none" stroke="#dc2626" stroke-width="1.3"/>
                        <text x="155" y="109" font-size="9" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#dc2626">45°</text>

                        <text x="128" y="45" font-size="8.5" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#2563eb">135°</text>
                        <text x="158" y="74" font-size="10.5" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#0f172a">a</text>
                        <text x="131" y="74" font-size="8.5" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#2563eb">45°</text>
                        <text x="128" y="61" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">R</text>

                        <text x="115" y="148" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">面積 ＝ 三角形 × 8</text>
                    </svg>
                </div>

                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">正方形の四隅切り落とし・円周8等分</div>
                    <svg viewBox="0 0 230 165" style="width: 100%; max-width: 230px; height: auto; display: block; margin: 0 auto;">
                        <rect x="83.59" y="44.59" width="62.82" height="62.82" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>

                        <polygon points="83.59,44.59 101.99,44.59 83.59,62.99" fill="rgba(220, 38, 38, 0.14)" stroke="none"/>
                        <polygon points="146.41,44.59 128.01,44.59 146.41,62.99" fill="rgba(220, 38, 38, 0.14)" stroke="none"/>
                        <polygon points="83.59,107.41 101.99,107.41 83.59,89.01" fill="rgba(220, 38, 38, 0.14)" stroke="none"/>
                        <polygon points="146.41,107.41 128.01,107.41 146.41,89.01" fill="rgba(220, 38, 38, 0.14)" stroke="none"/>

                        <polygon points="146.41,62.99 146.41,89.01 128.01,107.41 101.99,107.41 83.59,89.01 83.59,62.99 101.99,44.59 128.01,44.59" fill="rgba(37, 99, 235, 0.12)" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>

                        <circle cx="115" cy="76" r="34" fill="none" stroke="#64748b" stroke-width="1.2"/>

                        <circle cx="146.41" cy="62.99" r="2.2" fill="#0f172a"/>
                        <circle cx="146.41" cy="89.01" r="2.2" fill="#0f172a"/>
                        <circle cx="128.01" cy="107.41" r="2.2" fill="#0f172a"/>
                        <circle cx="101.99" cy="107.41" r="2.2" fill="#0f172a"/>
                        <circle cx="83.59" cy="89.01" r="2.2" fill="#0f172a"/>
                        <circle cx="83.59" cy="62.99" r="2.2" fill="#0f172a"/>
                        <circle cx="101.99" cy="44.59" r="2.2" fill="#0f172a"/>
                        <circle cx="128.01" cy="44.59" r="2.2" fill="#0f172a"/>

                        <text x="115" y="76" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">正八角形</text>
                        <text x="115" y="153" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">正方形 － 四隅の△ × 4</text>
                    </svg>
                </div>
            </div>
        `,
        selfCheck: [
            '与えられた長さが「1辺の長さ a」なのか「半径 R（中心から頂点まで）」なのかを読み違えていないか？見直しでは問題文の「1辺」または「半径」に印をつけて確認しよう。',
            '半径 R から求めるとき、中心角 45° の二等辺三角形 1 個分の面積（1：1：√2 の直角二等辺三角形で高さを出す）を 8 倍できているか？見直しでは「△1個分 × 8」の式を指差し確認しよう。',
            '1辺 a から求めるとき、四隅の直角二等辺三角形の等辺（a/√2）と正方形全体の1辺の長さを正しく出せているか？見直しでは「正方形 － 四隅の△×4」の引き算を検算しよう。'
        ],
        generateRandom: function () {
            const { rotatePoints, getViewBox } = window.createFigureRotator({ cx: 125, cy: 80, pad: 22 });

            const fracHtml = (num, den) =>
                `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

            // 問題図形：色なし（背景 #ffffff、図形塗りつぶし #f8fafc、線・文字 #0f172a）・文字は頂点ラベル（および中心 O）のみ
            const drawOctagonSvg = (sizeValue, showDiagonals) => {
                const r = Math.min(54, Math.max(38, 35 + sizeValue * 2.2));
                const cx = 125;
                const cy = 80;
                const labels = ["A", "B", "C", "D", "E", "F", "G", "H"];
                const rawVertices = [];
                const rawLabelPts = [];

                for (let i = 0; i < 8; i++) {
                    const deg = -67.5 + i * 45;
                    const rad = (deg * Math.PI) / 180;
                    const vx = +(cx + r * Math.cos(rad)).toFixed(2);
                    const vy = +(cy + r * Math.sin(rad)).toFixed(2);
                    const lx = +(cx + (r + 13) * Math.cos(rad)).toFixed(2);
                    const ly = +(cy + (r + 13) * Math.sin(rad)).toFixed(2);
                    rawVertices.push({ x: vx, y: vy });
                    rawLabelPts.push({ x: lx, y: ly });
                }

                const centerPt = { x: cx, y: cy };
                const centerLabelPt = { x: cx, y: cy + 11 };
                const rotVerts = rotatePoints(rawVertices);
                const rotLabels = rotatePoints(rawLabelPts);
                const [rotCenter, rotCenterLabel] = rotatePoints([centerPt, centerLabelPt]);

                const activePts = [...rotVerts, ...rotLabels];
                if (showDiagonals) activePts.push(rotCenter, rotCenterLabel);

                const polyPointsStr = rotVerts.map(p => `${p.x},${p.y}`).join(" ");

                let diagSvg = "";
                if (showDiagonals) {
                    for (let i = 0; i < 8; i++) {
                        diagSvg += `<line x1="${rotCenter.x}" y1="${rotCenter.y}" x2="${rotVerts[i].x}" y2="${rotVerts[i].y}" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="3,2"/>`;
                    }
                    diagSvg += `<circle cx="${rotCenter.x}" cy="${rotCenter.y}" r="2.2" fill="#0f172a"/>`;
                    diagSvg += `<text x="${rotCenterLabel.x}" y="${rotCenterLabel.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">O</text>`;
                }

                const vertexTexts = rotLabels
                    .map((pt, idx) => `<text x="${pt.x}" y="${pt.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${labels[idx]}</text>`)
                    .join("");

                return `
                    <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                        <svg viewBox="${getViewBox(activePts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                            <polygon points="${polyPointsStr}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                            ${diagSvg}
                            ${vertexTexts}
                        </svg>
                    </div>
                `;
            };

            const pattern = Math.floor(Math.random() * 2);

            // パターン1：半径の長さから正八角形の面積を求める（三角形×8）
            if (pattern === 0) {
                const cases = [
                    { r: 2, heightStr: "√2cm", triStr: "√2cm²", areaStr: "8√2cm²" },
                    { r: 4, heightStr: "2√2cm", triStr: "4√2cm²", areaStr: "32√2cm²" },
                    { r: 6, heightStr: "3√2cm", triStr: "9√2cm²", areaStr: "72√2cm²" },
                    { r: 8, heightStr: "4√2cm", triStr: "16√2cm²", areaStr: "128√2cm²" }
                ];
                const c = cases[Math.floor(Math.random() * cases.length)];

                return {
                    problem: `
                        <div>
                            半径 ${c.r}cm の円に内接する正八角形 ABCDEFGH がある（中心 O から各頂点までの長さが ${c.r}cm）。この正八角形の面積を求めなさい。
                        </div>
                        ${drawOctagonSvg(c.r, true)}
                    `,
                    answer: `<strong>${c.areaStr}</strong>`,
                    explanation: `
                        <strong>① 中心角 45° の二等辺三角形 1 個分の面積を求める</strong><br>
                        中心 O から各頂点へ線を引くと、等しい辺が ${c.r}cm で頂角が 360° ÷ 8 ＝ 45° の合同な二等辺三角形が 8 個できる。<br>
                        底辺を ${c.r}cm とみると、高さは 1 ： 1 ： √2 の直角二等辺三角形より ${fracHtml(c.r, "√2")} ＝ ${c.heightStr} なので、<br>
                        三角形 1 個分の面積 ＝ ${fracHtml("1", "2")} × ${c.r} × ${c.heightStr} ＝ <strong>${c.triStr}</strong> である。<br><br>
                        <strong>② 正八角形全体の面積を求める（三角形 × 8）</strong><br>
                        合同な二等辺三角形が 8 個あるので、<br>
                        ${c.triStr} × 8 ＝ <strong>${c.areaStr}</strong> である。
                    `,
                    selfCheck: [
                        `半径 ${c.r}cm を「1辺の長さ」と読み違えて計算していないか？見直しでは問題文の「半径 ${c.r}cm（中心から頂点まで）」を確認しよう。`,
                        `二等辺三角形 1 個分の面積 ${c.triStr} を求めたあと、最後に 8 倍し忘れていないか？見直しでは「${c.triStr} × 8 ＝ ${c.areaStr}」を指差し確認しよう。`
                    ]
                };
            }

            // パターン2：1辺の長さから正八角形の面積を求める（正方形から四隅の直角二等辺三角形4個を引く）
            const cases = [
                { a: 2, legStr: "√2cm", sqSideStr: "(2＋2√2)cm", sqAreaStr: "(12＋8√2)cm²", corner4Str: "4cm²", areaStr: "(8＋8√2)cm²" },
                { a: 4, legStr: "2√2cm", sqSideStr: "(4＋4√2)cm", sqAreaStr: "(48＋32√2)cm²", corner4Str: "16cm²", areaStr: "(32＋32√2)cm²" },
                { a: 6, legStr: "3√2cm", sqSideStr: "(6＋6√2)cm", sqAreaStr: "(108＋72√2)cm²", corner4Str: "36cm²", areaStr: "(72＋72√2)cm²" },
                { a: 8, legStr: "4√2cm", sqSideStr: "(8＋8√2)cm", sqAreaStr: "(192＋128√2)cm²", corner4Str: "64cm²", areaStr: "(128＋128√2)cm²" }
            ];
            const c = cases[Math.floor(Math.random() * cases.length)];

            return {
                problem: `
                    <div>
                        1辺の長さが ${c.a}cm の正八角形 ABCDEFGH がある。この正八角形の面積を求めなさい。
                    </div>
                    ${drawOctagonSvg(c.a, false)}
                `,
                answer: `<strong>${c.areaStr}</strong>`,
                explanation: `
                    <strong>① 外接する正方形の 1 辺と面積を求める</strong><br>
                    正八角形の辺を延長すると外側に大きな正方形ができ、四隅に斜辺が ${c.a}cm の直角二等辺三角形が 4 個できる。<br>
                    1 ： 1 ： √2 の比より、直角二等辺三角形の等しい辺は ${fracHtml(c.a, "√2")} ＝ ${c.legStr} なので、正方形の 1 辺は ${c.sqSideStr}。<br>
                    よって、正方形の面積は ${c.sqSideStr}<sup>2</sup> ＝ ${c.sqAreaStr} である。<br><br>
                    <strong>② 四隅の直角二等辺三角形 4 個分を引く</strong><br>
                    四隅の直角二等辺三角形 4 個分の面積の合計は、4 ×（${fracHtml("1", "2")} × ${c.legStr} × ${c.legStr}）＝ ${c.corner4Str}。<br>
                    したがって、正八角形の面積は ${c.sqAreaStr} － ${c.corner4Str} ＝ <strong>${c.areaStr}</strong> である。
                `,
                selfCheck: [
                    `四隅の直角二等辺三角形の等辺を出すとき、斜辺 ${c.a}cm に √2 を掛けてしまわず √2 で割って ${c.legStr} にできたか？見直しでは ${c.legStr} × √2 ＝ ${c.a}cm に戻るか確認しよう。`,
                    `正方形の面積 ${c.sqAreaStr} から四隅 4 個分 ${c.corner4Str} を引き忘れていないか？見直しでは最後の引き算を指差し確認しよう。`
                ]
            };
        }
    },
    "3辺がわかる三角形": {
        category: "直線図形",
        level: "難関私立",
        formula: `
            <div><strong>3辺から高さ・面積を求める考え方</strong>：三角形の頂点から底辺（長さ a）へ垂線を引き、垂線で分けた底辺の2部分のうち、<strong>短い方を x</strong> とおくと、もう一方は <strong>a － x</strong> となる。<strong>左の直角三角形における三平方の定理で求めた高さの2乗と、右の直角三角形における三平方の定理で求めた高さの2乗が等しい</strong>ことを利用して方程式を立て、高さ h と面積を求める。<strong>台形（上底 e、下底 d）でも、垂線で分けた両端の底辺の差（d － e）のうち短い方を x とおくと、もう一方は d － e － x となり、同様に高さを求められる</strong>。</div>
            <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(225px, 1fr)); gap: 8px;">
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">三角形：左右の直角三角形で h² を等しくおく</div>
                    <svg viewBox="0 0 240 182" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                        <polygon points="104,24 42,118 104,118" fill="rgba(37, 99, 235, 0.14)" stroke="none"/>
                        <polygon points="104,24 104,118 198,118" fill="rgba(13, 148, 136, 0.12)" stroke="none"/>
                        <polygon points="104,24 42,118 198,118" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <line x1="104" y1="24" x2="104" y2="118" stroke="#dc2626" stroke-width="1.6"/>
                        <polyline points="104,110 112,110 112,118" fill="none" stroke="#dc2626" stroke-width="1.2"/>

                        <text x="104" y="13" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="32" y="120" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="208" y="120" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <text x="104" y="128" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">H</text>

                        <text x="63" y="67" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">b</text>
                        <text x="162" y="67" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">c</text>
                        <text x="115" y="72" font-size="10" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#dc2626">h</text>

                        <text x="73" y="128" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">x</text>
                        <text x="151" y="128" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">a－x</text>

                        <!-- 底辺 BC 全体の長さ a を示す補助線 -->
                        <line x1="42" y1="136" x2="42" y2="146" stroke="#64748b" stroke-width="1"/>
                        <line x1="198" y1="136" x2="198" y2="146" stroke="#64748b" stroke-width="1"/>
                        <line x1="42" y1="142" x2="108" y2="142" stroke="#64748b" stroke-width="1.1"/>
                        <line x1="132" y1="142" x2="198" y2="142" stroke="#64748b" stroke-width="1.1"/>
                        <text x="120" y="142" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">a</text>

                        <text x="120" y="167" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">h² ＝ b²－x² ＝ c²－(a－x)²</text>
                    </svg>
                </div>

                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">台形：垂線をおろして高さ h を共有</div>
                    <svg viewBox="0 0 240 182" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                        <polygon points="74,36 42,118 74,118" fill="rgba(37, 99, 235, 0.14)" stroke="none"/>
                        <polygon points="146,36 146,118 198,118" fill="rgba(220, 38, 38, 0.12)" stroke="none"/>
                        <polygon points="74,36 146,36 146,118 74,118" fill="rgba(13, 148, 136, 0.08)" stroke="none"/>
                        <polygon points="74,36 146,36 198,118 42,118" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <line x1="74" y1="36" x2="74" y2="118" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
                        <line x1="146" y1="36" x2="146" y2="118" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
                        <polyline points="74,110 82,110 82,118" fill="none" stroke="#dc2626" stroke-width="1.2"/>
                        <polyline points="146,110 154,110 154,118" fill="none" stroke="#dc2626" stroke-width="1.2"/>

                        <text x="68" y="25" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="152" y="25" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                        <text x="32" y="120" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="208" y="120" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>

                        <text x="110" y="25" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">e</text>
                        <text x="110" y="108" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">e</text>
                        <text x="48" y="76" font-size="10" font-weight="bold" text-anchor="end" dominant-baseline="central" fill="#2563eb">b</text>
                        <text x="180" y="76" font-size="10" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#dc2626">c</text>
                        <text x="84" y="78" font-size="10" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#0f172a">h</text>

                        <text x="58" y="128" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">x</text>
                        <text x="172" y="128" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">d－e－x</text>

                        <!-- 下底 BC 全体の長さ d を示す補助線 -->
                        <line x1="42" y1="136" x2="42" y2="146" stroke="#64748b" stroke-width="1"/>
                        <line x1="198" y1="136" x2="198" y2="146" stroke="#64748b" stroke-width="1"/>
                        <line x1="42" y1="142" x2="108" y2="142" stroke="#64748b" stroke-width="1.1"/>
                        <line x1="132" y1="142" x2="198" y2="142" stroke="#64748b" stroke-width="1.1"/>
                        <text x="120" y="142" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">d</text>

                        <text x="120" y="167" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">h² ＝ b²－x² ＝ c²－(d－e－x)²</text>
                    </svg>
                </div>
            </div>
        `,
        selfCheck: [
            '底辺の2つの部分を表すとき、短い方を x とおいたあと、もう一方を「全体の長さ − x」（台形では「下底 − 上底 − x」）と正しく表せているか？見直しでは x の値が出たとき、各部分の合計が元の底辺に一致するか確認しよう。',
            '三平方の定理で高さの2乗を等しくおくとき、斜辺の2乗から底辺の2乗を引く順番を逆にしていないか？見直しでは必ず「一番長い斜辺² − 他の辺²」になっているか確かめよう。',
            '(a － x)² の展開で、中央の項（−2ax）や x² の符号を間違えていないか？見直しでは求めた x を左・右の直角三角形の両方に代入し、高さ h が一致するか検算しよう。'
        ],
        generateRandom: function () {
            const { rotatePoints, getViewBox } = window.createFigureRotator({ cx: 125, cy: 80, pad: 22 });

            const fracHtml = (num, den) =>
                `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

            const drawTriangleSvg = (sideAB, sideAC, sideBC) => {
                const scale = 9.5;
                const bcPx = Math.min(136, Math.max(82, sideBC * scale));
                const abPx = Math.min(126, Math.max(76, sideAB * scale));
                const acPx = Math.min(132, Math.max(78, sideAC * scale));

                const cosB = Math.min(0.85, Math.max(-0.85, (abPx * abPx + bcPx * bcPx - acPx * acPx) / (2 * abPx * bcPx)));
                const sinB = Math.sqrt(Math.max(0.15, 1 - cosB * cosB));
                const hPx = abPx * sinB;
                const bxOffset = abPx * cosB;

                const gxOffset = (bcPx + bxOffset) / 3;
                const gyOffset = hPx / 3;
                const cxBase = 125 - gxOffset;
                const cyBase = 80 + gyOffset;

                const B = { x: +cxBase.toFixed(2), y: +cyBase.toFixed(2) };
                const C = { x: +(cxBase + bcPx).toFixed(2), y: +cyBase.toFixed(2) };
                const A = { x: +(cxBase + bxOffset).toFixed(2), y: +(cyBase - hPx).toFixed(2) };

                const center = { x: 125, y: 80 };
                const outward = (pt, dist) => {
                    const vx = pt.x - center.x;
                    const vy = pt.y - center.y;
                    const len = Math.hypot(vx, vy) || 1;
                    return {
                        x: +(pt.x + (vx / len) * dist).toFixed(2),
                        y: +(pt.y + (vy / len) * dist).toFixed(2)
                    };
                };

                const [pA, pB, pC, lA, lB, lC] = rotatePoints([
                    A, B, C,
                    outward(A, 13),
                    outward(B, 14),
                    outward(C, 14)
                ]);

                return `
                    <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                        <svg viewBox="${getViewBox([pA, pB, pC, lA, lB, lC])}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                            <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                            <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        </svg>
                    </div>
                `;
            };

            const drawTrapezoidSvg = (topLen, botLen, hLen) => {
                const topPx = Math.min(84, Math.max(46, topLen * 12));
                const botPx = Math.min(138, Math.max(84, botLen * 12));
                const hPx = Math.min(76, Math.max(46, hLen * 13));

                const leftDiff = (botPx - topPx) * 0.55;
                const B = { x: +(125 - botPx / 2).toFixed(2), y: +(80 + hPx / 2).toFixed(2) };
                const C = { x: +(125 + botPx / 2).toFixed(2), y: +(80 + hPx / 2).toFixed(2) };
                const A = { x: +(B.x + leftDiff).toFixed(2), y: +(80 - hPx / 2).toFixed(2) };
                const D = { x: +(A.x + topPx).toFixed(2), y: +(80 - hPx / 2).toFixed(2) };

                const center = { x: 125, y: 80 };
                const outward = (pt, dist) => {
                    const vx = pt.x - center.x;
                    const vy = pt.y - center.y;
                    const len = Math.hypot(vx, vy) || 1;
                    return {
                        x: +(pt.x + (vx / len) * dist).toFixed(2),
                        y: +(pt.y + (vy / len) * dist).toFixed(2)
                    };
                };

                const [pA, pB, pC, pD, lA, lB, lC, lD] = rotatePoints([
                    A, B, C, D,
                    outward(A, 13),
                    outward(B, 14),
                    outward(C, 14),
                    outward(D, 13)
                ]);

                return `
                    <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                        <svg viewBox="${getViewBox([pA, pB, pC, pD, lA, lB, lC, lD])}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                            <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y} ${pD.x},${pD.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                            <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            <text x="${lD.x}" y="${lD.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                        </svg>
                    </div>
                `;
            };

            const pattern = Math.floor(Math.random() * 4);

            if (pattern === 0) {
                return {
                    problem: `
                        <div>
                            AB ＝ 13cm、BC ＝ 14cm、CA ＝ 15cm の △ABC がある。頂点 A から辺 BC へ垂線 AH をひいて高さ AH を求め、△ABC の面積を求めなさい。
                        </div>
                        ${drawTriangleSvg(13, 15, 14)}
                    `,
                    answer: `<strong>高さ ＝ 12cm、面積 ＝ 84cm²</strong>`,
                    explanation: `
                        <strong>① 短い方の線分 BH を x cm とおいて x を求める</strong><br>
                        BH ＝ x cm とすると、CH ＝ (14 － x)cm。<br>
                        直角三角形 ABH と直角三角形 ACH で AH<sup>2</sup> が等しいので、<br>
                        13<sup>2</sup> － x<sup>2</sup> ＝ 15<sup>2</sup> － (14 － x)<sup>2</sup><br>
                        169 － x<sup>2</sup> ＝ 225 － (196 － 28x ＋ x<sup>2</sup>)<br>
                        169 － x<sup>2</sup> ＝ 29 ＋ 28x － x<sup>2</sup><br>
                        28x ＝ 140 より、x ＝ <strong>5</strong>（BH ＝ 5cm、CH ＝ 9cm）である。<br><br>
                        <strong>② 高さ AH と面積を求める</strong><br>
                        AH<sup>2</sup> ＝ 13<sup>2</sup> － 5<sup>2</sup> ＝ 169 － 25 ＝ 144 より、AH ＞ 0 なので <strong>高さ ＝ 12cm</strong>。<br>
                        面積 ＝ ${fracHtml("1", "2")} × 14 × 12 ＝ <strong>84cm<sup>2</sup></strong> である。
                    `,
                    selfCheck: [
                        'CH を (14 － x)cm と表したあと、(14 － x)² の展開で 14² ＝ 196 や −28x の符号を間違えていないか？見直しでは x ＝ 5 を代入して 15² － 9² ＝ 144 になるか確かめよう。',
                        '高さ AH ＝ 12cm を出したあと、面積を求めるときに底辺 14cm ではなく x ＝ 5cm を使っていないか？見直しでは底辺 BC ＝ 14cm を確認しよう。'
                    ]
                };
            }

            if (pattern === 1) {
                return {
                    problem: `
                        <div>
                            AB ＝ 5cm、BC ＝ 9cm、CA ＝ 8cm の △ABC がある。頂点 A から辺 BC へ垂線 AH をひいて高さを求め、△ABC の面積を求めなさい。
                        </div>
                        ${drawTriangleSvg(5, 8, 9)}
                    `,
                    answer: `<strong>高さ ＝ ${fracHtml("4√11", "3")}cm、面積 ＝ 6√11cm²</strong>`,
                    explanation: `
                        <strong>① BH ＝ x cm とおいて x を求める</strong><br>
                        BH ＝ x cm とすると、CH ＝ (9 － x)cm。<br>
                        AH<sup>2</sup> ＝ 5<sup>2</sup> － x<sup>2</sup> ＝ 8<sup>2</sup> － (9 － x)<sup>2</sup> より、<br>
                        25 － x<sup>2</sup> ＝ 64 － (81 － 18x ＋ x<sup>2</sup>)<br>
                        25 － x<sup>2</sup> ＝ －17 ＋ 18x － x<sup>2</sup><br>
                        18x ＝ 42 より、x ＝ ${fracHtml("7", "3")}（CH ＝ ${fracHtml("20", "3")}cm）である。<br><br>
                        <strong>② 高さと面積を求める</strong><br>
                        AH<sup>2</sup> ＝ 25 － (${fracHtml("7", "3")})<sup>2</sup> ＝ ${fracHtml("176", "9")} より、<strong>高さ ＝ ${fracHtml("4√11", "3")}cm</strong>。<br>
                        面積 ＝ ${fracHtml("1", "2")} × 9 × ${fracHtml("4√11", "3")} ＝ <strong>6√11cm<sup>2</sup></strong> である。
                    `,
                    selfCheck: [
                        `BH ＝ x ＝ ${fracHtml("7", "3")}cm と CH ＝ ${fracHtml("20", "3")}cm の合計が BC ＝ 9cm になっているか？見直しでは ${fracHtml("7", "3")} ＋ ${fracHtml("20", "3")} ＝ ${fracHtml("27", "3")} ＝ 9 を確認しよう。`,
                        '高さ AH² の計算で分数や √ の外へ出せる数を間違えていないか？見直しではルートを簡単にしたあと元の2乗に戻るか確かめよう。'
                    ]
                };
            }

            if (pattern === 2) {
                return {
                    problem: `
                        <div>
                            AB ＝ √13cm、BC ＝ 6cm、CA ＝ √37cm の △ABC がある。頂点 A から辺 BC へ垂線 AH をひいて高さを求め、△ABC の面積を求めなさい。
                        </div>
                        ${drawTriangleSvg(Math.sqrt(13), Math.sqrt(37), 6)}
                    `,
                    answer: `<strong>高さ ＝ 2√3cm、面積 ＝ 6√3cm²</strong>`,
                    explanation: `
                        <strong>① BH ＝ x cm とおいて x を求める</strong><br>
                        BH ＝ x cm とすると、CH ＝ (6 － x)cm。<br>
                        AH<sup>2</sup> ＝ (√13)<sup>2</sup> － x<sup>2</sup> ＝ (√37)<sup>2</sup> － (6 － x)<sup>2</sup> より、<br>
                        13 － x<sup>2</sup> ＝ 37 － (36 － 12x ＋ x<sup>2</sup>)<br>
                        13 － x<sup>2</sup> ＝ 1 ＋ 12x － x<sup>2</sup><br>
                        12x ＝ 12 より、x ＝ <strong>1</strong>（BH ＝ 1cm、CH ＝ 5cm）である。<br><br>
                        <strong>② 高さと面積を求める</strong><br>
                        AH<sup>2</sup> ＝ 13 － 1<sup>2</sup> ＝ 12 より、<strong>高さ ＝ 2√3cm</strong>。<br>
                        面積 ＝ ${fracHtml("1", "2")} × 6 × 2√3 ＝ <strong>6√3cm<sup>2</sup></strong> である。
                    `,
                    selfCheck: [
                        '辺の長さに √ がついているとき、2乗して 13 や 37 にする計算を間違えていないか？見直しでは (√A)² ＝ A を確認しよう。',
                        '高さ AH² ＝ 12 から平方根をとるとき、√12 ＝ 2√3 に直せているか？見直しでは (2√3)² ＝ 4 × 3 ＝ 12 に戻るか確かめよう。'
                    ]
                };
            }

            return {
                problem: `
                    <div>
                        AD // BC、AD ＝ 3cm、BC ＝ 9cm、AB ＝ 5cm、CD ＝ √13cm の台形 ABCD がある。頂点 A、D から辺 BC へ垂線 AH、DI をひいて高さを求め、台形 ABCD の面積を求めなさい。
                    </div>
                    ${drawTrapezoidSvg(3, 9, 3)}
                `,
                answer: `<strong>高さ ＝ 3cm、面積 ＝ 18cm²</strong>`,
                explanation: `
                    <strong>① 垂線でできる底辺の差（9 － 3 ＝ 6cm）のうち、短い方を x cm とおく</strong><br>
                    HI ＝ AD ＝ 3cm なので、BH ＋ IC ＝ 9 － 3 ＝ 6cm。<br>
                    短い方 IC ＝ x cm とすると、BH ＝ (9 － 3 － x) ＝ (6 － x)cm。<br>
                    高さの2乗が等しいことから、<br>
                    (√13)<sup>2</sup> － x<sup>2</sup> ＝ 5<sup>2</sup> － (6 － x)<sup>2</sup><br>
                    13 － x<sup>2</sup> ＝ 25 － (36 － 12x ＋ x<sup>2</sup>)<br>
                    13 － x<sup>2</sup> ＝ －11 ＋ 12x － x<sup>2</sup><br>
                    12x ＝ 24 より、x ＝ <strong>2</strong>（IC ＝ 2cm、BH ＝ 4cm）である。<br><br>
                    <strong>② 高さと台形の面積を求める</strong><br>
                    高さの2乗 ＝ 13 － 2<sup>2</sup> ＝ 9 より、<strong>高さ ＝ 3cm</strong>。<br>
                    台形の面積 ＝ ${fracHtml("1", "2")} × (3 ＋ 9) × 3 ＝ <strong>18cm<sup>2</sup></strong> である。
                `,
                selfCheck: [
                    '台形の底辺から上底を引いた残り（9 － 3 ＝ 6cm）を、短い方 x と (9 － 3 － x) に正しく分けられたか？見直しでは BH ＋ IC ＝ 4 ＋ 2 ＝ 6 を確認しよう。',
                    '台形の面積を求めるとき、三角形の面積と間違えて 1/2 を2回掛けたり、(上底＋下底) を足し忘れたりしていないか？見直しでは「(上底＋下底)×高さ÷2」を指差し確認しよう。'
                ]
            };
        }
    },
    "中線定理(パップスの定理)": {
        category: "直線図形",
        level: "難関私立",
        formula: `
            <div><strong>中線定理（パップスの定理）</strong>：△ABC の辺 BC の中点を M とすると、<br><strong>AB<sup>2</sup> ＋ AC<sup>2</sup> ＝ 2(AM<sup>2</sup> ＋ BM<sup>2</sup>)</strong>（BM ＝ CM なので 2(AM<sup>2</sup> ＋ CM<sup>2</sup>) とも書ける）が成り立つ。<strong>むしろ証明の考え方で長さを求めることが大切。</strong></div>
            <div style="margin-top: 6px; padding: 7px 9px; background: #f8fafc; border-left: 3px solid #2563eb; border-radius: 4px; font-size: 12px; line-height: 1.55;">
                <strong>【証明】</strong> 頂点 A から直線 BC へ垂線 AH をおろし、BM ＝ CM ＝ m、MH ＝ d とする（H が B 側にあるとき BH ＝ m － d、CH ＝ m ＋ d）。<br>
                三平方の定理より AB<sup>2</sup> ＝ AH<sup>2</sup> ＋ (m － d)<sup>2</sup>、AC<sup>2</sup> ＝ AH<sup>2</sup> ＋ (m ＋ d)<sup>2</sup>。<br>
                辺々を足すと <strong>AB<sup>2</sup> ＋ AC<sup>2</sup></strong> ＝ 2AH<sup>2</sup> ＋ 2m<sup>2</sup> ＋ 2d<sup>2</sup> ＝ <strong>2(AH<sup>2</sup> ＋ d<sup>2</sup>) ＋ 2m<sup>2</sup></strong>。<br>
                直角三角形 AMH で AH<sup>2</sup> ＋ d<sup>2</sup> ＝ AM<sup>2</sup> なので、<strong>AB<sup>2</sup> ＋ AC<sup>2</sup> ＝ 2(AM<sup>2</sup> ＋ BM<sup>2</sup>)</strong> が導かれる。
            </div>
            <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(225px, 1fr)); gap: 8px;">
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">中線定理の関係（BM ＝ CM）</div>
                    <svg viewBox="0 0 240 165" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                        <polygon points="86,26 32,124 118,124" fill="rgba(37, 99, 235, 0.14)" stroke="none"/>
                        <polygon points="86,26 118,124 204,124" fill="rgba(13, 148, 136, 0.14)" stroke="none"/>
                        <polygon points="86,26 32,124 204,124" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <line x1="86" y1="26" x2="118" y2="124" stroke="#dc2626" stroke-width="1.6"/>

                        <line x1="72" y1="120" x2="78" y2="128" stroke="#0f766e" stroke-width="1.4"/>
                        <line x1="158" y1="120" x2="164" y2="128" stroke="#0f766e" stroke-width="1.4"/>

                        <text x="86" y="13" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="24" y="131" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="212" y="131" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <text x="118" y="136" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">M</text>

                        <text x="52" y="68" font-size="10" font-weight="bold" text-anchor="end" dominant-baseline="central" fill="#2563eb">AB</text>
                        <text x="162" y="68" font-size="10" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#0f766e">AC</text>
                        <text x="108" y="76" font-size="10" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#dc2626">AM</text>

                        <text x="120" y="155" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">AB² ＋ AC² ＝ 2(AM² ＋ BM²)</text>
                    </svg>
                </div>

                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">証明の補助線（垂線 AH と中点 M）</div>
                    <svg viewBox="0 0 240 165" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                        <polygon points="94,24 94,124 126,124" fill="rgba(220, 38, 38, 0.14)" stroke="none"/>
                        <polygon points="94,24 38,124 198,124" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                        <line x1="94" y1="24" x2="94" y2="124" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
                        <line x1="94" y1="24" x2="126" y2="124" stroke="#2563eb" stroke-width="1.5"/>
                        <polyline points="94,116 102,116 102,124" fill="none" stroke="#dc2626" stroke-width="1.2"/>

                        <text x="94" y="13" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="28" y="131" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="208" y="131" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <text x="90" y="135" font-size="10" font-weight="bold" text-anchor="end" dominant-baseline="central" fill="#dc2626">H</text>
                        <text x="128" y="135" font-size="10" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#2563eb">M</text>

                        <text x="84" y="76" font-size="9.5" font-weight="bold" text-anchor="end" dominant-baseline="central" fill="#dc2626">AH</text>
                        <text x="115" y="74" font-size="9.5" font-weight="bold" text-anchor="start" dominant-baseline="central" fill="#2563eb">AM</text>
                        <text x="110" y="114" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">d</text>

                        <text x="120" y="155" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">BM ＝ CM ＝ m</text>
                    </svg>
                </div>
            </div>
        `,
        selfCheck: [
            '中線定理の式 AB² ＋ AC² ＝ 2(AM² ＋ BM²) で、右辺の 2 倍を掛け忘れていないか？見直しでは必ずカッコの外に「2」がついているか指差し確認しよう。',
            'BM（または CM）の長さを、辺 BC 全体の長さと勘違いしてそのまま代入していないか？見直しでは M が BC の中点であることを確認し、BC ÷ 2 を代入しよう。',
            '2乗の計算（6² ＝ 36、8² ＝ 64 など）や平方根をとるときのルート整理を間違えていないか？見直しでは求めた長さの2乗を元の式に代入して左辺と右辺が一致するか検算しよう。'
        ],
        generateRandom: function () {
            const { rotatePoints, getViewBox } = window.createFigureRotator({ cx: 125, cy: 80, pad: 22 });

            const fracHtml = (num, den) =>
                `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

            // 問題図形：色なし（背景 #ffffff、図形塗りつぶし #f8fafc、線・文字 #0f172a）・与えられた辺の比率に合わせて正確に作図
            const drawMedianSvg = (sideAB, sideAC, sideBC, showMedian) => {
                const maxSide = Math.max(sideAB, sideAC, sideBC, 1);
                const scale = 128 / maxSide;
                const bcPx = Math.max(68, sideBC * scale);
                const abPx = Math.max(56, sideAB * scale);
                const acPx = Math.max(56, sideAC * scale);

                // 三角形の底辺 BC を水平におき、AB, AC の長さ比から頂点 A の位置を正確に算出
                const rawCosB = (abPx * abPx + bcPx * bcPx - acPx * acPx) / (2 * abPx * bcPx);
                const cosB = Math.min(0.92, Math.max(-0.92, rawCosB));
                const sinB = Math.sqrt(Math.max(0.12, 1 - cosB * cosB));
                const hPx = abPx * sinB;
                const bxOffset = abPx * cosB;

                const gxOffset = (bcPx + bxOffset) / 3;
                const gyOffset = hPx / 3;
                const cxBase = 125 - gxOffset;
                const cyBase = 80 + gyOffset;

                const B = { x: +cxBase.toFixed(2), y: +cyBase.toFixed(2) };
                const C = { x: +(cxBase + bcPx).toFixed(2), y: +cyBase.toFixed(2) };
                const A = { x: +(cxBase + bxOffset).toFixed(2), y: +(cyBase - hPx).toFixed(2) };
                const M = { x: +((B.x + C.x) / 2).toFixed(2), y: +((B.y + C.y) / 2).toFixed(2) };

                const center = { x: 125, y: 80 };
                const outward = (pt, dist) => {
                    const vx = pt.x - center.x;
                    const vy = pt.y - center.y;
                    const len = Math.hypot(vx, vy) || 1;
                    return {
                        x: +(pt.x + (vx / len) * dist).toFixed(2),
                        y: +(pt.y + (vy / len) * dist).toFixed(2)
                    };
                };

                const labelM = { x: M.x, y: +(M.y + 13).toFixed(2) };

                const [pA, pB, pC, pM, lA, lB, lC, lM] = rotatePoints([
                    A, B, C, M,
                    outward(A, 13),
                    outward(B, 14),
                    outward(C, 14),
                    labelM
                ]);

                const activePts = showMedian ? [pA, pB, pC, pM, lA, lB, lC, lM] : [pA, pB, pC, lA, lB, lC];

                return `
                    <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                        <svg viewBox="${getViewBox(activePts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                            <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                            ${showMedian ? `<line x1="${pA.x}" y1="${pA.y}" x2="${pM.x}" y2="${pM.y}" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,2"/>` : ""}
                            <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            ${showMedian ? `<text x="${lM.x}" y="${lM.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">M</text>` : ""}
                        </svg>
                    </div>
                `;
            };

            const pattern = Math.floor(Math.random() * 3);

            if (pattern === 0) {
                const cases = [
                    { ab: 6, ac: 8, bc: 10, bm: 5, sumSq: 100, bmSq: 25, amSq: 25, amStr: "5cm" },
                    { ab: 7, ac: 5, bc: 6, bm: 3, sumSq: 74, bmSq: 9, amSq: 28, amStr: "2√7cm" },
                    { ab: 8, ac: 6, bc: 6, bm: 3, sumSq: 100, bmSq: 9, amSq: 41, amStr: "√41cm" },
                    { ab: 9, ac: 7, bc: 8, bm: 4, sumSq: 130, bmSq: 16, amSq: 49, amStr: "7cm" }
                ];
                const c = cases[Math.floor(Math.random() * cases.length)];

                return {
                    problem: `
                        <div>
                            AB ＝ ${c.ab}cm、AC ＝ ${c.ac}cm、BC ＝ ${c.bc}cm の △ABC がある。辺 BC の中点を M とするとき、中線 AM の長さを求めなさい。
                        </div>
                        ${drawMedianSvg(c.ab, c.ac, c.bc, true)}
                    `,
                    answer: `<strong>${c.amStr}</strong>`,
                    explanation: `
                        <strong>① BM の長さを求める</strong><br>
                        M は辺 BC の中点なので、BM ＝ ${fracHtml("1", "2")}BC ＝ ${fracHtml(c.bc, "2")} ＝ <strong>${c.bm}cm</strong> である。<br><br>
                        <strong>② 中線定理に当てはめて AM を求める</strong><br>
                        AB<sup>2</sup> ＋ AC<sup>2</sup> ＝ 2(AM<sup>2</sup> ＋ BM<sup>2</sup>) より、<br>
                        ${c.ab}<sup>2</sup> ＋ ${c.ac}<sup>2</sup> ＝ 2(AM<sup>2</sup> ＋ ${c.bm}<sup>2</sup>)<br>
                        ${c.sumSq} ＝ 2(AM<sup>2</sup> ＋ ${c.bmSq})<br>
                        ${c.sumSq / 2} ＝ AM<sup>2</sup> ＋ ${c.bmSq} なので、AM<sup>2</sup> ＝ ${c.amSq}。<br>
                        AM ＞ 0 より、AM ＝ <strong>${c.amStr}</strong> である。
                    `,
                    selfCheck: [
                        `BM に BC ＝ ${c.bc}cm をそのまま代入せず、半分にして ${c.bm}cm とできたか？見直しでは BC ÷ 2 ＝ ${c.bm}cm を確認しよう。`,
                        `2(AM<sup>2</sup> ＋ ${c.bmSq}) ＝ ${c.sumSq} を解くとき、両辺を 2 で割るのを忘れていないか？見直しでは求めた AM ＝ ${c.amStr} を元の式に代入して左辺と右辺が一致するか確かめよう。`
                    ]
                };
            }

            if (pattern === 1) {
                const cases = [
                    { ab: 6, bc: 8, bm: 4, amStr: "5cm", amSq: 25, acSq: 46, acStr: "√46cm" },
                    { ab: 7, bc: 6, bm: 3, amStr: "4cm", amSq: 16, acSq: 1, acStr: "1cm" },
                    { ab: 5, bc: 6, bm: 3, amStr: "4cm", amSq: 16, acSq: 25, acStr: "5cm" },
                    { ab: 4, bc: 6, bm: 3, amStr: "3cm", amSq: 9, acSq: 20, acStr: "2√5cm" }
                ];
                const c = cases[Math.floor(Math.random() * cases.length)];

                return {
                    problem: `
                        <div>
                            △ABC の辺 BC の中点を M とする。AB ＝ ${c.ab}cm、BC ＝ ${c.bc}cm、中線 AM ＝ ${c.amStr} のとき、辺 AC の長さを求めなさい。
                        </div>
                        ${drawMedianSvg(c.ab, Math.sqrt(c.acSq), c.bc, true)}
                    `,
                    answer: `<strong>${c.acStr}</strong>`,
                    explanation: `
                        <strong>① BM の長さを求める</strong><br>
                        M は辺 BC の中点なので、BM ＝ ${fracHtml(c.bc, "2")} ＝ <strong>${c.bm}cm</strong> である。<br><br>
                        <strong>② 中線定理に当てはめて AC を求める</strong><br>
                        AB<sup>2</sup> ＋ AC<sup>2</sup> ＝ 2(AM<sup>2</sup> ＋ BM<sup>2</sup>) より、<br>
                        ${c.ab}<sup>2</sup> ＋ AC<sup>2</sup> ＝ 2{(${c.amStr})<sup>2</sup> ＋ ${c.bm}<sup>2</sup>}<br>
                        ${c.ab * c.ab} ＋ AC<sup>2</sup> ＝ 2(${c.amSq} ＋ ${c.bm * c.bm}) ＝ ${2 * (c.amSq + c.bm * c.bm)}<br>
                        AC<sup>2</sup> ＝ ${2 * (c.amSq + c.bm * c.bm) - c.ab * c.ab}。<br>
                        AC ＞ 0 より、AC ＝ <strong>${c.acStr}</strong> である。
                    `,
                    selfCheck: [
                        `右辺の 2(AM<sup>2</sup> ＋ BM<sup>2</sup>) を計算するとき、カッコの中を足してから 2 倍できているか？見直しでは (${c.amSq} ＋ ${c.bm * c.bm}) × 2 ＝ ${2 * (c.amSq + c.bm * c.bm)} を計算し直そう。`,
                        `AC<sup>2</sup> ＝ ${c.acSq} から平方根をとるとき、√ の外へ出せる数を出し忘れていないか？見直しでは (${c.acStr})<sup>2</sup> ＝ ${c.acSq} に戻るか確かめよう。`
                    ]
                };
            }

            const cases = [
                { ab: 6, ac: 4, amStr: "√10cm", amSq: 10, bmSq: 16, bmVal: 4, bmStr: "4cm", bcVal: 8, bcStr: "8cm" },
                { ab: 5, ac: 3, amStr: "√10cm", amSq: 10, bmSq: 7, bmVal: Math.sqrt(7), bmStr: "√7cm", bcVal: 2 * Math.sqrt(7), bcStr: "2√7cm" },
                { ab: 8, ac: 6, amStr: "5cm", amSq: 25, bmSq: 25, bmVal: 5, bmStr: "5cm", bcVal: 10, bcStr: "10cm" },
                { ab: 7, ac: 5, amStr: "2√7cm", amSq: 28, bmSq: 9, bmVal: 3, bmStr: "3cm", bcVal: 6, bcStr: "6cm" }
            ];
            const c = cases[Math.floor(Math.random() * cases.length)];

            return {
                problem: `
                    <div>
                        △ABC の辺 BC の中点を M とする。AB ＝ ${c.ab}cm、AC ＝ ${c.ac}cm、中線 AM ＝ ${c.amStr} のとき、辺 BC の長さを求めなさい。
                    </div>
                    ${drawMedianSvg(c.ab, c.ac, c.bcVal, true)}
                `,
                answer: `<strong>${c.bcStr}</strong>`,
                explanation: `
                    <strong>① 中線定理に当てはめて BM<sup>2</sup> を求める</strong><br>
                    AB<sup>2</sup> ＋ AC<sup>2</sup> ＝ 2(AM<sup>2</sup> ＋ BM<sup>2</sup>) より、<br>
                    ${c.ab}<sup>2</sup> ＋ ${c.ac}<sup>2</sup> ＝ 2{(${c.amStr})<sup>2</sup> ＋ BM<sup>2</sup>}<br>
                    ${c.ab * c.ab + c.ac * c.ac} ＝ 2(${c.amSq} ＋ BM<sup>2</sup>)<br>
                    ${(c.ab * c.ab + c.ac * c.ac) / 2} ＝ ${c.amSq} ＋ BM<sup>2</sup> なので、BM<sup>2</sup> ＝ ${c.bmSq}。<br>
                    BM ＞ 0 より、BM ＝ <strong>${c.bmStr}</strong> である。<br><br>
                    <strong>② 辺 BC の長さを求める</strong><br>
                    M は辺 BC の中点なので、BC ＝ 2BM ＝ <strong>${c.bcStr}</strong> である。
                `,
                selfCheck: [
                    `BM ＝ ${c.bmStr} を求めたあと、2 倍して BC ＝ ${c.bcStr} にするのを忘れていないか？見直しでは問題文が「中線 AM」ではなく「辺 BC」を求めているか確認しよう。`,
                    `AM ＝ ${c.amStr} の2乗を計算するとき、2乗の扱いを間違えていないか？見直しでは (${c.amStr})<sup>2</sup> ＝ ${c.amSq} を確かめよう。`
                ]
            };
        }
    },
     "フェルマー点": {
        category: "直線図形",
        level: "難関私立",
        formula: `
            <div><strong>フェルマー点と最短距離</strong>：どの内角も 120° 以上を持たない △ABC において、<strong>∠APB ＝ ∠BPC ＝ ∠CPA ＝ 120°</strong> を満たす点 P を<strong>フェルマー点</strong>という。点 P は <strong>PA ＋ PB ＋ PC が最短</strong>となる点であり、1辺の外側に正三角形をつくったときの頂点と反対の頂点を結ぶ線分の長さが最短距離になる。</div>
            <div style="margin-top: 6px; padding: 7px 9px; background: #f8fafc; border-left: 3px solid #2563eb; border-radius: 4px; font-size: 12px; line-height: 1.55;">
                <strong>【証明】</strong> 辺 AB の外側に正三角形 ABB′ をつくる。△APB を A を中心に 60° 回転すると、B は B′ に移り、P は P′ に移る。<br>
                回転より <strong>PB ＝ P′B′</strong>、また ∠PAP′ ＝ 60° かつ AP ＝ AP′ なので △PAP′ は正三角形となり <strong>PA ＝ PP′</strong>。<br>
                ∠AP′B′ ＝ ∠APB ＝ 120° かつ ∠PP′A ＝ 60° なので、P が線分 CP′ 上にあり ∠APC ＝ 120° のとき、<strong>PA ＋ PB ＋ PC ＝ P′B′ ＋ PP′ ＋ PC</strong> が一直線となって最短となり、その長さは <strong>CB′</strong> に等しい。
            </div>
            <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(225px, 1fr)); gap: 8px;">
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">フェルマー点 P（不等辺三角形・各角 120°）</div>
                    <svg viewBox="0 0 240 165" width="240" height="165" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                        <polygon points="86,22 32,124 101.6,93.7" fill="#dbeafe" stroke="none"/>
                        <polygon points="32,124 208,124 101.6,93.7" fill="#ccfbf1" stroke="none"/>
                        <polygon points="86,22 101.6,93.7 208,124" fill="#fee2e2" stroke="none"/>
                        <polygon points="86,22 32,124 208,124" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                        <line x1="101.6" y1="93.7" x2="86" y2="22" stroke="#dc2626" stroke-width="1.5"/>
                        <line x1="101.6" y1="93.7" x2="32" y2="124" stroke="#2563eb" stroke-width="1.5"/>
                        <line x1="101.6" y1="93.7" x2="208" y2="124" stroke="#0f766e" stroke-width="1.5"/>
                        <text x="86" y="14" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
                        <text x="22" y="136" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">B</text>
                        <text x="218" y="136" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">C</text>
                        <text x="96" y="103" font-size="9.5" font-weight="bold" text-anchor="end" fill="#0f172a">P</text>
                        <text x="80" y="85" font-size="8.5" font-weight="bold" text-anchor="middle" fill="#2563eb">120°</text>
                        <text x="104" y="114" font-size="8.5" font-weight="bold" text-anchor="middle" fill="#0f766e">120°</text>
                        <text x="122" y="84" font-size="8.5" font-weight="bold" text-anchor="middle" fill="#dc2626">120°</text>
                    </svg>
                </div>

                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">証明：60°回転と一直線になる最短経路</div>
                    <svg viewBox="0 0 240 165" width="240" height="165" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                        <polygon points="112,26 76,98 31.65,30.82" fill="#ccfbf1" stroke="none"/>
                        <polygon points="112,26 76,98 114.78,72.38" fill="#dbeafe" stroke="none"/>
                        <polygon points="112,26 114.78,72.38 73.22,51.60" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="2.5,2"/>

                        <polygon points="112,26 76,98 206,118" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                        <polyline points="112,26 31.65,30.82 76,98" fill="none" stroke="#0f766e" stroke-width="1.5"/>
                        <line x1="114.78" y1="72.38" x2="76" y2="98" stroke="#2563eb" stroke-width="1.4"/>
                        <line x1="114.78" y1="72.38" x2="112" y2="26" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <line x1="73.22" y1="51.60" x2="112" y2="26" stroke="#0f766e" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <line x1="31.65" y1="30.82" x2="206" y2="118" stroke="#dc2626" stroke-width="1.8"/>

                        <circle cx="73.22" cy="51.60" r="2.2" fill="#dc2626"/>
                        <circle cx="114.78" cy="72.38" r="2.2" fill="#dc2626"/>

                        <text x="114" y="15" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
                        <text x="74" y="112" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">B</text>
                        <text x="214" y="122" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">C</text>
                        <text x="21" y="29" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f766e">B′</text>
                        <text x="68" y="42" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#dc2626">P′</text>
                        <text x="122" y="66" font-size="9.5" font-weight="bold" text-anchor="start" fill="#dc2626">P</text>
                        <text x="98" y="42" font-size="8" font-weight="bold" text-anchor="middle" fill="#dc2626">60°</text>
                        <text x="120" y="158" font-size="9" font-weight="bold" text-anchor="middle" fill="#dc2626">PA＋PB＋PC ＝ CB′</text>
                    </svg>
                    <div style="margin-top: 4px; font-size: 11px; font-weight: bold; color: #dc2626;">この図形を書けるようになることが大切！</div>
                </div>
            </div>
        `,
        selfCheck: [
            "外側に正三角形をつくったとき、△ABC の内角（60° など）と正三角形の 60° を合わせて、外側の頂点ができる角（120° など）を正しく求められているか？見直しでは角の和・差を図で確認しよう。",
            "直角三角形をつくるとき、斜辺の2乗と他の2辺の2乗の和・差を間違えていないか？見直しでは垂線をおろしてできた直角三角形の辺の長さを一つずつ確かめよう。",
            "最後に平方根をとるとき、√ の外へ出せる数を出し忘れていないか？見直しでは答えを2乗して元の数値に戻るか検算しよう。"
        ],
        generateRandom: function () {
            const { rotatePoints, getViewBox } = window.createFigureRotator({ cx: 125, cy: 80, pad: 22 });

            const fracHtml = (num, den) =>
                `<span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;"><span style="padding: 0 2px;">${num}</span><span style="border-top: 1px solid currentColor; width: 100%; text-align: center; padding: 1px 2px 0;">${den}</span></span>`;

            const computeTriangleCoords = (sideAB, sideBC, angleBDeg) => {
                const maxSide = Math.max(sideAB, sideBC, 1);
                const scale = 105 / maxSide;
                const abPx = sideAB * scale;
                const bcPx = sideBC * scale;
                const radB = (angleBDeg * Math.PI) / 180;

                const hPx = abPx * Math.sin(radB);
                const bxShift = abPx * Math.cos(radB);

                const gxOffset = (bcPx + bxShift) / 3;
                const gyOffset = hPx / 3;
                const cxBase = 125 - gxOffset;
                const cyBase = 82 + gyOffset;

                const B = { x: +cxBase.toFixed(2), y: +cyBase.toFixed(2) };
                const C = { x: +(cxBase + bcPx).toFixed(2), y: +cyBase.toFixed(2) };
                const A = { x: +(cxBase + bxShift).toFixed(2), y: +(cyBase - hPx).toFixed(2) };

                // 辺 BC の外側に正三角形 BCC' をつくる（A の反対側、SVG上では下向き）
                const bcDx = C.x - B.x;
                const bcDy = C.y - B.y;
                const c60 = 0.5;
                const s60 = Math.sqrt(3) / 2;
                const C2 = {
                    x: +(B.x + bcDx * c60 - bcDy * s60).toFixed(2),
                    y: +(B.y + bcDx * s60 + bcDy * c60).toFixed(2)
                };

                // フェルマー点 P（∠APB = ∠BPC = ∠CPA = 120°）：∠ABC = 60° のときは A から AC' に下ろした垂線の足付近または外接円交点
                // C を中心に -60° 回転した点 A'（AB の外側の正三角形頂点）と B を結ぶ線分と AC' の交点をフェルマー点 P として算出
                const baDx = A.x - B.x;
                const baDy = A.y - B.y;
                const B2 = {
                    x: +(B.x + baDx * c60 + baDy * s60).toFixed(2),
                    y: +(B.y - baDx * s60 + baDy * c60).toFixed(2)
                };

                // 線分 AC' と線分 B'C の交点をフェルマー点 P とする
                const lineIntersect = (p1, p2, p3, p4) => {
                    const x1 = p1.x, y1 = p1.y, x2 = p2.x, y2 = p2.y;
                    const x3 = p3.x, y3 = p3.y, x4 = p4.x, y4 = p4.y;
                    const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
                    if (Math.abs(denom) < 1e-6) {
                        return {
                            x: +((x1 + x2 + x3 + x4) / 4).toFixed(2),
                            y: +((y1 + y2 + y3 + y4) / 4).toFixed(2)
                        };
                    }
                    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / denom;
                    return {
                        x: +(x1 + t * (x2 - x1)).toFixed(2),
                        y: +(y1 + t * (y2 - y1)).toFixed(2)
                    };
                };

                const P = lineIntersect(A, C2, B2, C);

                // B を中心に +60° 回転した点 P'（PC を B 中心に 60° 回転して AC' 上へ移す）
                const bpDx = P.x - B.x;
                const bpDy = P.y - B.y;
                const P2 = {
                    x: +(B.x + bpDx * c60 - bpDy * s60).toFixed(2),
                    y: +(B.y + bpDx * s60 + bpDy * c60).toFixed(2)
                };

                return { A, B, C, C2, B2, P, P2 };
            };

            const drawFermatSvg = (sideAB, sideBC, angleBDeg, labelP) => {
                const { A, B, C, P } = computeTriangleCoords(sideAB, sideBC, angleBDeg);

                const center = { x: 125, y: 82 };
                const outward = (pt, dist) => {
                    const vx = pt.x - center.x;
                    const vy = pt.y - center.y;
                    const len = Math.hypot(vx, vy) || 1;
                    return {
                        x: +(pt.x + (vx / len) * dist).toFixed(2),
                        y: +(pt.y + (vy / len) * dist).toFixed(2)
                    };
                };

                const labelPPt = { x: +(P.x + 9).toFixed(2), y: +(P.y + 8).toFixed(2) };

                const [pA, pB, pC, pP, lA, lB, lC, lP] = rotatePoints([
                    A, B, C, P,
                    outward(A, 13),
                    outward(B, 14),
                    outward(C, 14),
                    labelPPt
                ]);

                return `
                    <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                        <svg viewBox="${getViewBox([pA, pB, pC, pP, lA, lB, lC, lP])}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                            <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                            <line x1="${pP.x}" y1="${pP.y}" x2="${pA.x}" y2="${pA.y}" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3,2"/>
                            <line x1="${pP.x}" y1="${pP.y}" x2="${pB.x}" y2="${pB.y}" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3,2"/>
                            <line x1="${pP.x}" y1="${pP.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3,2"/>
                            <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            <text x="${lP.x}" y="${lP.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${labelP}</text>
                        </svg>
                    </div>
                `;
            };

            const drawExplanationFormulaStyleSvg = (sideAB, sideBC, angleBDeg, labelP, bottomLabel) => {
                const { A, B, C, C2, P, P2 } = computeTriangleCoords(sideAB, sideBC, angleBDeg);

                const center = { x: 125, y: 82 };
                const outward = (pt, dist) => {
                    const vx = pt.x - center.x;
                    const vy = pt.y - center.y;
                    const len = Math.hypot(vx, vy) || 1;
                    return {
                        x: +(pt.x + (vx / len) * dist).toFixed(2),
                        y: +(pt.y + (vy / len) * dist).toFixed(2)
                    };
                };

                const [pA, pB, pC, pC2, pP, pP2, lA, lB, lC, lC2, lP, lP2] = rotatePoints([
                    A, B, C, C2, P, P2,
                    outward(A, 13),
                    outward(B, 14),
                    outward(C, 14),
                    outward(C2, 14),
                    { x: +(P.x + 9).toFixed(2), y: +(P.y - 7).toFixed(2) },
                    { x: +(P2.x - 9).toFixed(2), y: +(P2.y + 8).toFixed(2) }
                ]);

                return `
                    <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                        <svg viewBox="${getViewBox([pA, pB, pC, pC2, pP, pP2, lA, lB, lC, lC2, lP, lP2])}" width="240" height="165" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                            <polygon points="${pB.x},${pB.y} ${pC.x},${pC.y} ${pC2.x},${pC2.y}" fill="#ccfbf1" stroke="none"/>
                            <polygon points="${pB.x},${pB.y} ${pC.x},${pC.y} ${pP.x},${pP.y}" fill="#dbeafe" stroke="none"/>
                            <polygon points="${pB.x},${pB.y} ${pP.x},${pP.y} ${pP2.x},${pP2.y}" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="2.5,2"/>

                            <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                            <polyline points="${pB.x},${pB.y} ${pC2.x},${pC2.y} ${pC.x},${pC.y}" fill="none" stroke="#0f766e" stroke-width="1.5" stroke-linejoin="round"/>
                            <line x1="${pP.x}" y1="${pP.y}" x2="${pA.x}" y2="${pA.y}" stroke="#2563eb" stroke-width="1.4"/>
                            <line x1="${pP.x}" y1="${pP.y}" x2="${pB.x}" y2="${pB.y}" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3,2"/>
                            <line x1="${pP.x}" y1="${pP.y}" x2="${pC.x}" y2="${pC.y}" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3,2"/>
                            <line x1="${pP2.x}" y1="${pP2.y}" x2="${pB.x}" y2="${pB.y}" stroke="#0f766e" stroke-width="1.3" stroke-dasharray="3,2"/>
                            <line x1="${pA.x}" y1="${pA.y}" x2="${pC2.x}" y2="${pC2.y}" stroke="#dc2626" stroke-width="1.8"/>

                            <circle cx="${pP2.x}" cy="${pP2.y}" r="2.2" fill="#dc2626"/>
                            <circle cx="${pP.x}" cy="${pP.y}" r="2.2" fill="#dc2626"/>

                            <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            <text x="${lC2.x}" y="${lC2.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">C′</text>
                            <text x="${lP2.x}" y="${lP2.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">${labelP}′</text>
                            <text x="${lP.x}" y="${lP.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">${labelP}</text>
                        </svg>
                        <div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #dc2626;">${bottomLabel}</div>
                    </div>
                `;
            };

            const pattern = Math.floor(Math.random() * 3);

            if (pattern === 0) {
                return {
                    problem: `
                        <div>
                            AB ＝ 6、BC ＝ 5、∠ABC ＝ 60° の △ABC において、AD ＋ BD ＋ CD が最短となるとき、その長さを求めなさい。
                        </div>
                        ${drawFermatSvg(6, 5, 60, "D")}
                    `,
                    answer: `<strong>√91</strong>`,
                    explanation: `
                        <strong>① フェルマー点 D の性質と外側の正三角形をつくる</strong><br>
                        AD ＋ BD ＋ CD が最短になる点 D はフェルマー点（∠ADB ＝ ∠BDC ＝ ∠CDA ＝ 120°）である。<br>
                        辺 BC の外側に正三角形 BCC′ をつくると、AD ＋ BD ＋ CD の最短距離は線分 AC′ の長さに等しくなる。<br><br>
                        <strong>② △ABC′ で AC′ の長さを求める</strong><br>
                        ∠ABC ＝ 60° かつ正三角形 BCC′ の角 ∠CBC′ ＝ 60° なので、∠ABC′ ＝ 60° ＋ 60° ＝ 120°。<br>
                        頂点 C′ から直線 AB の延長線へ垂線 C′H をひくと、△BC′H は 30°、60°、90° の直角三角形になり、<br>
                        BH ＝ 5 × ${fracHtml("1", "2")} ＝ ${fracHtml("5", "2")}、C′H ＝ 5 × ${fracHtml("√3", "2")} ＝ ${fracHtml("5√3", "2")}。<br>
                        AH ＝ 6 ＋ ${fracHtml("5", "2")} ＝ ${fracHtml("17", "2")} なので、直角三角形 AC′H で三平方の定理より<br>
                        AC′<sup>2</sup> ＝ (${fracHtml("17", "2")})<sup>2</sup> ＋ (${fracHtml("5√3", "2")})<sup>2</sup> ＝ ${fracHtml("289", "4")} ＋ ${fracHtml("75", "4")} ＝ ${fracHtml("364", "4")} ＝ 91。<br>
                        AC′ ＞ 0 なので、最短距離は <strong>√91</strong> である。
                        ${drawExplanationFormulaStyleSvg(6, 5, 60, "D", "AD＋BD＋CD ＝ AC′")}
                    `,
                    selfCheck: [
                        "∠ABC′ を 60° と勘違いせず、60° ＋ 60° ＝ 120° と正しく求められたか？見直しでは BA と BC′ が作る角の大きさを図で確認しよう。",
                        "AH の長さを 6 － 5/2 ではなく、B をはさんで反対側にあるため 6 ＋ 5/2 ＝ 17/2 と足し算できたか？見直しでは A・B・H の位置関係を図で確かめよう。"
                    ]
                };
            }

            if (pattern === 1) {
                return {
                    problem: `
                        <div>
                            AB ＝ 4、BC ＝ 3、∠ABC ＝ 60° の △ABC において、点 P をとるとき PA ＋ PB ＋ PC の最小値を求めなさい。
                        </div>
                        ${drawFermatSvg(4, 3, 60, "P")}
                    `,
                    answer: `<strong>√37</strong>`,
                    explanation: `
                        <strong>① 外側に正三角形 BCC′ をつくって最短線分 AC′ に移す</strong><br>
                        PA ＋ PB ＋ PC の最小値は、辺 BC の外側に正三角形 BCC′ をつくったときの線分 AC′ の長さに等しい。<br><br>
                        <strong>② 直角三角形 AC′H で AC′ を求める</strong><br>
                        ∠ABC′ ＝ 60° ＋ 60° ＝ 120° なので、BA の延長線に垂線 C′H をひくと、<br>
                        BH ＝ 3 × ${fracHtml("1", "2")} ＝ ${fracHtml("3", "2")}、C′H ＝ 3 × ${fracHtml("√3", "2")} ＝ ${fracHtml("3√3", "2")}。<br>
                        AH ＝ 4 ＋ ${fracHtml("3", "2")} ＝ ${fracHtml("11", "2")} より、<br>
                        AC′<sup>2</sup> ＝ (${fracHtml("11", "2")})<sup>2</sup> ＋ (${fracHtml("3√3", "2")})<sup>2</sup> ＝ ${fracHtml("121", "4")} ＋ ${fracHtml("27", "4")} ＝ ${fracHtml("148", "4")} ＝ 37。<br>
                        よって、最小値は <strong>√37</strong> である。
                        ${drawExplanationFormulaStyleSvg(4, 3, 60, "P", "PA＋PB＋PC ＝ AC′")}
                    `,
                    selfCheck: [
                        "正三角形 BCC′ の 1 辺 BC ＝ 3 からつくった直角三角形 BC′H の辺の比（1 ： √3 ： 2）を間違えていないか？見直しでは斜辺 BC′ ＝ 3 に対応しているか確認しよう。",
                        "AC′² ＝ 37 から平方根をとるとき、37 が素数であることを確認できたか？見直しでは (√37)² ＝ 37 に戻るか確かめよう。"
                    ]
                };
            }

            return {
                problem: `
                    <div>
                        BC ＝ 4、∠ABC ＝ 60° の △ABC において、AD ＋ BD ＋ CD の最短距離が √21 となるとき、辺 AB の長さを求めなさい（AB ＞ 0）。
                    </div>
                    ${drawFermatSvg(3, 4, 60, "D")}
                `,
                answer: `<strong>1</strong>`,
                explanation: `
                    <strong>① 最短距離 AC′ ＝ √21 と直角三角形の関係を立てる</strong><br>
                    辺 BC の外側に正三角形 BCC′ をつくると、∠ABC′ ＝ 60° ＋ 60° ＝ 120° で、最短距離は AC′ ＝ √21。<br>
                    AB ＝ x（x ＞ 0）とし、BA の延長線に垂線 C′H をひくと、<br>
                    BH ＝ 4 × ${fracHtml("1", "2")} ＝ 2、C′H ＝ 4 × ${fracHtml("√3", "2")} ＝ 2√3、AH ＝ x ＋ 2 である。<br><br>
                    <strong>② 三平方の定理で x を求める</strong><br>
                    直角三角形 AC′H で (x ＋ 2)<sup>2</sup> ＋ (2√3)<sup>2</sup> ＝ (√21)<sup>2</sup>。<br>
                    (x ＋ 2)<sup>2</sup> ＋ 12 ＝ 21 より、(x ＋ 2)<sup>2</sup> ＝ 9。<br>
                    x ＋ 2 ＞ 0 なので x ＋ 2 ＝ 3、よって AB ＝ x ＝ <strong>1</strong> である。
                    ${drawExplanationFormulaStyleSvg(3, 4, 60, "D", "AD＋BD＋CD ＝ AC′")}
                `,
                selfCheck: [
                    "(x ＋ 2)² ＝ 9 を解いたあと、x ＋ 2 ＝ 3 から 2 を引くのを忘れて 3 のままにしていないか？見直しでは x ＝ 1 を代入して AH ＝ 3、AC′² ＝ 3² ＋ (2√3)² ＝ 21 になるか確かめよう。",
                    "(2√3)² の計算を 2 × 3 ＝ 6 と間違えていないか？見直しでは 2² × (√3)² ＝ 4 × 3 ＝ 12 を確認しよう。"
                ]
            };
        }
    },

    "反射": {
        category: "直線図形",
        level: "難関私立",
        formula: `
            <div><strong>【公式の要点・まとめの比や関係式】</strong><br>
            直線が反射する問題は光の反射の法則と同様に角度が等しくなる。その時は全体の図形まるごと交点がある線分を軸に線対称な図形を作り、直線にして考える。この時、相似や三平方の定理を利用して比や長さを求めよう。</div>
            <div style="margin-top: 6px; padding: 7px 9px; background: #f8fafc; border-left: 3px solid #2563eb; border-radius: 4px; font-size: 12px; line-height: 1.55;">
                <strong>＜折り返し（線対称展開）のポイント＞</strong><br>
                ・反射面（辺）を対称軸として長方形を折り返しつなぐと、反射する光線は<strong>まっすぐな直線</strong>になる。<br>
                ・たて $a$、よこ $b$ の長方形で、折り返し座標（$X, Y$）上の格子点（頂点 $(bm, an)$）に初めてぶつかるときが光線が頂点に到達する瞬間であり、それまでに横切る辺（$X = bm$ や $Y = an$）の回数が反射回数になる。
            </div>
            <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(225px, 1fr)); gap: 8px;">
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">入射角 ＝ 反射角 と線対称な折り返し</div>
                    <svg viewBox="0 0 240 165" width="240" height="165" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                        <rect x="28" y="24" width="96" height="84" fill="#dbeafe" stroke="#0f172a" stroke-width="1.6"/>
                        <rect x="124" y="24" width="96" height="84" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.6"/>
                        <line x1="124" y1="16" x2="124" y2="120" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,2"/>
                        <line x1="28" y1="24" x2="124" y2="76" stroke="#dc2626" stroke-width="1.8"/>
                        <line x1="124" y1="76" x2="64.92" y2="108" stroke="#dc2626" stroke-width="1.8"/>
                        <line x1="124" y1="76" x2="183.08" y2="108" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
                        <circle cx="28" cy="24" r="2.4" fill="#0f172a"/>
                        <circle cx="124" cy="76" r="2.5" fill="#dc2626"/>
                        <circle cx="64.92" cy="108" r="2.2" fill="#dc2626"/>
                        <circle cx="183.08" cy="108" r="2.2" fill="#0f766e"/>
                        <text x="22" y="20" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
                        <text x="115" y="76" font-size="10" font-weight="bold" text-anchor="end" fill="#dc2626">P</text>
                        <text x="172" y="20" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f766e">線対称な図形</text>
                        <text x="120" y="152" font-size="9" font-weight="bold" text-anchor="middle" fill="#dc2626">折り返すと一直線になり比・長さを求めやすい</text>
                    </svg>
                </div>
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">例：たて2・よこ3で頂点Cを通らず別頂点へ到達</div>
                    <svg viewBox="0 0 240 165" width="240" height="165" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                        <rect x="36" y="24" width="56" height="38" fill="#dbeafe" stroke="#0f172a" stroke-width="1.5"/>
                        <rect x="92" y="24" width="56" height="38" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <rect x="148" y="24" width="56" height="38" fill="#dbeafe" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <rect x="36" y="62" width="56" height="38" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <rect x="92" y="62" width="56" height="38" fill="#fee2e2" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <rect x="148" y="62" width="56" height="38" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <line x1="36" y1="24" x2="204" y2="100" stroke="#dc2626" stroke-width="1.8"/>
                        <circle cx="36" cy="24" r="2.4" fill="#0f172a"/>
                        <circle cx="92" cy="100" r="2.2" fill="#0f172a"/>
                        <circle cx="204" cy="100" r="2.5" fill="#dc2626"/>
                        <text x="29" y="22" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
                        <text x="99" y="58" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">C</text>
                        <text x="210" y="109" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#dc2626">到達頂点</text>
                        <text x="120" y="152" font-size="9" font-weight="bold" text-anchor="middle" fill="#0f172a">よこ3×2・たて2×2で 別頂点に到着</text>
                    </svg>
                </div>
            </div>
        `,
        selfCheck: [
            "反射するとき「入射角 ＝ 反射角」になるため、折り返した図形で光線が直進しているか？見直しでは反射面を対称軸として点や線分が正しく移っているか確認しよう。",
            "出発頂点と反射する辺・端点の対応を間違えていないか？見直しでは図の頂点 A・B・C・D の位置と問題文の辺・線分の長さを照らし合わせよう。",
            "頂点にぶつかるまでに何回反射するかを数えるとき、最後の「頂点にぶつかった瞬間」を反射回数に余分に足していないか？見直しでは辺上で跳ね返った回数だけを数えよう。"
        ],
        generateRandom: function () {
            const { getViewBox } = window.createFigureRotator({ cx: 125, cy: 82, pad: 22 });

            const gcd = (a, b) => {
                let x = Math.abs(a);
                let y = Math.abs(b);
                while (y !== 0) {
                    const t = x % y;
                    x = y;
                    y = t;
                }
                return x || 1;
            };

            const vertexConfig = {
                A: {
                    firstEdge: "BC",
                    secondEdge: "CD",
                    distLabel: "CP",
                    oppLabel: "BP"
                },
                B: {
                    firstEdge: "AD",
                    secondEdge: "CD",
                    distLabel: "DP",
                    oppLabel: "AP"
                },
                C: {
                    firstEdge: "AD",
                    secondEdge: "AB",
                    distLabel: "AP",
                    oppLabel: "DP"
                },
                D: {
                    firstEdge: "BC",
                    secondEdge: "AB",
                    distLabel: "BP",
                    oppLabel: "CP"
                }
            };

            const drawReflectionSvg = (sideAB, sideBC, cpLen, startVertex, showFirstBounce) => {
                const maxSide = Math.max(sideAB, sideBC, 1);
                const scale = 104 / maxSide;
                const w = +(sideBC * scale).toFixed(2);
                const h = +(sideAB * scale).toFixed(2);

                const x0 = +(125 - w / 2).toFixed(2);
                const y0 = +(82 - h / 2).toFixed(2);
                const x1 = +(x0 + w).toFixed(2);
                const y1 = +(y0 + h).toFixed(2);

                const A = { x: x0, y: y0 };
                const B = { x: x0, y: y1 };
                const C = { x: x1, y: y1 };
                const D = { x: x1, y: y0 };

                let startPt = A;
                let P = { x: x0, y: y1 };
                let pLabelPt = { x: P.x, y: P.y + 11 };
                // P は水平辺（BC または AD）上にあるため、反射後は y 成分を反転し x 成分は維持
                let refDx = 0;
                let refDy = 0;
                let targetSideX = x1;

                if (startVertex === "A") {
                    startPt = A;
                    P = { x: +(x1 - (cpLen / sideBC) * w).toFixed(2), y: y1 };
                    pLabelPt = { x: P.x, y: y1 + 11 };
                    refDx = P.x - startPt.x;
                    refDy = -(P.y - startPt.y); // 下辺BCで反射して上向きへ
                    targetSideX = x1;
                } else if (startVertex === "B") {
                    startPt = B;
                    P = { x: +(x1 - (cpLen / sideBC) * w).toFixed(2), y: y0 };
                    pLabelPt = { x: P.x, y: y0 - 10 };
                    refDx = P.x - startPt.x;
                    refDy = -(P.y - startPt.y); // 上辺ADで反射して下向きへ
                    targetSideX = x1;
                } else if (startVertex === "C") {
                    startPt = C;
                    P = { x: +(x0 + (cpLen / sideBC) * w).toFixed(2), y: y0 };
                    pLabelPt = { x: P.x, y: y0 - 10 };
                    refDx = P.x - startPt.x;
                    refDy = -(P.y - startPt.y); // 上辺ADで反射して下向きへ
                    targetSideX = x0;
                } else if (startVertex === "D") {
                    startPt = D;
                    P = { x: +(x0 + (cpLen / sideBC) * w).toFixed(2), y: y1 };
                    pLabelPt = { x: P.x, y: y1 + 11 };
                    refDx = P.x - startPt.x;
                    refDy = -(P.y - startPt.y); // 下辺BCで反射して上向きへ
                    targetSideX = x0;
                }

                // 反射後の直線が垂直辺（x = targetSideX）と交わる y 座標を求め、上下辺（y0, y1）内に収まるようクリップ
                const denomX = refDx || 1;
                const tSideX = (targetSideX - P.x) / denomX;
                let qx = targetSideX;
                let qy = P.y + refDy * tSideX;

                if (qy < y0 && refDy !== 0) {
                    const tTop = (y0 - P.y) / refDy;
                    qy = y0;
                    qx = P.x + refDx * tTop;
                } else if (qy > y1 && refDy !== 0) {
                    const tBot = (y1 - P.y) / refDy;
                    qy = y1;
                    qx = P.x + refDx * tBot;
                }

                const Q = {
                    x: +Math.max(x0, Math.min(x1, qx)).toFixed(2),
                    y: +Math.max(y0, Math.min(y1, qy)).toFixed(2)
                };

                const lA = { x: A.x - 11, y: A.y - 8 };
                const lB = { x: B.x - 11, y: B.y + 9 };
                const lC = { x: C.x + 11, y: C.y + 9 };
                const lD = { x: D.x + 11, y: D.y - 8 };
                const lP = pLabelPt;

                let lQ = null;
                if (showFirstBounce) {
                    if (Math.abs(Q.y - y0) < 0.01) {
                        lQ = { x: Q.x, y: Q.y - 10 };
                    } else if (Math.abs(Q.y - y1) < 0.01) {
                        lQ = { x: Q.x, y: Q.y + 11 };
                    } else if (Math.abs(Q.x - x1) < 0.01) {
                        lQ = { x: Q.x + 11, y: Q.y };
                    } else {
                        lQ = { x: Q.x - 11, y: Q.y };
                    }
                }

                const allPts = showFirstBounce
                    ? [A, B, C, D, P, Q, lA, lB, lC, lD, lP, lQ]
                    : [A, B, C, D, P, lA, lB, lC, lD, lP];

                return `
                    <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                        <svg viewBox="${getViewBox(allPts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                            <polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
                            <line x1="${startPt.x}" y1="${startPt.y}" x2="${P.x}" y2="${P.y}" stroke="#0f172a" stroke-width="1.5"/>
                            ${showFirstBounce ? `<line x1="${P.x}" y1="${P.y}" x2="${Q.x}" y2="${Q.y}" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3,2"/>` : ""}
                            <circle cx="${startPt.x}" cy="${startPt.y}" r="2.4" fill="#0f172a"/>
                            <circle cx="${P.x}" cy="${P.y}" r="2.2" fill="#0f172a"/>
                            ${showFirstBounce ? `<circle cx="${Q.x}" cy="${Q.y}" r="2.2" fill="#0f172a"/>` : ""}
                            <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            <text x="${lD.x}" y="${lD.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                            <text x="${lP.x}" y="${lP.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">P</text>
                            ${showFirstBounce ? `<text x="${lQ.x}" y="${lQ.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">Q</text>` : ""}
                        </svg>
                    </div>
                `;
            };

            const buildCase = (sideAB, sideBC, cpLen, startVertex) => {
                const cfg = vertexConfig[startVertex] || vertexConfig.A;
                const oppLen = sideBC - cpLen;
                const g = gcd(oppLen, sideBC);
                const k = sideBC / g;
                const m = oppLen / g;
                const n = k;
                const totalX = oppLen * k;
                const totalY = sideAB * k;
                const bounces = (m - 1) + (n - 1);

                return {
                    problem: `
                        <div>
                            AB ＝ ${sideAB}、BC ＝ ${sideBC} の長方形 ABCD の内部を，光が ${startVertex} を出発して，${cfg.firstEdge} 上の点 P で反射し，${cfg.secondEdge} 上の点 Q で反射し，以下同様にして長方形のいずれかの頂点にぶつかるまで，反射を続ける。${cfg.distLabel} ＝ ${cpLen} の時、光は頂点にぶつかるまでに何回反射するか求めなさい。
                        </div>
                        ${drawReflectionSvg(sideAB, sideBC, cpLen, startVertex, true)}
                    `,
                    answer: `<strong>${bounces}回</strong>`,
                    explanation: `
                        <strong>① 点 P の位置と光線の傾き（比）を求める</strong><br>
                        BC ＝ ${sideBC}、${cfg.distLabel} ＝ ${cpLen} なので、${cfg.oppLabel} ＝ ${sideBC} － ${cpLen} ＝ ${oppLen} である。<br>
                        ${startVertex} から ${cfg.firstEdge} 上の P に向かうとき、たてに ${sideAB} 進む間によこに ${oppLen} 進むので、光線の進む割合は <strong>よこ ${oppLen} ： たて ${sideAB}</strong> である。<br><br>
                        <strong>② 折り返し座標で初めて頂点にぶつかる位置を探す</strong><br>
                        ${startVertex} を基準点 (0, 0) にとり、よこに ${oppLen}k、たてに ${sideAB}k 進んだとき、長方形の頂点（よこが ${sideBC} の倍数、かつ たてが ${sideAB} の倍数）にぶつかる。<br>
                        ${oppLen}k が ${sideBC} の倍数になる最小の自然数は <strong>k ＝ ${k}</strong>。<br>
                        このとき、よこに ${oppLen} × ${k} ＝ ${totalX}、たてに ${sideAB} × ${k} ＝ ${totalY} 進んだ点で初めて頂点に到達する。<br><br>
                        <strong>③ 頂点にぶつかるまでの反射回数を数える</strong><br>
                        ・よこ ${totalX} は幅 ${sideBC} の ${m} 倍なので、途中の縦の辺で <strong>${m} － 1 ＝ ${m - 1} 回</strong> 反射する。<br>
                        ・たて ${totalY} は高さ ${sideAB} の ${n} 倍なので、途中の横の辺で <strong>${n} － 1 ＝ ${n - 1} 回</strong> 反射する。<br>
                        よって、頂点にぶつかるまでの反射回数は ${m - 1} ＋ ${n - 1} ＝ <strong>${bounces}回</strong> である。
                    `,
                    selfCheck: [
                        `${cfg.distLabel} ＝ ${cpLen} から ${cfg.oppLabel} の長さを求めるとき、${sideBC} － ${cpLen} ＝ ${oppLen} と正しく出せたか？見直しでは ${oppLen} ＋ ${cpLen} ＝ ${sideBC} になるか確認しよう。`,
                        `${startVertex} 出発・${cfg.firstEdge} 上の P 反射の向きと、頂点到達直前の境界通過を反射回数に数え込んでいないか？見直しでは「途中の辺で跳ね返った回数」だけを数えよう。`
                    ]
                };
            };

            const vertices = ["A", "B", "C", "D"];
            const randomVertex = vertices[Math.floor(Math.random() * vertices.length)];
            const pattern = Math.floor(Math.random() * 3);

            if (pattern === 0) {
                return buildCase(6, 9, 2, randomVertex);
            }
            if (pattern === 1) {
                return buildCase(4, 7, 2, randomVertex);
            }
            return buildCase(6, 8, 3, randomVertex);
        }
    },
            "ラングレーの問題": {
            category: "直線図形",
            level: "難関私立",
            formula: (() => {
                const buildLangleySvg = (opts) => {
                    const {
                        apexDeg = 20,
                        dbcDeg = 60,
                        topLabel = "20°",
                        leftSubLabel = "60°",
                        rightLabel = "80°",
                        dLabel = "D",
                        caption = ""
                    } = opts;

                    const ax = 125;
                    const ay = 22;
                    const by = 132;
                    const h = by - ay; // 110
                    const halfApexRad = ((apexDeg / 2) * Math.PI) / 180;
                    const w = Math.min(82, Math.max(18, h * Math.tan(halfApexRad)));

                    const bx = ax - w;
                    const cx = ax + w;

                    const baseAngleDeg = 90 - apexDeg / 2;
                    const bdcDeg = Math.max(15, 180 - dbcDeg - baseAngleDeg);

                    const sinHalfApex = Math.sin(halfApexRad);
                    const sinDbc = Math.sin((dbcDeg * Math.PI) / 180);
                    const sinBdc = Math.sin((bdcDeg * Math.PI) / 180);
                    const t = Math.min(0.88, Math.max(0.12, 2 * sinHalfApex * (sinDbc / sinBdc)));

                    const dx = ax + (cx - ax) * t;
                    const dy = ay + (by - ay) * t;

                    return `
                        <div style="margin: 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a;">
                            <svg viewBox="0 0 250 156" width="250" height="156" style="width: 100%; max-width: 270px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                                <polygon points="${ax.toFixed(2)},${ay} ${bx.toFixed(2)},${by} ${cx.toFixed(2)},${by}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.75" stroke-linejoin="round"/>
                                <line x1="${bx.toFixed(2)}" y1="${by}" x2="${dx.toFixed(2)}" y2="${dy.toFixed(2)}" stroke="#2563eb" stroke-width="1.65"/>

                                <circle cx="${ax.toFixed(2)}" cy="${ay}" r="2.4" fill="#0f172a"/>
                                <circle cx="${bx.toFixed(2)}" cy="${by}" r="2.4" fill="#0f172a"/>
                                <circle cx="${cx.toFixed(2)}" cy="${by}" r="2.4" fill="#0f172a"/>
                                <circle cx="${dx.toFixed(2)}" cy="${dy.toFixed(2)}" r="2.5" fill="#dc2626"/>

                                <text x="${ax.toFixed(2)}" y="11" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                <text x="${(bx - 10).toFixed(2)}" y="${by + 4}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                <text x="${(cx + 10).toFixed(2)}" y="${by + 4}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                                <text x="${(dx + 11).toFixed(2)}" y="${(dy - 2).toFixed(2)}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">${dLabel}</text>

                                <text x="${ax.toFixed(2)}" y="${ay + 15}" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${topLabel}</text>
                                <text x="${(bx + 20).toFixed(2)}" y="${by - 8}" font-size="8.2" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">${leftSubLabel}</text>
                                <text x="${(cx - 18).toFixed(2)}" y="${by - 8}" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${rightLabel}</text>
                            </svg>
                            ${caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #2563eb;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                window.__langleyRenderSvg = buildLangleySvg;

                return `
                <div style="line-height: 1.65;">
                    <strong>ラングレーの問題（角の追跡・補助線の考え方）：</strong><br>
                    ・<strong>基本方針：</strong>三角比を使わず、<strong>三角形の内角の和（180°）</strong>、<strong>二等辺三角形の底角が等しい性質</strong>、<strong>正三角形（60°）</strong>を利用して角度を順番に求める。<br>
                    ・<strong>同じ長さの辺を見つける：</strong>角が等しい三角形（二等辺三角形）や正三角形を作ると、辺の長さの等しさに気づきやすくなる。<br>
                    ・<strong>手順：</strong>① わかる角をすべて書き込む → ② 二等辺三角形・正三角形を見つける → ③ 目的の三角形の内角の和から角を求める。
                </div>

                <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">
                        角の追跡の例（AB ＝ AC、∠A ＝ 20° の △ABC と点 D）
                    </div>
                    ${buildLangleySvg({
                        apexDeg: 20,
                        dbcDeg: 60,
                        topLabel: "20°",
                        leftSubLabel: "60°",
                        rightLabel: "80°",
                        dLabel: "D",
                        caption: "∠B ＝ ∠C ＝ 80°、∠DBC ＝ 60° ⇒ △BCD で ∠BDC ＝ 180° − 60° − 80° ＝ 40°"
                    })}
                </div>
                `;
            })(),
            selfCheck: [
                "二等辺三角形の底角が等しい性質や、三角形の内角の和 180° を見落としていないか？",
                "どの三角形に注目して角度を計算しているか、頂点の順番を間違えていないか？",
                "三角関数を使わずに図形の性質だけで筋道立てて説明できているか？"
            ],
            generateRandom: function () {
                const drawLangleySvg = (opts) => {
                    if (typeof window.__langleyRenderSvg === "function") {
                        return window.__langleyRenderSvg(opts);
                    }
                    return "";
                };

                const pattern = Math.floor(Math.random() * 3);

                // パターン0：AB ＝ AC、∠A ＝ 20° の △ABC で ∠DBC ＝ 60° のときの ∠BDC
                if (pattern === 0) {
                    return {
                        problem: `
                            <div>
                                AB ＝ AC、∠A ＝ 20° の二等辺三角形 ABC がある。辺 AC 上に ∠DBC ＝ 60° となる点 D をとるとき、∠BDC の大きさを求めなさい。
                            </div>
                            ${drawLangleySvg({
                                apexDeg: 20,
                                dbcDeg: 60,
                                topLabel: "20°",
                                leftSubLabel: "60°",
                                rightLabel: "80°",
                                dLabel: "D"
                            })}
                        `,
                        answer: `<strong>40°</strong>`,
                        explanation: `
                            <strong>① △ABC の底角を求める</strong><br>
                            AB ＝ AC、∠A ＝ 20° なので、<br>
                            ∠ABC ＝ ∠ACB ＝ (180° ー 20°) ÷ 2 ＝ 80° である。<br><br>
                            <strong>② △BCD の内角の和から ∠BDC を求める</strong><br>
                            △BCD において ∠DBC ＝ 60°、∠DCB ＝ 80° なので、<br>
                            ∠BDC ＝ 180° ー (60° ＋ 80°) ＝ <strong>40°</strong> である。
                            ${drawLangleySvg({
                                apexDeg: 20,
                                dbcDeg: 60,
                                topLabel: "20°",
                                leftSubLabel: "60°",
                                rightLabel: "80°",
                                dLabel: "D",
                                caption: "∠BDC ＝ 180° − (60° + 80°) ＝ 40°"
                            })}
                        `,
                        selfCheck: [
                            `AB ＝ AC、∠A ＝ 20° から ∠ACB ＝ 80° を正しく求められたか？`,
                            `△BCD の 3 つの内角の和が 180° になっているか確かめよう。`
                        ]
                    };
                }

                // パターン1：AB ＝ AC、∠A ＝ 20° の △ABC で ∠DBC ＝ 60° のときの ∠ABD
                if (pattern === 1) {
                    return {
                        problem: `
                            <div>
                                AB ＝ AC、∠A ＝ 20° の二等辺三角形 ABC がある。辺 AC 上に ∠DBC ＝ 60° となる点 D をとるとき、∠ABD の大きさを求めなさい。
                            </div>
                            ${drawLangleySvg({
                                apexDeg: 20,
                                dbcDeg: 60,
                                topLabel: "20°",
                                leftSubLabel: "60°",
                                rightLabel: "80°",
                                dLabel: "D"
                            })}
                        `,
                        answer: `<strong>20°</strong>`,
                        explanation: `
                            <strong>① ∠ABC の大きさを求める</strong><br>
                            AB ＝ AC、∠A ＝ 20° より、∠ABC ＝ (180° ー 20°) ÷ 2 ＝ 80° である。<br><br>
                            <strong>② ∠ABC から ∠DBC をひいて ∠ABD を求める</strong><br>
                            ∠ABD ＝ ∠ABC ー ∠DBC ＝ 80° ー 60° ＝ <strong>20°</strong> である。<br>
                            （∠A ＝ ∠ABD ＝ 20° となるため、△ABD も二等辺三角形になる。）
                            ${drawLangleySvg({
                                apexDeg: 20,
                                dbcDeg: 60,
                                topLabel: "20°",
                                leftSubLabel: "60°",
                                rightLabel: "80°",
                                dLabel: "D",
                                caption: "∠ABD ＝ 80° − 60° ＝ 20°（∠A と等しい角になる）"
                            })}
                        `,
                        selfCheck: [
                            `∠ABC ＝ 80° と ∠DBC ＝ 60° から引き算で ∠ABD を求められたか？`,
                            `∠A ＝ 20° と等しくなっているか確認しよう。`
                        ]
                    };
                }

                // パターン2：AB ＝ AC、∠A ＝ 36° の △ABC で ∠B の二等分線と AC の交点を D としたときの ∠BDC
                return {
                    problem: `
                        <div>
                            AB ＝ AC、∠A ＝ 36° の二等辺三角形 ABC がある。∠ABC の二等分線と辺 AC の交点を D とするとき、∠BDC の大きさを求めなさい。
                        </div>
                        ${drawLangleySvg({
                            apexDeg: 36,
                            dbcDeg: 36,
                            topLabel: "36°",
                            leftSubLabel: "36°",
                            rightLabel: "72°",
                            dLabel: "D"
                        })}
                    `,
                    answer: `<strong>72°</strong>`,
                    explanation: `
                        <strong>① △ABC の角と ∠DBC を求める</strong><br>
                        AB ＝ AC、∠A ＝ 36° より、∠ABC ＝ ∠ACB ＝ (180° ー 36°) ÷ 2 ＝ 72° である。<br>
                        BD は ∠ABC の二等分線なので、∠DBC ＝ 72° ÷ 2 ＝ 36° である。<br><br>
                        <strong>② △BCD の内角の和から ∠BDC を求める</strong><br>
                        △BCD において ∠DBC ＝ 36°、∠DCB ＝ 72° なので、<br>
                        ∠BDC ＝ 180° ー (36° ＋ 72°) ＝ <strong>72°</strong> である。
                        ${drawLangleySvg({
                            apexDeg: 36,
                            dbcDeg: 36,
                            topLabel: "36°",
                            leftSubLabel: "36°",
                            rightLabel: "72°",
                            dLabel: "D",
                            caption: "∠BDC ＝ 180° − (36° + 72°) ＝ 72°"
                        })}
                    `,
                    selfCheck: [
                        `∠ABC ＝ 72° の半分である ∠DBC ＝ 36° を求められたか？`,
                        `△BCD の内角の和 180° から ∠BDC ＝ 72° を正しく導けたか確認しよう。`
                    ]
                };
            }
        },
                "ラングレーの問題": {
            category: "直線図形",
            level: "難関私立",
            formula: (() => {
                // 縦長SVG座標系（viewBox: 0 0 280 420）
                // AB = AC, ∠BAC = 20° の二等辺三角形 ABC
                const ax = 140;
                const ay = 26;
                const by = 392;
                const h = by - ay; // 366
                const halfApexRad = (10 * Math.PI) / 180; // 10°
                const halfBase = h * Math.tan(halfApexRad); // ≒ 64.54

                const bx = ax - halfBase; // 75.46
                const cx = ax + halfBase; // 204.54

                const abLen = Math.hypot(bx - ax, by - ay);
                const bcLen = cx - bx;

                // 辺 AC 上の点 D（∠CBD = 60° => ∠BDC = 40°, ∠BCD = 80°）
                const cdLen = bcLen * (Math.sin((60 * Math.PI) / 180) / Math.sin((40 * Math.PI) / 180));
                const tD = 1 - cdLen / abLen;
                const dx = ax + (cx - ax) * tD;
                const dy = ay + (by - ay) * tD;

                // 辺 AB 上の点 E（∠ECB = 50° => ∠BEC = 50°, ∠EBC = 80° => BE = BC）
                const beLen = bcLen;
                const tE = 1 - beLen / abLen;
                const ex = ax + (bx - ax) * tE;
                const ey = ay + (by - ay) * tE;

                // 辺 AC 上の点 F（BC = BF となる点 => ∠BFC = 80°, ∠CBF = 20° => CF = BC * sin 20° / sin 80°）
                const cfLen = bcLen * (Math.sin((20 * Math.PI) / 180) / Math.sin((80 * Math.PI) / 180));
                const tF = 1 - cfLen / abLen;
                const fx = ax + (cx - ax) * tF;
                const fy = ay + (by - ay) * tF;

                // 頂点 (vx, vy) から p1, p2 方向がなす内角（180°以下）に角度弧を描画
                const buildAngleArc = (vx, vy, p1x, p1y, p2x, p2y, radius, color, strokeWidth = 1.8) => {
                    const a1 = Math.atan2(p1y - vy, p1x - vx);
                    const a2 = Math.atan2(p2y - vy, p2x - vx);
                    let diff = a2 - a1;
                    while (diff <= -Math.PI) diff += 2 * Math.PI;
                    while (diff > Math.PI) diff -= 2 * Math.PI;

                    const startAng = diff >= 0 ? a1 : a2;
                    const sweep = Math.abs(diff);
                    const endAng = startAng + sweep;

                    const sx = vx + radius * Math.cos(startAng);
                    const sy = vy + radius * Math.sin(startAng);
                    const exArc = vx + radius * Math.cos(endAng);
                    const eyArc = vy + radius * Math.sin(endAng);
                    const largeArcFlag = sweep > Math.PI ? 1 : 0;

                    return `<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${exArc.toFixed(1)} ${eyArc.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round"/>`;
                };

                // 角の二等分線方向にラベルをフィット配置
                const placeAngleLabel = (vx, vy, p1x, p1y, p2x, p2y, dist, text, color, fontSize = 7.2) => {
                    const a1 = Math.atan2(p1y - vy, p1x - vx);
                    const a2 = Math.atan2(p2y - vy, p2x - vx);
                    let diff = a2 - a1;
                    while (diff <= -Math.PI) diff += 2 * Math.PI;
                    while (diff > Math.PI) diff -= 2 * Math.PI;
                    const mid = a1 + diff / 2;
                    const lx = vx + dist * Math.cos(mid);
                    const ly = vy + dist * Math.sin(mid);
                    return `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-size="${fontSize}" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${color}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px; stroke-linejoin: round;">${text}</text>`;
                };

                const stepDescriptions = [
                    "<strong>① 分かる角度を描き込む：</strong><br>∠ABE＝20°、∠ECB＝30°、∠BEC＝50°。△BCE は二等辺三角形なので <strong>BC＝BE</strong>。",
                    "<strong>② BC＝BF となる点 F をとる：</strong><br>△BCF は二等辺三角形なので ∠BFC＝80°、∠CBF＝20°、∠EBF＝60°。",
                    "<strong>③ EF を結ぶ：</strong><br>BC＝BF＝BE なので △BEF は二等辺三角形、∠BFE＝60°、∠BDF＝40°。",
                    "<strong>④ △BDF は二等辺三角形：</strong><br>∠FBD＝∠FDB＝40° より、<strong>FB＝FD</strong>。",
                    "<strong>⑤ △EFD は二等辺三角形：</strong><br>FB＝FE＝FD のため。∠EFD＝40° なので ∠FDE＝70°。∠BDE＝∠FDE−∠FDB＝70°−40°＝<strong>30°</strong>。"
                ];

                window.setLangleyFormulaStep = function (btnEl, stepIdx) {
                    const root = btnEl ? btnEl.closest("[data-langley-formula]") : null;
                    if (!root) return;

                    root.querySelectorAll("[data-step-btn]").forEach((b) => {
                        const idx = Number(b.getAttribute("data-step-btn"));
                        if (idx === stepIdx) {
                            b.style.background = "#1d4ed8";
                            b.style.color = "#ffffff";
                            b.style.borderColor = "#1d4ed8";
                        } else if (idx < stepIdx) {
                            b.style.background = "#eff6ff";
                            b.style.color = "#1d4ed8";
                            b.style.borderColor = "#93c5fd";
                        } else {
                            b.style.background = "#f8fafc";
                            b.style.color = "#475569";
                            b.style.borderColor = "#cbd5e1";
                        }
                    });

                    for (let s = 1; s <= 5; s++) {
                        root.querySelectorAll(`[data-show-step="${s}"]`).forEach((el) => {
                            el.style.display = stepIdx >= s ? "" : "none";
                        });
                        root.querySelectorAll(`[data-focus-step="${s}"]`).forEach((el) => {
                            el.style.display = stepIdx === s ? "" : "none";
                        });
                    }

                    const descBox = root.querySelector('[data-role="step-desc"]');
                    if (descBox && stepDescriptions[stepIdx - 1]) {
                        descBox.innerHTML = stepDescriptions[stepIdx - 1];
                    }
                };

                const buildLangleyExerciseSvg = (opts) => {
                    const {
                        mode = "triangle",
                        showAux = false,
                        caption = ""
                    } = opts;

                    const pax = 130;
                    const pay = 22;
                    const pby = 304;
                    const ph = pby - pay;
                    const pHalfRad = (10 * Math.PI) / 180;
                    const pw = ph * Math.tan(pHalfRad);

                    const pbx = pax - pw;
                    const pcx = pax + pw;

                    const pAbLen = Math.hypot(pbx - pax, pby - pay);
                    const pBcLen = pcx - pbx;

                    const pCdLen = pBcLen * (Math.sin((60 * Math.PI) / 180) / Math.sin((40 * Math.PI) / 180));
                    const pTd = 1 - pCdLen / pAbLen;
                    const pdx = pax + (pcx - pax) * pTd;
                    const pdy = pay + (pby - pay) * pTd;

                    const pBeLen = pBcLen;
                    const pTe = 1 - pBeLen / pAbLen;
                    const pex = pax + (pbx - pax) * pTe;
                    const pey = pay + (pby - pay) * pTe;

                    const pCfLen = pBcLen * (Math.sin((20 * Math.PI) / 180) / Math.sin((80 * Math.PI) / 180));
                    const pTf = 1 - pCfLen / pAbLen;
                    const pfx = pax + (pcx - pax) * pTf;
                    const pfy = pay + (pby - pay) * pTf;

                    const viewBoxStr = mode === "quad" ? "45 140 170 184" : "35 4 190 320";

                    return `
                        <div style="margin: 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a;">
                            <svg viewBox="${viewBoxStr}" width="250" height="${mode === "quad" ? 245 : 310}" style="width: 100%; max-width: ${mode === "quad" ? "245px" : "255px"}; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                                ${
                                    mode === "triangle"
                                        ? `<polygon points="${pax.toFixed(2)},${pay} ${pbx.toFixed(2)},${pby} ${pcx.toFixed(2)},${pby}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.75" stroke-linejoin="round"/>`
                                        : `<polygon points="${pbx.toFixed(2)},${pby} ${pcx.toFixed(2)},${pby} ${pdx.toFixed(2)},${pdy.toFixed(2)} ${pex.toFixed(2)},${pey.toFixed(2)}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.75" stroke-linejoin="round"/>`
                                }

                                <line x1="${pbx.toFixed(2)}" y1="${pby}" x2="${pdx.toFixed(2)}" y2="${pdy.toFixed(2)}" stroke="#0f172a" stroke-width="1.45"/>
                                <line x1="${pcx.toFixed(2)}" y1="${pby}" x2="${pex.toFixed(2)}" y2="${pey.toFixed(2)}" stroke="#0f172a" stroke-width="1.45"/>

                                ${
                                    showAux
                                        ? `
                                        <polygon points="${pex.toFixed(2)},${pey.toFixed(2)} ${pfx.toFixed(2)},${pfy.toFixed(2)} ${pdx.toFixed(2)},${pdy.toFixed(2)}" fill="#ffe4e6" fill-opacity="0.6" stroke="none"/>
                                        <line x1="${pbx.toFixed(2)}" y1="${pby}" x2="${pfx.toFixed(2)}" y2="${pfy.toFixed(2)}" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4,2"/>
                                        <line x1="${pex.toFixed(2)}" y1="${pey.toFixed(2)}" x2="${pfx.toFixed(2)}" y2="${pfy.toFixed(2)}" stroke="#059669" stroke-width="1.6"/>
                                        <circle cx="${pfx.toFixed(2)}" cy="${pfy.toFixed(2)}" r="2.8" fill="#2563eb"/>
                                        <text x="${(pfx + 11).toFixed(2)}" y="${pfy.toFixed(2)}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">F</text>
                                        ${buildAngleArc(pdx, pdy, pex, pey, pbx, pby, 13, "#e11d48", 1.8)}
                                        ${placeAngleLabel(pdx, pdy, pex, pey, pbx, pby, 23, "30°", "#e11d48", 8)}
                                        `
                                        : ""
                                }

                                ${
                                    mode === "triangle"
                                        ? `<circle cx="${pax.toFixed(2)}" cy="${pay}" r="2.5" fill="#0f172a"/>
                                           <text x="${pax.toFixed(2)}" y="${pay - 10}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>`
                                        : ""
                                }
                                <circle cx="${pbx.toFixed(2)}" cy="${pby}" r="2.5" fill="#0f172a"/>
                                <circle cx="${pcx.toFixed(2)}" cy="${pby}" r="2.5" fill="#0f172a"/>
                                <circle cx="${pdx.toFixed(2)}" cy="${pdy.toFixed(2)}" r="2.6" fill="#dc2626"/>
                                <circle cx="${pex.toFixed(2)}" cy="${pey.toFixed(2)}" r="2.6" fill="#2563eb"/>

                                <text x="${(pbx - 10).toFixed(2)}" y="${pby + 4}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                <text x="${(pcx + 10).toFixed(2)}" y="${pby + 4}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                                <text x="${(pdx + 11).toFixed(2)}" y="${pdy.toFixed(2)}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">D</text>
                                <text x="${(pex - 11).toFixed(2)}" y="${pey.toFixed(2)}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">E</text>

                                ${
                                    mode === "triangle"
                                        ? `
                                        ${placeAngleLabel(pax, pay, pbx, pby, pcx, pby, 40, "20°", "#0f172a", 7.4)}
                                        ${placeAngleLabel(pbx, pby, pdx, pdy, pcx, pby, 22, "60°", "#0f172a", 7.4)}
                                        ${placeAngleLabel(pcx, pby, pbx, pby, pex, pey, 22, "50°", "#0f172a", 7.4)}
                                        `
                                        : `
                                        ${placeAngleLabel(pbx, pby, pex, pey, pdx, pdy, 46, "20°", "#1d4ed8", 7.2)}
                                        ${placeAngleLabel(pbx, pby, pdx, pdy, pcx, pby, 22, "60°", "#0f172a", 7.4)}
                                        ${placeAngleLabel(pcx, pby, pbx, pby, pex, pey, 22, "50°", "#0f172a", 7.4)}
                                        ${placeAngleLabel(pcx, pby, pex, pey, pdx, pdy, 42, "30°", "#1d4ed8", 7.2)}
                                        `
                                }
                            </svg>
                            ${caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #dc2626;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                window.__langleyExerciseSvg = buildLangleyExerciseSvg;

                return `
                <div style="line-height: 1.65;">
                    <strong>ラングレーの問題（角の追跡・補助線の考え方）：</strong><br>
                    ・<strong>基本方針：</strong>三角比を使わず、<strong>三角形の内角の和（180°）</strong>、<strong>二等辺三角形の底角が等しい性質</strong>、<strong>正三角形（60°）</strong>を利用して角度と等しい辺を順番に見つける。<br>
                    ・<strong>補助線のコツ：</strong>底辺と等しい長さの線分を内側に作ると、正三角形や新たな二等辺三角形が連鎖的に現れる。
                </div>

                <!-- 縦向き公式図解カード -->
                <div data-langley-formula="1" style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a;">
                    <div style="font-size: 11.5px; font-weight: bold; color: #0f172a; line-height: 1.5; margin-bottom: 6px;">
                        解法の追跡<br>
                        <span style="font-size: 10px; font-weight: normal; color: #334155;">
                            AB＝AC, ∠BAC＝20° の二等辺三角形 ABC，∠CBD＝60°，∠ECB＝50°，角 BDE を求める。
                        </span>
                    </div>

                    <!-- 縦長SVG（各段階で注目する角度のみに角度弧を表示） -->
                    <svg viewBox="0 0 280 420" width="280" height="420" style="width: 100%; max-width: 280px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                        <!-- 基本三角形 △ABC -->
                        <polygon points="${ax},${ay} ${bx.toFixed(2)},${by} ${cx.toFixed(2)},${by}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>

                        <!-- 元の線分 BD, CE -->
                        <line x1="${bx.toFixed(2)}" y1="${by}" x2="${dx.toFixed(2)}" y2="${dy.toFixed(2)}" stroke="#0f172a" stroke-width="1.45"/>
                        <line x1="${cx.toFixed(2)}" y1="${by}" x2="${ex.toFixed(2)}" y2="${ey.toFixed(2)}" stroke="#0f172a" stroke-width="1.45"/>

                        <!-- ステップ②：点 F と線分 BF -->
                        <g data-show-step="2" style="display: none;">
                            <line x1="${bx.toFixed(2)}" y1="${by}" x2="${fx.toFixed(2)}" y2="${fy.toFixed(2)}" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4,2"/>
                            <circle cx="${fx.toFixed(2)}" cy="${fy.toFixed(2)}" r="3.1" fill="#2563eb"/>
                            <text x="${(fx + 12).toFixed(2)}" y="${fy.toFixed(2)}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">F</text>
                        </g>
                        <!-- ステップ②の注目角のみに角度弧とラベル -->
                        <g data-focus-step="2" style="display: none;">
                            ${buildAngleArc(fx, fy, bx, by, cx, by, 13, "#2563eb", 1.85)}
                            ${buildAngleArc(bx, by, fx, fy, cx, by, 44, "#2563eb", 1.75)}
                            ${buildAngleArc(bx, by, ex, ey, fx, fy, 32, "#2563eb", 1.75)}
                            ${placeAngleLabel(fx, fy, bx, by, cx, by, 21, "80°", "#2563eb", 7.0)}
                            ${placeAngleLabel(bx, by, fx, fy, cx, by, 54, "20°", "#2563eb", 6.8)}
                            ${placeAngleLabel(bx, by, ex, ey, fx, fy, 42, "60°", "#2563eb", 7.2)}
                        </g>

                        <!-- ステップ③：線分 EF を結ぶ -->
                        <g data-show-step="3" style="display: none;">
                            <line x1="${ex.toFixed(2)}" y1="${ey.toFixed(2)}" x2="${fx.toFixed(2)}" y2="${fy.toFixed(2)}" stroke="#059669" stroke-width="1.85"/>
                        </g>
                        <!-- ステップ③の注目角のみに角度弧とラベル -->
                        <g data-focus-step="3" style="display: none;">
                            ${buildAngleArc(fx, fy, ex, ey, bx, by, 14, "#059669", 1.85)}
                            ${buildAngleArc(dx, dy, bx, by, cx, by, 14, "#059669", 1.85)}
                            ${placeAngleLabel(fx, fy, ex, ey, bx, by, 23, "60°", "#059669", 7.0)}
                            ${placeAngleLabel(dx, dy, bx, by, cx, by, 23, "40°", "#059669", 7.2)}
                        </g>

                        <!-- ステップ④：△BDF 二等辺三角形 -->
                        <g data-show-step="4" style="display: none;">
                            <polygon points="${bx.toFixed(2)},${by} ${dx.toFixed(2)},${dy.toFixed(2)} ${fx.toFixed(2)},${fy.toFixed(2)}" fill="#fef3c7" fill-opacity="0.45" stroke="none"/>
                        </g>
                        <!-- ステップ④の注目角のみに角度弧とラベル -->
                        <g data-focus-step="4" style="display: none;">
                            ${buildAngleArc(bx, by, fx, fy, dx, dy, 62, "#b45309", 1.85)}
                            ${buildAngleArc(dx, dy, bx, by, fx, fy, 14, "#b45309", 1.85)}
                            ${placeAngleLabel(bx, by, fx, fy, dx, dy, 74, "40°", "#b45309", 6.8)}
                            ${placeAngleLabel(dx, dy, bx, by, fx, fy, 23, "40°", "#b45309", 7.0)}
                        </g>

                        <!-- ステップ⑤：△EFD 二等辺三角形・∠BDE -->
                        <g data-show-step="5" style="display: none;">
                            <polygon points="${ex.toFixed(2)},${ey.toFixed(2)} ${fx.toFixed(2)},${fy.toFixed(2)} ${dx.toFixed(2)},${dy.toFixed(2)}" fill="#ffe4e6" fill-opacity="0.65" stroke="#e11d48" stroke-width="1.6"/>
                        </g>
                        <!-- ステップ⑤の注目角のみに角度弧とラベル -->
                        <g data-focus-step="5" style="display: none;">
                            ${buildAngleArc(fx, fy, ex, ey, dx, dy, 14, "#e11d48", 1.85)}
                            ${buildAngleArc(dx, dy, ex, ey, bx, by, 15, "#e11d48", 1.95)}
                            ${placeAngleLabel(fx, fy, ex, ey, dx, dy, 23, "40°", "#e11d48", 7.0)}
                            ${placeAngleLabel(dx, dy, ex, ey, bx, by, 25, "30°", "#e11d48", 7.6)}
                        </g>

                        <!-- 頂点 A, B, C, D, E -->
                        <circle cx="${ax}" cy="${ay}" r="2.8" fill="#0f172a"/>
                        <circle cx="${bx.toFixed(2)}" cy="${by}" r="2.8" fill="#0f172a"/>
                        <circle cx="${cx.toFixed(2)}" cy="${by}" r="2.8" fill="#0f172a"/>
                        <circle cx="${dx.toFixed(2)}" cy="${dy.toFixed(2)}" r="3" fill="#dc2626"/>
                        <circle cx="${ex.toFixed(2)}" cy="${ey.toFixed(2)}" r="3" fill="#2563eb"/>

                        <text x="${ax}" y="13" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="${(bx - 12).toFixed(2)}" y="${by + 4}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="${(cx + 12).toFixed(2)}" y="${by + 4}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <text x="${(dx + 12).toFixed(2)}" y="${dy.toFixed(2)}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">D</text>
                        <text x="${(ex - 12).toFixed(2)}" y="${ey.toFixed(2)}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">E</text>

                        <!-- 初期条件の角度ラベル（弧なし） -->
                        ${placeAngleLabel(ax, ay, bx, by, cx, by, 44, "20°", "#0f172a", 7.2)}
                        ${placeAngleLabel(bx, by, dx, dy, cx, by, 24, "60°", "#0f172a", 7.2)}
                        ${placeAngleLabel(cx, by, bx, by, ex, ey, 23, "50°", "#0f172a", 7.2)}

                        <!-- ステップ①の注目角のみに角度弧とラベル -->
                        <g data-focus-step="1">
                            ${buildAngleArc(bx, by, ex, ey, dx, dy, 54, "#1d4ed8", 1.85)}
                            ${buildAngleArc(cx, by, ex, ey, dx, dy, 40, "#1d4ed8", 1.85)}
                            ${buildAngleArc(ex, ey, bx, by, cx, by, 13, "#1d4ed8", 1.85)}
                            ${placeAngleLabel(bx, by, ex, ey, dx, dy, 66, "20°", "#1d4ed8", 6.8)}
                            ${placeAngleLabel(cx, by, ex, ey, dx, dy, 52, "30°", "#1d4ed8", 6.8)}
                            ${placeAngleLabel(ex, ey, bx, by, cx, by, 21, "50°", "#1d4ed8", 7.0)}
                        </g>
                    </svg>

                    <!-- 解法段階の切り替えボタン（①〜⑤） -->
                    <div style="margin-top: 8px; display: flex; justify-content: center; gap: 6px; flex-wrap: wrap;">
                        <button type="button" data-step-btn="1" onclick="window.setLangleyFormulaStep(this, 1)" style="padding: 4px 10px; font-size: 11px; font-weight: bold; border-radius: 999px; border: 1px solid #1d4ed8; background: #1d4ed8; color: #ffffff; cursor: pointer;">①</button>
                        <button type="button" data-step-btn="2" onclick="window.setLangleyFormulaStep(this, 2)" style="padding: 4px 10px; font-size: 11px; font-weight: bold; border-radius: 999px; border: 1px solid #cbd5e1; background: #f8fafc; color: #475569; cursor: pointer;">②</button>
                        <button type="button" data-step-btn="3" onclick="window.setLangleyFormulaStep(this, 3)" style="padding: 4px 10px; font-size: 11px; font-weight: bold; border-radius: 999px; border: 1px solid #cbd5e1; background: #f8fafc; color: #475569; cursor: pointer;">③</button>
                        <button type="button" data-step-btn="4" onclick="window.setLangleyFormulaStep(this, 4)" style="padding: 4px 10px; font-size: 11px; font-weight: bold; border-radius: 999px; border: 1px solid #cbd5e1; background: #f8fafc; color: #475569; cursor: pointer;">④</button>
                        <button type="button" data-step-btn="5" onclick="window.setLangleyFormulaStep(this, 5)" style="padding: 4px 10px; font-size: 11px; font-weight: bold; border-radius: 999px; border: 1px solid #cbd5e1; background: #f8fafc; color: #475569; cursor: pointer;">⑤</button>
                    </div>

                    <!-- 選択中の段階の解説表示 -->
                    <div data-role="step-desc" style="margin-top: 8px; text-align: left; font-size: 10.5px; line-height: 1.6; color: #0f172a; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 10px;">
                        ${stepDescriptions[0]}
                    </div>
                </div>
                `;
            })(),
            selfCheck: [
                "二等辺三角形の底角が等しい性質や、三角形の内角の和 180° を見落としていないか？",
                "どの三角形に注目して角度を計算しているか、頂点の順番を間違えていないか？",
                "三角関数を使わずに図形の性質だけで筋道立てて説明できているか？"
            ],
            generateRandom: function () {
                const renderSvg = (opts) => {
                    if (typeof window.__langleyExerciseSvg === "function") {
                        return window.__langleyExerciseSvg(opts);
                    }
                    return "";
                };

                const pattern = Math.floor(Math.random() * 2);

                // パターン0：公式と同様の二等辺三角形 ABC のラングレーの問題（∠BDE ＝ 30°）
                if (pattern === 0) {
                    return {
                        problem: `
                            <div>
                                AB ＝ AC、∠BAC ＝ 20° の二等辺三角形 ABC がある。辺 AC 上に点 D、辺 AB 上に点 E を、∠CBD ＝ 60°、∠ECB ＝ 50° となるようにとるとき、∠BDE の大きさを求めなさい。
                            </div>
                            ${renderSvg({ mode: "triangle", showAux: false })}
                        `,
                        answer: `<strong>30°</strong>`,
                        explanation: `
                            <strong>① 分かる角度を求めて二等辺三角形を見つける</strong><br>
                            AB ＝ AC、∠BAC ＝ 20° より ∠ABC ＝ ∠ACB ＝ (180° ー 20°) ÷ 2 ＝ 80° である。<br>
                            よって ∠EBD ＝ 80° ー 60° ＝ 20°、∠ECD ＝ 80° ー 50° ＝ 30°。<br>
                            △BCE で ∠BEC ＝ 180° ー 80° ー 50° ＝ 50° となるため、<strong>BC ＝ BE</strong> である。<br><br>
                            <strong>② 補助線 BF（BC ＝ BF）と EF を引く</strong><br>
                            辺 AC 上に BC ＝ BF となる点 F をとると、∠CBF ＝ 20°、∠EBF ＝ 60°、BC ＝ BF ＝ BE より △BEF は正三角形になる。<br>
                            また △BDF で ∠FBD ＝ ∠FDB ＝ 40° より FB ＝ FD となる。<br><br>
                            <strong>③ △EFD から ∠BDE を求める</strong><br>
                            FE ＝ FB ＝ FD かつ ∠EFD ＝ 180° ー 80° ー 60° ＝ 40° より ∠FDE ＝ (180° ー 40°) ÷ 2 ＝ 70°。<br>
                            したがって、∠BDE ＝ ∠FDE ー ∠FDB ＝ 70° ー 40° ＝ <strong>30°</strong> である。
                            ${renderSvg({
                                mode: "triangle",
                                showAux: true,
                                caption: "補助線 BF・EF を引くと ∠BDE ＝ 70° − 40° ＝ 30°"
                            })}
                        `,
                        selfCheck: [
                            `∠BEC ＝ 50° から二等辺三角形 △BCE（BC ＝ BE）を見つけられたか？`,
                            `BC ＝ BF となる点 F をとり、正三角形 △BEF と二等辺三角形 △BDF・△EFD を順にたどれたか？`
                        ]
                    };
                }

                // パターン1：上の △ADE を削除した四角形 BCDE の問題（最初の角度条件を調整して単独で解ける形）
                return {
                    problem: `
                        <div>
                            四角形 BCDE において、対角線 BD、CE をひいたところ、∠EBD ＝ 20°、∠DBC ＝ 60°、∠ECB ＝ 50°、∠ECD ＝ 30° となった。このとき、∠BDE の大きさを求めなさい。
                        </div>
                        ${renderSvg({ mode: "quad", showAux: false })}
                    `,
                    answer: `<strong>30°</strong>`,
                    explanation: `
                        <strong>① 四角形の内側の三角形から辺の等しさを見つける</strong><br>
                        △BCE において ∠EBC ＝ 20° ＋ 60° ＝ 80°、∠ECB ＝ 50° なので、<br>
                        ∠BEC ＝ 180° ー (80° ＋ 50°) ＝ 50° となり、△BCE は <strong>BC ＝ BE</strong> の二等辺三角形である。<br>
                        また △BCD において ∠DBC ＝ 60°、∠DCB ＝ 50° ＋ 30° ＝ 80° なので、<br>
                        ∠BDC ＝ 180° ー (60° ＋ 80°) ＝ 40° である。<br><br>
                        <strong>② 辺 CD 上に BC ＝ BF となる点 F をとる</strong><br>
                        △BCF は頂角 ∠CBF ＝ 20°、底角 80° の二等辺三角形となり、∠EBF ＝ 80° ー 20° ＝ 60°。<br>
                        BC ＝ BF ＝ BE かつ ∠EBF ＝ 60° より △BEF は正三角形になる。<br><br>
                        <strong>③ 二等辺三角形 △BDF・△EFD から ∠BDE を求める</strong><br>
                        ∠FBD ＝ 60° ー 20° ＝ 40° ＝ ∠FDB より FB ＝ FD。<br>
                        さらに FE ＝ FB ＝ FD かつ ∠EFD ＝ 180° ー 80° ー 60° ＝ 40° より ∠FDE ＝ 70°。<br>
                        よって ∠BDE ＝ 70° ー 40° ＝ <strong>30°</strong> である。
                        ${renderSvg({
                            mode: "quad",
                            showAux: true,
                            caption: "四角形 BCDE の辺 CD 上に BC ＝ BF をとると ∠BDE ＝ 30°"
                        })}
                    `,
                    selfCheck: [
                        `△ADE がなくても、∠EBC ＝ 80°・∠ECB ＝ 50° から BC ＝ BE を導けたか？`,
                        `辺 CD 上に BC ＝ BF となる点 F をとって △BEF（正三角形）を作れたか？`
                    ]
                };
            }
        },
    };
})();
