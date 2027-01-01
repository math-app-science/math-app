// Circle.js

(function () {
    window.MathProblems = window.MathProblems || {};

    window.MathProblems["円"] = {
        "円周角の定理": {
            category: "円",
            level: "基礎",
            formula: `
                <div style="line-height: 1.65;">
                    <strong>円周角の定理：</strong><br>
                    ①1つの弧に対する円周角の大きさは、その弧に対する<strong>中心角の半分</strong>（中心角は円周角の <strong>2 倍</strong>）である。<br>
                    ②同じ弧に対する円周角はすべて等しい。証明の時の使い方は例えば「弧ABに対する円周角は等しいので」<br>
                    ③半円の弧（直径）に対する円周角は <strong>90°</strong> になる。中心角の1周分は360°、円周角の1周分はその半分の180°<br>
                    どの場合でも最も重要なのは<strong>円周角や中心角を見つけたら対応する弧に矢印と円周角を書き込むこと！矢印を書き込むことで角度を弧の長さに置き換えることができる！</strong>
                </div>
                <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(225px, 1fr)); gap: 8px;">
                    <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                        <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">中心角 ＝ 2 × 円周角</div>
                        <svg viewBox="0 0 240 175" width="240" height="175" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                            <circle cx="120" cy="78" r="50" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                            <path d="M 76.7,103 A 50,50 0 0,0 163.3,103" fill="none" stroke="#dc2626" stroke-width="2.3"/>
                            <path d="M 71.5,109.9 A 58,58 0 0,0 168.5,109.9" fill="none" stroke="#dc2626" stroke-width="1.35"/>
                            <polyline points="75.3,112.4 71.5,109.9 71.3,114.4" fill="none" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <polyline points="168.7,114.4 168.5,109.9 164.7,112.4" fill="none" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <text x="120" y="146" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">a°</text>

                            <line x1="120" y1="78" x2="76.7" y2="103" stroke="#2563eb" stroke-width="1.5"/>
                            <line x1="120" y1="78" x2="163.3" y2="103" stroke="#2563eb" stroke-width="1.5"/>
                            <line x1="120" y1="28" x2="76.7" y2="103" stroke="#0f766e" stroke-width="1.5"/>
                            <line x1="120" y1="28" x2="163.3" y2="103" stroke="#0f766e" stroke-width="1.5"/>
                            <circle cx="120" cy="78" r="2.3" fill="#2563eb"/>
                            <text x="120" y="89" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">O</text>
                            <text x="120" y="17" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">P</text>
                            <text x="66" y="106" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="174" y="106" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="120" y="49" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">a°</text>
                            <text x="120" y="103" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">2a°</text>
                            <text x="120" y="164" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">弧ABに矢印と円周角 a° を書き込む</text>
                        </svg>
                    </div>

                    <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                        <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">直径に対する円周角は 90°</div>
                        <svg viewBox="0 0 240 175" width="240" height="175" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
                            <circle cx="120" cy="78" r="50" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                            <path d="M 70,78 A 50,50 0 0,0 170,78" fill="none" stroke="#dc2626" stroke-width="2.2"/>
                            <path d="M 62.6,86.1 A 58,58 0 0,0 177.4,86.1" fill="none" stroke="#dc2626" stroke-width="1.35"/>
                            <polyline points="66.1,88.9 62.6,86.1 61.6,90.5" fill="none" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <polyline points="178.4,90.5 177.4,86.1 173.9,88.9" fill="none" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <text x="120" y="146" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">90°</text>

                            <line x1="70" y1="78" x2="170" y2="78" stroke="#2563eb" stroke-width="1.8"/>
                            <line x1="70" y1="78" x2="98.87" y2="32.68" stroke="#0f172a" stroke-width="1.6"/>
                            <line x1="170" y1="78" x2="98.87" y2="32.68" stroke="#0f172a" stroke-width="1.6"/>
                            <polyline points="95.11,38.58 101.01,42.34 104.77,36.44" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-linejoin="round"/>
                            <circle cx="120" cy="78" r="2.3" fill="#2563eb"/>
                            <text x="120" y="89" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">O</text>
                            <text x="58" y="75" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="182" y="75" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="95" y="21" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            <text x="105" y="51" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">90°</text>
                            <text x="120" y="164" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">AB が直径なら ∠ACB ＝ 90°</text>
                        </svg>
                    </div>
                </div>
            `,
            selfCheck: [
                "弧に矢印を書いた？",
                "円周角や中心角を見つけたら、対応する弧に矢印と円周角を書き込めたか？見直しでは「どの弧に対する角か」を矢印でつないで確かめよう。",
                "弧 AB に対する中心角と円周角を求めるとき、2 倍と 1/2 倍を逆にしていないか？見直しでは「中心角は円周角より大きい」ことを図で確認しよう。",
                "直径に対する円周角（90°）や矢印の和・差を使ったあと、計算を間違えていないか？見直しでは弧の和・差が元の角と一致するか検算しよう。"
            ],
            generateRandom: function () {
                const { rotatePoints, getViewBox } = window.createFigureRotator({ cx: 125, cy: 82, pad: 28 });

                const ptOnCircle = (cx, cy, r, deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return {
                        x: +(cx + r * Math.cos(rad)).toFixed(2),
                        y: +(cy + r * Math.sin(rad)).toFixed(2)
                    };
                };

                const outward = (cx, cy, pt, dist) => {
                    const vx = pt.x - cx;
                    const vy = pt.y - cy;
                    const len = Math.hypot(vx, vy) || 1;
                    return {
                        x: +(pt.x + (vx / len) * dist).toFixed(2),
                        y: +(pt.y + (vy / len) * dist).toFixed(2)
                    };
                };

                const getCircleBounds = (centerPt, r) => [
                    { x: +(centerPt.x - r).toFixed(2), y: centerPt.y },
                    { x: +(centerPt.x + r).toFixed(2), y: centerPt.y },
                    { x: centerPt.x, y: +(centerPt.y - r).toFixed(2) },
                    { x: centerPt.x, y: +(centerPt.y + r).toFixed(2) }
                ];

                const getArcSweepFlag = (pO, pA, pB, pP) => {
                    const crossAB = (pA.x - pO.x) * (pB.y - pO.y) - (pA.y - pO.y) * (pB.x - pO.x);
                    const crossAP = (pA.x - pO.x) * (pP.y - pO.y) - (pA.y - pO.y) * (pP.x - pO.x);
                    const sameSign = (crossAB > 0 && crossAP > 0) || (crossAB < 0 && crossAP < 0);
                    const cwIsAB = crossAB > 0;
                    if (!sameSign) {
                        return cwIsAB ? 1 : 0;
                    }
                    const dotAB = (pA.x - pO.x) * (pB.x - pO.x) + (pA.y - pO.y) * (pB.y - pO.y);
                    const dotAP = (pA.x - pO.x) * (pP.x - pO.x) + (pA.y - pO.y) * (pP.y - pO.y);
                    const angAB = Math.atan2(Math.abs(crossAB), dotAB);
                    const angAP = Math.atan2(Math.abs(crossAP), dotAP);
                    return angAP < angAB ? (cwIsAB ? 0 : 1) : (cwIsAB ? 1 : 0);
                };

                const buildOuterArcArrow = (pO, pA, pB, pP, r, labelText, color = "#dc2626", radialOffset = 7) => {
                    const sweepFlag = getArcSweepFlag(pO, pA, pB, pP);
                    const angA = Math.atan2(pA.y - pO.y, pA.x - pO.x);
                    const angB = Math.atan2(pB.y - pO.y, pB.x - pO.x);
                    const twoPi = Math.PI * 2;

                    let delta = sweepFlag === 1
                        ? ((angB - angA) % twoPi + twoPi) % twoPi
                        : ((angA - angB) % twoPi + twoPi) % twoPi;
                    if (delta === 0) delta = twoPi;

                    const trim = Math.min(0.08, delta * 0.12);
                    const startAng = sweepFlag === 1 ? angA + trim : angA - trim;
                    const endAng = sweepFlag === 1 ? angB - trim : angB + trim;
                    const midAng = sweepFlag === 1 ? angA + delta / 2 : angA - delta / 2;

                    const rArrow = r + radialOffset;
                    const rText = rArrow + 11.5;

                    const sPt = {
                        x: +(pO.x + rArrow * Math.cos(startAng)).toFixed(2),
                        y: +(pO.y + rArrow * Math.sin(startAng)).toFixed(2)
                    };
                    const ePt = {
                        x: +(pO.x + rArrow * Math.cos(endAng)).toFixed(2),
                        y: +(pO.y + rArrow * Math.sin(endAng)).toFixed(2)
                    };
                    const tPt = {
                        x: +(pO.x + rText * Math.cos(midAng)).toFixed(2),
                        y: +(pO.y + rText * Math.sin(midAng)).toFixed(2)
                    };

                    const tanStart = sweepFlag === 1
                        ? { x: -Math.sin(startAng), y: Math.cos(startAng) }
                        : { x: Math.sin(startAng), y: -Math.cos(startAng) };
                    const tanEnd = sweepFlag === 1
                        ? { x: -Math.sin(endAng), y: Math.cos(endAng) }
                        : { x: Math.sin(endAng), y: -Math.cos(endAng) };

                    const wingLen = 4.2;
                    const wingSpread = 0.52;

                    const makeHead = (tipPt, backX, backY) => {
                        const c = Math.cos(wingSpread);
                        const s = Math.sin(wingSpread);
                        const w1x = +(tipPt.x + (backX * c - backY * s) * wingLen).toFixed(2);
                        const w1y = +(tipPt.y + (backX * s + backY * c) * wingLen).toFixed(2);
                        const w2x = +(tipPt.x + (backX * c + backY * s) * wingLen).toFixed(2);
                        const w2y = +(tipPt.y + (-backX * s + backY * c) * wingLen).toFixed(2);
                        return `<path d="M ${w1x},${w1y} L ${tipPt.x},${tipPt.y} L ${w2x},${w2y}" fill="none" stroke="${color}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>`;
                    };

                    const headStart = makeHead(sPt, tanStart.x, tanStart.y);
                    const headEnd = makeHead(ePt, -tanEnd.x, -tanEnd.y);

                    return {
                        svg: `
                            <path d="M ${sPt.x},${sPt.y} A ${rArrow},${rArrow} 0 0,${sweepFlag} ${ePt.x},${ePt.y}" fill="none" stroke="${color}" stroke-width="1.35"/>
                            ${headStart}
                            ${headEnd}
                            <text x="${tPt.x}" y="${tPt.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${color}">${labelText}</text>
                        `,
                        bounds: [sPt, ePt, tPt]
                    };
                };

                const drawCentralAndInscribedSvg = (centralDeg, inscribedDeg, angleA, angleB, angleP, showCentralRays, highlightExplanation) => {
                    const cx = 125;
                    const cy = 82;
                    const r = 46;

                    const O = { x: cx, y: cy };
                    const A = ptOnCircle(cx, cy, r, angleA);
                    const B = ptOnCircle(cx, cy, r, angleB);
                    const P = ptOnCircle(cx, cy, r, angleP);

                    const [pO, pA, pB, pP, lO, lA, lB, lP] = rotatePoints([
                        O, A, B, P,
                        { x: cx, y: +(cy + 11).toFixed(2) },
                        outward(cx, cy, A, 13),
                        outward(cx, cy, B, 13),
                        outward(cx, cy, P, 13)
                    ]);

                    const strokeMain = highlightExplanation ? "#0f766e" : "#0f172a";
                    const strokeCenter = highlightExplanation ? "#2563eb" : "#0f172a";
                    const arcColor = highlightExplanation ? "#dc2626" : "#0f172a";
                    const sweepFlag = getArcSweepFlag(pO, pA, pB, pP);
                    const arcAB = `M ${pA.x},${pA.y} A ${r},${r} 0 0,${sweepFlag} ${pB.x},${pB.y}`;

                    const arrowInfo = highlightExplanation
                        ? buildOuterArcArrow(pO, pA, pB, pP, r, `${inscribedDeg}°`)
                        : { svg: "", bounds: [] };

                    const boundsPts = [pO, pA, pB, pP, lO, lA, lB, lP, ...getCircleBounds(pO, r), ...arrowInfo.bounds];

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                            <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                                ${arrowInfo.svg}
                                <circle cx="${pO.x}" cy="${pO.y}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                                <path d="${arcAB}" fill="none" stroke="${arcColor}" stroke-width="${highlightExplanation ? "2.4" : "1.8"}"/>
                                ${showCentralRays ? `
                                    <line x1="${pO.x}" y1="${pO.y}" x2="${pA.x}" y2="${pA.y}" stroke="${strokeCenter}" stroke-width="1.5" stroke-dasharray="${highlightExplanation ? "none" : "3,2"}"/>
                                    <line x1="${pO.x}" y1="${pO.y}" x2="${pB.x}" y2="${pB.y}" stroke="${strokeCenter}" stroke-width="1.5" stroke-dasharray="${highlightExplanation ? "none" : "3,2"}"/>
                                ` : ""}
                                <line x1="${pP.x}" y1="${pP.y}" x2="${pA.x}" y2="${pA.y}" stroke="${strokeMain}" stroke-width="1.6"/>
                                <line x1="${pP.x}" y1="${pP.y}" x2="${pB.x}" y2="${pB.y}" stroke="${strokeMain}" stroke-width="1.6"/>
                                <circle cx="${pO.x}" cy="${pO.y}" r="2.3" fill="${strokeCenter}"/>
                                <text x="${lO.x}" y="${lO.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${strokeCenter}">O</text>
                                <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                <text x="${lP.x}" y="${lP.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">P</text>
                            </svg>
                            ${highlightExplanation ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #0f766e;">弧 AB に対する中心角 ∠AOB（${centralDeg}°）と円周角 ∠APB（${inscribedDeg}°）</div>` : ""}
                        </div>
                    `;
                };

                const drawDiameterTriangleSvg = (givenAngleDeg, highlightExplanation) => {
                    const cx = 125;
                    const cy = 82;
                    const r = 46;

                    const O = { x: cx, y: cy };
                    const A = ptOnCircle(cx, cy, r, 180);
                    const B = ptOnCircle(cx, cy, r, 0);
                    const C = ptOnCircle(cx, cy, r, -115);

                    const [pO, pA, pB, pC, lO, lA, lB, lC] = rotatePoints([
                        O, A, B, C,
                        { x: cx, y: +(cy + 11).toFixed(2) },
                        outward(cx, cy, A, 13),
                        outward(cx, cy, B, 13),
                        outward(cx, cy, C, 13)
                    ]);

                    const lenCA = Math.hypot(pA.x - pC.x, pA.y - pC.y) || 1;
                    const lenCB = Math.hypot(pB.x - pC.x, pB.y - pC.y) || 1;
                    const uCAx = (pA.x - pC.x) / lenCA;
                    const uCAy = (pA.y - pC.y) / lenCA;
                    const uCBx = (pB.x - pC.x) / lenCB;
                    const uCBy = (pB.y - pC.y) / lenCB;
                    const mSize = 6.5;
                    const rt1 = { x: +(pC.x + uCAx * mSize).toFixed(2), y: +(pC.y + uCAy * mSize).toFixed(2) };
                    const rt2 = { x: +(pC.x + (uCAx + uCBx) * mSize).toFixed(2), y: +(pC.y + (uCAy + uCBy) * mSize).toFixed(2) };
                    const rt3 = { x: +(pC.x + uCBx * mSize).toFixed(2), y: +(pC.y + uCBy * mSize).toFixed(2) };

                    const sweepFlag = getArcSweepFlag(pO, pA, pB, pC);
                    const arcAB = `M ${pA.x},${pA.y} A ${r},${r} 0 0,${sweepFlag} ${pB.x},${pB.y}`;
                    const arrowInfo = highlightExplanation
                        ? buildOuterArcArrow(pO, pA, pB, pC, r, "90°")
                        : { svg: "", bounds: [] };

                    const boundsPts = [pO, pA, pB, pC, lO, lA, lB, lC, ...getCircleBounds(pO, r), ...arrowInfo.bounds];

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                            <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                                ${arrowInfo.svg}
                                <circle cx="${pO.x}" cy="${pO.y}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                                ${highlightExplanation ? `<path d="${arcAB}" fill="none" stroke="#dc2626" stroke-width="2.2"/>` : ""}
                                <line x1="${pA.x}" y1="${pA.y}" x2="${pB.x}" y2="${pB.y}" stroke="${highlightExplanation ? "#2563eb" : "#0f172a"}" stroke-width="1.8"/>
                                <line x1="${pA.x}" y1="${pA.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="1.6"/>
                                <line x1="${pB.x}" y1="${pB.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="1.6"/>
                                ${highlightExplanation ? `<polyline points="${rt1.x},${rt1.y} ${rt2.x},${rt2.y} ${rt3.x},${rt3.y}" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-linejoin="round"/>` : ""}
                                <circle cx="${pO.x}" cy="${pO.y}" r="2.2" fill="#0f172a"/>
                                <text x="${lO.x}" y="${lO.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">O</text>
                                <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            </svg>
                            ${highlightExplanation ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #2563eb;">AB は直径 → ∠ACB ＝ 90°（∠BAC ＝ ${givenAngleDeg}°）</div>` : ""}
                        </div>
                    `;
                };

                const drawArcSumOrDiffSvg = (mode, deg1, deg2, askCentral, highlightExplanation) => {
                    const cx = 125;
                    const cy = 82;
                    const r = 46;

                    const O = { x: cx, y: cy };
                    const P = ptOnCircle(cx, cy, r, -90);

                    if (mode === "sum") {
                        const A = ptOnCircle(cx, cy, r, 150);
                        const B = ptOnCircle(cx, cy, r, 90);
                        const C = ptOnCircle(cx, cy, r, 30);

                        const [pO, pA, pB, pC, pP, lO, lA, lB, lC, lP] = rotatePoints([
                            O, A, B, C, P,
                            { x: cx, y: +(cy - 12).toFixed(2) },
                            outward(cx, cy, A, 13),
                            outward(cx, cy, B, 13),
                            outward(cx, cy, C, 13),
                            outward(cx, cy, P, 13)
                        ]);

                        const arrowAB = highlightExplanation
                            ? buildOuterArcArrow(pO, pA, pB, pP, r, `${deg1}°`, "#dc2626", 7)
                            : { svg: "", bounds: [] };
                        const arrowBC = highlightExplanation
                            ? buildOuterArcArrow(pO, pB, pC, pP, r, `${deg2}°`, "#2563eb", 7)
                            : { svg: "", bounds: [] };

                        const boundsPts = [
                            pO, pA, pB, pC, pP, lO, lA, lB, lC, lP,
                            ...getCircleBounds(pO, r),
                            ...arrowAB.bounds, ...arrowBC.bounds
                        ];

                        return `
                            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                                <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                                    <circle cx="${pO.x}" cy="${pO.y}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                                    <line x1="${pP.x}" y1="${pP.y}" x2="${pA.x}" y2="${pA.y}" stroke="#0f172a" stroke-width="1.5"/>
                                    <line x1="${pP.x}" y1="${pP.y}" x2="${pB.x}" y2="${pB.y}" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>
                                    <line x1="${pP.x}" y1="${pP.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="1.5"/>
                                    ${askCentral ? `
                                        <line x1="${pO.x}" y1="${pO.y}" x2="${pA.x}" y2="${pA.y}" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="3,2"/>
                                        <line x1="${pO.x}" y1="${pO.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="3,2"/>
                                    ` : ""}
                                    ${arrowAB.svg}
                                    ${arrowBC.svg}
                                    <circle cx="${pO.x}" cy="${pO.y}" r="2.2" fill="#0f172a"/>
                                    <text x="${lO.x}" y="${lO.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">O</text>
                                    <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                    <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                    <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                                    <text x="${lP.x}" y="${lP.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">P</text>
                                </svg>
                                ${highlightExplanation ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #0f766e;">既知の角の弧（弧AB：${deg1}°、弧BC：${deg2}°）を合わせて弧ACへ</div>` : ""}
                            </div>
                        `;
                    }

                    const A = ptOnCircle(cx, cy, r, 150);
                    const B = ptOnCircle(cx, cy, r, 80);
                    const C = ptOnCircle(cx, cy, r, 30);

                    const [pO, pA, pB, pC, pP, lO, lA, lB, lC, lP] = rotatePoints([
                        O, A, B, C, P,
                        { x: cx, y: +(cy - 12).toFixed(2) },
                        outward(cx, cy, A, 13),
                        outward(cx, cy, B, 13),
                        outward(cx, cy, C, 13),
                        outward(cx, cy, P, 13)
                    ]);

                    const arrowAC = highlightExplanation
                        ? buildOuterArcArrow(pO, pA, pC, pP, r, `${deg1}°`, "#2563eb", 16)
                        : { svg: "", bounds: [] };
                    const arrowBC = highlightExplanation
                        ? buildOuterArcArrow(pO, pB, pC, pP, r, `${deg2}°`, "#dc2626", 7)
                        : { svg: "", bounds: [] };

                    const boundsPts = [
                        pO, pA, pB, pC, pP, lO, lA, lB, lC, lP,
                        ...getCircleBounds(pO, r),
                        ...arrowAC.bounds, ...arrowBC.bounds
                    ];

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                            <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                                <circle cx="${pO.x}" cy="${pO.y}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                                <line x1="${pP.x}" y1="${pP.y}" x2="${pA.x}" y2="${pA.y}" stroke="#0f172a" stroke-width="1.5"/>
                                <line x1="${pP.x}" y1="${pP.y}" x2="${pB.x}" y2="${pB.y}" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>
                                <line x1="${pP.x}" y1="${pP.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="1.5"/>
                                ${askCentral ? `
                                    <line x1="${pO.x}" y1="${pO.y}" x2="${pA.x}" y2="${pA.y}" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="3,2"/>
                                    <line x1="${pO.x}" y1="${pO.y}" x2="${pB.x}" y2="${pB.y}" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="3,2"/>
                                ` : ""}
                                ${arrowAC.svg}
                                ${arrowBC.svg}
                                <circle cx="${pO.x}" cy="${pO.y}" r="2.2" fill="#0f172a"/>
                                <text x="${lO.x}" y="${lO.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">O</text>
                                <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                                <text x="${lP.x}" y="${lP.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">P</text>
                            </svg>
                            ${highlightExplanation ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #0f766e;">既知の角の弧（弧AC：${deg1}°、弧BC：${deg2}°）から弧BCを引く</div>` : ""}
                        </div>
                    `;
                };

                // パターン5用：円周上に A、B、C、D、E がある問題（問題図はすべて黒の実線）
                const drawFivePointABCDE = (spec, highlightExplanation) => {
                    const cx = 125;
                    const cy = 82;
                    const r = 46;

                    const O = { x: cx, y: cy };
                    const B = ptOnCircle(cx, cy, r, 180);
                    const A = ptOnCircle(cx, cy, r, 204);
                    const E = ptOnCircle(cx, cy, r, 250);
                    const D = ptOnCircle(cx, cy, r, 340);
                    const C = ptOnCircle(cx, cy, r, 70);
                    const refOppositeC = ptOnCircle(cx, cy, r, 210);

                    const [pO, pA, pB, pC, pD, pE, pRef, lO, lA, lB, lC, lD, lE] = rotatePoints([
                        O, A, B, C, D, E, refOppositeC,
                        { x: cx, y: +(cy + 11).toFixed(2) },
                        outward(cx, cy, A, 13),
                        outward(cx, cy, B, 13),
                        outward(cx, cy, C, 13),
                        outward(cx, cy, D, 13),
                        outward(cx, cy, E, 13)
                    ]);

                    const ptMap = { A: pA, B: pB, C: pC, D: pD, E: pE };
                    const arrowsSvg = [];
                    const arrowBounds = [];

                    if (highlightExplanation && Array.isArray(spec.givenArrows)) {
                        spec.givenArrows.forEach((ga) => {
                            const info = buildOuterArcArrow(
                                pO,
                                ptMap[ga.from],
                                ptMap[ga.to],
                                ptMap[ga.opposite],
                                r,
                                `${ga.deg}°`,
                                ga.color,
                                ga.offset
                            );
                            arrowsSvg.push(info.svg);
                            arrowBounds.push(...info.bounds);
                        });
                    }

                    const boundsPts = [
                        pO, pA, pB, pC, pD, pE, pRef, lO, lA, lB, lC, lD, lE,
                        ...getCircleBounds(pO, r),
                        ...arrowBounds
                    ];

                    const linesSvg = highlightExplanation
                        ? `
                            <line x1="${pB.x}" y1="${pB.y}" x2="${pA.x}" y2="${pA.y}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
                            <line x1="${pB.x}" y1="${pB.y}" x2="${pE.x}" y2="${pE.y}" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>
                            <line x1="${pE.x}" y1="${pE.y}" x2="${pA.x}" y2="${pA.y}" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>
                            <line x1="${pC.x}" y1="${pC.y}" x2="${pE.x}" y2="${pE.y}" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="3,2"/>
                            <line x1="${pC.x}" y1="${pC.y}" x2="${pD.x}" y2="${pD.y}" stroke="#0f172a" stroke-width="1.6"/>
                            <line x1="${pC.x}" y1="${pC.y}" x2="${pB.x}" y2="${pB.y}" stroke="#0f172a" stroke-width="1.6"/>
                        `
                        : `
                            <line x1="${pB.x}" y1="${pB.y}" x2="${pA.x}" y2="${pA.y}" stroke="#0f172a" stroke-width="1.5"/>
                            <line x1="${pB.x}" y1="${pB.y}" x2="${pE.x}" y2="${pE.y}" stroke="#0f172a" stroke-width="1.5"/>
                            <line x1="${pE.x}" y1="${pE.y}" x2="${pA.x}" y2="${pA.y}" stroke="#0f172a" stroke-width="1.5"/>
                            <line x1="${pC.x}" y1="${pC.y}" x2="${pE.x}" y2="${pE.y}" stroke="#0f172a" stroke-width="1.5"/>
                            <line x1="${pC.x}" y1="${pC.y}" x2="${pD.x}" y2="${pD.y}" stroke="#0f172a" stroke-width="1.5"/>
                            <line x1="${pC.x}" y1="${pC.y}" x2="${pB.x}" y2="${pB.y}" stroke="#0f172a" stroke-width="1.5"/>
                        `;

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                            <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                                <circle cx="${pO.x}" cy="${pO.y}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                                ${linesSvg}
                                ${arrowsSvg.join("")}
                                <circle cx="${pO.x}" cy="${pO.y}" r="2.2" fill="#0f172a"/>
                                <text x="${lO.x}" y="${lO.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">O</text>
                                <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                                <text x="${lD.x}" y="${lD.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                                <text x="${lE.x}" y="${lE.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">E</text>
                            </svg>
                            ${highlightExplanation ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #0f766e;">${spec.caption}</div>` : ""}
                        </div>
                    `;
                };

                const pattern = Math.floor(Math.random() * 5);

                if (pattern === 0) {
                    const cases = [
                        { central: 80, inscribed: 40 },
                        { central: 110, inscribed: 55 },
                        { central: 130, inscribed: 65 },
                        { central: 96, inscribed: 48 }
                    ];
                    const c = cases[Math.floor(Math.random() * cases.length)];

                    return {
                        problem: `
                            <div>
                                円 O の周上に 3 点 A、B、P がある。∠AOB ＝ ${c.central}° のとき、∠APB の大きさを求めなさい。
                            </div>
                            ${drawCentralAndInscribedSvg(c.central, c.inscribed, 135, 45, -90, true, false)}
                        `,
                        answer: `<strong>${c.inscribed}°</strong>`,
                        explanation: `
                            <strong>① 同じ弧に対する中心角と円周角の関係を使う</strong><br>
                            ∠AOB と ∠APB はどちらも弧 AB に対する角である。<br>
                            円周角の大きさは中心角の半分なので、<br>
                            ∠APB ＝ ${c.central}° ÷ 2 ＝ <strong>${c.inscribed}°</strong> である。
                            ${drawCentralAndInscribedSvg(c.central, c.inscribed, 135, 45, -90, true, true)}
                        `,
                        selfCheck: [
                            `中心角 ${c.central}° を 2 倍して ${c.central * 2}° と間違えていないか？見直しでは「円周角は中心角の半分（÷ 2）」を確認しよう。`,
                            `∠AOB と ∠APB が同じ弧 AB に対する角になっているか？見直しでは A と B を結ぶ弧をたどって確かめよう。`
                        ]
                    };
                }

                if (pattern === 1) {
                    const cases = [
                        { inscribed: 32, central: 64 },
                        { inscribed: 45, central: 90 },
                        { inscribed: 52, central: 104 },
                        { inscribed: 38, central: 76 }
                    ];
                    const c = cases[Math.floor(Math.random() * cases.length)];

                    return {
                        problem: `
                            <div>
                                円 O の周上に 3 点 A、B、P がある。∠APB ＝ ${c.inscribed}° のとき、∠AOB の大きさを求めなさい。
                            </div>
                            ${drawCentralAndInscribedSvg(c.central, c.inscribed, 135, 45, -90, true, false)}
                        `,
                        answer: `<strong>${c.central}°</strong>`,
                        explanation: `
                            <strong>① 円周角から中心角を求める</strong><br>
                            弧 AB に対する中心角 ∠AOB は、円周角 ∠APB の 2 倍である。<br>
                            よって、∠AOB ＝ ${c.inscribed}° × 2 ＝ <strong>${c.central}°</strong> である。
                            ${drawCentralAndInscribedSvg(c.central, c.inscribed, 135, 45, -90, true, true)}
                        `,
                        selfCheck: [
                            `円周角 ${c.inscribed}° を半分にして ${c.inscribed / 2}° と間違えていないか？見直しでは「中心角 ＝ 円周角 × 2」を確認しよう。`,
                            `求めた中心角 ${c.central}° が 180° 未満の自然な角になっているか？見直しでは図の ∠AOB の開き具合と照らし合わせよう。`
                        ]
                    };
                }

                if (pattern === 2) {
                    const cases = [
                        { angleA: 35, angleB: 55 },
                        { angleA: 28, angleB: 62 },
                        { angleA: 42, angleB: 48 },
                        { angleA: 50, angleB: 40 }
                    ];
                    const c = cases[Math.floor(Math.random() * cases.length)];

                    return {
                        problem: `
                            <div>
                                線分 AB を直径とする円 O の周上に点 C がある。∠BAC ＝ ${c.angleA}° のとき、∠ABC の大きさを求めなさい。
                            </div>
                            ${drawDiameterTriangleSvg(c.angleA, false)}
                        `,
                        answer: `<strong>${c.angleB}°</strong>`,
                        explanation: `
                            <strong>① 直径に対する円周角が 90° であることを使う</strong><br>
                            AB は円 O の直径なので、直径に対する円周角として ∠ACB ＝ 90° である。<br><br>
                            <strong>② △ABC の内角の和から ∠ABC を求める</strong><br>
                            三角形の内角の和は 180° なので、<br>
                            ∠ABC ＝ 180° － (90° ＋ ${c.angleA}°) ＝ 90° － ${c.angleA}° ＝ <strong>${c.angleB}°</strong> である。
                            ${drawDiameterTriangleSvg(c.angleA, true)}
                        `,
                        selfCheck: [
                            `AB が直径であることから ∠ACB ＝ 90° と気づけたか？見直しでは線分 AB が中心 O を通っているか確認しよう。`,
                            `90° － ${c.angleA}° の引き算を間違えていないか？見直しでは ${c.angleA}° ＋ ${c.angleB}° ＝ 90° になるか足し算で確かめよう。`
                        ]
                    };
                }

                if (pattern === 3) {
                    const sumDiffCases = [
                        { mode: "sum", deg1: 24, deg2: 36, askCentral: false },
                        { mode: "sum", deg1: 25, deg2: 35, askCentral: true },
                        { mode: "diff", deg1: 68, deg2: 26, askCentral: false },
                        { mode: "diff", deg1: 62, deg2: 27, askCentral: true }
                    ];
                    const sc = sumDiffCases[Math.floor(Math.random() * sumDiffCases.length)];

                    if (sc.mode === "sum") {
                        const sumInscribed = sc.deg1 + sc.deg2;
                        const ansDeg = sc.askCentral ? sumInscribed * 2 : sumInscribed;
                        const targetAngleName = sc.askCentral ? "∠AOC" : "∠APC";

                        return {
                            problem: `
                                <div>
                                    円 O の周上に A、B、C、P の順に 4 点があり、∠APB ＝ ${sc.deg1}°、∠BPC ＝ ${sc.deg2}° である。${targetAngleName} の大きさを求めなさい。
                                </div>
                                ${drawArcSumOrDiffSvg("sum", sc.deg1, sc.deg2, sc.askCentral, false)}
                            `,
                            answer: `<strong>${ansDeg}°</strong>`,
                            explanation: `
                                <strong>① わかっている角の弧に矢印を書き込んで和をつくる</strong><br>
                                ∠APB ＝ ${sc.deg1}° に対応する弧 AB、∠BPC ＝ ${sc.deg2}° に対応する弧 BC に矢印を書き込む。<br>
                                弧 AC は 弧 AB ＋ 弧 BC なので、弧 AC に対する円周角は ${sc.deg1}° ＋ ${sc.deg2}° ＝ ${sumInscribed}° になる。<br><br>
                                <strong>② 求める角（${targetAngleName}）を計算する</strong><br>
                                ${sc.askCentral
                                    ? `∠AOC は弧 AC に対する中心角なので、円周角の 2 倍となり ∠AOC ＝ ${sumInscribed}° × 2 ＝ <strong>${ansDeg}°</strong> である。`
                                    : `∠APC は弧 AC に対する円周角なので、∠APC ＝ <strong>${ansDeg}°</strong> である。`
                                }
                                ${drawArcSumOrDiffSvg("sum", sc.deg1, sc.deg2, sc.askCentral, true)}
                            `,
                            selfCheck: [
                                `弧 AB（${sc.deg1}°）と弧 BC（${sc.deg2}°）を足し合わせて弧 AC の円周角 ${sumInscribed}° を出せたか？見直しでは 3 点 A・B・C の並び順を図で確認しよう。`,
                                `${sc.askCentral ? `中心角を求めるときに 2 倍（${sumInscribed}° × 2 ＝ ${ansDeg}°）を忘れていないか？` : `円周角をそのまま答え（${ansDeg}°）にできているか？`}見直しでは角の頂点（O か P か）を確認しよう。`
                            ]
                        };
                    }

                    const diffInscribed = sc.deg1 - sc.deg2;
                    const ansDeg = sc.askCentral ? diffInscribed * 2 : diffInscribed;
                    const targetAngleName = sc.askCentral ? "∠AOB" : "∠APB";

                    return {
                        problem: `
                            <div>
                                円 O の周上に A、B、C、P の順に 4 点があり、∠APC ＝ ${sc.deg1}°、∠BPC ＝ ${sc.deg2}° である。${targetAngleName} の大きさを求めなさい。
                            </div>
                            ${drawArcSumOrDiffSvg("diff", sc.deg1, sc.deg2, sc.askCentral, false)}
                        `,
                        answer: `<strong>${ansDeg}°</strong>`,
                        explanation: `
                            <strong>① わかっている角の弧に矢印を書き込んで差をつくる</strong><br>
                            ∠APC ＝ ${sc.deg1}° に対応する弧 AC、∠BPC ＝ ${sc.deg2}° に対応する弧 BC に矢印を書き込む。<br>
                            弧 AB は 弧 AC － 弧 BC なので、弧 AB に対する円周角は ${sc.deg1}° － ${sc.deg2}° ＝ ${diffInscribed}° になる。<br><br>
                            <strong>② 求める角（${targetAngleName}）を計算する</strong><br>
                            ${sc.askCentral
                                ? `∠AOB は弧 AB に対する中心角なので、円周角の 2 倍となり ∠AOB ＝ ${diffInscribed}° × 2 ＝ <strong>${ansDeg}°</strong> である。`
                                : `∠APB は弧 AB に対する円周角なので、∠APB ＝ <strong>${ansDeg}°</strong> である。`
                            }
                            ${drawArcSumOrDiffSvg("diff", sc.deg1, sc.deg2, sc.askCentral, true)}
                        `,
                        selfCheck: [
                            `弧 AC（${sc.deg1}°）から弧 BC（${sc.deg2}°）を引き算して、弧 AB の円周角 ${diffInscribed}° を正しく出せたか？見直しでは ${diffInscribed}° ＋ ${sc.deg2}° ＝ ${sc.deg1}° になるか検算しよう。`,
                            `${sc.askCentral ? `中心角を求めるときに 2 倍（${diffInscribed}° × 2 ＝ ${ansDeg}°）を忘れていないか？` : `円周角をそのまま答え（${ansDeg}°）にできているか？`}見直しでは角の頂点（O か P か）を確認しよう。`
                        ]
                    };
                }

                // pattern === 4（パターン5）：円周上に A、B、C、D、E がある問題（基本例＋類題）
                const fivePtCases = [
                    {
                        condition: "∠ABE ＝ 23°、∠AEB ＝ 12°、∠ECD ＝ 45° のとき、∠BCD の大きさを求めなさい。",
                        givenLines: [
                            "・∠AEB ＝ 12° に対応する弧 AB に矢印（12°）",
                            "・∠ABE ＝ 23° に対応する弧 AE に矢印（23°）",
                            "・∠ECD ＝ 45° に対応する弧 ED に矢印（45°）",
                            "（求める ∠BCD に対応する弧 BD には矢印をつけない）"
                        ],
                        calcText: "点 C を通らない側の弧 BD は、弧 AB ＋ 弧 AE ＋ 弧 ED と同じなので、<br>∠BCD ＝ 12° ＋ 23° ＋ 45° ＝ <strong>80°</strong> である。",
                        ansDeg: 80,
                        checkFormula: "12° ＋ 23° ＋ 45° ＝ 80°",
                        caption: "既知の円周角の弧（弧AB：12°、弧AE：23°、弧ED：45°）を合わせて弧BDへ",
                        givenArrows: [
                            { from: "B", to: "A", opposite: "E", deg: 12, color: "#dc2626", offset: 7 },
                            { from: "A", to: "E", opposite: "B", deg: 23, color: "#2563eb", offset: 7 },
                            { from: "E", to: "D", opposite: "C", deg: 45, color: "#0f766e", offset: 7 }
                        ]
                    },
                    {
                        condition: "∠ABE ＝ 28°、∠AEB ＝ 15°、∠ECD ＝ 37° のとき、∠BCD の大きさを求めなさい。",
                        givenLines: [
                            "・∠AEB ＝ 15° に対応する弧 AB に矢印（15°）",
                            "・∠ABE ＝ 28° に対応する弧 AE に矢印（28°）",
                            "・∠ECD ＝ 37° に対応する弧 ED に矢印（37°）",
                            "（求める ∠BCD に対応する弧 BD には矢印をつけない）"
                        ],
                        calcText: "点 C を通らない側の弧 BD は、弧 AB ＋ 弧 AE ＋ 弧 ED と同じなので、<br>∠BCD ＝ 15° ＋ 28° ＋ 37° ＝ <strong>80°</strong> である。",
                        ansDeg: 80,
                        checkFormula: "15° ＋ 28° ＋ 37° ＝ 80°",
                        caption: "既知の円周角の弧（弧AB：15°、弧AE：28°、弧ED：37°）を合わせて弧BDへ",
                        givenArrows: [
                            { from: "B", to: "A", opposite: "E", deg: 15, color: "#dc2626", offset: 7 },
                            { from: "A", to: "E", opposite: "B", deg: 28, color: "#2563eb", offset: 7 },
                            { from: "E", to: "D", opposite: "C", deg: 37, color: "#0f766e", offset: 7 }
                        ]
                    },
                    {
                        condition: "∠ABE ＝ 20°、∠AEB ＝ 14°、∠ECD ＝ 32° のとき、∠BCD の大きさを求めなさい。",
                        givenLines: [
                            "・∠AEB ＝ 14° に対応する弧 AB に矢印（14°）",
                            "・∠ABE ＝ 20° に対応する弧 AE に矢印（20°）",
                            "・∠ECD ＝ 32° に対応する弧 ED に矢印（32°）",
                            "（求める ∠BCD に対応する弧 BD には矢印をつけない）"
                        ],
                        calcText: "点 C を通らない側の弧 BD は、弧 AB ＋ 弧 AE ＋ 弧 ED と同じなので、<br>∠BCD ＝ 14° ＋ 20° ＋ 32° ＝ <strong>66°</strong> である。",
                        ansDeg: 66,
                        checkFormula: "14° ＋ 20° ＋ 32° ＝ 66°",
                        caption: "既知の円周角の弧（弧AB：14°、弧AE：20°、弧ED：32°）を合わせて弧BDへ",
                        givenArrows: [
                            { from: "B", to: "A", opposite: "E", deg: 14, color: "#dc2626", offset: 7 },
                            { from: "A", to: "E", opposite: "B", deg: 20, color: "#2563eb", offset: 7 },
                            { from: "E", to: "D", opposite: "C", deg: 32, color: "#0f766e", offset: 7 }
                        ]
                    },
                    {
                        condition: "∠BCD ＝ 75°、∠AEB ＝ 16°、∠ECD ＝ 34° のとき、∠ABE の大きさを求めなさい。",
                        givenLines: [
                            "・∠ECD ＝ 34° に対応する弧 ED に矢印（34°）",
                            "・∠AEB ＝ 16° に対応する弧 AB に矢印（16°）",
                            "・∠BCD ＝ 75° に対応する弧 BD（点 C を通らない側）に矢印（75°）",
                            "（求める ∠ABE に対応する弧 AE には矢印をつけない）"
                        ],
                        calcText: "弧 AE ＝ 弧 BD － (弧 AB ＋ 弧 ED) なので、<br>∠ABE ＝ 75° － (16° ＋ 34°) ＝ 75° － 50° ＝ <strong>25°</strong> である。",
                        ansDeg: 25,
                        checkFormula: "25° ＋ 16° ＋ 34° ＝ 75°",
                        caption: "弧BD（75°）から弧AB（16°）と弧ED（34°）を引いて弧AEへ",
                        givenArrows: [
                            { from: "B", to: "D", opposite: "C", deg: 75, color: "#2563eb", offset: 17 },
                            { from: "B", to: "A", opposite: "E", deg: 16, color: "#dc2626", offset: 7 },
                            { from: "E", to: "D", opposite: "C", deg: 34, color: "#0f766e", offset: 7 }
                        ]
                    }
                ];

                const fpc = fivePtCases[Math.floor(Math.random() * fivePtCases.length)];

                return {
                    problem: `
                        <div>
                            円周上に A、B、C、D、E がある。<br>
                            ${fpc.condition}
                        </div>
                        ${drawFivePointABCDE(fpc, false)}
                    `,
                    answer: `<strong>${fpc.ansDeg}°</strong>`,
                    explanation: `
                        <strong>① わかっている円周角に対応する弧に矢印を書き込む</strong><br>
                        ${fpc.givenLines.join("<br>")}<br><br>
                        <strong>② 弧の和・差を使って求める角を計算する</strong><br>
                        ${fpc.calcText}
                        ${drawFivePointABCDE(fpc, true)}
                    `,
                    selfCheck: [
                        `それぞれの角がどの弧に対応しているかを矢印で正しくつなげたか？見直しでは角の頂点と両端の点を 1 つずつ確認しよう。`,
                        `計算を間違えていないか？見直しでは ${fpc.checkFormula} になるか検算しよう。`
                    ]
                };
            }
        },
        "接弦定理": {
            category: "円",
            level: "難関私立",
            formula: `
                <div style="line-height: 1.65;">
                    <strong>接弦定理：</strong><br>
                    円の接線と弦とのなす角は，その角内にある弧に対する円周角に等しい。<br>
                    角BATは弧ABと重なってるので弧ABに対する円周角と等しい=角BCA<br>
                    中学校の教科書の範囲外なので証明では使わないようにする。<br>
                    証明の時は接点半径を用いた三段論法で証明を続けよう。
                </div>

                <!-- 上：公式の図形 -->
                <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">接弦定理の図（∠BAT ＝ ∠BCA ＝ a°）</div>
                    <svg viewBox="0 0 260 185" width="260" height="185" style="width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto;">
                        <!-- 円 O: 中心 (130, 82), 半径 50 -->
                        <circle cx="130" cy="82" r="50" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                        <!-- 地面と水平な接線 y = 132（接点 A(130, 132)、右側に T） -->
                        <line x1="42" y1="132" x2="218" y2="132" stroke="#2563eb" stroke-width="1.8"/>
                        <!-- 点 B(176, 62), 点 C(94, 48) -->
                        <!-- 弧 AB（A(130,132) -> B(176,62)、反時計回り sweep=0）を黒に -->
                        <path d="M 130,132 A 50,50 0 0,0 176,62" fill="none" stroke="#0f172a" stroke-width="1.8"/>

                        <!-- 弧 AB の外側の両側矢印（半径 58, 中心 (130, 82)） -->
                        <path d="M 136.1,139.7 A 58,58 0 0,0 185.2,64.1" fill="none" stroke="#dc2626" stroke-width="1.35"/>
                        <!-- 始点 (136.1, 139.7) の矢じり -->
                        <polyline points="139.8,136.9 136.1,139.7 140.4,141.3" fill="none" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                        <!-- 終点 (185.2, 64.1) の矢じり -->
                        <polyline points="182.0,67.5 185.2,64.1 186.1,68.6" fill="none" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>

                        <!-- さらに外側の a° 表記 -->
                        <text x="184" y="114" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">a°</text>

                        <!-- 外側の a° から ∠BCA（頂点 C(94, 48) の内側 (104, 62)）へ向かう矢印 -->
                        <path d="M 176,109 Q 146,95 107,65" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <polyline points="111.5,65.6 107,65 108.8,69.2" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>

                        <!-- 弦 AB（黒）、CA、CB -->
                        <line x1="130" y1="132" x2="176" y2="62" stroke="#0f172a" stroke-width="1.6"/>
                        <line x1="94" y1="48" x2="130" y2="132" stroke="#0f172a" stroke-width="1.5"/>
                        <line x1="94" y1="48" x2="176" y2="62" stroke="#0f172a" stroke-width="1.5"/>

                        <!-- ∠BAT の角度弧と a° 表記（少し左上に移動） -->
                        <path d="M 146,132 A 16,16 0 0,0 138.8,118.6" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                        <text x="150" y="119" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">a°</text>

                        <!-- ∠BCA 側の a° -->
                        <text x="108" y="57" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">a°</text>

                        <circle cx="130" cy="132" r="2.5" fill="#dc2626"/>
                        <text x="130" y="144" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="186" y="56" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="85" y="42" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                        <text x="212" y="144" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">T</text>
                        <text x="130" y="168" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">接線 AT と弦 AB の角 a° ＝ 弧 AB の円周角 ∠BCA（a°）</text>
                    </svg>
                </div>

                <!-- 下：証明の図形と証明文 -->
                <div style="margin-top: 8px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; padding: 8px; line-height: 1.65; font-size: 12px;">
                    <strong>【証明（接点半径⊥接線を利用）】</strong>
                    <div style="margin: 6px 0; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                        <svg viewBox="0 0 260 190" width="260" height="190" style="width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto;">
                            <circle cx="130" cy="78" r="46" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                            <!-- 水平接線 y = 124 -->
                            <line x1="48" y1="124" x2="212" y2="124" stroke="#2563eb" stroke-width="1.8"/>
                            <!-- 弧 AB（A(130,124) -> B(172,59)）を黒に -->
                            <path d="M 130,124 A 46,46 0 0,0 172,59" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                            <!-- 弦 AB（黒）、円周角 CA, CB -->
                            <line x1="130" y1="124" x2="172" y2="59" stroke="#0f172a" stroke-width="1.6"/>
                            <line x1="97" y1="46" x2="130" y2="124" stroke="#0f172a" stroke-width="1.4"/>
                            <line x1="97" y1="46" x2="172" y2="59" stroke="#0f172a" stroke-width="1.4"/>
                            <!-- 接点半径 OA と半径 OB -->
                            <line x1="130" y1="78" x2="130" y2="124" stroke="#dc2626" stroke-width="1.8"/>
                            <line x1="130" y1="78" x2="172" y2="59" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>
                            <!-- 接点半径⊥接線の直角マーク -->
                            <polyline points="130,117 137,117 137,124" fill="none" stroke="#dc2626" stroke-width="1.3"/>
                            <circle cx="130" cy="124" r="2.5" fill="#dc2626"/>
                            <circle cx="130" cy="78" r="2.2" fill="#0f172a"/>
                            <text x="130" y="135" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="182" y="55" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="89" y="40" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            <text x="120" y="75" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">O</text>
                            <text x="206" y="135" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">T</text>
                            <text x="150" y="117" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">a°</text>
                            <text x="148" y="84" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">2a°</text>
                            <text x="130" y="154" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">接点半径 OA ⊥ 接線 AT より ∠OAT ＝ 90°</text>
                            <text x="130" y="174" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">★ 接点があったら接点半径を必ず引く！ ★</text>
                        </svg>
                    </div>
                    円の中心 O から接点 A に半径（接点半径）OA をひく。<br>
                    接点半径は接線と垂直なので <strong>OA ⊥ AT</strong> であり、よって <strong>∠OAT ＝ 90°</strong> である。<br>
                    ∠BAT ＝ a° とすると、<strong>∠OAB ＝ 90° － a°</strong>。<br>
                    △OAB は OA ＝ OB の二等辺三角形なので <strong>∠OBA ＝ ∠OAB ＝ 90° － a°</strong>。<br>
                    したがって、中心角 <strong>∠AOB ＝ 180° － 2(90° － a°) ＝ 2a°</strong> となる。<br>
                    弧 AB に対する円周角 ∠BCA は中心角 ∠AOB の半分なので、<br>
                    <strong>∠BCA ＝ 2a° ÷ 2 ＝ a°</strong> となり、<strong>∠BAT ＝ ∠BCA</strong> が成り立つ。<br>
                    <div style="margin-top: 6px; padding: 6px 8px; background: #fef2f2; border-left: 4px solid #dc2626; color: #b91c1c; font-weight: bold; font-size: 13px;">
                        接点があったら接点半径を必ず引く！
                    </div>
                </div>
            `,
            selfCheck: [
                "接線と弦がつくる角の「内部にある弧」を正しく見つけられたか？見直しでは接点と弦の両端を結ぶ弧をたどろう。",
                "円周角（同じ大きさ）と中心角（2 倍）を混同していないか？見直しでは中心 O が関わっているかを確認しよう。",
                "三角形の内角の和（180°）や二等辺三角形の性質を使うとき、計算を間違えていないか？見直しでは 3 つの角を足して 180° になるか確かめよう。"
            ],
            generateRandom: function () {
                const { rotatePoints, getViewBox } = window.createFigureRotator({ cx: 125, cy: 84, pad: 28 });

                const ptOnCircle = (cx, cy, r, deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return {
                        x: +(cx + r * Math.cos(rad)).toFixed(2),
                        y: +(cy + r * Math.sin(rad)).toFixed(2)
                    };
                };

                const outward = (cx, cy, pt, dist) => {
                    const vx = pt.x - cx;
                    const vy = pt.y - cy;
                    const len = Math.hypot(vx, vy) || 1;
                    return {
                        x: +(pt.x + (vx / len) * dist).toFixed(2),
                        y: +(pt.y + (vy / len) * dist).toFixed(2)
                    };
                };

                const getCircleBounds = (centerPt, r) => [
                    { x: +(centerPt.x - r).toFixed(2), y: centerPt.y },
                    { x: +(centerPt.x + r).toFixed(2), y: centerPt.y },
                    { x: centerPt.x, y: +(centerPt.y - r).toFixed(2) },
                    { x: centerPt.x, y: +(centerPt.y + r).toFixed(2) }
                ];

                const getArcSweepFlag = (pO, pA, pB, pP) => {
                    const crossAB = (pA.x - pO.x) * (pB.y - pO.y) - (pA.y - pO.y) * (pB.x - pO.x);
                    const crossAP = (pA.x - pO.x) * (pP.y - pO.y) - (pA.y - pO.y) * (pP.x - pO.x);
                    const sameSign = (crossAB > 0 && crossAP > 0) || (crossAB < 0 && crossAP < 0);
                    const cwIsAB = crossAB > 0;
                    if (!sameSign) {
                        return cwIsAB ? 1 : 0;
                    }
                    const dotAB = (pA.x - pO.x) * (pB.x - pO.x) + (pA.y - pO.y) * (pB.y - pO.y);
                    const dotAP = (pA.x - pO.x) * (pP.x - pO.x) + (pA.y - pO.y) * (pP.y - pO.y);
                    const angAB = Math.atan2(Math.abs(crossAB), dotAB);
                    const angAP = Math.atan2(Math.abs(crossAP), dotAP);
                    return angAP < angAB ? (cwIsAB ? 0 : 1) : (cwIsAB ? 1 : 0);
                };

                const buildOuterArcArrow = (pO, pA, pB, pP, r, labelText, color = "#dc2626", radialOffset = 7) => {
                    const sweepFlag = getArcSweepFlag(pO, pA, pB, pP);
                    const angA = Math.atan2(pA.y - pO.y, pA.x - pO.x);
                    const angB = Math.atan2(pB.y - pO.y, pB.x - pO.x);
                    const twoPi = Math.PI * 2;

                    let delta = sweepFlag === 1
                        ? ((angB - angA) % twoPi + twoPi) % twoPi
                        : ((angA - angB) % twoPi + twoPi) % twoPi;
                    if (delta === 0) delta = twoPi;

                    const trim = Math.min(0.08, delta * 0.12);
                    const startAng = sweepFlag === 1 ? angA + trim : angA - trim;
                    const endAng = sweepFlag === 1 ? angB - trim : angB + trim;
                    const midAng = sweepFlag === 1 ? angA + delta / 2 : angA - delta / 2;

                    const rArrow = r + radialOffset;
                    const rText = rArrow + 11.5;

                    const sPt = {
                        x: +(pO.x + rArrow * Math.cos(startAng)).toFixed(2),
                        y: +(pO.y + rArrow * Math.sin(startAng)).toFixed(2)
                    };
                    const ePt = {
                        x: +(pO.x + rArrow * Math.cos(endAng)).toFixed(2),
                        y: +(pO.y + rArrow * Math.sin(endAng)).toFixed(2)
                    };
                    const tPt = {
                        x: +(pO.x + rText * Math.cos(midAng)).toFixed(2),
                        y: +(pO.y + rText * Math.sin(midAng)).toFixed(2)
                    };

                    const tanStart = sweepFlag === 1
                        ? { x: -Math.sin(startAng), y: Math.cos(startAng) }
                        : { x: Math.sin(startAng), y: -Math.cos(startAng) };
                    const tanEnd = sweepFlag === 1
                        ? { x: -Math.sin(endAng), y: Math.cos(endAng) }
                        : { x: Math.sin(endAng), y: -Math.cos(endAng) };

                    const wingLen = 4.2;
                    const wingSpread = 0.52;

                    const makeHead = (tipPt, backX, backY) => {
                        const c = Math.cos(wingSpread);
                        const s = Math.sin(wingSpread);
                        const w1x = +(tipPt.x + (backX * c - backY * s) * wingLen).toFixed(2);
                        const w1y = +(tipPt.y + (backX * s + backY * c) * wingLen).toFixed(2);
                        const w2x = +(tipPt.x + (backX * c + backY * s) * wingLen).toFixed(2);
                        const w2y = +(tipPt.y + (-backX * s + backY * c) * wingLen).toFixed(2);
                        return `<path d="M ${w1x},${w1y} L ${tipPt.x},${tipPt.y} L ${w2x},${w2y}" fill="none" stroke="${color}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>`;
                    };

                    const headStart = makeHead(sPt, tanStart.x, tanStart.y);
                    const headEnd = makeHead(ePt, -tanEnd.x, -tanEnd.y);

                    return {
                        svg: `
                            <path d="M ${sPt.x},${sPt.y} A ${rArrow},${rArrow} 0 0,${sweepFlag} ${ePt.x},${ePt.y}" fill="none" stroke="${color}" stroke-width="1.35"/>
                            ${headStart}
                            ${headEnd}
                            <text x="${tPt.x}" y="${tPt.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${color}">${labelText}</text>
                        `,
                        bounds: [sPt, ePt, tPt]
                    };
                };

                const buildAngleArcSvg = (pV, pR1, pR2, arcR = 14, color = "#dc2626") => {
                    const ang1 = Math.atan2(pR1.y - pV.y, pR1.x - pV.x);
                    const ang2 = Math.atan2(pR2.y - pV.y, pR2.x - pV.x);
                    const twoPi = Math.PI * 2;
                    const ccwDiff = ((ang2 - ang1) % twoPi + twoPi) % twoPi;
                    const useCcw = ccwDiff <= Math.PI;
                    const sweepFlag = useCcw ? 1 : 0;

                    const sPt = {
                        x: +(pV.x + arcR * Math.cos(ang1)).toFixed(2),
                        y: +(pV.y + arcR * Math.sin(ang1)).toFixed(2)
                    };
                    const ePt = {
                        x: +(pV.x + arcR * Math.cos(ang2)).toFixed(2),
                        y: +(pV.y + arcR * Math.sin(ang2)).toFixed(2)
                    };

                    return `<path d="M ${sPt.x},${sPt.y} A ${arcR},${arcR} 0 0,${sweepFlag} ${ePt.x},${ePt.y}" fill="none" stroke="${color}" stroke-width="1.5"/>`;
                };

                const getTangentSegment = (cx, cy, r, degA, halfLen = 58) => {
                    const A = ptOnCircle(cx, cy, r, degA);
                    const rad = (degA * Math.PI) / 180;
                    const tx = -Math.sin(rad);
                    const ty = Math.cos(rad);
                    const T1 = {
                        x: +(A.x - tx * halfLen).toFixed(2),
                        y: +(A.y - ty * halfLen).toFixed(2)
                    };
                    const T2 = {
                        x: +(A.x + tx * halfLen).toFixed(2),
                        y: +(A.y + ty * halfLen).toFixed(2)
                    };
                    const TLabel = {
                        x: +(A.x - tx * (halfLen + 11)).toFixed(2),
                        y: +(A.y - ty * (halfLen + 11)).toFixed(2)
                    };
                    return { T1, T2, TLabel };
                };

                const drawTangentChordSvg = (opts) => {
                    const {
                        degA = 90,
                        degB = -25,
                        degC = -135,
                        showC = true,
                        showO = false,
                        inscribedDeg = null,
                        highlightExplanation = false,
                        caption = ""
                    } = opts;

                    const cx = 125;
                    const cy = 84;
                    const r = 46;

                    const O = { x: cx, y: cy };
                    const A = ptOnCircle(cx, cy, r, degA);
                    const B = ptOnCircle(cx, cy, r, degB);
                    const C = ptOnCircle(cx, cy, r, degC);
                    const { T1, T2, TLabel } = getTangentSegment(cx, cy, r, degA, 56);

                    const [pO, pA, pB, pC, pT1, pT2, lO, lA, lB, lC, lT] = rotatePoints([
                        O, A, B, C, T1, T2,
                        { x: cx, y: +(cy - 11).toFixed(2) },
                        outward(cx, cy, A, 13),
                        outward(cx, cy, B, 13),
                        outward(cx, cy, C, 13),
                        TLabel
                    ]);

                    const chordColor = highlightExplanation ? "#0f766e" : "#0f172a";
                    const tangentColor = highlightExplanation ? "#2563eb" : "#0f172a";
                    const subLineColor = "#0f172a";

                    const redAngleArcSvg = highlightExplanation
                        ? buildAngleArcSvg(pA, pT1, pB, 14, "#dc2626")
                        : "";

                    const outerArrowInfo = (highlightExplanation && inscribedDeg !== null && (showC || showO))
                        ? buildOuterArcArrow(pO, pA, pB, pC, r, `${inscribedDeg}°`, "#dc2626", 7)
                        : { svg: "", bounds: [] };

                    const boundsPts = [
                        pO, pA, pB, pC, pT1, pT2,
                        lO, lA, lB, lC, lT,
                        ...getCircleBounds(pO, r),
                        ...outerArrowInfo.bounds
                    ];

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                            <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                                ${outerArrowInfo.svg}
                                <circle cx="${pO.x}" cy="${pO.y}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                                <line x1="${pT1.x}" y1="${pT1.y}" x2="${pT2.x}" y2="${pT2.y}" stroke="${tangentColor}" stroke-width="1.7"/>
                                <line x1="${pA.x}" y1="${pA.y}" x2="${pB.x}" y2="${pB.y}" stroke="${chordColor}" stroke-width="${highlightExplanation ? "2.0" : "1.5"}"/>
                                ${showC ? `
                                    <line x1="${pC.x}" y1="${pC.y}" x2="${pA.x}" y2="${pA.y}" stroke="${subLineColor}" stroke-width="1.5"/>
                                    <line x1="${pC.x}" y1="${pC.y}" x2="${pB.x}" y2="${pB.y}" stroke="${subLineColor}" stroke-width="1.5"/>
                                ` : ""}
                                ${showO ? `
                                    <line x1="${pO.x}" y1="${pO.y}" x2="${pA.x}" y2="${pA.y}" stroke="${highlightExplanation ? "#2563eb" : "#0f172a"}" stroke-width="1.4" stroke-dasharray="${highlightExplanation ? "none" : "3,2"}"/>
                                    <line x1="${pO.x}" y1="${pO.y}" x2="${pB.x}" y2="${pB.y}" stroke="${highlightExplanation ? "#2563eb" : "#0f172a"}" stroke-width="1.4" stroke-dasharray="${highlightExplanation ? "none" : "3,2"}"/>
                                ` : ""}
                                ${redAngleArcSvg}
                                <circle cx="${pA.x}" cy="${pA.y}" r="2.4" fill="${highlightExplanation ? "#dc2626" : "#0f172a"}"/>
                                ${showO ? `<circle cx="${pO.x}" cy="${pO.y}" r="2.1" fill="#0f172a"/>` : ""}
                                <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                ${showC ? `<text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>` : ""}
                                ${showO ? `<text x="${lO.x}" y="${lO.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">O</text>` : ""}
                                <text x="${lT.x}" y="${lT.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${tangentColor}">T</text>
                            </svg>
                            ${highlightExplanation && caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #0f766e;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                const pattern = Math.floor(Math.random() * 4);

                if (pattern === 0) {
                    const degs = [38, 46, 54, 62];
                    const deg = degs[Math.floor(Math.random() * degs.length)];

                    return {
                        problem: `
                            <div>
                                円 O の接線 AT が点 A で接し、弦 AB をひく。円周上に点 C をとるとき、∠BAT ＝ ${deg}° ならば ∠BCA の大きさを求めなさい。
                            </div>
                            ${drawTangentChordSvg({ degA: 90, degB: -25, degC: -135, showC: true, showO: false, inscribedDeg: deg, highlightExplanation: false })}
                        `,
                        answer: `<strong>${deg}°</strong>`,
                        explanation: `
                            <strong>① 接弦定理を使う</strong><br>
                            接線 AT と弦 AB がつくる ∠BAT は、弧 AB（点 C を含まない側）に対する円周角 ∠BCA と等しい。<br>
                            よって、∠BCA ＝ ∠BAT ＝ <strong>${deg}°</strong> である。
                            ${drawTangentChordSvg({
                                degA: 90,
                                degB: -25,
                                degC: -135,
                                showC: true,
                                showO: false,
                                inscribedDeg: deg,
                                highlightExplanation: true,
                                caption: `接弦定理より ∠BCA ＝ ∠BAT ＝ ${deg}°`
                            })}
                        `,
                        selfCheck: [
                            `接弦角 ${deg}° を 2 倍して ${deg * 2}° と間違えていないか？見直しでは「接弦角 ＝ 円周角（同じ大きさ）」を確認しよう。`,
                            `点 C が弦 AB に対して接線と反対側の弧上にあるか？見直しでは図で A、B、C の位置関係を確かめよう。`
                        ]
                    };
                }

                if (pattern === 1) {
                    const degs = [34, 42, 51, 58];
                    const deg = degs[Math.floor(Math.random() * degs.length)];

                    return {
                        problem: `
                            <div>
                                円 O の接線 AT が点 A で接し、弦 AB と円周上の点 C がある。∠BCA ＝ ${deg}° のとき、∠BAT の大きさを求めなさい。
                            </div>
                            ${drawTangentChordSvg({ degA: 90, degB: -25, degC: -135, showC: true, showO: false, inscribedDeg: deg, highlightExplanation: false })}
                        `,
                        answer: `<strong>${deg}°</strong>`,
                        explanation: `
                            <strong>① 接弦定理を使う</strong><br>
                            ∠BAT は弧 AB に対する円周角 ∠BCA と等しい。<br>
                            よって、∠BAT ＝ ∠BCA ＝ <strong>${deg}°</strong> である。
                            ${drawTangentChordSvg({
                                degA: 90,
                                degB: -25,
                                degC: -135,
                                showC: true,
                                showO: false,
                                inscribedDeg: deg,
                                highlightExplanation: true,
                                caption: `接弦定理より ∠BAT ＝ ∠BCA ＝ ${deg}°`
                            })}
                        `,
                        selfCheck: [
                            `円周角 ${deg}° を半分にして ${deg / 2}° と間違えていないか？見直しでは「接弦角 ＝ 円周角」を確認しよう。`
                        ]
                    };
                }

                if (pattern === 2) {
                    const cases = [
                        { bat: 32, aob: 64 },
                        { bat: 38, aob: 76 },
                        { bat: 44, aob: 88 },
                        { bat: 50, aob: 100 }
                    ];
                    const c = cases[Math.floor(Math.random() * cases.length)];

                    return {
                        problem: `
                            <div>
                                円 O の接線 AT が点 A で接し、弦 AB をひく。∠BAT ＝ ${c.bat}° のとき、中心角 ∠AOB の大きさを求めなさい。
                            </div>
                            ${drawTangentChordSvg({ degA: 90, degB: -25, degC: -135, showC: false, showO: true, inscribedDeg: c.bat, highlightExplanation: false })}
                        `,
                        answer: `<strong>${c.aob}°</strong>`,
                        explanation: `
                            <strong>① 接弦定理で円周角（または弧 AB の大きさ）と結びつける</strong><br>
                            接弦定理より、弧 AB に対する円周角は ∠BAT ＝ ${c.bat}° と等しい。<br><br>
                            <strong>② 中心角は円周角の 2 倍になる</strong><br>
                            ∠AOB は弧 AB に対する中心角なので、<br>
                            ∠AOB ＝ ${c.bat}° × 2 ＝ <strong>${c.aob}°</strong> である。
                            ${drawTangentChordSvg({
                                degA: 90,
                                degB: -25,
                                degC: -135,
                                showC: false,
                                showO: true,
                                inscribedDeg: c.bat,
                                highlightExplanation: true,
                                caption: `∠AOB ＝ 2∠BAT ＝ ${c.bat}° × 2 ＝ ${c.aob}°`
                            })}
                        `,
                        selfCheck: [
                            `円周角と同じ ${c.bat}° のままにして 2 倍を忘れていないか？見直しでは「中心角 ＝ 2 × 円周角」を確認しよう。`,
                            `${c.bat}° × 2 の計算を間違えていないか？見直しでは ${c.aob}° ÷ 2 ＝ ${c.bat}° で確かめよう。`
                        ]
                    };
                }

                const appCases = [
                    { bat: 48, abc: 56, target: 76 },
                    { bat: 42, abc: 64, target: 74 },
                    { bat: 52, abc: 49, target: 79 },
                    { bat: 36, abc: 68, target: 76 }
                ];
                const ac = appCases[Math.floor(Math.random() * appCases.length)];

                return {
                    problem: `
                        <div>
                            円 O の接線 AT が点 A で接し、弦 AB をひく。円周上に 2 点 B、C があり、∠BAT ＝ ${ac.bat}°、∠ABC ＝ ${ac.abc}° のとき、∠BCA の大きさを求めなさい。
                        </div>
                        ${drawTangentChordSvg({ degA: 90, degB: -25, degC: -135, showC: true, showO: false, inscribedDeg: ac.target, highlightExplanation: false })}
                    `,
                    answer: `<strong>${ac.target}°</strong>`,
                    explanation: `
                        <strong>① 接弦定理から ∠BAC を求める</strong><br>
                        接弦定理より、∠BAC ＝ ∠BAT ＝ ${ac.bat}° である。<br><br>
                        <strong>② △ABC の内角の和から ∠BCA を求める</strong><br>
                        三角形の内角の和は 180° なので、<br>
                        ∠BCA ＝ 180° － (${ac.bat}° ＋ ${ac.abc}°) ＝ <strong>${ac.target}°</strong> である。
                        ${drawTangentChordSvg({
                            degA: 90,
                            degB: -25,
                            degC: -135,
                            showC: true,
                            showO: false,
                            inscribedDeg: ac.target,
                            highlightExplanation: true,
                            caption: `∠BAC ＝ ${ac.bat}° より ∠BCA ＝ 180° － (${ac.bat}° ＋ ${ac.abc}°) ＝ ${ac.target}°`
                        })}
                    `,
                    selfCheck: [
                        `接弦定理で等しくなる角を ∠ABC ではなく ∠BAC（${ac.bat}°）と正しくとらえられたか？見直しでは接線 AT と弦 AB がつくる角の内部を確認しよう。`,
                        `180° － (${ac.bat}° ＋ ${ac.abc}°) の計算を間違えていないか？見直しでは ${ac.bat}° ＋ ${ac.abc}° ＋ ${ac.target}° ＝ 180° になるか検算しよう。`
                    ]
                };
            }
        },
                   "内接四角形": {
            category: "円",
            level: "公立",
            formula: `
                <div style="line-height: 1.65;">
                    <strong>内接四角形の性質：</strong><br>
                    ① 円に内接する四角形の<strong>向かい合う角（対角）の和は 180°</strong> である。<br>
                    　・<strong>∠A ＋ ∠C ＝ 180°</strong>、<strong>∠B ＋ ∠D ＝ 180°</strong><br>
                    ② 円に内接する四角形の<strong>外角は、その内角と向かい合う角（対角）の内角に等しい</strong>。<br>
                    　・辺 BC を E まで延長した外角 <strong>∠DCE ＝ ∠BAD</strong><br>
                    ※ 中心 O をとると、弧 BCD と弧 BAD の中心角の和が 360° なので、円周角の和はその半分で <strong>180°</strong> になる。
                </div>

                <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(235px, 1fr)); gap: 8px;">
                    <!-- 公式1つ目の図：対角の和 ＝ 180° -->
                    <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                        <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">対角の和 ＝ 180°</div>
                        <svg viewBox="0 0 250 185" width="250" height="185" style="width: 100%; max-width: 250px; height: auto; display: block; margin: 0 auto;">
                            <circle cx="125" cy="86" r="45" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                            <polygon points="93.18,54.18 86.84,109.85 158.44,116.11 158.44,55.89" fill="none" stroke="#0f172a" stroke-width="1.6"/>

                            <!-- ∠A と ∠C の角度弧 -->
                            <path d="M 106.18,54.52 A 13,13 0 0,1 91.71,67.10" fill="none" stroke="#dc2626" stroke-width="1.45"/>
                            <path d="M 145.49,114.98 A 13,13 0 0,1 158.44,103.11" fill="none" stroke="#2563eb" stroke-width="1.45"/>

                            <!-- 角A に対応する弧 BCD の外側の両側矢印 -->
                            <path d="M 83.24,118.63 A 53,53 0 0,0 167.88,54.85" fill="none" stroke="#dc2626" stroke-width="1.3"/>
                            <polyline points="87.2,118.2 83.24,118.63 85.1,122.1" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
                            <polyline points="164.0,55.5 167.88,54.85 166.2,58.5" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
                            <text x="115" y="147" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">a°</text>

                            <!-- 角C に対応する弧 BAD の外側の両側矢印 -->
                            <path d="M 160.46,46.61 A 53,53 0 0,0 77.36,109.23" fill="none" stroke="#2563eb" stroke-width="1.3"/>
                            <polyline points="156.6,47.4 160.46,46.61 158.8,50.3" fill="none" stroke="#2563eb" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
                            <polyline points="81.3,108.6 77.36,109.23 79.1,105.6" fill="none" stroke="#2563eb" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
                            <text x="64" y="95" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">b°</text>

                            <!-- 頂点ラベル -->
                            <text x="85" y="46" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="76" y="116" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="167" y="124" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            <text x="168" y="47" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>

                            <!-- 内角ラベル -->
                            <text x="106" y="68" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">a°</text>
                            <text x="145" y="102" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">b°</text>

                            <text x="125" y="168" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">a° ＋ b° ＝ 180°（円周角の和）</text>
                        </svg>
                    </div>

                    <!-- 公式2つ目の図：外角 ＝ 対角の内角 -->
                    <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                        <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">外角 ＝ 対角の内角</div>
                        <svg viewBox="0 0 250 185" width="250" height="185" style="width: 100%; max-width: 250px; height: auto; display: block; margin: 0 auto;">
                            <circle cx="112" cy="86" r="45" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                            <polygon points="80.18,54.18 73.84,109.85 145.44,116.11 145.44,55.89" fill="none" stroke="#0f172a" stroke-width="1.6"/>
                            <line x1="145.44" y1="116.11" x2="189.27" y2="119.94" stroke="#2563eb" stroke-width="1.7"/>

                            <!-- ∠BAD の角度弧 -->
                            <path d="M 93.18,54.52 A 13,13 0 0,1 78.71,67.10" fill="none" stroke="#dc2626" stroke-width="1.45"/>

                            <!-- 外角 ∠DCE の角度弧 -->
                            <path d="M 145.44,103.11 A 13,13 0 0,1 158.39,117.24" fill="none" stroke="#dc2626" stroke-width="1.45"/>

                            <text x="72" y="46" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="63" y="114" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="143" y="128" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            <text x="155" y="48" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                            <text x="198" y="121" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">E</text>

                            <text x="93" y="68" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">a°</text>
                            <text x="163" y="106" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">a°</text>

                            <text x="125" y="168" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">∠DCE ＝ ∠BAD ＝ a°</text>
                        </svg>
                    </div>
                </div>
            `,
            selfCheck: [
                "向かい合う角（対角）を正しく選べているか？見直しでは四角形の頂点 A→B→C→D の順をたどり、1 つ飛ばしの角同士を確認しよう。",
                "隣り合う角同士を 180° にしていないか？見直しでは「対角の和 ＝ 180°」を確認しよう。",
                "外角と内角の和（180°）と、内接四角形の外角＝対角の内角を混同していないか？見直しでは直線上の角（180°）も使って検算しよう。"
            ],
            generateRandom: function () {
                const { rotatePoints, getViewBox } = window.createFigureRotator({ cx: 125, cy: 84, pad: 28 });

                const ptOnCircle = (cx, cy, r, deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return {
                        x: +(cx + r * Math.cos(rad)).toFixed(2),
                        y: +(cy + r * Math.sin(rad)).toFixed(2)
                    };
                };

                const outward = (cx, cy, pt, dist) => {
                    const vx = pt.x - cx;
                    const vy = pt.y - cy;
                    const len = Math.hypot(vx, vy) || 1;
                    return {
                        x: +(pt.x + (vx / len) * dist).toFixed(2),
                        y: +(pt.y + (vy / len) * dist).toFixed(2)
                    };
                };

                const getCircleBounds = (centerPt, r) => [
                    { x: +(centerPt.x - r).toFixed(2), y: centerPt.y },
                    { x: +(centerPt.x + r).toFixed(2), y: centerPt.y },
                    { x: centerPt.x, y: +(centerPt.y - r).toFixed(2) },
                    { x: centerPt.x, y: +(centerPt.y + r).toFixed(2) }
                ];

                const getArcSweepFlag = (pO, pStart, pEnd, pOppositeVertex) => {
                    const crossSE = (pStart.x - pO.x) * (pEnd.y - pO.y) - (pStart.y - pO.y) * (pEnd.x - pO.x);
                    const crossSO = (pStart.x - pO.x) * (pOppositeVertex.y - pO.y) - (pStart.y - pO.y) * (pOppositeVertex.x - pO.x);
                    const sameSign = (crossSE > 0 && crossSO > 0) || (crossSE < 0 && crossSO < 0);
                    const cwIsSE = crossSE > 0;
                    if (!sameSign) {
                        return cwIsSE ? 1 : 0;
                    }
                    const dotSE = (pStart.x - pO.x) * (pEnd.x - pO.x) + (pStart.y - pO.y) * (pEnd.y - pO.y);
                    const dotSO = (pStart.x - pO.x) * (pOppositeVertex.x - pO.x) + (pStart.y - pO.y) * (pOppositeVertex.y - pO.y);
                    const angSE = Math.atan2(Math.abs(crossSE), dotSE);
                    const angSO = Math.atan2(Math.abs(crossSO), dotSO);
                    return angSO < angSE ? (cwIsSE ? 0 : 1) : (cwIsSE ? 1 : 0);
                };

                const buildOuterArcArrow = (pO, pStart, pEnd, pOppositeVertex, r, labelText, color = "#dc2626", radialOffset = 7) => {
                    const sweepFlag = getArcSweepFlag(pO, pStart, pEnd, pOppositeVertex);
                    const angS = Math.atan2(pStart.y - pO.y, pStart.x - pO.x);
                    const angE = Math.atan2(pEnd.y - pO.y, pEnd.x - pO.x);
                    const twoPi = Math.PI * 2;

                    let delta = sweepFlag === 1
                        ? ((angE - angS) % twoPi + twoPi) % twoPi
                        : ((angS - angE) % twoPi + twoPi) % twoPi;
                    if (delta === 0) delta = twoPi;

                    const trim = Math.min(0.08, delta * 0.12);
                    const startAng = sweepFlag === 1 ? angS + trim : angS - trim;
                    const endAng = sweepFlag === 1 ? angE - trim : angE + trim;
                    const midAng = sweepFlag === 1 ? angS + delta / 2 : angS - delta / 2;

                    const rArrow = r + radialOffset;
                    const rText = rArrow + 11.5;

                    const sPt = {
                        x: +(pO.x + rArrow * Math.cos(startAng)).toFixed(2),
                        y: +(pO.y + rArrow * Math.sin(startAng)).toFixed(2)
                    };
                    const ePt = {
                        x: +(pO.x + rArrow * Math.cos(endAng)).toFixed(2),
                        y: +(pO.y + rArrow * Math.sin(endAng)).toFixed(2)
                    };
                    const tPt = {
                        x: +(pO.x + rText * Math.cos(midAng)).toFixed(2),
                        y: +(pO.y + rText * Math.sin(midAng)).toFixed(2)
                    };

                    const tanStart = sweepFlag === 1
                        ? { x: -Math.sin(startAng), y: Math.cos(startAng) }
                        : { x: Math.sin(startAng), y: -Math.cos(startAng) };
                    const tanEnd = sweepFlag === 1
                        ? { x: -Math.sin(endAng), y: Math.cos(endAng) }
                        : { x: Math.sin(endAng), y: -Math.cos(endAng) };

                    const wingLen = 4.2;
                    const wingSpread = 0.52;

                    const makeHead = (tipPt, backX, backY) => {
                        const c = Math.cos(wingSpread);
                        const s = Math.sin(wingSpread);
                        const w1x = +(tipPt.x + (backX * c - backY * s) * wingLen).toFixed(2);
                        const w1y = +(tipPt.y + (backX * s + backY * c) * wingLen).toFixed(2);
                        const w2x = +(tipPt.x + (backX * c + backY * s) * wingLen).toFixed(2);
                        const w2y = +(tipPt.y + (-backX * s + backY * c) * wingLen).toFixed(2);
                        return `<path d="M ${w1x},${w1y} L ${tipPt.x},${tipPt.y} L ${w2x},${w2y}" fill="none" stroke="${color}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>`;
                    };

                    const headStart = makeHead(sPt, tanStart.x, tanStart.y);
                    const headEnd = makeHead(ePt, -tanEnd.x, -tanEnd.y);

                    return {
                        svg: `
                            <path d="M ${sPt.x},${sPt.y} A ${rArrow},${rArrow} 0 0,${sweepFlag} ${ePt.x},${ePt.y}" fill="none" stroke="${color}" stroke-width="1.35"/>
                            ${headStart}
                            ${headEnd}
                            <text x="${tPt.x}" y="${tPt.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${color}">${labelText}</text>
                        `,
                        bounds: [sPt, ePt, tPt]
                    };
                };

                const buildAngleArcSvg = (pV, pR1, pR2, arcR = 13, color = "#dc2626") => {
                    const ang1 = Math.atan2(pR1.y - pV.y, pR1.x - pV.x);
                    const ang2 = Math.atan2(pR2.y - pV.y, pR2.x - pV.x);
                    const twoPi = Math.PI * 2;
                    const ccwDiff = ((ang2 - ang1) % twoPi + twoPi) % twoPi;
                    const useCcw = ccwDiff <= Math.PI;
                    const sweepFlag = useCcw ? 1 : 0;

                    const sPt = {
                        x: +(pV.x + arcR * Math.cos(ang1)).toFixed(2),
                        y: +(pV.y + arcR * Math.sin(ang1)).toFixed(2)
                    };
                    const ePt = {
                        x: +(pV.x + arcR * Math.cos(ang2)).toFixed(2),
                        y: +(pV.y + arcR * Math.sin(ang2)).toFixed(2)
                    };

                    return `<path d="M ${sPt.x},${sPt.y} A ${arcR},${arcR} 0 0,${sweepFlag} ${ePt.x},${ePt.y}" fill="none" stroke="${color}" stroke-width="1.5"/>`;
                };

                const buildAngleLabel = (pV, pR1, pR2, text, dist = 21, color = "#dc2626") => {
                    const ang1 = Math.atan2(pR1.y - pV.y, pR1.x - pV.x);
                    const ang2 = Math.atan2(pR2.y - pV.y, pR2.x - pV.x);
                    const twoPi = Math.PI * 2;
                    const ccwDiff = ((ang2 - ang1) % twoPi + twoPi) % twoPi;
                    const midAng = ccwDiff <= Math.PI ? ang1 + ccwDiff / 2 : ang1 - (twoPi - ccwDiff) / 2;
                    const lx = +(pV.x + dist * Math.cos(midAng)).toFixed(2);
                    const ly = +(pV.y + dist * Math.sin(midAng)).toFixed(2);
                    return `<text x="${lx}" y="${ly}" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${color}">${text}</text>`;
                };

                const drawCyclicQuadSvg = (opts) => {
                    const {
                        showExtE = false,
                        highlightExplanation = false,
                        highlightType = "opposite",
                        label1 = "",
                        label2 = "",
                        caption = ""
                    } = opts;

                    const cx = 125;
                    const cy = 84;
                    const r = 46;

                    const O = { x: cx, y: cy };
                    const A = ptOnCircle(cx, cy, r, -135);
                    const B = ptOnCircle(cx, cy, r, 145);
                    const C = ptOnCircle(cx, cy, r, 40);
                    const D = ptOnCircle(cx, cy, r, -45);

                    const vx = C.x - B.x;
                    const vy = C.y - B.y;
                    const len = Math.hypot(vx, vy) || 1;
                    const E = {
                        x: +(C.x + (vx / len) * 34).toFixed(2),
                        y: +(C.y + (vy / len) * 34).toFixed(2)
                    };

                    const [pO, pA, pB, pC, pD, pE, lA, lB, lC, lD, lE] = rotatePoints([
                        O, A, B, C, D, E,
                        outward(cx, cy, A, 13),
                        outward(cx, cy, B, 13),
                        outward(cx, cy, C, 13),
                        outward(cx, cy, D, 13),
                        { x: +(E.x + (vx / len) * 10).toFixed(2), y: +(E.y + (vy / len) * 10).toFixed(2) }
                    ]);

                    let arcsSvg = "";
                    let textSvg = "";
                    let outerArrowsSvg = "";
                    let outerBounds = [];

                    if (highlightExplanation) {
                        if (highlightType === "opposite" || highlightType === "triangle") {
                            arcsSvg += buildAngleArcSvg(pA, pD, pB, 13, "#dc2626");
                            arcsSvg += buildAngleArcSvg(pC, pB, pD, 13, "#2563eb");
                            if (label1) {
                                textSvg += buildAngleLabel(pA, pD, pB, label1, 22, "#dc2626");
                                const arrowA = buildOuterArcArrow(pO, pB, pD, pA, r, label1, "#dc2626", 7);
                                outerArrowsSvg += arrowA.svg;
                                outerBounds.push(...arrowA.bounds);
                            }
                            if (label2) {
                                textSvg += buildAngleLabel(pC, pB, pD, label2, 22, "#2563eb");
                                const arrowC = buildOuterArcArrow(pO, pD, pB, pC, r, label2, "#2563eb", 7);
                                outerArrowsSvg += arrowC.svg;
                                outerBounds.push(...arrowC.bounds);
                            }
                        } else if (highlightType === "exterior") {
                            arcsSvg += buildAngleArcSvg(pA, pD, pB, 13, "#dc2626");
                            arcsSvg += buildAngleArcSvg(pC, pE, pD, 13, "#dc2626");
                            if (label1) {
                                textSvg += buildAngleLabel(pA, pD, pB, label1, 22, "#dc2626");
                                const arrowA = buildOuterArcArrow(pO, pB, pD, pA, r, label1, "#dc2626", 7);
                                outerArrowsSvg += arrowA.svg;
                                outerBounds.push(...arrowA.bounds);
                            }
                            if (label2) {
                                textSvg += buildAngleLabel(pC, pE, pD, label2, 21, "#dc2626");
                            }
                        }
                    }

                    const boundsPts = [
                        pO, pA, pB, pC, pD,
                        lA, lB, lC, lD,
                        ...(showExtE ? [pE, lE] : []),
                        ...getCircleBounds(pO, r),
                        ...outerBounds
                    ];

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                            <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                                ${outerArrowsSvg}
                                <circle cx="${pO.x}" cy="${pO.y}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                                <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y} ${pD.x},${pD.y}" fill="none" stroke="#0f172a" stroke-width="1.6"/>
                                ${showExtE ? `
                                    <line x1="${pC.x}" y1="${pC.y}" x2="${pE.x}" y2="${pE.y}" stroke="${highlightExplanation ? "#2563eb" : "#0f172a"}" stroke-width="1.6"/>
                                ` : ""}
                                ${arcsSvg}
                                <circle cx="${pO.x}" cy="${pO.y}" r="2.1" fill="#0f172a"/>
                                <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                                <text x="${lD.x}" y="${lD.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                                ${showExtE ? `<text x="${lE.x}" y="${lE.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${highlightExplanation ? "#2563eb" : "#0f172a"}">E</text>` : ""}
                                ${textSvg}
                            </svg>
                            ${highlightExplanation && caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #0f766e;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                // パターン3：△ABC と △ADE（Eは線分AB内、Cは線分AD内、BCとDEの交点F、A,C,E,Fが同一円周上）
                const drawTwoTrianglesCyclicSvg = (opts) => {
                    const {
                        abcDeg = 52,
                        adeDeg = 44,
                        bacDeg = 42,
                        highlightExplanation = false,
                        caption = ""
                    } = opts;

                    const cx = 120;
                    const cy = 78;
                    const r = 32;

                    const O = { x: cx, y: cy };
                    const A = ptOnCircle(cx, cy, r, -90);
                    const E = ptOnCircle(cx, cy, r, 152);
                    const F = ptOnCircle(cx, cy, r, 90);
                    const C = ptOnCircle(cx, cy, r, 28);

                    const lineIntersect = (p1, p2, p3, p4) => {
                        const denom = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
                        if (Math.abs(denom) < 1e-6) return { x: p1.x, y: p1.y };
                        const t = ((p1.x - p3.x) * (p3.y - p4.y) - (p1.y - p3.y) * (p3.x - p4.x)) / denom;
                        return {
                            x: +(p1.x + t * (p2.x - p1.x)).toFixed(2),
                            y: +(p1.y + t * (p2.y - p1.y)).toFixed(2)
                        };
                    };

                    const B = lineIntersect(A, E, C, F);
                    const D = lineIntersect(A, C, E, F);

                    const [pO, pA, pB, pC, pD, pE, pF, lA, lB, lC, lD, lE, lF] = rotatePoints([
                        O, A, B, C, D, E, F,
                        { x: +(A.x).toFixed(2), y: +(A.y - 11).toFixed(2) },
                        { x: +(B.x - 9).toFixed(2), y: +(B.y + 8).toFixed(2) },
                        { x: +(C.x + 10).toFixed(2), y: +(C.y - 4).toFixed(2) },
                        { x: +(D.x + 9).toFixed(2), y: +(D.y + 8).toFixed(2) },
                        { x: +(E.x - 11).toFixed(2), y: +(E.y + 1).toFixed(2) },
                        { x: +(F.x).toFixed(2), y: +(F.y + 11).toFixed(2) }
                    ]);

                    let arcsSvg = "";
                    let textSvg = "";

                    arcsSvg += buildAngleArcSvg(pB, pC, pA, 12, "#2563eb");
                    arcsSvg += buildAngleArcSvg(pD, pA, pE, 12, "#0f766e");
                    textSvg += buildAngleLabel(pB, pC, pA, `${abcDeg}°`, 21, "#2563eb");
                    textSvg += buildAngleLabel(pD, pA, pE, `${adeDeg}°`, 21, "#0f766e");

                    if (highlightExplanation) {
                        const bfdDeg = 180 - bacDeg;
                        arcsSvg += buildAngleArcSvg(pA, pC, pE, 13, "#dc2626");
                        arcsSvg += buildAngleArcSvg(pF, pD, pB, 11, "#dc2626");
                        textSvg += buildAngleLabel(pA, pC, pE, `x°`, 21, "#dc2626");
                        textSvg += buildAngleLabel(pF, pD, pB, `${bfdDeg}°`, 21, "#dc2626");
                    }

                    const boundsPts = [
                        pO, pA, pB, pC, pD, pE, pF,
                        lA, lB, lC, lD, lE, lF,
                        ...getCircleBounds(pO, r)
                    ];

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                            <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 295px; height: auto; display: block; margin: 0 auto;">
                                <circle cx="${pO.x}" cy="${pO.y}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
                                <line x1="${pA.x}" y1="${pA.y}" x2="${pB.x}" y2="${pB.y}" stroke="#0f172a" stroke-width="1.6"/>
                                <line x1="${pA.x}" y1="${pA.y}" x2="${pD.x}" y2="${pD.y}" stroke="#0f172a" stroke-width="1.6"/>
                                <line x1="${pB.x}" y1="${pB.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="1.5"/>
                                <line x1="${pD.x}" y1="${pD.y}" x2="${pE.x}" y2="${pE.y}" stroke="#0f172a" stroke-width="1.5"/>
                                ${arcsSvg}
                                <circle cx="${pF.x}" cy="${pF.y}" r="2.3" fill="#0f172a"/>
                                <text x="${lA.x}" y="${lA.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                <text x="${lB.x}" y="${lB.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                <text x="${lC.x}" y="${lC.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                                <text x="${lD.x}" y="${lD.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                                <text x="${lE.x}" y="${lE.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">E</text>
                                <text x="${lF.x}" y="${lF.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">F</text>
                                ${textSvg}
                            </svg>
                            ${highlightExplanation && caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #0f766e;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                const pattern = Math.floor(Math.random() * 4);

                // パターン0：対角の和 ＝ 180°
                if (pattern === 0) {
                    const cases = [
                        { given: 74, ans: 106 },
                        { given: 82, ans: 98 },
                        { given: 115, ans: 65 },
                        { given: 68, ans: 112 }
                    ];
                    const c = cases[Math.floor(Math.random() * cases.length)];

                    return {
                        problem: `
                            <div>
                                円の周上に 4 点 A、B、C、D がこの順にあり、四角形 ABCD は円に内接している。∠BAD ＝ ${c.given}° のとき、∠BCD の大きさを求めなさい。
                            </div>
                            ${drawCyclicQuadSvg({ showExtE: false, highlightExplanation: false })}
                        `,
                        answer: `<strong>${c.ans}°</strong>`,
                        explanation: `
                            <strong>① 円に内接する四角形の対角の和を使う</strong><br>
                            四角形 ABCD は円に内接しているので、向かい合う角の和は 180° である。<br>
                            よって、∠BCD ＝ 180° － ∠BAD ＝ 180° － ${c.given}° ＝ <strong>${c.ans}°</strong> である。
                            ${drawCyclicQuadSvg({
                                showExtE: false,
                                highlightExplanation: true,
                                highlightType: "opposite",
                                label1: `${c.given}°`,
                                label2: `${c.ans}°`,
                                caption: `∠BAD ＋ ∠BCD ＝ 180° より ∠BCD ＝ 180° － ${c.given}° ＝ ${c.ans}°`
                            })}
                        `,
                        selfCheck: [
                            `∠BAD と向かい合う角が ∠BCD になっているか？見直しでは 4 点 A→B→C→D の順を確認しよう。`,
                            `180° － ${c.given}° の計算を間違えていないか？見直しでは ${c.given}° ＋ ${c.ans}° ＝ 180° になるか確かめよう。`
                        ]
                    };
                }

                // パターン1：外角 ＝ 対角の内角
                if (pattern === 1) {
                    const degs = [67, 78, 85, 94];
                    const deg = degs[Math.floor(Math.random() * degs.length)];

                    return {
                        problem: `
                            <div>
                                四角形 ABCD は円に内接しており、辺 BC を E まで延長する。∠BAD ＝ ${deg}° のとき、∠DCE の大きさを求めなさい。
                            </div>
                            ${drawCyclicQuadSvg({ showExtE: true, highlightExplanation: false })}
                        `,
                        answer: `<strong>${deg}°</strong>`,
                        explanation: `
                            <strong>① 内接四角形の外角と対角の内角の関係を使う</strong><br>
                            円に内接する四角形の外角は、その内角と向かい合う角（対角）の内角に等しい。<br>
                            ∠DCE は内角 ∠BCD の外角であり、それと向かい合う内角は ∠BAD なので、<br>
                            ∠DCE ＝ ∠BAD ＝ <strong>${deg}°</strong> である。<br>
                            （別解：∠BCD ＝ 180° － ${deg}° なので、∠DCE ＝ 180° － (180° － ${deg}°) ＝ ${deg}°）
                            ${drawCyclicQuadSvg({
                                showExtE: true,
                                highlightExplanation: true,
                                highlightType: "exterior",
                                label1: `${deg}°`,
                                label2: `${deg}°`,
                                caption: `外角 ∠DCE ＝ 対角の内角 ∠BAD ＝ ${deg}°`
                            })}
                        `,
                        selfCheck: [
                            `∠DCE を 180° － ${deg}° と間違えていないか？見直しでは「外角 ＝ 対角の内角」を確認しよう。`
                        ]
                    };
                }

                // パターン2：対角の和と三角形の内角の和を組み合わせる応用
                if (pattern === 2) {
                    const appCases = [
                        { aDeg: 76, adbDeg: 38, cDeg: 104, target: 66 },
                        { aDeg: 84, adbDeg: 42, cDeg: 96, target: 54 },
                        { aDeg: 70, adbDeg: 35, cDeg: 110, target: 75 },
                        { aDeg: 88, adbDeg: 46, cDeg: 92, target: 46 }
                    ];
                    const ac = appCases[Math.floor(Math.random() * appCases.length)];

                    return {
                        problem: `
                            <div>
                                四角形 ABCD は円に内接しており、∠BAD ＝ ${ac.aDeg}°、∠ADB ＝ ${ac.adbDeg}° のとき、∠CBD の大きさを求めなさい。
                            </div>
                            ${drawCyclicQuadSvg({ showExtE: false, highlightExplanation: false })}
                        `,
                        answer: `<strong>${ac.target}°</strong>`,
                        explanation: `
                            <strong>① 対角の和（180°）から ∠BCD を求める</strong><br>
                            ∠BCD ＝ 180° － ∠BAD ＝ 180° － ${ac.aDeg}° ＝ ${ac.cDeg}° である。<br><br>
                            <strong>② 弧 AB に対する円周角の等しさ（∠ACB ＝ ∠ADB）を使う</strong><br>
                            同じ弧 AB に対する円周角なので、∠ACB ＝ ∠ADB ＝ ${ac.adbDeg}° である。<br><br>
                            <strong>③ △BCD の内角の和から ∠CBD を求める</strong><br>
                            ∠CBD ＝ 180° － (${ac.cDeg}° ＋ ${ac.adbDeg}°) ＝ <strong>${ac.target}°</strong> である。
                            ${drawCyclicQuadSvg({
                                showExtE: false,
                                highlightExplanation: true,
                                highlightType: "triangle",
                                label1: `${ac.aDeg}°`,
                                label2: `${ac.cDeg}°`,
                                caption: `∠BCD ＝ ${ac.cDeg}°、∠ACB ＝ ${ac.adbDeg}° より ∠CBD ＝ ${ac.target}°`
                            })}
                        `,
                        selfCheck: [
                            `∠BCD（${ac.cDeg}°）を正しく求められたか？見直しでは ${ac.aDeg}° ＋ ${ac.cDeg}° ＝ 180° を確認しよう。`,
                            `180° － (${ac.cDeg}° ＋ ${ac.adbDeg}°) の計算を間違えていないか？見直しでは ${ac.cDeg}° ＋ ${ac.adbDeg}° ＋ ${ac.target}° ＝ 180° になるか検算しよう。`
                        ]
                    };
                }

                // パターン3：△ABC と △ADE（Eは線分AB内、Cは線分AD内、BCとDEの交点F、A,C,E,Fが同一円周上）
                const triCases = [
                    { abc: 52, ade: 44 },
                    { abc: 38, ade: 46 },
                    { abc: 46, ade: 52 },
                    { abc: 35, ade: 49 }
                ];
                const tc = triCases[Math.floor(Math.random() * triCases.length)];
                const sumBCDE = tc.abc + tc.ade;
                const remTwoX = 180 - sumBCDE;
                const ansDeg = remTwoX / 2;
                const bfdDeg = 180 - ansDeg;

                return {
                    problem: `
                        <div>
                            △ABC と △ADE があり、点 C は線分 AD 上、点 E は線分 AB 上にある。線分 BC と線分 DE の交点を F とするとき、4 点 A、C、E、F は同一の円の円周上にある。∠ABC ＝ ${tc.abc}°、∠ADE ＝ ${tc.ade}° のとき、∠BAC の大きさを求めなさい。
                        </div>
                        ${drawTwoTrianglesCyclicSvg({ abcDeg: tc.abc, adeDeg: tc.ade, bacDeg: ansDeg, highlightExplanation: false })}
                    `,
                    answer: `<strong>${ansDeg}°</strong>`,
                    explanation: `
                        <strong>① ∠BAC を x° とおき、∠CFE と ∠BFD を表す</strong><br>
                        ∠BAC ＝ x° とする。<br>
                        4 点 A、C、E、F は同一円周上にあるので、四角形 ACFE は円に内接している。<br>
                        内接四角形の向かい合う角の和は 180° なので、<br>
                        ∠CFE ＝ 180° － x° である。<br>
                        対頂角は等しいので、<br>
                        ∠BFD ＝ ∠CFE ＝ 180° － x° となる。<br><br>
                        <strong>② ブーメラン型の性質で方程式を立てて解く</strong><br>
                        凹四角形 ABFD（ブーメラン型）において、∠BFD ＝ ∠BAC ＋ ∠ABC ＋ ∠ADE なので、<br>
                        x ＋ ${tc.abc} ＋ ${tc.ade} ＝ 180 － x<br>
                        x ＋ ${sumBCDE} ＝ 180 － x<br>
                        2x ＝ 180 － ${sumBCDE} ＝ ${remTwoX}<br>
                        x ＝ <strong>${ansDeg}</strong><br>
                        よって、∠BAC ＝ <strong>${ansDeg}°</strong> である。
                        ${drawTwoTrianglesCyclicSvg({
                            abcDeg: tc.abc,
                            adeDeg: tc.ade,
                            bacDeg: ansDeg,
                            highlightExplanation: true,
                            caption: `x ＋ ${tc.abc} ＋ ${tc.ade} ＝ 180 － x より x ＝ ${ansDeg}（∠BAC ＝ ${ansDeg}°、∠BFD ＝ ${bfdDeg}°）`
                        })}
                    `,
                    selfCheck: [
                        `内接四角形 ACFE の対角の和（180°）から ∠CFE ＝ 180° － x°、対頂角から ∠BFD ＝ 180° － x° と表せたか？`,
                        `ブーメラン型の式 x ＋ ${tc.abc} ＋ ${tc.ade} ＝ 180 － x を解き、∠BAC ＝ ${ansDeg}° をあてはめて左辺（${ansDeg} ＋ ${sumBCDE} ＝ ${bfdDeg}）と右辺（180 － ${ansDeg} ＝ ${bfdDeg}）が一致するか確かめよう！`
                    ]
                };
            }
        },
        "平行線と弧": {
            category: "円",
            level: "公立",
            formula: `
                <div style="line-height: 1.65;">
                    <strong>平行線と弧の性質：</strong><br>
                    円の 2 本の弦が平行であるとき、その 2 弦によって切り取られる<strong>弧の長さは等しい</strong>。<br>
                    　・<strong>AB // CD</strong> ならば <strong><span style="position:relative;display:inline-block;">AC<span style="position:absolute;top:-0.28em;left:0;width:100%;text-align:center;font-size:0.7em;line-height:0.9;">⌒</span></span> ＝ <span style="position:relative;display:inline-block;">BD<span style="position:absolute;top:-0.28em;left:0;width:100%;text-align:center;font-size:0.7em;line-height:0.9;">⌒</span></span></strong><br>
                    　・等しい弧に対する<strong>円周角</strong>や<strong>中心角</strong>も等しくなる。<br>
                    ※ 独立した定理として扱われにくい性質なので、記述証明では直接使わず「平行線の錯角（∠ABC ＝ ∠DCB）」などから弧の等しさを導こう。
                </div>

                <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(235px, 1fr)); gap: 8px;">
                    <!-- 公式1つ目の図：直線AB // 直線CD と等しい弧 -->
                    <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                        <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">
                            直線AB // 直線CD ⇒ <span style="position:relative;display:inline-block;">AC<span style="position:absolute;top:-0.28em;left:0;width:100%;text-align:center;font-size:0.7em;line-height:0.9;">⌒</span></span> ＝ <span style="position:relative;display:inline-block;">BD<span style="position:absolute;top:-0.28em;left:0;width:100%;text-align:center;font-size:0.7em;line-height:0.9;">⌒</span></span>
                        </div>
                        <svg viewBox="0 0 250 185" width="250" height="185" style="width: 100%; max-width: 250px; height: auto; display: block; margin: 0 auto;">
                            <circle cx="125" cy="84" r="44" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>

                            <!-- 直線AB と 直線CD（円外まで延長） -->
                            <line x1="62" y1="58.0" x2="188" y2="58.0" stroke="#0f172a" stroke-width="1.6"/>
                            <line x1="62" y1="110.0" x2="188" y2="110.0" stroke="#0f172a" stroke-width="1.6"/>

                            <!-- 平行を示す矢印マーク -->
                            <polyline points="123,55.2 127,58.0 123,60.8" fill="none" stroke="#2563eb" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <polyline points="123,107.2 127,110.0 123,112.8" fill="none" stroke="#2563eb" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>

                            <!-- 円周上の点 A, B, C, D -->
                            <circle cx="88.91" cy="58.0" r="2.2" fill="#0f172a"/>
                            <circle cx="161.09" cy="58.0" r="2.2" fill="#0f172a"/>
                            <circle cx="88.91" cy="110.0" r="2.2" fill="#0f172a"/>
                            <circle cx="161.09" cy="110.0" r="2.2" fill="#0f172a"/>

                            <!-- 左側（弧AC）の外側の両側矢印 -->
                            <path d="M 83.22,113.25 A 51,51 0 0,1 83.22,54.75" fill="none" stroke="#dc2626" stroke-width="1.35"/>
                            <polyline points="86.9,110.3 83.22,113.25 81.8,108.7" fill="none" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <polyline points="81.8,59.3 83.22,54.75 86.9,57.7" fill="none" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <line x1="71.5" y1="81.2" x2="75.5" y2="86.8" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round"/>
                            <line x1="74.5" y1="81.2" x2="78.5" y2="86.8" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round"/>

                            <!-- 右側（弧BD）の外側の両側矢印 -->
                            <path d="M 166.78,54.75 A 51,51 0 0,1 166.78,113.25" fill="none" stroke="#dc2626" stroke-width="1.35"/>
                            <polyline points="163.1,57.7 166.78,54.75 168.2,59.3" fill="none" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <polyline points="168.2,108.7 166.78,113.25 163.1,110.3" fill="none" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <line x1="173.5" y1="81.2" x2="177.5" y2="86.8" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round"/>
                            <line x1="176.5" y1="81.2" x2="180.5" y2="86.8" stroke="#dc2626" stroke-width="1.35" stroke-linecap="round"/>

                            <!-- 点ラベル -->
                            <text x="82" y="50" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="168" y="50" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="82" y="118" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            <text x="168" y="118" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>

                            <text x="125" y="168" font-size="8.8" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">直線AB // 直線CD ならば 弧AC ＝ 弧BD</text>
                        </svg>
                    </div>

                    <!-- 公式2つ目の図：錯角と等しい弧 -->
                    <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                        <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">錯角と等しい弧の関係</div>
                        <svg viewBox="0 0 250 185" width="250" height="185" style="width: 100%; max-width: 250px; height: auto; display: block; margin: 0 auto;">
                            <circle cx="125" cy="82" r="43" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>

                            <line x1="95.4" y1="53.3" x2="154.6" y2="53.3" stroke="#0f172a" stroke-width="1.65"/>
                            <line x1="95.4" y1="110.7" x2="154.6" y2="110.7" stroke="#0f172a" stroke-width="1.65"/>

                            <!-- 平行マーク -->
                            <polyline points="123,50.7 126.8,53.3 123,55.9" fill="none" stroke="#2563eb" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <polyline points="123,108.1 126.8,110.7 123,113.3" fill="none" stroke="#2563eb" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>

                            <!-- 弦 BC -->
                            <line x1="154.6" y1="53.3" x2="95.4" y2="110.7" stroke="#0f172a" stroke-width="1.5"/>

                            <!-- ∠ABC の角度弧 -->
                            <path d="M 142.6,53.3 A 12,12 0 0,0 146.3,62.1" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                            <text x="136" y="62.5" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">a°</text>

                            <!-- ∠DCB の角度弧 -->
                            <path d="M 107.4,110.7 A 12,12 0 0,0 103.7,101.9" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                            <text x="114" y="101.5" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">a°</text>

                            <!-- 点ラベル -->
                            <text x="88" y="47" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="162" y="47" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="88" y="117" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            <text x="162" y="117" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>

                            <text x="125" y="162" font-size="8.2" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">AB//CDならば平行線の錯角より角ABC＝角DCB、</text>
                            <text x="125" y="174" font-size="8.2" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">したがって弧AC＝弧BD</text>
                        </svg>
                    </div>
                </div>
            `,
            selfCheck: [
                "どの 2 本の弦が平行で、どの 2 つの弧が等しくなるか正しく読み取れているか？見直しでは平行な 2 弦の両端を結んで対応する弧を確認しよう。",
                "等しい弧に対する円周角と、平行線の錯角・同位角を混同していないか？見直しでは「平行線」と「同じ弧」の両方から角の等しさを確かめよう。",
                "証明に書くときは、平行線の錯角（∠ABC ＝ ∠DCB）から弧の等しさ（弧 AC ＝ 弧 BD）につなげる流れになっているか確認しよう。"
            ],
            generateRandom: function () {
                const { rotatePoints, getViewBox } = window.createFigureRotator({ cx: 125, cy: 84, pad: 34 });

                const ptOnCircle = (cx, cy, r, deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return {
                        x: +(cx + r * Math.cos(rad)).toFixed(2),
                        y: +(cy + r * Math.sin(rad)).toFixed(2)
                    };
                };

                const angleFromCenter = (centerPt, pt) => Math.atan2(pt.y - centerPt.y, pt.x - centerPt.x);

                const ptAtAngle = (centerPt, r, rad) => ({
                    x: +(centerPt.x + r * Math.cos(rad)).toFixed(2),
                    y: +(centerPt.y + r * Math.sin(rad)).toFixed(2)
                });

                const outward = (cx, cy, pt, dist) => {
                    const vx = pt.x - cx;
                    const vy = pt.y - cy;
                    const len = Math.hypot(vx, vy) || 1;
                    return {
                        x: +(pt.x + (vx / len) * dist).toFixed(2),
                        y: +(pt.y + (vy / len) * dist).toFixed(2)
                    };
                };

                const getCircleBounds = (centerPt, r) => [
                    { x: +(centerPt.x - r).toFixed(2), y: centerPt.y },
                    { x: +(centerPt.x + r).toFixed(2), y: centerPt.y },
                    { x: centerPt.x, y: +(centerPt.y - r).toFixed(2) },
                    { x: centerPt.x, y: +(centerPt.y + r).toFixed(2) }
                ];

                const buildArrowHead = (tipPt, dirX, dirY, color, len = 4.4, spread = 0.52) => {
                    const baseAngle = Math.atan2(dirY, dirX);
                    const backAngle = baseAngle + Math.PI;
                    const a1 = backAngle + spread;
                    const a2 = backAngle - spread;

                    const w1x = +(tipPt.x + len * Math.cos(a1)).toFixed(2);
                    const w1y = +(tipPt.y + len * Math.sin(a1)).toFixed(2);
                    const w2x = +(tipPt.x + len * Math.cos(a2)).toFixed(2);
                    const w2y = +(tipPt.y + len * Math.sin(a2)).toFixed(2);

                    return `<polyline points="${w1x},${w1y} ${tipPt.x},${tipPt.y} ${w2x},${w2y}" fill="none" stroke="${color}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>`;
                };

                const buildEqualTickMarks = (centerPt, radius, rad, color, tickLen = 4.5, gap = 2.4) => {
                    const mid = ptAtAngle(centerPt, radius, rad);
                    const tanX = -Math.sin(rad);
                    const tanY = Math.cos(rad);
                    const radX = Math.cos(rad);
                    const radY = Math.sin(rad);

                    const c1x = mid.x - tanX * gap;
                    const c1y = mid.y - tanY * gap;
                    const c2x = mid.x + tanX * gap;
                    const c2y = mid.y + tanY * gap;

                    const half = tickLen / 2;
                    const l1 = `<line x1="${+(c1x - radX * half).toFixed(2)}" y1="${+(c1y - radY * half).toFixed(2)}" x2="${+(c1x + radX * half).toFixed(2)}" y2="${+(c1y + radY * half).toFixed(2)}" stroke="${color}" stroke-width="1.3" stroke-linecap="round"/>`;
                    const l2 = `<line x1="${+(c2x - radX * half).toFixed(2)}" y1="${+(c2y - radY * half).toFixed(2)}" x2="${+(c2x + radX * half).toFixed(2)}" y2="${+(c2y + radY * half).toFixed(2)}" stroke="${color}" stroke-width="1.3" stroke-linecap="round"/>`;

                    return `${l1}${l2}`;
                };

                const buildArcWithArrows = (centerPt, radius, startRad, deltaRad, sweepFlag, color, label = "", labelRadius = 0, equalTick = false, tickOffsetRad = 0) => {
                    const endRad = sweepFlag === 1 ? startRad + deltaRad : startRad - deltaRad;
                    const sPt = ptAtAngle(centerPt, radius, startRad);
                    const ePt = ptAtAngle(centerPt, radius, endRad);

                    const sTanX = sweepFlag === 1 ? -Math.sin(startRad) : Math.sin(startRad);
                    const sTanY = sweepFlag === 1 ? Math.cos(startRad) : -Math.cos(startRad);
                    const eTanX = sweepFlag === 1 ? -Math.sin(endRad) : Math.sin(endRad);
                    const eTanY = sweepFlag === 1 ? Math.cos(endRad) : -Math.cos(endRad);

                    const headAtStart = buildArrowHead(sPt, -sTanX, -sTanY, color);
                    const headAtEnd = buildArrowHead(ePt, eTanX, eTanY, color);

                    const arcPath = `<path d="M ${sPt.x},${sPt.y} A ${radius},${radius} 0 0,${sweepFlag} ${ePt.x},${ePt.y}" fill="none" stroke="${color}" stroke-width="1.35"/>`;

                    const midRad = sweepFlag === 1 ? startRad + deltaRad / 2 : startRad - deltaRad / 2;
                    const tickSvg = equalTick
                        ? buildEqualTickMarks(centerPt, radius, midRad + (sweepFlag === 1 ? tickOffsetRad : -tickOffsetRad), color)
                        : "";

                    let labelSvg = "";
                    if (label && labelRadius > 0) {
                        const lPt = ptAtAngle(centerPt, labelRadius, midRad);
                        labelSvg = `<text x="${lPt.x}" y="${lPt.y}" font-size="8.2" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${color}">${label}</text>`;
                    }

                    return `${arcPath}${headAtStart}${headAtEnd}${tickSvg}${labelSvg}`;
                };

                const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

                const arcOver = (label) =>
                    `<span style="position:relative;display:inline-block;">${label}<span style="position:absolute;top:-0.28em;left:0;width:100%;text-align:center;font-size:0.7em;line-height:0.9;">⌒</span></span>`;

                // パターン0：円周全体の長さから弧の長さを求める問題
                const drawParallelArcLengthSvg = (opts) => {
                    const {
                        arcAC = 8,
                        arcCD = 12,
                        highlightExplanation = false,
                        caption = ""
                    } = opts;

                    const cx = 125;
                    const cy = 84;
                    const r = 44;

                    const O = { x: cx, y: cy };
                    const A = ptOnCircle(cx, cy, r, -145);
                    const B = ptOnCircle(cx, cy, r, -35);
                    const C = ptOnCircle(cx, cy, r, 145);
                    const D = ptOnCircle(cx, cy, r, 35);

                    const [pO, pA, pB, pC, pD, lA, lB, lC, lD] = rotatePoints([
                        O, A, B, C, D,
                        outward(cx, cy, A, 13),
                        outward(cx, cy, B, 13),
                        outward(cx, cy, C, 13),
                        outward(cx, cy, D, 13)
                    ]);

                    const acArcSvg = highlightExplanation
                        ? `<path d="M ${pA.x},${pA.y} A ${r},${r} 0 0,0 ${pC.x},${pC.y}" fill="none" stroke="#dc2626" stroke-width="2.4"/>`
                        : "";
                    const bdArcSvg = highlightExplanation
                        ? `<path d="M ${pB.x},${pB.y} A ${r},${r} 0 0,1 ${pD.x},${pD.y}" fill="none" stroke="#dc2626" stroke-width="2.4"/>`
                        : "";

                    const boundsPts = [pO, pA, pB, pC, pD, lA, lB, lC, lD, ...getCircleBounds(pO, r)];

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                            <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 285px; height: auto; display: block; margin: 0 auto;">
                                <circle cx="${pO.x}" cy="${pO.y}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                                <line x1="${pA.x}" y1="${pA.y}" x2="${pB.x}" y2="${pB.y}" stroke="${highlightExplanation ? "#2563eb" : "#0f172a"}" stroke-width="1.7"/>
                                <line x1="${pC.x}" y1="${pC.y}" x2="${pD.x}" y2="${pD.y}" stroke="${highlightExplanation ? "#2563eb" : "#0f172a"}" stroke-width="1.7"/>
                                ${acArcSvg}
                                ${bdArcSvg}
                                <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                                <text x="${lD.x}" y="${lD.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                                ${highlightExplanation ? `
                                    <text x="${(pA.x + pC.x) / 2 - 14}" y="${(pA.y + pC.y) / 2}" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">${arcAC}cm</text>
                                    <text x="${(pB.x + pD.x) / 2 + 14}" y="${(pB.y + pD.y) / 2}" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">${arcAC}cm</text>
                                    <text x="${(pC.x + pD.x) / 2}" y="${(pC.y + pD.y) / 2 + 13}" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">${arcCD}cm</text>
                                ` : ""}
                            </svg>
                            ${highlightExplanation && caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #0f766e;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                // パターン1：AD // BC、AB ＝ BC の四角形 ABCD が円 O に内接、AE は直径、∠ADC ＝ adcDeg°
                const drawInscribedQuadArcRatioSvg = (opts = {}) => {
                    const {
                        adcDeg = 70,
                        halfDeg = 35,
                        adDeg = 35,
                        beDeg = 55,
                        ecDeg = 20,
                        ratioText = "7 ： 11 ： 4",
                        highlightExplanation = false
                    } = opts;

                    const cx = 125;
                    const cy = 84;
                    const r = 40;
                    const O = { x: cx, y: cy };

                    const A = ptOnCircle(cx, cy, r, -135);
                    const B = ptOnCircle(cx, cy, r, -65);
                    const C = ptOnCircle(cx, cy, r, 15);
                    const D = ptOnCircle(cx, cy, r, 155);
                    const E = ptOnCircle(cx, cy, r, 45);

                    const [pO, pA, pB, pC, pD, pE, lO, lA, lB, lC, lD, lE] = rotatePoints([
                        O, A, B, C, D, E,
                        { x: cx + 7, y: cy - 7 },
                        outward(cx, cy, A, 12),
                        outward(cx, cy, B, 12),
                        outward(cx, cy, C, 12),
                        outward(cx, cy, D, 12),
                        outward(cx, cy, E, 12)
                    ]);

                    const rActual = Math.hypot(pA.x - pO.x, pA.y - pO.y);

                    // 1段目：角ADCに対応する弧（弧ABC）、弧AD、弧EC の両側矢印
                    const rArrowInner = rActual + 6.5;
                    const rTextInner = rActual + 14.5;

                    // 2段目：弧AB・弧BC の両側矢印（弧ABCの外側）
                    const rArrowOuter = rActual + 22;
                    const rTextOuter = rActual + 30.5;

                    const angA = angleFromCenter(pO, pA);
                    const angB = angleFromCenter(pO, pB);
                    const angC = angleFromCenter(pO, pC);
                    const angD = angleFromCenter(pO, pD);
                    const angE = angleFromCenter(pO, pE);

                    const twoPi = Math.PI * 2;
                    const deltaABC = ((angC - angA) % twoPi + twoPi) % twoPi;
                    const deltaAB = ((angB - angA) % twoPi + twoPi) % twoPi;
                    const deltaBC = ((angC - angB) % twoPi + twoPi) % twoPi;
                    const deltaDA = ((angA - angD) % twoPi + twoPi) % twoPi;
                    const deltaCE = ((angE - angC) % twoPi + twoPi) % twoPi;

                    // 角ADCに対応する弧（弧ABC）の外側両側矢印と円周角
                    const abcArrowSvg = buildArcWithArrows(pO, rArrowInner, angA, deltaABC, 1, "#d97706", `${adcDeg}°`, rTextInner, false);

                    // そのさらに外側に 弧AB、弧BC に対応する両側矢印と円周角（弧BCの矢印に等しいマーク）
                    const abArrowSvg = buildArcWithArrows(pO, rArrowOuter, angA, deltaAB, 1, "#dc2626", `${halfDeg}°`, rTextOuter, false);
                    const bcArrowSvg = buildArcWithArrows(pO, rArrowOuter, angB, deltaBC, 1, "#2563eb", `${halfDeg}°`, rTextOuter, true, -0.16);

                    // 弧AD の外側にも両側矢印と円周角の値（弧ADの矢印に等しいマーク）
                    const adArrowSvg = buildArcWithArrows(pO, rArrowInner, angD, deltaDA, 1, "#0f766e", `${adDeg}°`, rTextInner, true, -0.18);

                    // 弧EC の外側にも両側矢印と円周角の値
                    const ecArrowSvg = buildArcWithArrows(pO, rArrowInner, angC, deltaCE, 1, "#7c3aed", `${ecDeg}°`, rTextInner, false);

                    const boundsPts = [
                        pO, pA, pB, pC, pD, pE,
                        lA, lB, lC, lD, lE,
                        ...getCircleBounds(pO, rTextOuter + 5)
                    ];

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                            <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 310px; height: auto; display: block; margin: 0 auto;">
                                <circle cx="${pO.x}" cy="${pO.y}" r="${rActual.toFixed(2)}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>

                                <!-- 直径 AE -->
                                <line x1="${pA.x}" y1="${pA.y}" x2="${pE.x}" y2="${pE.y}" stroke="#2563eb" stroke-width="1.55" stroke-dasharray="3,2"/>
                                <circle cx="${pO.x}" cy="${pO.y}" r="2" fill="#2563eb"/>
                                <text x="${lO.x}" y="${lO.y}" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">O</text>

                                <!-- 四角形 ABCD の辺（AD // BC, AB ＝ BC） -->
                                <line x1="${pA.x}" y1="${pA.y}" x2="${pB.x}" y2="${pB.y}" stroke="#0f172a" stroke-width="1.65"/>
                                <line x1="${pB.x}" y1="${pB.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="1.65"/>
                                <line x1="${pC.x}" y1="${pC.y}" x2="${pD.x}" y2="${pD.y}" stroke="#0f172a" stroke-width="1.5"/>
                                <line x1="${pD.x}" y1="${pD.y}" x2="${pA.x}" y2="${pA.y}" stroke="#0f172a" stroke-width="1.5"/>
                                <line x1="${pA.x}" y1="${pA.y}" x2="${pE.x}" y2="${pE.y}" stroke="#0f766e" stroke-width="1.35"/>

                                <!-- 点ラベル -->
                                <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                                <text x="${lD.x}" y="${lD.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                                <text x="${lE.x}" y="${lE.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">E</text>

                                ${highlightExplanation ? `${abcArrowSvg}${abArrowSvg}${bcArrowSvg}${adArrowSvg}${ecArrowSvg}` : ""}
                            </svg>
                            ${highlightExplanation ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #0f766e;">円周角の比：${halfDeg}° : ${beDeg}° : ${ecDeg}° ＝ ${ratioText}</div>` : ""}
                        </div>
                    `;
                };

                const pattern = Math.floor(Math.random() * 2);

                // パターン0：円周全体の長さから弧の長さを求める問題
                if (pattern === 0) {
                    const cases = [
                        { ac: 7, cd: 11, sum: 25 },
                        { ac: 8, cd: 10, sum: 26 },
                        { ac: 6, cd: 13, sum: 25 },
                        { ac: 9, cd: 12, sum: 30 }
                    ];
                    const c = cases[Math.floor(Math.random() * cases.length)];
                    const bd = c.ac;
                    const ab = c.sum - c.ac - bd - c.cd;

                    return {
                        problem: `
                            <div>
                                円の周上に 4 点 A、B、C、D があり、弦 AB と弦 CD は平行（AB // CD）である。${arcOver("AC")} ＝ ${c.ac} cm、${arcOver("CD")} ＝ ${c.cd} cm、円周全体の長さが ${c.sum} cm のとき、${arcOver("AB")} の長さを求めなさい。
                            </div>
                            ${drawParallelArcLengthSvg({ arcAC: c.ac, arcCD: c.cd, highlightExplanation: false })}
                        `,
                        answer: `<strong>${ab} cm</strong>`,
                        explanation: `
                            <strong>① 平行な2弦の間にある弧は等しいことを使う</strong><br>
                            AB // CD なので、2 弦によって切り取られる ${arcOver("AC")} と ${arcOver("BD")} の長さは等しい。<br>
                            よって、${arcOver("BD")} ＝ ${arcOver("AC")} ＝ ${c.ac} cm である。<br><br>
                            <strong>② 円周全体の長さから ${arcOver("AB")} を求める</strong><br>
                            ${arcOver("AB")} ＝ ${c.sum} － (${c.ac} ＋ ${bd} ＋ ${c.cd}) ＝ <strong>${ab} cm</strong> である。
                            ${drawParallelArcLengthSvg({
                                arcAC: c.ac,
                                arcCD: c.cd,
                                highlightExplanation: true,
                                caption: `${arcOver("BD")} ＝ ${arcOver("AC")} ＝ ${c.ac} cm より ${arcOver("AB")} ＝ ${c.sum} － (${c.ac} ＋ ${c.ac} ＋ ${c.cd}) ＝ ${ab} cm`
                            })}
                        `,
                        selfCheck: [
                            `${arcOver("AC")} と等しい弧が ${arcOver("BD")} になっているか？見直しでは平行な 2 弦 AB、CD の端どうしを結んで確認しよう。`,
                            `円周全体 ${c.sum} cm から 3 つの弧（${arcOver("AC")}、${arcOver("BD")}、${arcOver("CD")}）を正しく引けたか？見直しでは ${c.ac} ＋ ${bd} ＋ ${c.cd} ＋ ${ab} ＝ ${c.sum} になるか確かめよう。`
                        ]
                    };
                }

                // パターン1：AD // BC、AB ＝ BC の四角形 ABCD が円 O に内接、AE は直径、∠ADC ＝ adcDeg°
                const adcCandidates = [70, 60, 50, 80];
                const adcDeg = adcCandidates[Math.floor(Math.random() * adcCandidates.length)];
                const halfDeg = adcDeg / 2;
                const adDeg = halfDeg;
                const ecDeg = Math.max(10, 90 - adcDeg);
                const beDeg = 90 - halfDeg;
                const daeDeg = 90 - halfDeg;
                const div = gcd(gcd(halfDeg, beDeg), ecDeg);
                const r1 = halfDeg / div;
                const r2 = beDeg / div;
                const r3 = ecDeg / div;
                const ratioText = `${r1} ： ${r2} ： ${r3}`;

                return {
                    problem: `
                        <div>
                            AD // BC、AB ＝ BC の四角形 ABCD が円 O に内接している。AE は直径で ∠ADC ＝ ${adcDeg}° のとき、次の問いに答えなさい。<br>
                            ① ∠DAE の大きさ<br>
                            ② ${arcOver("AB")} ： ${arcOver("BE")} ： ${arcOver("EC")}
                        </div>
                        ${drawInscribedQuadArcRatioSvg({ adcDeg, halfDeg, adDeg, beDeg, ecDeg, ratioText, highlightExplanation: false })}
                    `,
                    answer: `<strong>① ${daeDeg}°　② ${ratioText}</strong>`,
                    explanation: `
                        <strong>① 公式・性質を使って ∠DAE を求める</strong><br>
                        ・AB ＝ BC より等しい弦に対する弧は等しいので、${arcOver("AB")} ＝ ${arcOver("BC")} である。<br>
                        ・AD // BC より平行な 2 弦の間の弧は等しいので、${arcOver("AB")} ＝ ${arcOver("DC")} となり、${arcOver("AB")} ＝ ${arcOver("BC")} ＝ ${arcOver("DC")} となる。<br>
                        ・∠ADC ＝ ${adcDeg}° は ${arcOver("ABC")}（＝ ${arcOver("AB")} ＋ ${arcOver("BC")}）に対する円周角なので、${arcOver("AB")} と ${arcOver("BC")} に対する円周角はそれぞれ ${adcDeg}° ÷ 2 ＝ <strong>${halfDeg}°</strong> である。<br>
                        ・また、${arcOver("AD")} に対する円周角も <strong>${adDeg}°</strong> となり、${arcOver("AD")} と ${arcOver("BC")} に対する円周角は等しい。<br>
                        ・AE は直径なので半円に対する円周角は 90° より、∠DAE ＝ 90° － ${halfDeg}° ＝ <strong>${daeDeg}°</strong> である。<br><br>
                        <strong>② 各弧に対する円周角から弧の長さの比を求める</strong><br>
                        ・${arcOver("AB")} に対する円周角は <strong>${halfDeg}°</strong> である。<br>
                        ・${arcOver("BE")} に対する円周角は 90° － ${halfDeg}° ＝ <strong>${beDeg}°</strong> である。<br>
                        ・${arcOver("EC")} に対する円周角は <strong>${ecDeg}°</strong> である。<br>
                        ・同じ円では弧の長さは円周角に比例するので、<br>
                        ${arcOver("AB")} ： ${arcOver("BE")} ： ${arcOver("EC")} ＝ ${halfDeg} ： ${beDeg} ： ${ecDeg} ＝ <strong>${ratioText}</strong> である。
                        ${drawInscribedQuadArcRatioSvg({ adcDeg, halfDeg, adDeg, beDeg, ecDeg, ratioText, highlightExplanation: true })}
                    `,
                    selfCheck: [
                        `AB ＝ BC と AD // BC から ${arcOver("AB")} ＝ ${arcOver("BC")} ＝ ${arcOver("DC")} が言え、円周角 ${halfDeg}° と直径 90° から ∠DAE ＝ ${daeDeg}° を求められたか？`,
                        `${arcOver("BE")} と ${arcOver("EC")} に対する円周角をそれぞれ ${beDeg}°、${ecDeg}° と求め、${halfDeg} ： ${beDeg} ： ${ecDeg} を簡単にして ${ratioText} にできたか？`
                    ]
                };
            }
        },
        "アルハゼンの定理": {
            category: "円",
            level: "公立",
            formula: `
                <div style="line-height: 1.65;">
                    <strong>アルハゼンの定理（円内外の2直線と角）：</strong><br>
                    ・<strong>円内で交わる2弦（点 P）：</strong>2 弦がつくる角は、向かい合う 2 つの弧に対する<strong>円周角の和</strong>になる。<br>
                    　<strong>∠APC ＝ （<span style="position:relative;display:inline-block;">AC<span style="position:absolute;top:-0.28em;left:0;width:100%;text-align:center;font-size:0.7em;line-height:0.9;">⌒</span></span> に対する円周角）＋ （<span style="position:relative;display:inline-block;">BD<span style="position:absolute;top:-0.28em;left:0;width:100%;text-align:center;font-size:0.7em;line-height:0.9;">⌒</span></span> に対する円周角）</strong><br>
                    ・<strong>円外で交わる2直線（点 P）：</strong>2 直線がつくる角は、挟まれた 2 つの弧に対する<strong>円周角の差</strong>になる。<br>
                    　<strong>∠CPD ＝ （<span style="position:relative;display:inline-block;">CD<span style="position:absolute;top:-0.28em;left:0;width:100%;text-align:center;font-size:0.7em;line-height:0.9;">⌒</span></span> に対する円周角）ー （<span style="position:relative;display:inline-block;">AB<span style="position:absolute;top:-0.28em;left:0;width:100%;text-align:center;font-size:0.7em;line-height:0.9;">⌒</span></span> に対する円周角）</strong><br>
                    ※ どちらも三角形の外角の定理と円周角の定理から導けるため、逆算でも確かめやすい。
                </div>

                <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(235px, 1fr)); gap: 8px;">
                    <!-- 公式1つ目の図：円内で交わる2弦（和） -->
                    <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                        <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">
                            円内で交わる2弦 ⇒ 円周角の「和」
                        </div>
                        <svg viewBox="0 0 250 190" width="250" height="190" style="width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto;">
                            <circle cx="125" cy="84" r="38" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>

                            <line x1="132.42" y1="86.71" x2="157.91" y2="103.00" stroke="#0f172a" stroke-width="1.6"/>
                            <line x1="132.42" y1="86.71" x2="100.57" y2="113.11" stroke="#0f172a" stroke-width="1.6"/>

                            <polygon points="93.87,62.20 156.13,62.20 132.42,86.71" fill="#fef2f2" fill-opacity="0.55" stroke="#dc2626" stroke-width="1.75" stroke-linejoin="round"/>

                            <path d="M 122.29,80.25 A 12,12 0 0,0 123.19,94.38" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                            <text x="113.5" y="87.5" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">x°</text>

                            <path d="M 140.76,78.08 A 12,12 0 0,1 142.54,93.16" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                            <text x="150.5" y="85.5" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">x°</text>

                            <text x="142.5" y="68.5" font-size="8" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">a°</text>
                            <text x="108.5" y="67.5" font-size="8" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">b°</text>

                            <path d="M 88.55,58.48 A 44.5,44.5 0 0,0 96.40,118.09" fill="none" stroke="#2563eb" stroke-width="1.35"/>
                            <polyline points="84.42,60.37 88.55,58.48 88.14,62.99" fill="none" stroke="#2563eb" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <polyline points="91.89,117.34 96.40,118.09 94.82,113.84" fill="none" stroke="#2563eb" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <text x="69.5" y="89.5" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">a°</text>

                            <path d="M 161.45,58.48 A 44.5,44.5 0 0,1 163.54,106.25" fill="none" stroke="#0f766e" stroke-width="1.35"/>
                            <polyline points="161.86,62.99 161.45,58.48 165.58,60.37" fill="none" stroke="#0f766e" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <polyline points="163.77,101.73 163.54,106.25 159.82,103.65" fill="none" stroke="#0f766e" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <text x="180.5" y="82.0" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">b°</text>

                            <circle cx="132.42" cy="86.71" r="2.2" fill="#dc2626"/>
                            <text x="131.5" y="97.5" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">P</text>

                            <text x="87" y="54" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="163" y="54" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="95" y="121" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            <text x="165" y="109" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>

                            <text x="125" y="165" font-size="8.4" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">△ABPの外角より x° ＝ a° ＋ b°</text>
                            <text x="125" y="177" font-size="8.2" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">向かい合う2つの弧の円周角の和になる</text>
                        </svg>
                    </div>

                    <!-- 公式2つ目の図：円外で交わる2直線（差） -->
                    <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; text-align: center;">
                        <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 4px;">
                            円外で交わる2直線⇒ 円周角の「差」
                        </div>
                        <svg viewBox="0 0 250 190" width="250" height="190" style="width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto;">
                            <circle cx="148" cy="84" r="36" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>

                            <line x1="24" y1="84" x2="170.16" y2="55.63" stroke="#0f172a" stroke-width="1.6"/>
                            <line x1="24" y1="84" x2="170.16" y2="112.37" stroke="#0f172a" stroke-width="1.6"/>

                            <line x1="114.85" y1="69.96" x2="170.16" y2="112.37" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>

                            <path d="M 53.44,78.28 A 30,30 0 0,1 53.44,89.72" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                            <text x="64.0" y="84" font-size="8.8" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">x°</text>

                            <path d="M 129.40,67.11 A 14.8,14.8 0 0,1 126.67,78.87" fill="none" stroke="#dc2626" stroke-width="1.45"/>
                            <text x="135.5" y="73.5" font-size="8.8" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">a°</text>

                            <path d="M 157.01,102.31 A 16.5,16.5 0 0,0 153.96,109.22" fill="none" stroke="#0f766e" stroke-width="1.45"/>
                            <text x="146.5" y="104.5" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">b°</text>

                            <path d="M 108.86,67.43 A 42.5,42.5 0 0,0 108.86,100.57" fill="none" stroke="#0f766e" stroke-width="1.35"/>
                            <polyline points="105.78,70.72 108.86,67.43 109.90,71.82" fill="none" stroke="#0f766e" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <polyline points="109.90,96.18 108.86,100.57 105.78,97.28" fill="none" stroke="#0f766e" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <text x="93.5" y="84" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f766e">b°</text>

                            <path d="M 174.16,50.51 A 42.5,42.5 0 0,1 174.16,117.49" fill="none" stroke="#2563eb" stroke-width="1.35"/>
                            <polyline points="175.87,54.69 174.16,50.51 178.64,51.14" fill="none" stroke="#2563eb" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <polyline points="178.64,116.86 174.16,117.49 175.87,113.31" fill="none" stroke="#2563eb" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                            <text x="200.5" y="84" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">a°</text>

                            <circle cx="24" cy="84" r="2.2" fill="#dc2626"/>
                            <text x="16" y="84" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">P</text>

                            <text x="112" y="61" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="112" y="107" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                            <text x="173" y="45" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                            <text x="173" y="123" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>

                            <text x="125" y="165" font-size="8.4" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">△PAD の外角より a° ＝ x° ＋ b°</text>
                            <text x="125" y="177" font-size="8.2" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">よって a° ＝ a° ー b°（円周角の差になる）</text>
                        </svg>
                    </div>
                </div>
            `,
            selfCheck: [
                "2 直線が交わる点 P は円の内側か外側か？内側なら円周角の「和」、外側なら円周角の「差」になるか確認しよう。",
                "求める角に対応する弧はどの弧か正しく見極められているか？見直しでは円周角の定理や三角形の外角の定理で別ルートからも計算してみよう。",
                "円周角ではなく「中心角」や「円周の等分」から与えられているとき、1目盛りあたりの円周角を正しく求められているか確かめよう。"
            ],
            generateRandom: function () {
                const { rotatePoints, getViewBox } = window.createFigureRotator({ cx: 125, cy: 84, pad: 32 });

                const ptOnCircle = (cx, cy, r, deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return {
                        x: +(cx + r * Math.cos(rad)).toFixed(2),
                        y: +(cy + r * Math.sin(rad)).toFixed(2)
                    };
                };

                const angleFromCenter = (centerPt, pt) => Math.atan2(pt.y - centerPt.y, pt.x - centerPt.x);

                const ptAtAngle = (centerPt, r, rad) => ({
                    x: +(centerPt.x + r * Math.cos(rad)).toFixed(2),
                    y: +(centerPt.y + r * Math.sin(rad)).toFixed(2)
                });

                const outward = (cx, cy, pt, dist) => {
                    const vx = pt.x - cx;
                    const vy = pt.y - cy;
                    const len = Math.hypot(vx, vy) || 1;
                    return {
                        x: +(pt.x + (vx / len) * dist).toFixed(2),
                        y: +(pt.y + (vy / len) * dist).toFixed(2)
                    };
                };

                const getCircleBounds = (centerPt, r) => [
                    { x: +(centerPt.x - r).toFixed(2), y: centerPt.y },
                    { x: +(centerPt.x + r).toFixed(2), y: centerPt.y },
                    { x: centerPt.x, y: +(centerPt.y - r).toFixed(2) },
                    { x: centerPt.x, y: +(centerPt.y + r).toFixed(2) }
                ];

                const intersectLines = (p1, p2, p3, p4) => {
                    const x1 = p1.x, y1 = p1.y, x2 = p2.x, y2 = p2.y;
                    const x3 = p3.x, y3 = p3.y, x4 = p4.x, y4 = p4.y;
                    const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
                    if (Math.abs(denom) < 1e-6) return { x: (x1 + x3) / 2, y: (y1 + y3) / 2 };
                    const px = ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / denom;
                    const py = ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / denom;
                    return { x: +px.toFixed(2), y: +py.toFixed(2) };
                };

                const buildArrowHead = (tipPt, dirX, dirY, color, len = 4.2, spread = 0.52) => {
                    const baseAngle = Math.atan2(dirY, dirX);
                    const backAngle = baseAngle + Math.PI;
                    const a1 = backAngle + spread;
                    const a2 = backAngle - spread;

                    const w1x = +(tipPt.x + len * Math.cos(a1)).toFixed(2);
                    const w1y = +(tipPt.y + len * Math.sin(a1)).toFixed(2);
                    const w2x = +(tipPt.x + len * Math.cos(a2)).toFixed(2);
                    const w2y = +(tipPt.y + len * Math.sin(a2)).toFixed(2);

                    return `<polyline points="${w1x},${w1y} ${tipPt.x},${tipPt.y} ${w2x},${w2y}" fill="none" stroke="${color}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
                };

                const buildArcWithArrows = (centerPt, radius, startRad, deltaRad, sweepFlag, color, label = "", labelRadius = 0) => {
                    const endRad = sweepFlag === 1 ? startRad + deltaRad : startRad - deltaRad;
                    const sPt = ptAtAngle(centerPt, radius, startRad);
                    const ePt = ptAtAngle(centerPt, radius, endRad);

                    const sTanX = sweepFlag === 1 ? -Math.sin(startRad) : Math.sin(startRad);
                    const sTanY = sweepFlag === 1 ? Math.cos(startRad) : -Math.cos(startRad);
                    const eTanX = sweepFlag === 1 ? -Math.sin(endRad) : Math.sin(endRad);
                    const eTanY = sweepFlag === 1 ? Math.cos(endRad) : -Math.cos(endRad);

                    const headAtStart = buildArrowHead(sPt, -sTanX, -sTanY, color);
                    const headAtEnd = buildArrowHead(ePt, eTanX, eTanY, color);

                    const arcPath = `<path d="M ${sPt.x},${sPt.y} A ${radius},${radius} 0 0,${sweepFlag} ${ePt.x},${ePt.y}" fill="none" stroke="${color}" stroke-width="1.3"/>`;

                    let labelSvg = "";
                    if (label && labelRadius > 0) {
                        const midRad = sweepFlag === 1 ? startRad + deltaRad / 2 : startRad - deltaRad / 2;
                        const lPt = ptAtAngle(centerPt, labelRadius, midRad);
                        labelSvg = `<text x="${lPt.x}" y="${lPt.y}" font-size="8.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${color}">${label}</text>`;
                    }

                    return `${arcPath}${headAtStart}${headAtEnd}${labelSvg}`;
                };

                const arcOver = (label) =>
                    `<span style="position:relative;display:inline-block;">${label}<span style="position:absolute;top:-0.28em;left:0;width:100%;text-align:center;font-size:0.7em;line-height:0.9;">⌒</span></span>`;

                // パターン0：円内で交わる 2 弦がつくる角（円周角の和）
                const drawInsideIntersectionSvg = (opts) => {
                    const {
                        angAC = 32,
                        angBD = 44,
                        ansDeg = 76,
                        highlightExplanation = false
                    } = opts;

                    const cx = 125;
                    const cy = 84;
                    const r = 38;
                    const O = { x: cx, y: cy };

                    const A = ptOnCircle(cx, cy, r, -145);
                    const B = ptOnCircle(cx, cy, r, -35);
                    const C = ptOnCircle(cx, cy, r, 130);
                    const D = ptOnCircle(cx, cy, r, 30);
                    const P = intersectLines(A, D, B, C);

                    const [pO, pA, pB, pC, pD, pP, lA, lB, lC, lD, lP] = rotatePoints([
                        O, A, B, C, D, P,
                        outward(cx, cy, A, 11),
                        outward(cx, cy, B, 11),
                        outward(cx, cy, C, 11),
                        outward(cx, cy, D, 11),
                        { x: P.x - 1, y: P.y + 10.5 }
                    ]);

                    const rActual = Math.hypot(pA.x - pO.x, pA.y - pO.y);
                    const rArrow = rActual + 6.5;
                    const rText = rActual + 15.5;

                    const angA = angleFromCenter(pO, pA);
                    const angB = angleFromCenter(pO, pB);
                    const angC = angleFromCenter(pO, pC);
                    const angD = angleFromCenter(pO, pD);

                    const twoPi = Math.PI * 2;
                    const deltaAC = ((angA - angC) % twoPi + twoPi) % twoPi;
                    const deltaBD = ((angD - angB) % twoPi + twoPi) % twoPi;

                    const acArcArrowSvg = highlightExplanation
                        ? buildArcWithArrows(pO, rArrow, angA, deltaAC, 0, "#2563eb", `${angAC}°`, rText)
                        : "";
                    const bdArcArrowSvg = highlightExplanation
                        ? buildArcWithArrows(pO, rArrow, angB, deltaBD, 1, "#0f766e", `${angBD}°`, rText)
                        : "";

                    const boundsPts = [pO, pA, pB, pC, pD, pP, lA, lB, lC, lD, lP, ...getCircleBounds(pO, rText + 5)];

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                            <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 295px; height: auto; display: block; margin: 0 auto;">
                                <circle cx="${pO.x}" cy="${pO.y}" r="${rActual.toFixed(2)}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                                <line x1="${pA.x}" y1="${pA.y}" x2="${pD.x}" y2="${pD.y}" stroke="#0f172a" stroke-width="1.65"/>
                                <line x1="${pB.x}" y1="${pB.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="1.65"/>

                                ${highlightExplanation ? `
                                    <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pP.x},${pP.y}" fill="#fef2f2" fill-opacity="0.55" stroke="#dc2626" stroke-width="1.75" stroke-linejoin="round"/>
                                    ${acArcArrowSvg}
                                    ${bdArcArrowSvg}
                                ` : ""}

                                <circle cx="${pP.x}" cy="${pP.y}" r="2.2" fill="#dc2626"/>
                                <text x="${lP.x}" y="${lP.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">P</text>

                                <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                                <text x="${lD.x}" y="${lD.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                            </svg>
                            ${highlightExplanation ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #dc2626;">∠APC ＝ ${angAC}° ＋ ${angBD}° ＝ ${ansDeg}°</div>` : ""}
                        </div>
                    `;
                };

                // パターン1：円外で交わる 2 割線がつくる角（円周角の差）
                const drawOutsideSecantSvg = (opts) => {
                    const {
                        angCD = 62,
                        angAB = 24,
                        ansDeg = 38,
                        highlightExplanation = false
                    } = opts;

                    const cx = 148;
                    const cy = 84;
                    const r = 36;
                    const O = { x: cx, y: cy };
                    const P = { x: 24, y: 84 };
                    const C = ptOnCircle(cx, cy, r, -52);
                    const D = ptOnCircle(cx, cy, r, 52);
                    const A = { x: 114.85, y: 69.96 };
                    const B = { x: 114.85, y: 98.04 };

                    const [pO, pP, pA, pB, pC, pD, lP, lA, lB, lC, lD] = rotatePoints([
                        O, P, A, B, C, D,
                        { x: P.x - 9, y: P.y },
                        { x: A.x - 3, y: A.y - 12 },
                        { x: B.x - 3, y: B.y + 12 },
                        outward(cx, cy, C, 10),
                        outward(cx, cy, D, 10)
                    ]);

                    const rActual = Math.hypot(pA.x - pO.x, pA.y - pO.y);
                    const rArrow = rActual + 6.5;
                    const rText = rActual + 15.5;

                    const angA = angleFromCenter(pO, pA);
                    const angB = angleFromCenter(pO, pB);
                    const angC = angleFromCenter(pO, pC);
                    const angD = angleFromCenter(pO, pD);

                    const twoPi = Math.PI * 2;
                    const deltaAB = ((angA - angB) % twoPi + twoPi) % twoPi;
                    const deltaCD = ((angD - angC) % twoPi + twoPi) % twoPi;

                    const abArcArrowSvg = highlightExplanation
                        ? buildArcWithArrows(pO, rArrow, angA, deltaAB, 0, "#0f766e", `${angAB}°`, rText)
                        : "";
                    const cdArcArrowSvg = highlightExplanation
                        ? buildArcWithArrows(pO, rArrow, angC, deltaCD, 1, "#2563eb", `${angCD}°`, rText)
                        : "";

                    const boundsPts = [pO, pP, pA, pB, pC, pD, lP, lA, lB, lC, lD, ...getCircleBounds(pO, rText + 5)];

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                            <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto;">
                                <circle cx="${pO.x}" cy="${pO.y}" r="${rActual.toFixed(2)}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                                <line x1="${pP.x}" y1="${pP.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="1.6"/>
                                <line x1="${pP.x}" y1="${pP.y}" x2="${pD.x}" y2="${pD.y}" stroke="#0f172a" stroke-width="1.6"/>

                                ${highlightExplanation ? `
                                    <line x1="${pA.x}" y1="${pA.y}" x2="${pD.x}" y2="${pD.y}" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>
                                    ${abArcArrowSvg}
                                    ${cdArcArrowSvg}
                                ` : ""}

                                <circle cx="${pP.x}" cy="${pP.y}" r="2.2" fill="#dc2626"/>
                                <text x="${lP.x}" y="${lP.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">P</text>
                                <text x="${lA.x}" y="${lA.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                <text x="${lB.x}" y="${lB.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                <text x="${lC.x}" y="${lC.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                                <text x="${lD.x}" y="${lD.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                            </svg>
                            ${highlightExplanation ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #dc2626;">∠CPD ＝ ${angCD}° ー ${angAB}° ＝ ${ansDeg}°</div>` : ""}
                        </div>
                    `;
                };

                // パターン2：円周を等分する点と、必ず交わる 2 直線がつくる角
                const drawEqualDivisionAngleSvg = (opts) => {
                    const {
                        nDiv = 12,
                        isInside = true,
                        idxA = 10,
                        idxB = 2,
                        idxC = 8,
                        idxD = 4,
                        ang1 = 30,
                        ang2 = 45,
                        ansDeg = 75,
                        highlightExplanation = false
                    } = opts;

                    const stepUnitDeg = 360 / nDiv;
                    const cx = isInside ? 125 : 148;
                    const cy = 84;
                    const r = isInside ? 38 : 36;
                    const O = { x: cx, y: cy };

                    const rawTicks = [];
                    for (let i = 0; i < nDiv; i++) {
                        rawTicks.push(ptOnCircle(cx, cy, r, i * stepUnitDeg));
                    }

                    const A = rawTicks[idxA];
                    const B = rawTicks[idxB];
                    const C = rawTicks[idxC];
                    const D = rawTicks[idxD];

                    const P = isInside
                        ? intersectLines(A, D, B, C)
                        : intersectLines(A, C, B, D);

                    const allRotated = rotatePoints([
                        O, P, A, B, C, D,
                        outward(cx, cy, A, 11),
                        outward(cx, cy, B, 11),
                        outward(cx, cy, C, 11),
                        outward(cx, cy, D, 11),
                        isInside ? { x: P.x - 1, y: P.y + 10.5 } : { x: P.x - 9, y: P.y },
                        ...rawTicks
                    ]);

                    const [pO, pP, pA, pB, pC, pD, lA, lB, lC, lD, lP] = allRotated;
                    const pTicks = allRotated.slice(11);

                    const rActual = Math.hypot(pA.x - pO.x, pA.y - pO.y);
                    const rArrow = rActual + 6.5;
                    const rText = rActual + 15.5;

                    const tickDots = pTicks.map((tPt) =>
                        `<circle cx="${tPt.x}" cy="${tPt.y}" r="1.9" fill="#0f172a"/>`
                    );

                    const angA = angleFromCenter(pO, pA);
                    const angB = angleFromCenter(pO, pB);
                    const angC = angleFromCenter(pO, pC);
                    const angD = angleFromCenter(pO, pD);
                    const twoPi = Math.PI * 2;

                    const boundsPts = [pO, pP, pA, pB, pC, pD, lA, lB, lC, lD, lP, ...pTicks, ...getCircleBounds(pO, rText + 5)];

                    if (isInside) {
                        const deltaAC = ((angA - angC) % twoPi + twoPi) % twoPi;
                        const deltaBD = ((angD - angB) % twoPi + twoPi) % twoPi;

                        const acArrow = highlightExplanation
                            ? buildArcWithArrows(pO, rArrow, angA, deltaAC, 0, "#2563eb", `${ang1}°`, rText)
                            : "";
                        const bdArrow = highlightExplanation
                            ? buildArcWithArrows(pO, rArrow, angB, deltaBD, 1, "#0f766e", `${ang2}°`, rText)
                            : "";

                        return `
                            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                                <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 295px; height: auto; display: block; margin: 0 auto;">
                                    <circle cx="${pO.x}" cy="${pO.y}" r="${rActual.toFixed(2)}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                                    ${tickDots.join("")}
                                    <line x1="${pA.x}" y1="${pA.y}" x2="${pD.x}" y2="${pD.y}" stroke="#0f172a" stroke-width="1.65"/>
                                    <line x1="${pB.x}" y1="${pB.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="1.65"/>
                                    ${highlightExplanation ? `${acArrow}${bdArrow}` : ""}
                                    <circle cx="${pP.x}" cy="${pP.y}" r="2.2" fill="#dc2626"/>
                                    <text x="${lP.x}" y="${lP.y}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">P</text>
                                    <text x="${lA.x}" y="${lA.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                    <text x="${lB.x}" y="${lB.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                    <text x="${lC.x}" y="${lC.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                                    <text x="${lD.x}" y="${lD.y}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                                </svg>
                                ${highlightExplanation ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #dc2626;">∠APC ＝ ${ang1}° ＋ ${ang2}° ＝ ${ansDeg}°</div>` : ""}
                            </div>
                        `;
                    }

                    const deltaAB = ((angA - angB) % twoPi + twoPi) % twoPi;
                    const deltaCD = ((angD - angC) % twoPi + twoPi) % twoPi;

                    const abArrow = highlightExplanation
                        ? buildArcWithArrows(pO, rArrow, angA, deltaAB, 0, "#0f766e", `${ang1}°`, rText)
                        : "";
                    const cdArrow = highlightExplanation
                        ? buildArcWithArrows(pO, rArrow, angC, deltaCD, 1, "#2563eb", `${ang2}°`, rText)
                        : "";

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                            <svg viewBox="${getViewBox(boundsPts)}" style="width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto;">
                                <circle cx="${pO.x}" cy="${pO.y}" r="${rActual.toFixed(2)}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
                                ${tickDots.join("")}
                                <line x1="${pP.x}" y1="${pP.y}" x2="${pC.x}" y2="${pC.y}" stroke="#0f172a" stroke-width="1.6"/>
                                <line x1="${pP.x}" y1="${pP.y}" x2="${pD.x}" y2="${pD.y}" stroke="#0f172a" stroke-width="1.6"/>
                                ${highlightExplanation ? `${abArrow}${cdArrow}` : ""}
                                <circle cx="${pP.x}" cy="${pP.y}" r="2.2" fill="#dc2626"/>
                                <text x="${lP.x}" y="${lP.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">P</text>
                                <text x="${lA.x}" y="${lA.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                                <text x="${lB.x}" y="${lB.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                                <text x="${lC.x}" y="${lC.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">C</text>
                                <text x="${lD.x}" y="${lD.y}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">D</text>
                            </svg>
                            ${highlightExplanation ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #dc2626;">∠CPD ＝ ${ang2}° ー ${ang1}° ＝ ${ansDeg}°</div>` : ""}
                        </div>
                    `;
                };

                const pattern = Math.floor(Math.random() * 3);

                // パターン0：円内で交わる 2 弦がつくる角（円周角の和）
                if (pattern === 0) {
                    const cases = [
                        { ac: 32, bd: 44 },
                        { ac: 28, bd: 47 },
                        { ac: 35, bd: 39 },
                        { ac: 26, bd: 52 }
                    ];
                    const c = cases[Math.floor(Math.random() * cases.length)];
                    const ansDeg = c.ac + c.bd;

                    return {
                        problem: `
                            <div>
                                円の周上に 4 点 A、B、C、D があり、弦 AD と弦 BC が円内の点 P で交わっている。${arcOver("AC")} に対する円周角が ${c.ac}°、${arcOver("BD")} に対する円周角が ${c.bd}° のとき、∠APC の大きさを求めなさい。
                            </div>
                            ${drawInsideIntersectionSvg({ angAC: c.ac, angBD: c.bd, ansDeg, highlightExplanation: false })}
                        `,
                        answer: `<strong>${ansDeg}°</strong>`,
                        explanation: `
                            <strong>① 円内で交わる 2 弦がつくる角の性質を使う</strong><br>
                            円内の点 P で 2 弦が交わるとき、∠APC は向かい合う ${arcOver("AC")} と ${arcOver("BD")} に対する円周角の<strong>和</strong>になる。<br><br>
                            <strong>② 角度を計算する</strong><br>
                            ${arcOver("AC")} に対する円周角が ${c.ac}°、${arcOver("BD")} に対する円周角が ${c.bd}° なので、<br>
                            ∠APC ＝ ${c.ac}° ＋ ${c.bd}° ＝ <strong>${ansDeg}°</strong> である。<br>
                            （△ABP の外角より、∠APC ＝ ∠ABP ＋ ∠BAP ＝ ${c.ac}° ＋ ${c.bd}° と確かめられる。）
                            ${drawInsideIntersectionSvg({ angAC: c.ac, angBD: c.bd, ansDeg, highlightExplanation: true })}
                        `,
                        selfCheck: [
                            `円内の交点では円周角を「足す」ことを押さえられたか？見直しでは ${c.ac}° ＋ ${c.bd}° ＝ ${ansDeg}° を再計算しよう。`,
                            `${arcOver("AC")} と ${arcOver("BD")} のどちらの円周角も正しく対応しているか確認しよう。`
                        ]
                    };
                }

                // パターン1：円外で交わる 2 割線がつくる角（円周角の差）
                if (pattern === 1) {
                    const secCases = [
                        { cd: 64, ab: 26 },
                        { cd: 58, ab: 21 },
                        { cd: 72, ab: 28 },
                        { cd: 55, ab: 19 }
                    ];
                    const sc = secCases[Math.floor(Math.random() * secCases.length)];
                    const ansDeg = sc.cd - sc.ab;

                    return {
                        problem: `
                            <div>
                                円外の点 P から引いた 2 本の直線が円とそれぞれ 2 点で交わり、交点を近い順に A、C および B、D とする。${arcOver("CD")} に対する円周角が ${sc.cd}°、${arcOver("AB")} に対する円周角が ${sc.ab}° のとき、∠CPD の大きさを求めなさい。
                            </div>
                            ${drawOutsideSecantSvg({ angCD: sc.cd, angAB: sc.ab, ansDeg, highlightExplanation: false })}
                        `,
                        answer: `<strong>${ansDeg}°</strong>`,
                        explanation: `
                            <strong>① 円外で交わる 2 割線がつくる角の性質を使う</strong><br>
                            円外の点 P から 2 本の直線が交わるとき、∠CPD は 2 直線に挟まれた ${arcOver("CD")} と ${arcOver("AB")} に対する円周角の<strong>差</strong>になる。<br><br>
                            <strong>② 角度を計算する</strong><br>
                            ${arcOver("CD")} に対する円周角が ${sc.cd}°、${arcOver("AB")} に対する円周角が ${sc.ab}° なので、<br>
                            ∠CPD ＝ ${sc.cd}° ー ${sc.ab}° ＝ <strong>${ansDeg}°</strong> である。<br>
                            （補助線 AD を引くと、△PAD の外角より ∠ADC ＝ ∠CPD ＋ ∠ADB となるため、${sc.cd}° ＝ ∠CPD ＋ ${sc.ab}° より ∠CPD ＝ ${sc.cd}° ー ${sc.ab}° と確かめられる。）
                            ${drawOutsideSecantSvg({ angCD: sc.cd, angAB: sc.ab, ansDeg, highlightExplanation: true })}
                        `,
                        selfCheck: [
                            `円外の交点では円周角を「引く」ことを押さえられたか？見直しでは ${sc.cd}° ー ${sc.ab}° ＝ ${ansDeg}° を再計算しよう。`,
                            `大きい方の弧（${arcOver("CD")}）の円周角から小さい方の弧（${arcOver("AB")}）の円周角を引く順番が逆になっていないか確かめよう。`
                        ]
                    };
                }

                // パターン2：円周を等分する点と、必ず交わる 2 直線がつくる角
                const divCases = [
                    // 12等分（1目盛り = 円周角15°）
                    { nDiv: 12, isInside: true, idxA: 10, idxB: 11, idxC: 8, idxD: 2, steps1: 2, steps2: 3, arc1Label: "AC", arc2Label: "BD", targetAngle: "∠APC" },
                    // 18等分（1目盛り = 円周角10°）
                    { nDiv: 18, isInside: true, idxA: 15, idxB: 16, idxC: 12, idxD: 3, steps1: 3, steps2: 5, arc1Label: "AC", arc2Label: "BD", targetAngle: "∠APC" },
                    // 12等分・円外（弧ABは1目盛り分＝15°、弧CDは4目盛り分＝60°）
                    { nDiv: 12, isInside: false, idxA: 7, idxB: 6, idxC: 10, idxD: 2, steps1: 1, steps2: 4, arc1Label: "AB", arc2Label: "CD", targetAngle: "∠CPD" },
                    // 18等分・円外（弧ABは2目盛り分＝20°、弧CDは6目盛り分＝60°）
                    { nDiv: 18, isInside: false, idxA: 10, idxB: 8, idxC: 15, idxD: 3, steps1: 2, steps2: 6, arc1Label: "AB", arc2Label: "CD", targetAngle: "∠CPD" }
                ];
                const dc = divCases[Math.floor(Math.random() * divCases.length)];
                const unitInsc = 180 / dc.nDiv;
                const ang1 = unitInsc * dc.steps1;
                const ang2 = unitInsc * dc.steps2;
                const ansDeg = dc.isInside ? ang1 + ang2 : ang2 - ang1;

                return {
                    problem: `
                        <div>
                            円周を ${dc.nDiv} 等分する点があり、2 直線が交わって点 A、B、C、D を通る図形を考える。${dc.targetAngle} の大きさを求めなさい。
                        </div>
                        ${drawEqualDivisionAngleSvg({
                            nDiv: dc.nDiv,
                            isInside: dc.isInside,
                            idxA: dc.idxA,
                            idxB: dc.idxB,
                            idxC: dc.idxC,
                            idxD: dc.idxD,
                            ang1,
                            ang2,
                            ansDeg,
                            highlightExplanation: false
                        })}
                    `,
                    answer: `<strong>${ansDeg}°</strong>`,
                    explanation: `
                        <strong>① 等分点から各弧に対する円周角を求める</strong><br>
                        円周を ${dc.nDiv} 等分したとき、1 目盛り分に対する円周角は 180° ÷ ${dc.nDiv} ＝ <strong>${unitInsc}°</strong> である。<br>
                        ・${arcOver(dc.arc1Label)} は ${dc.steps1} 目盛り分なので、円周角 ＝ ${unitInsc}° × ${dc.steps1} ＝ <strong>${ang1}°</strong><br>
                        ・${arcOver(dc.arc2Label)} は ${dc.steps2} 目盛り分なので、円周角 ＝ ${unitInsc}° × ${dc.steps2} ＝ <strong>${ang2}°</strong><br><br>
                        <strong>② 円の${dc.isInside ? "内" : "外"}で交わる 2 直線の性質を使う</strong><br>
                        ${dc.isInside
                            ? `円内で交わる 2 弦がつくる角なので、向かい合う 2 つの弧に対する円周角の<strong>和</strong>になる。<br>${dc.targetAngle} ＝ ${ang1}° ＋ ${ang2}° ＝ <strong>${ansDeg}°</strong> である。`
                            : `円外で交わる 2 直線がつくる角なので、挟まれた 2 つの弧に対する円周角の<strong>差</strong>になる。<br>${dc.targetAngle} ＝ ${ang2}° ー ${ang1}° ＝ <strong>${ansDeg}°</strong> である。`
                        }
                        ${drawEqualDivisionAngleSvg({
                            nDiv: dc.nDiv,
                            isInside: dc.isInside,
                            idxA: dc.idxA,
                            idxB: dc.idxB,
                            idxC: dc.idxC,
                            idxD: dc.idxD,
                            ang1,
                            ang2,
                            ansDeg,
                            highlightExplanation: true
                        })}
                    `,
                    selfCheck: [
                        `円周を ${dc.nDiv} 等分したとき、1 目盛りあたりの円周角（180° ÷ ${dc.nDiv} ＝ ${unitInsc}°）を正しく求められたか確認しよう。`,
                        `2 直線が交わる点 P が円の${dc.isInside ? "内側なので「和」" : "外側なので「差」"}で計算できているか確かめよう。`
                    ]
                };
            }
        },
        "見込み角の最大値(レギオモンタヌスの問題)": {
           category: "円",
            level: "難関私立",
            formula: (() => {
                // SVG座標系（x軸: y=132, y軸: x=68）
                // 円周角 ∠APB の最大値が 45° になる配置
                const yAxisX = 68;
                const xAxisY = 132;
                const r = 56;
                const offset = r / Math.SQRT2;
                const cx = yAxisX + r;
                const cy = xAxisY - offset;
                const ax = cx - offset;
                const bx = cx + offset;

                const minSlider = 36;
                const maxSlider = 124;

                const calcAngleDeg = (py) => {
                    const angA = Math.atan2(xAxisY - py, ax - yAxisX);
                    const angB = Math.atan2(xAxisY - py, bx - yAxisX);
                    return Math.abs(angA - angB) * (180 / Math.PI);
                };

                const maxDeg = calcAngleDeg(cy);
                const initPy = cy;
                const initDeg = calcAngleDeg(initPy);
                const initSliderVal = minSlider + maxSlider - Math.round(initPy);

                window.updateRegiomontanusSlider = function (inputEl) {
                    const root = inputEl ? inputEl.closest("[data-regio-widget]") : null;
                    if (!root) return;
                    // スライダーを上へ動かすと py が小さくなり（上へ移動）、下へ動かすと py が大きくなる（下へ移動）
                    const rawVal = Number(inputEl.value);
                    const py = minSlider + maxSlider - rawVal;
                    const deg = calcAngleDeg(py);
                    const diffFromMax = Math.max(0, maxDeg - deg);
                    const isMax = Math.abs(py - cy) <= 1.2;

                    const pCircle = root.querySelector('[data-role="p-dot"]');
                    const pText = root.querySelector('[data-role="p-label"]');
                    const poly = root.querySelector('[data-role="apb-poly"]');
                    const readout = root.querySelector('[data-role="apb-readout"]');

                    if (pCircle) {
                        pCircle.setAttribute("cy", String(py));
                        pCircle.setAttribute("fill", isMax ? "#e11d48" : "#2563eb");
                        pCircle.setAttribute("r", isMax ? "3.4" : "2.6");
                    }
                    if (pText) {
                        pText.setAttribute("y", String(py));
                        pText.setAttribute("fill", isMax ? "#e11d48" : "#2563eb");
                    }
                    if (poly) {
                        poly.setAttribute("points", `${yAxisX},${py} ${ax.toFixed(2)},${xAxisY} ${bx.toFixed(2)},${xAxisY}`);
                        poly.setAttribute("fill", isMax ? "#ffe4e6" : "#eff6ff");
                        poly.setAttribute("fill-opacity", isMax ? "0.78" : "0.55");
                        poly.setAttribute("stroke", isMax ? "#e11d48" : "#2563eb");
                        poly.setAttribute("stroke-width", isMax ? "2.1" : "1.5");
                    }
                    if (readout) {
                        if (isMax) {
                            readout.style.background = "#fff1f2";
                            readout.style.borderColor = "#fda4af";
                            readout.style.color = "#9f1239";
                            readout.innerHTML = `★ 最大角：∠APB ＝ <strong>${deg.toFixed(1)}°</strong>（接点 P 付近で<strong>最大</strong>！）`;
                        } else {
                            readout.style.background = "#f8fafc";
                            readout.style.borderColor = "#e2e8f0";
                            readout.style.color = "#0f172a";
                            readout.innerHTML = `∠APB ＝ <strong>${deg.toFixed(1)}°</strong>（最大値 45.0° より <strong>${diffFromMax.toFixed(1)}°</strong> 小さい）`;
                        }
                    }
                };

                return `
                <style>
                    .regio-range-3d {
                        -webkit-appearance: none;
                        appearance: none;
                        width: 120px;
                        height: 8px;
                        background: linear-gradient(90deg, #cbd5e1, #94a3b8);
                        border-radius: 999px;
                        box-shadow: inset 0 1px 3px rgba(15, 23, 42, 0.35);
                        transform: rotate(-90deg);
                        transform-origin: center;
                        cursor: pointer;
                        margin: 0;
                    }
                    .regio-range-3d::-webkit-slider-thumb {
                        -webkit-appearance: none;
                        appearance: none;
                        width: 22px;
                        height: 22px;
                        border-radius: 50%;
                        background: radial-gradient(circle at 32% 28%, #ffffff 0%, #fb7185 45%, #be123c 100%);
                        border: 2px solid #ffffff;
                        box-shadow: 0 3px 6px rgba(15, 23, 42, 0.45), 0 0 0 2px #e11d48;
                        cursor: grab;
                    }
                    .regio-range-3d::-webkit-slider-thumb:active {
                        cursor: grabbing;
                        transform: scale(1.08);
                    }
                    .regio-range-3d::-moz-range-thumb {
                        width: 22px;
                        height: 22px;
                        border-radius: 50%;
                        background: radial-gradient(circle at 32% 28%, #ffffff 0%, #fb7185 45%, #be123c 100%);
                        border: 2px solid #ffffff;
                        box-shadow: 0 3px 6px rgba(15, 23, 42, 0.45), 0 0 0 2px #e11d48;
                        cursor: grab;
                    }
                </style>

                <div style="line-height: 1.65;">
                    <strong>レギオモンタヌスの問題（見込み角の最大値）：</strong><br>
                    ・<strong>結論：</strong>2 点 A、B を見込む角が最大となる点 P は、AB を通る直線を <em>x</em> 軸、それに垂直な直線を <em>y</em> 軸としたとき、<strong>A、B を通り <em>y</em> 軸に接する円と <em>y</em> 軸との接点 P</strong> になる。<br>
                    ・<strong>座標の関係（A(<em>a</em>, 0), B(<em>b</em>, 0), P(0, <em>y</em>)（<em>y</em> &gt; 0）のとき）：</strong><br>
                    　方べきの定理より <strong>OP<sup>2</sup> ＝ OA × OB ＝ <em>ab</em></strong> なので、<strong><em>y</em> ＝ √(<em>ab</em>)</strong>。<br>
                    ・<strong>なぜ最大になるか：</strong><em>y</em> 軸上の接点 P 以外の点 Q は、円の外側にあるため弦 AB に対する円周角より角が小さくなる（∠AQB ＜ ∠APB）。
                </div>

                <!-- 公式の図：最大角が 45° になる配置＋y軸左側のシークバー -->
                <div data-regio-widget="1" style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        y軸との接点 P で ∠APB が最大（45°）
                    </div>
                    <div style="display: flex; align-items: center; justify-content: center; gap: 6px;">
                        <!-- y軸の左側に配置する縦シークバー -->
                        <div style="display: flex; flex-direction: column; align-items: center; justify-content: space-between; height: 144px; width: 28px;">
                            <span style="font-size: 8.5px; color: #475569; font-weight: bold;">上</span>
                            <div style="width: 24px; height: 120px; display: flex; align-items: center; justify-content: center;">
                                <input
                                    type="range"
                                    class="regio-range-3d"
                                    min="${minSlider}"
                                    max="${maxSlider}"
                                    step="1"
                                    value="${initSliderVal}"
                                    aria-label="点Pのy軸上の位置"
                                    oninput="window.updateRegiomontanusSlider(this)"
                                >
                            </div>
                            <span style="font-size: 8.5px; color: #475569; font-weight: bold;">下</span>
                        </div>

                        <svg viewBox="0 0 232 162" width="232" height="162" style="width: 100%; max-width: 240px; height: auto; display: block; color-scheme: light;">
                            <!-- x軸・y軸 -->
                            <line x1="12" y1="${xAxisY}" x2="222" y2="${xAxisY}" stroke="#64748b" stroke-width="1.2"/>
                            <line x1="${yAxisX}" y1="152" x2="${yAxisX}" y2="14" stroke="#64748b" stroke-width="1.2"/>
                            <text x="216" y="${xAxisY + 11}" font-size="9" font-weight="bold" fill="#475569">x</text>
                            <text x="${yAxisX - 10}" y="22" font-size="9" font-weight="bold" fill="#475569">y</text>

                            <!-- 円周（A, B を通り y軸に接する） -->
                            <circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.75"/>

                            <!-- 可動 ∠APB 三角形（最大45°時は赤系強調） -->
                            <polygon
                                data-role="apb-poly"
                                points="${yAxisX},${initPy.toFixed(2)} ${ax.toFixed(2)},${xAxisY} ${bx.toFixed(2)},${xAxisY}"
                                fill="#ffe4e6"
                                fill-opacity="0.78"
                                stroke="#e11d48"
                                stroke-width="2.1"
                                stroke-linejoin="round"
                            />

                            <!-- 円周上の A, B -->
                            <circle cx="${ax.toFixed(2)}" cy="${xAxisY}" r="2.4" fill="#0f172a"/>
                            <circle cx="${bx.toFixed(2)}" cy="${xAxisY}" r="2.4" fill="#0f172a"/>
                            <text x="${ax.toFixed(2)}" y="${xAxisY + 12}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                            <text x="${bx.toFixed(2)}" y="${xAxisY + 12}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>

                            <!-- y軸上の可動点 P -->
                            <circle data-role="p-dot" cx="${yAxisX}" cy="${initPy.toFixed(2)}" r="3.4" fill="#e11d48"/>
                            <text data-role="p-label" x="${yAxisX - 11}" y="${initPy.toFixed(2)}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#e11d48">P</text>
                        </svg>
                    </div>

                    <div data-role="apb-readout" style="margin-top: 6px; font-size: 9.5px; font-weight: bold; color: #9f1239; background: #fff1f2; border: 1px solid #fda4af; border-radius: 4px; padding: 5px 6px;">
                        ★ 最大角：∠APB ＝ <strong>${initDeg.toFixed(1)}°</strong>（接点 P 付近で<strong>最大</strong>！）
                    </div>
                    <div style="margin-top: 5px; font-size: 10px; color: #475569;">
                        左のシークバーを動かすと点 P が上下に移動し、∠APB の大きさが変化します。
                    </div>
                </div>
                `;
            })(),
            selfCheck: [
                "2 点 A、B を通る直線を x 軸、それに垂直な直線を y 軸として、y 軸に接する円をイメージできているか？",
                "方べきの定理 OP² ＝ OA × OB や △OAB と円周角の定理を正しく使えているか？",
                "求める対象が「y 座標」「x 座標」「最大角の大きさ」のどれかを確認したか？"
            ],
            generateRandom: function () {
                const yAxisX = 56;
                const xAxisY = 114;

                // 問題の図：円と三角形を削除し、x軸・y軸と点A, B, Pの位置関係のみを表示
                const drawProblemAxesSvg = (opts) => {
                    const {
                        labelA = "A(a, 0)",
                        labelB = "B(b, 0)",
                        labelP = "P(0, y)",
                        axPos = 96,
                        bxPos = 168,
                        pyPos = 66,
                        caption = ""
                    } = opts;

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a;">
                            <svg viewBox="0 0 232 138" width="232" height="138" style="width: 100%; max-width: 245px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                                <line x1="14" y1="${xAxisY}" x2="218" y2="${xAxisY}" stroke="#64748b" stroke-width="1.2"/>
                                <line x1="${yAxisX}" y1="128" x2="${yAxisX}" y2="14" stroke="#64748b" stroke-width="1.2"/>
                                <text x="212" y="${xAxisY + 11}" font-size="9" font-weight="bold" fill="#475569">x</text>
                                <text x="${yAxisX - 10}" y="22" font-size="9" font-weight="bold" fill="#475569">y</text>

                                <circle cx="${axPos}" cy="${xAxisY}" r="2.4" fill="#0f172a"/>
                                <circle cx="${bxPos}" cy="${xAxisY}" r="2.4" fill="#0f172a"/>
                                <circle cx="${yAxisX}" cy="${pyPos}" r="2.6" fill="#dc2626"/>

                                <text x="${axPos}" y="${xAxisY + 12}" font-size="8.8" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${labelA}</text>
                                <text x="${bxPos}" y="${xAxisY + 12}" font-size="8.8" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${labelB}</text>
                                <text x="${yAxisX + 26}" y="${pyPos}" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">${labelP}</text>
                            </svg>
                            ${caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #dc2626;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                // 解説の図：y軸、円とy軸の接点 P、円の中心 O、△OAB（中心角 aob に合わせて正確に描画）、△APB を表示
                const drawExplanationCircleTriangleSvg = (opts) => {
                    const {
                        labelA = "A",
                        labelB = "B",
                        labelP = "P",
                        aobDeg = 60,
                        caption = ""
                    } = opts;

                    const eYAxisX = 64;
                    const eR = 44;
                    const eCx = eYAxisX + eR; // y軸と接する円の中心x座標（= 108）
                    const eCy = 66;           // 接点 P の y 座標

                    // 中心角 aobDeg に応じて A, B の位置を正確に計算（下向き基準線から ±(aobDeg/2)）
                    const halfRad = ((aobDeg / 2) * Math.PI) / 180;
                    const eLineY = eCy + eR * Math.cos(halfRad);
                    const dx = eR * Math.sin(halfRad);

                    const eAx = eCx - dx;
                    const eBx = eCx + dx;
                    const ePx = eYAxisX;      // 円とy軸の接点 P の x 座標
                    const ePy = eCy;          // 円とy軸の接点 P の y 座標

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a;">
                            <svg viewBox="0 0 244 154" width="244" height="154" style="width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                                <!-- y軸・基準線 -->
                                <line x1="${eYAxisX}" y1="146" x2="${eYAxisX}" y2="12" stroke="#64748b" stroke-width="1.2"/>
                                <text x="${eYAxisX - 10}" y="20" font-size="9" font-weight="bold" fill="#475569">y</text>
                                <line x1="20" y1="${eLineY.toFixed(2)}" x2="228" y2="${eLineY.toFixed(2)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>

                                <!-- 円（中心 O、y軸と P で接する） -->
                                <circle cx="${eCx.toFixed(2)}" cy="${eCy.toFixed(2)}" r="${eR}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.65"/>

                                <!-- △OAB（中心 O と円周上の A, B） -->
                                <polygon
                                    points="${eCx.toFixed(2)},${eCy.toFixed(2)} ${eAx.toFixed(2)},${eLineY.toFixed(2)} ${eBx.toFixed(2)},${eLineY.toFixed(2)}"
                                    fill="#dbeafe"
                                    fill-opacity="0.65"
                                    stroke="#2563eb"
                                    stroke-width="1.5"
                                    stroke-dasharray="3,2"
                                    stroke-linejoin="round"
                                />

                                <!-- 見込み角を示す △APB（接点 P と円周上の A, B） -->
                                <polygon
                                    points="${ePx.toFixed(2)},${ePy.toFixed(2)} ${eAx.toFixed(2)},${eLineY.toFixed(2)} ${eBx.toFixed(2)},${eLineY.toFixed(2)}"
                                    fill="#fee2e2"
                                    fill-opacity="0.65"
                                    stroke="#dc2626"
                                    stroke-width="1.85"
                                    stroke-linejoin="round"
                                />

                                <!-- 中心 O から接点 P への半径線（接線と垂直） -->
                                <line x1="${eCx.toFixed(2)}" y1="${eCy.toFixed(2)}" x2="${ePx.toFixed(2)}" y2="${ePy.toFixed(2)}" stroke="#64748b" stroke-width="1" stroke-dasharray="2,2"/>

                                <!-- 点 O, 接点 P, A, B -->
                                <circle cx="${eCx.toFixed(2)}" cy="${eCy.toFixed(2)}" r="2.6" fill="#2563eb"/>
                                <circle cx="${ePx.toFixed(2)}" cy="${ePy.toFixed(2)}" r="2.8" fill="#dc2626"/>
                                <circle cx="${eAx.toFixed(2)}" cy="${eLineY.toFixed(2)}" r="2.3" fill="#0f172a"/>
                                <circle cx="${eBx.toFixed(2)}" cy="${eLineY.toFixed(2)}" r="2.3" fill="#0f172a"/>

                                <text x="${(eCx + 10).toFixed(2)}" y="${(eCy - 4).toFixed(2)}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">O</text>
                                <text x="${(ePx - 12).toFixed(2)}" y="${ePy.toFixed(2)}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">${labelP}</text>
                                <text x="${eAx.toFixed(2)}" y="${(eLineY + 11).toFixed(2)}" font-size="8.8" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${labelA}</text>
                                <text x="${eBx.toFixed(2)}" y="${(eLineY + 11).toFixed(2)}" font-size="8.8" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">${labelB}</text>
                            </svg>
                            ${caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #dc2626;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                const pattern = Math.floor(Math.random() * 5);

                // パターン0：見込み角の最大値が 30° になる問題（中心角 ∠AOB ＝ 60° ⇒ 円周角 ∠APB ＝ 30°）
                if (pattern === 0) {
                    return {
                        problem: `
                            <div>
                                <em>x</em> 軸上に 2 点 A、B をとり、A、B を通る円の中心を O、<em>y</em> 軸上の点を P とする。<em>y</em> 軸上の点 P を動かすとき、∠APB が最大（30°）となる場合の中心角 ∠AOB の大きさと、最大角 ∠APB の大きさを確認しながら ∠APB を求めなさい。
                            </div>
                            ${drawProblemAxesSvg({
                                labelA: "A(a, 0)",
                                labelB: "B(b, 0)",
                                labelP: "P(0, y)"
                            })}
                        `,
                        answer: `<strong>30°</strong>`,
                        explanation: `
                            <strong>① △OAB の中心角 ∠AOB を求める</strong><br>
                            見込み角 ∠APB が最大（30°）となるのは、A、B を通り <em>y</em> 軸と接する円において、弧 AB に対する中心角が ∠AOB ＝ 60° となるときである。<br><br>
                            <strong>② 円周角の定理から ∠APB を求める</strong><br>
                            同じ弧に対する円周角は中心角の半分なので、円周角の定理より<br>
                            ∠APB ＝ <span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;margin:0 2px;"><span style="border-bottom:1px solid currentColor;padding:0 3px;">1</span><span>2</span></span> ∠AOB ＝ <span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;margin:0 2px;"><span style="border-bottom:1px solid currentColor;padding:0 3px;">1</span><span>2</span></span> × 60° ＝ <strong>30°</strong> である。
                            ${drawExplanationCircleTriangleSvg({
                                labelA: "A(a, 0)",
                                labelB: "B(b, 0)",
                                labelP: "P(0, y)",
                                aobDeg: 60,
                                caption: "y軸と接点 P・中心 O・△OAB（∠AOB ＝ 60° ⇒ 最大角 ∠APB ＝ 30°）"
                            })}
                        `,
                        selfCheck: [
                            `見込み角が最大（30°）になるときの中心角 ∠AOB ＝ 60° をつかめたか？`,
                            `円周角は中心角の半分（60° ÷ 2 ＝ 30°）になっているか確かめよう。`
                        ]
                    };
                }

                // パターン1：A(√6 - √3, 0), B(√6 + √3, 0) に対して ∠APB を求める（最大角 45°）
                if (pattern === 1) {
                    return {
                        problem: `
                            <div>
                                <em>x</em> 軸上に 2 点 A(√6 ー √3, 0)、B(√6 ＋ √3, 0) をとり、A、B を通る円の中心を O、円周上の点を P とする。このとき、∠APB の大きさを求めなさい。
                            </div>
                            ${drawProblemAxesSvg({
                                labelA: "A(√6−√3, 0)",
                                labelB: "B(√6+√3, 0)",
                                labelP: "P",
                                axPos: 86,
                                bxPos: 176,
                                pyPos: 56
                            })}
                        `,
                        answer: `<strong>45°</strong>`,
                        explanation: `
                            <strong>① △OAB の辺の長さを確かめる</strong><br>
                            2 点 A(√6 ー √3, 0)、B(√6 ＋ √3, 0) について、弦 AB の長さは<br>
                            AB ＝ (√6 ＋ √3) ー (√6 ー √3) ＝ 2√3 である。<br>
                            円の中心 O と弦 AB の関係から OA ＝ OB ＝ √6 となる直角二等辺三角形 △OAB ができ、<strong>∠AOB ＝ 90°</strong> となる。<br><br>
                            <strong>② 円周角の定理から ∠APB を求める</strong><br>
                            弧 AB に対する中心角が ∠AOB ＝ 90° なので、円周角の定理より<br>
                            ∠APB ＝ <span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;margin:0 2px;"><span style="border-bottom:1px solid currentColor;padding:0 3px;">1</span><span>2</span></span> ∠AOB ＝ <span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;margin:0 2px;"><span style="border-bottom:1px solid currentColor;padding:0 3px;">1</span><span>2</span></span> × 90° ＝ <strong>45°</strong> である。
                            ${drawExplanationCircleTriangleSvg({
                                labelA: "A(√6−√3, 0)",
                                labelB: "B(√6+√3, 0)",
                                labelP: "P",
                                aobDeg: 90,
                                caption: "y軸と接点 P・中心 O・△OAB（∠AOB ＝ 90° ⇒ ∠APB ＝ 45°）"
                            })}
                        `,
                        selfCheck: [
                            `A(√6 ー √3, 0)、B(√6 ＋ √3, 0) から △OAB の中心角 ∠AOB ＝ 90° を導けたか？`,
                            `円周角は中心角の半分（∠APB ＝ ∠AOB ÷ 2 ＝ 45°）になっているか確かめよう。`
                        ]
                    };
                }

                // パターン2：A(a, 0), B(b, 0) に対して ∠APB が最大となる y 軸上の点 P(0, y)（y > 0）を求める
                if (pattern === 2) {
                    const cases = [
                        { a: 1, b: 9, y: 3 },
                        { a: 2, b: 8, y: 4 },
                        { a: 1, b: 16, y: 4 },
                        { a: 4, b: 9, y: 6 }
                    ];
                    const c = cases[Math.floor(Math.random() * cases.length)];
                    const prod = c.a * c.b;

                    return {
                        problem: `
                            <div>
                                座標平面上で、<em>x</em> 軸上に 2 点 A(${c.a}, 0)、B(${c.b}, 0) をとる。<em>y</em> 軸上の点 P(0, <em>y</em>)（<em>y</em> &gt; 0）を動かすとき、∠APB が最大となる <em>y</em> の値を求めなさい。
                            </div>
                            ${drawProblemAxesSvg({
                                labelA: `A(${c.a}, 0)`,
                                labelB: `B(${c.b}, 0)`,
                                labelP: "P(0, y)"
                            })}
                        `,
                        answer: `<strong><em>y</em> ＝ ${c.y}</strong>`,
                        explanation: `
                            <strong>① 見込み角が最大になる点 P を考える</strong><br>
                            <em>x</em> 軸上の 2 点 A、B を見込む角（∠APB）が最大になるのは、A、B を通り <em>y</em> 軸に接する円と <em>y</em> 軸との接点が点 P となるときである。<br><br>
                            <strong>② 方べきの定理から <em>y</em> を求める</strong><br>
                            原点から <em>y</em> 軸への接線と <em>x</em> 軸上の直線について方べきの定理より、<br>
                            <em>y</em><sup>2</sup> ＝ ${c.a} × ${c.b} ＝ ${prod}<br>
                            <em>y</em> ＞ 0 なので、<em>y</em> ＝ √${prod} ＝ <strong>${c.y}</strong> である。
                            ${drawExplanationCircleTriangleSvg({
                                labelA: `A(${c.a}, 0)`,
                                labelB: `B(${c.b}, 0)`,
                                labelP: `P(0, ${c.y})`,
                                aobDeg: 60,
                                caption: `y軸と接点 P・中心 O・△OAB・△APB（y ＝ ${c.y}）`
                            })}
                        `,
                        selfCheck: [
                            `OA ＝ ${c.a}、OB ＝ ${c.b} から ${c.a} × ${c.b} ＝ ${prod} を正しく計算できたか？`,
                            `<em>y</em> ＞ 0 の条件を満たす正の平方根（${c.y}）を選べているか確かめよう。`
                        ]
                    };
                }

                // パターン3：点 A(a, 0) と最大見込み点 P(0, y) から点 B(b, 0) の x 座標を求める
                if (pattern === 3) {
                    const cases = [
                        { a: 2, y: 6, b: 18 },
                        { a: 3, y: 6, b: 12 },
                        { a: 4, y: 8, b: 16 },
                        { a: 2, y: 4, b: 8 }
                    ];
                    const c = cases[Math.floor(Math.random() * cases.length)];
                    const ySq = c.y * c.y;

                    return {
                        problem: `
                            <div>
                                <em>x</em> 軸上に点 A(${c.a}, 0) と、点 A より <em>x</em> 座標が大きい点 B(<em>b</em>, 0) がある。<em>y</em> 軸上の点 P(0, ${c.y}) で ∠APB が最大になるとき、<em>b</em> の値を求めなさい。
                            </div>
                            ${drawProblemAxesSvg({
                                labelA: `A(${c.a}, 0)`,
                                labelB: "B(b, 0)",
                                labelP: `P(0, ${c.y})`
                            })}
                        `,
                        answer: `<strong><em>b</em> ＝ ${c.b}</strong>`,
                        explanation: `
                            <strong>① 方べきの定理の式を立てる</strong><br>
                            点 P(0, ${c.y}) で ∠APB が最大になるため、点 A、B を通る円は <em>y</em> 軸と点 P で接する。<br><br>
                            <strong>② <em>b</em> を計算する</strong><br>
                            ${c.y}<sup>2</sup> ＝ ${c.a} × <em>b</em><br>
                            ${ySq} ＝ ${c.a}<em>b</em> ⇒ <em>b</em> ＝ <strong>${c.b}</strong> である。
                            ${drawExplanationCircleTriangleSvg({
                                labelA: `A(${c.a}, 0)`,
                                labelB: `B(${c.b}, 0)`,
                                labelP: `P(0, ${c.y})`,
                                aobDeg: 60,
                                caption: `y軸と接点 P・中心 O・△OAB・△APB（b ＝ ${c.b}）`
                            })}
                        `,
                        selfCheck: [
                            `${c.y}² ＝ ${c.a} × b の式を正しく立てて解けたか？`,
                            `点 B は点 A より右側（<em>b</em> ＞ ${c.a}）にあるか確認しよう。`
                        ]
                    };
                }

                // パターン4：△OAB の中心角 ∠AOB から円周角の定理で ∠APB を求める問題（30° / 45°）
                const angleCases = [
                    { a: 1, b: 3, y: 3, aob: 60, apb: 30 },
                    { a: 1, b: 9, y: 3, aob: 90, apb: 45 },
                    { a: 2, b: 8, y: 4, aob: 90, apb: 45 }
                ];
                const ac = angleCases[Math.floor(Math.random() * angleCases.length)];

                return {
                    problem: `
                        <div>
                            <em>x</em> 軸上に 2 点 A(${ac.a}, 0)、B(${ac.b}, 0) をとる。円の中心 O と円周上の点 P について、∠AOB ＝ ${ac.aob}° のとき、円周角の定理を用いて ∠APB の大きさを求めなさい。
                        </div>
                        ${drawProblemAxesSvg({
                            labelA: `A(${ac.a}, 0)`,
                            labelB: `B(${ac.b}, 0)`,
                            labelP: "P"
                        })}
                    `,
                    answer: `<strong>${ac.apb}°</strong>`,
                    explanation: `
                        <strong>① 中心角 ∠AOB を確認する</strong><br>
                        △OAB における中心角は ∠AOB ＝ ${ac.aob}° である。<br><br>
                        <strong>② 円周角の定理から ∠APB を求める</strong><br>
                        同じ弧に対する円周角は中心角の半分なので、円周角の定理より<br>
                        ∠APB ＝ <span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;margin:0 2px;"><span style="border-bottom:1px solid currentColor;padding:0 3px;">1</span><span>2</span></span> ∠AOB ＝ <span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;margin:0 2px;"><span style="border-bottom:1px solid currentColor;padding:0 3px;">1</span><span>2</span></span> × ${ac.aob}° ＝ <strong>${ac.apb}°</strong> である。
                        ${drawExplanationCircleTriangleSvg({
                            labelA: `A(${ac.a}, 0)`,
                            labelB: `B(${ac.b}, 0)`,
                            labelP: "P",
                            aobDeg: ac.aob,
                            caption: `y軸と接点 P・中心 O・△OAB（∠AOB ＝ ${ac.aob}°）⇒ ∠APB ＝ ${ac.apb}°`
                        })}
                    `,
                    selfCheck: [
                        `中心角 ∠AOB（${ac.aob}°）を確認できたか？`,
                        `円周角の定理（円周角 ＝ 中心角 ÷ 2）で正しく計算できているか確かめよう。`
                    ]
                };
            }
        },
        "弦": {
            category: "円",
            level: "基礎",
            formula: `
                <div style="line-height: 1.65;">
                    <strong>弦の性質と二等辺三角形：</strong><br>
                    ・<strong>基本の補助線：</strong>弦の長さを使う・求めるときは、<strong>弦の両端と円の中心 O を結ぶ</strong>。すると、半径が等しい（<strong>OA ＝ OB</strong>）<strong>二等辺三角形 OAB</strong> ができる。<br>
                    ・<strong>角と長さの活用：</strong>△OAB が二等辺三角形なので、<strong>∠OAB ＝ ∠OBA</strong> となる。さらに中心角が <strong>60°</strong> になると <strong>正三角形</strong> になり、弦の長さも半径と同じになる。<br>
                    ・<strong>垂直二等分線の性質：</strong>円の中心 O から弦 AB に垂線 OH をひくと、<strong>OH ⊥ AB</strong> かつ <strong>AH ＝ HB</strong> となる。<br>
                    ・<strong>直径と垂直に交わるとき：</strong>弦と直径が垂直に交わるときは、<strong>対称性を用いる可能性がある</strong>。
                </div>

                <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        弦 AB の両端と中心 O を結んでできる二等辺三角形 OAB
                    </div>
                    <svg viewBox="0 0 240 160" width="240" height="160" style="width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                        <!-- 円周（中心 O(120, 74), 半径 r=52） -->
                        <circle cx="120" cy="74" r="52" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7"/>

                        <!-- 二等辺三角形 OAB：O(120, 74), A(81.0, 108.5), B(159.0, 108.5) -->
                        <polygon points="120,74 81.0,108.5 159.0,108.5" fill="#dbeafe" fill-opacity="0.65" stroke="#2563eb" stroke-width="1.75" stroke-linejoin="round"/>

                        <!-- 弦 AB を赤系で強調 -->
                        <line x1="81.0" y1="108.5" x2="159.0" y2="108.5" stroke="#dc2626" stroke-width="2.2"/>

                        <!-- 中心 O から弦 AB への垂線 OH（H(120, 108.5)） -->
                        <line x1="120" y1="74" x2="120" y2="108.5" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
                        <polyline points="120,101.5 127,101.5 127,108.5" fill="none" stroke="#64748b" stroke-width="1.1"/>

                        <!-- 点 O, A, B, H -->
                        <circle cx="120" cy="74" r="2.8" fill="#2563eb"/>
                        <circle cx="81.0" cy="108.5" r="2.6" fill="#0f172a"/>
                        <circle cx="159.0" cy="108.5" r="2.6" fill="#0f172a"/>
                        <circle cx="120" cy="108.5" r="2" fill="#64748b"/>

                        <!-- ラベル（r は OA の左・OB の右に配置） -->
                        <text x="120" y="62" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">O</text>
                        <text x="70" y="114" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">A</text>
                        <text x="170" y="114" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a">B</text>
                        <text x="120" y="120" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626">弦 AB</text>
                        <text x="87" y="89" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">r</text>
                        <text x="153" y="89" font-size="9" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb">r</text>
                    </svg>
                    <div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #2563eb;">
                        OA ＝ OB ＝ r の二等辺三角形 OAB ⇒ ∠OAB ＝ ∠OBA
                    </div>
                </div>
            `,
            selfCheck: [
                "弦の長さを使う・求めるときに、弦の両端と円の中心 O を結んで二等辺三角形を作れているか？",
                "中心 O から弦 AB に垂線 OH を引いたとき、AH ＝ HB になることと三平方の定理を使えているか？",
                "円周角 ∠APB が与えられたときは、中心角 ∠AOB ＝ 2∠APB に変換してから △OAB を考えているか？",
                "弦と直径が垂直に交わるときは、対称性を使えないか考えられるか？"
            ],
            generateRandom: function () {
                const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
                const rotDeg = randInt(-180, 180);

                const uprightText = (x, y, fontSize, fill, text) => {
                    const xf = Number(x).toFixed(1);
                    const yf = Number(y).toFixed(1);
                    return `<text x="${xf}" y="${yf}" font-size="${fontSize}" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${fill}" transform="rotate(${-rotDeg} ${xf} ${yf})" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px; stroke-linejoin: round;">${text}</text>`;
                };

                // 問題図：数値・角度ラベルを一切書かず、点の名前と図形のみ表示
                const drawProblemChordSvg = () => {
                    const cx = 120;
                    const cy = 76;
                    const r = 46;
                    const halfAng = Math.PI / 5;
                    const ax = cx - r * Math.sin(halfAng);
                    const ay = cy + r * Math.cos(halfAng);
                    const bx = cx + r * Math.sin(halfAng);
                    const by = ay;

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a;">
                            <svg viewBox="0 0 240 152" width="240" height="152" style="width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                                <g transform="rotate(${rotDeg} ${cx} ${cy})">
                                    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.65"/>

                                    <line
                                        x1="${ax.toFixed(1)}"
                                        y1="${ay.toFixed(1)}"
                                        x2="${bx.toFixed(1)}"
                                        y2="${by.toFixed(1)}"
                                        stroke="#0f172a"
                                        stroke-width="1.85"
                                    />

                                    <circle cx="${cx}" cy="${cy}" r="2.6" fill="#0f172a"/>
                                    <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="2.4" fill="#0f172a"/>
                                    <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="2.4" fill="#0f172a"/>

                                    ${uprightText(cx, cy - 11, "9.5", "#0f172a", "O")}
                                    ${uprightText(ax - 10, ay + 4, "9.5", "#0f172a", "A")}
                                    ${uprightText(bx + 10, by + 4, "9.5", "#0f172a", "B")}
                                </g>
                            </svg>
                        </div>
                    `;
                };

                // 解説図（パターン0〜3）：問題条件の角度・辺の比率に合わせて正確に描画
                const drawExplanationChordSvg = (opts = {}) => {
                    const {
                        halfAngleRad = Math.PI / 6, // 既定は中心角 60° の半分 30°
                        radiusLabel = "",
                        chordLabel = "",
                        centerAngleLabel = "",
                        showPerp = false,
                        ohLabel = "",
                        ahLabel = "",
                        highlightChord = false,
                        caption = ""
                    } = opts;

                    const cx = 120;
                    const cy = 76;
                    const r = 48;

                    // 中心 O(cx, cy) から下方向（+90° = π/2）を基準に ±halfAngleRad だけ開く
                    const baseDown = Math.PI / 2;
                    const angA = baseDown + halfAngleRad;
                    const angB = baseDown - halfAngleRad;

                    const ax = cx + r * Math.cos(angA);
                    const ay = cy + r * Math.sin(angA);
                    const bx = cx + r * Math.cos(angB);
                    const by = cy + r * Math.sin(angB);

                    // 垂線 OH の足 H は弦 AB の中点
                    const hx = (ax + bx) / 2;
                    const hy = (ay + by) / 2;

                    // OA, OB の中点と外向き法線方向を計算してラベル重なりを防止
                    const midOax = (cx + ax) / 2;
                    const midOay = (cy + ay) / 2;
                    const outOaAng = angA + Math.PI / 2;
                    const rLabAx = midOax + 11 * Math.cos(outOaAng);
                    const rLabAy = midOay + 11 * Math.sin(outOaAng);

                    const midObx = (cx + bx) / 2;
                    const midOby = (cy + by) / 2;
                    const outObAng = angB - Math.PI / 2;
                    const rLabBx = midObx + 11 * Math.cos(outObAng);
                    const rLabBy = midOby + 11 * Math.sin(outObAng);

                    // 直角記号（H 付近で OA/AB 方向に小さめの L 字）
                    const abVecX = bx - ax;
                    const abVecY = by - ay;
                    const abLen = Math.hypot(abVecX, abVecY) || 1;
                    const uAbX = abVecX / abLen;
                    const uAbY = abVecY / abLen;

                    const ohVecX = cx - hx;
                    const ohVecY = cy - hy;
                    const ohLen = Math.hypot(ohVecX, ohVecY) || 1;
                    const uOhX = ohVecX / ohLen;
                    const uOhY = ohVecY / ohLen;

                    const sq = 5.5;
                    const r1x = hx + sq * uOhX;
                    const r1y = hy + sq * uOhY;
                    const r2x = r1x + sq * uAbX;
                    const r2y = r1y + sq * uAbY;
                    const r3x = hx + sq * uAbX;
                    const r3y = hy + sq * uAbY;

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a;">
                            <svg viewBox="0 0 240 160" width="240" height="160" style="width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                                <g transform="rotate(${rotDeg} ${cx} ${cy})">
                                    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.65"/>

                                    <polygon
                                        points="${cx},${cy} ${ax.toFixed(1)},${ay.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}"
                                        fill="#dbeafe"
                                        fill-opacity="0.65"
                                        stroke="#2563eb"
                                        stroke-width="1.65"
                                        stroke-linejoin="round"
                                    />

                                    <line
                                        x1="${ax.toFixed(1)}"
                                        y1="${ay.toFixed(1)}"
                                        x2="${bx.toFixed(1)}"
                                        y2="${by.toFixed(1)}"
                                        stroke="${highlightChord ? "#dc2626" : "#0f172a"}"
                                        stroke-width="${highlightChord ? "2.3" : "1.8"}"
                                    />

                                    ${
                                        showPerp
                                            ? `
                                            <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
                                            <polyline points="${r1x.toFixed(1)},${r1y.toFixed(1)} ${r2x.toFixed(1)},${r2y.toFixed(1)} ${r3x.toFixed(1)},${r3y.toFixed(1)}" fill="none" stroke="#dc2626" stroke-width="1.1"/>
                                            <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="2.2" fill="#dc2626"/>
                                            ${uprightText(hx + 8, hy + 9, "8.2", "#dc2626", "H")}
                                            ${ohLabel ? uprightText((cx + hx) / 2 + 15, (cy + hy) / 2, "7.8", "#dc2626", ohLabel) : ""}
                                            ${ahLabel ? uprightText((ax + hx) / 2, hy + 11, "7.8", "#1d4ed8", ahLabel) : ""}
                                            `
                                            : chordLabel
                                              ? uprightText((ax + bx) / 2, (ay + by) / 2 + 12, "8.4", highlightChord ? "#dc2626" : "#0f172a", chordLabel)
                                              : ""
                                    }

                                    <circle cx="${cx}" cy="${cy}" r="2.7" fill="#2563eb"/>
                                    <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="2.5" fill="#0f172a"/>
                                    <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="2.5" fill="#0f172a"/>

                                    ${uprightText(cx, cy - 11, "9.5", "#2563eb", "O")}
                                    ${uprightText(ax - 11, ay + 5, "9.5", "#0f172a", "A")}
                                    ${uprightText(bx + 11, by + 5, "9.5", "#0f172a", "B")}

                                    ${
                                        radiusLabel
                                            ? `
                                            ${uprightText(rLabAx, rLabAy, "7.8", "#2563eb", radiusLabel)}
                                            ${uprightText(rLabBx, rLabBy, "7.8", "#2563eb", radiusLabel)}
                                            `
                                            : ""
                                    }
                                    ${
                                        centerAngleLabel
                                            ? uprightText(cx, cy + 14, "8.2", "#1d4ed8", centerAngleLabel)
                                            : ""
                                    }
                                </g>
                            </svg>
                            ${caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #2563eb;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                // 円周角 ∠APB（30°, 45°, 60°）が特別角になる問題用の図
                // 中心角 ∠AOB = 2 * apbDeg に合わせて A, B を配置し、優弧 AB 上に P を配置
                const drawInscribedSpecialAngleSvg = (opts = {}) => {
                    const {
                        apbDeg = 45,
                        pAngleDeg = -110,
                        showCenterLines = false,
                        rText = "",
                        abText = "",
                        caption = ""
                    } = opts;

                    const cx = 120;
                    const cy = 78;
                    const r = 48;

                    const pRad = (pAngleDeg * Math.PI) / 180;
                    const px = cx + r * Math.cos(pRad);
                    const py = cy + r * Math.sin(pRad);

                    // 中心角は 2 * apbDeg（下方向 +90° を基準に ±apbDeg ずつ開く）
                    const halfCentralRad = (apbDeg * Math.PI) / 180;
                    const baseDown = Math.PI / 2;
                    const angA = baseDown + halfCentralRad;
                    const angB = baseDown - halfCentralRad;

                    const ax = cx + r * Math.cos(angA);
                    const ay = cy + r * Math.sin(angA);
                    const bx = cx + r * Math.cos(angB);
                    const by = cy + r * Math.sin(angB);

                    const pLabelX = px + 11 * Math.cos(pRad);
                    const pLabelY = py + 11 * Math.sin(pRad);

                    const midAbX = (ax + bx) / 2;
                    const midAbY = (ay + by) / 2;
                    const toMidAng = Math.atan2(midAbY - py, midAbX - px);
                    const angTextX = px + 17 * Math.cos(toMidAng);
                    const angTextY = py + 17 * Math.sin(toMidAng);

                    const midOax = (cx + ax) / 2;
                    const midOay = (cy + ay) / 2;
                    const outOaAng = angA + Math.PI / 2;
                    const rLabAx = midOax + 11 * Math.cos(outOaAng);
                    const rLabAy = midOay + 11 * Math.sin(outOaAng);

                    const midObx = (cx + bx) / 2;
                    const midOby = (cy + by) / 2;
                    const outObAng = angB - Math.PI / 2;
                    const rLabBx = midObx + 11 * Math.cos(outObAng);
                    const rLabBy = midOby + 11 * Math.sin(outObAng);

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a;">
                            <svg viewBox="0 0 240 162" width="240" height="162" style="width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                                <g transform="rotate(${rotDeg} ${cx} ${cy})">
                                    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.65"/>

                                    <polyline
                                        points="${ax.toFixed(1)},${ay.toFixed(1)} ${px.toFixed(1)},${py.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}"
                                        fill="none"
                                        stroke="#0f172a"
                                        stroke-width="1.55"
                                        stroke-linejoin="round"
                                    />
                                    <line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#0f172a" stroke-width="1.85"/>

                                    ${
                                        showCenterLines
                                            ? `
                                            <polygon
                                                points="${cx},${cy} ${ax.toFixed(1)},${ay.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}"
                                                fill="#dbeafe"
                                                fill-opacity="0.65"
                                                stroke="#2563eb"
                                                stroke-width="1.65"
                                                stroke-linejoin="round"
                                            />
                                            ${uprightText(angTextX, angTextY, "7.8", "#dc2626", `${apbDeg}°`)}
                                            ${uprightText(cx, cy + 13, "7.8", "#1d4ed8", `${apbDeg * 2}°`)}
                                            ${rText ? uprightText(rLabAx, rLabAy, "7.5", "#2563eb", rText) : ""}
                                            ${rText ? uprightText(rLabBx, rLabBy, "7.5", "#2563eb", rText) : ""}
                                            ${abText ? uprightText(midAbX, midAbY + 11, "8.0", "#0f172a", abText) : ""}
                                            `
                                            : ""
                                    }

                                    <circle cx="${cx}" cy="${cy}" r="2.5" fill="#0f172a"/>
                                    <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.6" fill="#dc2626"/>
                                    <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="2.4" fill="#0f172a"/>
                                    <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="2.4" fill="#0f172a"/>

                                    ${uprightText(cx, cy - 11, "9.5", "#0f172a", "O")}
                                    ${uprightText(pLabelX, pLabelY, "9.5", "#dc2626", "P")}
                                    ${uprightText(ax - 11, ay + 5, "9.5", "#0f172a", "A")}
                                    ${uprightText(bx + 11, by + 5, "9.5", "#0f172a", "B")}
                                </g>
                            </svg>
                            ${caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #2563eb;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                // 対称性問題用の図（直径 PQ と弦 CD が M で垂直に交わる正確な配置）
                const drawSymmetryChordSvg = (opts = {}) => {
                    const {
                        halfLen = 5,
                        showHalfLabels = false,
                        caption = ""
                    } = opts;

                    const cx = 120;
                    const cy = 78;
                    const r = 48;
                    const chordY = 92;
                    const dyOffset = chordY - cy; // 14
                    const dx = Math.sqrt(r * r - dyOffset * dyOffset);
                    const lx = cx - dx;
                    const rx = cx + dx;

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a;">
                            <svg viewBox="0 0 240 160" width="240" height="160" style="width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                                <g transform="rotate(${rotDeg} ${cx} ${cy})">
                                    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.65"/>

                                    <!-- 直径 PQ -->
                                    <line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="#0f172a" stroke-width="1.65"/>
                                    <!-- 弦 CD -->
                                    <line x1="${lx.toFixed(1)}" y1="${chordY}" x2="${rx.toFixed(1)}" y2="${chordY}" stroke="${showHalfLabels ? "#dc2626" : "#0f172a"}" stroke-width="${showHalfLabels ? "2.2" : "1.8"}"/>
                                    <!-- 交点 M の直角記号 -->
                                    <polyline points="${cx},${(chordY - 5.5).toFixed(1)} ${(cx + 5.5).toFixed(1)},${(chordY - 5.5).toFixed(1)} ${(cx + 5.5).toFixed(1)},${chordY}" fill="none" stroke="${showHalfLabels ? "#dc2626" : "#0f172a"}" stroke-width="1.1"/>

                                    <circle cx="${cx}" cy="${cy}" r="2.6" fill="#0f172a"/>
                                    <circle cx="${lx.toFixed(1)}" cy="${chordY}" r="2.4" fill="#0f172a"/>
                                    <circle cx="${rx.toFixed(1)}" cy="${chordY}" r="2.4" fill="#0f172a"/>
                                    <circle cx="${cx}" cy="${chordY}" r="2.5" fill="#dc2626"/>

                                    ${uprightText(cx, cy - r - 9, "9.5", "#0f172a", "P")}
                                    ${uprightText(cx, cy + r + 10, "9.5", "#0f172a", "Q")}
                                    ${uprightText(cx + 10, cy - 5, "9.5", "#0f172a", "O")}
                                    ${uprightText(lx - 10, chordY, "9.5", "#0f172a", "C")}
                                    ${uprightText(rx + 10, chordY, "9.5", "#0f172a", "D")}
                                    ${uprightText(cx + 10, chordY + 11, "9.5", "#dc2626", "M")}

                                    ${
                                        showHalfLabels
                                            ? `
                                            ${uprightText((cx + lx) / 2, chordY - 10, "8.0", "#2563eb", `${halfLen} cm`)}
                                            ${uprightText((cx + rx) / 2, chordY - 10, "8.0", "#2563eb", `${halfLen} cm`)}
                                            `
                                            : ""
                                    }
                                </g>
                            </svg>
                            ${caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #2563eb;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                const pattern = Math.floor(Math.random() * 6);

                // パターン0：中心角 60° と正三角形を利用して弦 AB の長さを求める
                if (pattern === 0) {
                    const rVal = randInt(3, 15);

                    return {
                        problem: `
                            <div>
                                円 O 上に 2 点 A、B をとる。円の半径は ${rVal} cm で、中心角 ∠AOB ＝ 60° のとき、弦 AB の長さを求めなさい。（図に補助線をかいて考えてみよう）
                            </div>
                            ${drawProblemChordSvg()}
                        `,
                        answer: `<strong>${rVal} cm</strong>`,
                        explanation: `
                            <strong>① 弦の両端と中心 O を結んで二等辺三角形を作る</strong><br>
                            OA と OB を結ぶと、OA ＝ OB ＝ ${rVal} cm の二等辺三角形 OAB ができる。<br><br>
                            <strong>② 中心角 60° から正三角形であることを確かめる</strong><br>
                            ∠AOB ＝ 60° なので、∠OAB ＝ ∠OBA ＝ (180° ー 60°) ÷ 2 ＝ 60° となり、△OAB は正三角形になる。<br>
                            よって弦 AB の長さは <strong>${rVal} cm</strong> である。
                            ${drawExplanationChordSvg({
                                halfAngleRad: Math.PI / 6,
                                radiusLabel: `${rVal} cm`,
                                chordLabel: `AB ＝ ${rVal} cm`,
                                centerAngleLabel: "60°",
                                highlightChord: true,
                                caption: `OA ＝ OB ＝ ${rVal} cm かつ ∠AOB ＝ 60° ⇒ 正三角形 OAB より AB ＝ ${rVal} cm`
                            })}
                        `,
                        selfCheck: [
                            `図に OA、OB をかき入れて、OA ＝ OB ＝ ${rVal} cm の二等辺三角形を作れたか？`,
                            `中心角が 60° なので正三角形になり、AB ＝ ${rVal} cm になることを確かめよう。`
                        ]
                    };
                }

                // パターン1：半径と AB の長さ条件を与えて三平方の定理から ∠AOB を求める
                if (pattern === 1) {
                    const rVal = randInt(2, 12);
                    const rSq = rVal * rVal;
                    const abSq = rSq * 2;
                    const abText = `${rVal}√2`;

                    return {
                        problem: `
                            <div>
                                半径 ${rVal} cm の円 O において、弦 AB の長さが ${abText} cm のとき、中心角 ∠AOB の大きさを求めなさい。
                            </div>
                            ${drawProblemChordSvg()}
                        `,
                        answer: `<strong>90°</strong>`,
                        explanation: `
                            <strong>① 弦の両端と中心 O を結んで △OAB を作る</strong><br>
                            OA と OB を結ぶと、OA ＝ ${rVal} cm、OB ＝ ${rVal} cm、AB ＝ ${abText} cm の三角形 OAB ができる。<br><br>
                            <strong>② 三平方の定理の逆から ∠AOB を求める</strong><br>
                            3 辺の 2 乗を比べると、<br>
                            OA<sup>2</sup> ＋ OB<sup>2</sup> ＝ ${rVal}<sup>2</sup> ＋ ${rVal}<sup>2</sup> ＝ ${rSq} ＋ ${rSq} ＝ ${abSq}<br>
                            AB<sup>2</sup> ＝ (${abText})<sup>2</sup> ＝ ${abSq}<br>
                            よって <strong>OA<sup>2</sup> ＋ OB<sup>2</sup> ＝ AB<sup>2</sup></strong> が成り立つので、三平方の定理の逆より ∠AOB ＝ <strong>90°</strong> である。
                            ${drawExplanationChordSvg({
                                halfAngleRad: Math.PI / 4,
                                radiusLabel: `${rVal} cm`,
                                chordLabel: `${abText} cm`,
                                centerAngleLabel: "90°",
                                highlightChord: true,
                                caption: `OA² + OB² = AB² より △OAB は直角二等辺三角形 ⇒ ∠AOB ＝ 90°`
                            })}
                        `,
                        selfCheck: [
                            `OA ＝ OB ＝ ${rVal} cm と AB ＝ ${abText} cm で OA² ＋ OB² ＝ AB² を確かめられたか？`,
                            `三平方の定理の逆から ∠AOB ＝ 90° と導けたか確認しよう。`
                        ]
                    };
                }

                // パターン2：AB の長さと O から AB に引いた OH の長さを与えて半径を求める
                if (pattern === 2) {
                    const baseTriples = [
                        [3, 4, 5],
                        [4, 3, 5],
                        [5, 12, 13],
                        [12, 5, 13],
                        [8, 15, 17],
                        [15, 8, 17]
                    ];
                    const base = baseTriples[Math.floor(Math.random() * baseTriples.length)];
                    const scale = base[2] <= 5 ? randInt(1, 3) : 1;
                    const ah = base[0] * scale;
                    const oh = base[1] * scale;
                    const rVal = base[2] * scale;
                    const abVal = ah * 2;
                    const rSq = ah * ah + oh * oh;
                    const halfAngRad = Math.atan2(ah, oh);

                    return {
                        problem: `
                            <div>
                                円 O において、弦 AB の長さが ${abVal} cm で、中心 O から弦 AB に引いた垂線 OH の長さが ${oh} cm のとき、この円の半径を求めなさい。
                            </div>
                            ${drawProblemChordSvg()}
                        `,
                        answer: `<strong>${rVal} cm</strong>`,
                        explanation: `
                            <strong>① 垂線 OH の性質から AH の長さを求める</strong><br>
                            円の中心 O から弦 AB に垂線 OH を引くと、点 H は弦 AB の中点になるため、<br>
                            AH ＝ AB ÷ 2 ＝ ${abVal} ÷ 2 ＝ ${ah} cm である。<br><br>
                            <strong>② 直角三角形 OAH で三平方の定理を使う</strong><br>
                            ∠OHA ＝ 90° の直角三角形 OAH において、<br>
                            OA<sup>2</sup> ＝ AH<sup>2</sup> ＋ OH<sup>2</sup> ＝ ${ah}<sup>2</sup> ＋ ${oh}<sup>2</sup> ＝ ${ah * ah} ＋ ${oh * oh} ＝ ${rSq}<br>
                            OA ＞ 0 なので、半径 OA ＝ √${rSq} ＝ <strong>${rVal} cm</strong> である。
                            ${drawExplanationChordSvg({
                                halfAngleRad: halfAngRad,
                                radiusLabel: `${rVal} cm`,
                                showPerp: true,
                                ohLabel: `${oh} cm`,
                                ahLabel: `${ah} cm`,
                                caption: `AH ＝ ${ah} cm、OH ＝ ${oh} cm ⇒ 三平方の定理より半径 OA ＝ ${rVal} cm`
                            })}
                        `,
                        selfCheck: [
                            `中心 O から弦 AB に引いた垂線 OH が弦を二等分する（AH ＝ ${ah} cm）ことを使えたか？`,
                            `直角三角形 OAH で OA² ＝ AH² ＋ OH² を正しく計算できたか確かめよう。`
                        ]
                    };
                }

                // パターン3：半径と O から AB に引いた OH の長さを与えて三平方の定理で AH（または BH）を求めてから AB を求める
                if (pattern === 3) {
                    const baseTriples = [
                        [3, 4, 5],
                        [4, 3, 5],
                        [5, 12, 13],
                        [12, 5, 13],
                        [8, 15, 17],
                        [15, 8, 17]
                    ];
                    const base = baseTriples[Math.floor(Math.random() * baseTriples.length)];
                    const scale = base[2] <= 5 ? randInt(1, 3) : 1;
                    const ah = base[0] * scale;
                    const oh = base[1] * scale;
                    const rVal = base[2] * scale;
                    const abVal = ah * 2;
                    const ahSq = rVal * rVal - oh * oh;
                    const halfAngRad = Math.atan2(ah, oh);

                    return {
                        problem: `
                            <div>
                                半径 ${rVal} cm の円 O において、中心 O から弦 AB に引いた垂線 OH の長さが ${oh} cm のとき、弦 AB の長さを求めなさい。
                            </div>
                            ${drawProblemChordSvg()}
                        `,
                        answer: `<strong>${abVal} cm</strong>`,
                        explanation: `
                            <strong>① 直角三角形 OAH で三平方の定理を使って AH を求める</strong><br>
                            弦の端 A と中心 O を結ぶと半径 OA ＝ ${rVal} cm。∠OHA ＝ 90° の直角三角形 OAH において、<br>
                            AH<sup>2</sup> ＝ OA<sup>2</sup> ー OH<sup>2</sup> ＝ ${rVal}<sup>2</sup> ー ${oh}<sup>2</sup> ＝ ${rVal * rVal} ー ${oh * oh} ＝ ${ahSq}<br>
                            AH ＞ 0 なので、AH ＝ √${ahSq} ＝ ${ah} cm である。<br><br>
                            <strong>② 垂線 OH が弦 AB を二等分することから AB を求める</strong><br>
                            AH ＝ BH ＝ ${ah} cm なので、AB ＝ ${ah} × 2 ＝ <strong>${abVal} cm</strong> である。
                            ${drawExplanationChordSvg({
                                halfAngleRad: halfAngRad,
                                radiusLabel: `${rVal} cm`,
                                showPerp: true,
                                ohLabel: `${oh} cm`,
                                ahLabel: `${ah} cm`,
                                highlightChord: true,
                                caption: `AH ＝ ${ah} cm より AB ＝ 2 × ${ah} ＝ ${abVal} cm`
                            })}
                        `,
                        selfCheck: [
                            `三平方の定理で AH（または BH）＝ ${ah} cm を求められたか？`,
                            `最後に 2 倍して弦 AB の長さ（${abVal} cm）にすることを忘れていないか確認しよう。`
                        ]
                    };
                }

                // パターン4：特別角の ∠APB（30°, 45°, 60°）となる円周上の点 P をランダム位置にとり、AB の長さを使って半径を求める
                if (pattern === 4) {
                    const apbOptions = [30, 45, 60];
                    const apbDeg = apbOptions[Math.floor(Math.random() * apbOptions.length)];
                    const aobDeg = apbDeg * 2;
                    const rVal = randInt(3, 12);
                    const pAngleDeg = randInt(-150, -30);

                    let abText = "";
                    let ratioDesc = "";
                    if (apbDeg === 30) {
                        abText = `${rVal}`;
                        ratioDesc = `中心角 ∠AOB ＝ 60° となるため、OA ＝ OB ＝ r の △OAB は正三角形になる。よって半径 r ＝ AB ＝ <strong>${rVal} cm</strong>`;
                    } else if (apbDeg === 45) {
                        abText = `${rVal}√2`;
                        ratioDesc = `中心角 ∠AOB ＝ 90° となるため、OA ＝ OB ＝ r の △OAB は直角二等辺三角形（1 : 1 : √2）になる。よって r√2 ＝ ${rVal}√2 より半径 r ＝ <strong>${rVal} cm</strong>`;
                    } else {
                        abText = `${rVal}√3`;
                        ratioDesc = `中心角 ∠AOB ＝ 120° となるため、OA ＝ OB ＝ r の △OAB は頂角 120°・底角 30° の二等辺三角形（1 : 1 : √3）になる。よって r√3 ＝ ${rVal}√3 より半径 r ＝ <strong>${rVal} cm</strong>`;
                    }

                    return {
                        problem: `
                            <div>
                                円 O の周上に 3 点 A、B、P があり、∠APB ＝ ${apbDeg}°、弦 AB の長さが ${abText} cm である。このとき、円 O の半径を求めなさい。
                            </div>
                            ${drawInscribedSpecialAngleSvg({
                                apbDeg: apbDeg,
                                pAngleDeg: pAngleDeg,
                                showCenterLines: false
                            })}
                        `,
                        answer: `<strong>${rVal} cm</strong>`,
                        explanation: `
                            <strong>① 円周角の定理から中心角 ∠AOB を求める</strong><br>
                            弦 AB の両端と中心 O を結ぶと、弧 AB に対する円周角 ∠APB ＝ ${apbDeg}° より、<br>
                            中心角 ∠AOB ＝ ${apbDeg}° × 2 ＝ ${aobDeg}° である。<br><br>
                            <strong>② 二等辺三角形 OAB の辺の比から半径を求める</strong><br>
                            ${ratioDesc} である。
                            ${drawInscribedSpecialAngleSvg({
                                apbDeg: apbDeg,
                                pAngleDeg: pAngleDeg,
                                showCenterLines: true,
                                rText: `${rVal} cm`,
                                abText: `AB ＝ ${abText} cm`,
                                caption: `円周角 ${apbDeg}° ⇒ 中心角 ∠AOB ＝ ${aobDeg}° より半径は ${rVal} cm`
                            })}
                        `,
                        selfCheck: [
                            `円周角 ∠APB ＝ ${apbDeg}° を 2 倍して中心角 ∠AOB ＝ ${aobDeg}° にできたか？`,
                            `△OAB の辺の比（60°なら 1:1:1、90°なら 1:1:√2、120°なら 1:1:√3）から半径 ${rVal} cm を導けたか確かめよう。`
                        ]
                    };
                }

                // パターン5：弦と直径が垂直に交わるときの対称性を用いた問題
                const halfVal = randInt(2, 14);
                const fullVal = halfVal * 2;

                return {
                    problem: `
                        <div>
                            円 O の直径 PQ と弦 CD が垂直に交わり、その交点を M とする。CM ＝ ${halfVal} cm のとき、弦 CD の長さを求めなさい。
                        </div>
                        ${drawSymmetryChordSvg({
                            halfLen: halfVal,
                            showHalfLabels: false
                        })}
                    `,
                    answer: `<strong>${fullVal} cm</strong>`,
                    explanation: `
                        <strong>① 直径と垂直に交わる弦の対称性に注目する</strong><br>
                        弦 CD は直径 PQ と垂直に交わっているので、直径 PQ を対称の軸とする線対称（対称性）を考えると、点 C と点 D は対称な位置にある。<br><br>
                        <strong>② 等しい長さから弦 CD の長さを求める</strong><br>
                        対称性より CM ＝ DM ＝ ${halfVal} cm となる。<br>
                        よって、CD ＝ CM ＋ DM ＝ ${halfVal} ＋ ${halfVal} ＝ <strong>${fullVal} cm</strong> である。
                        ${drawSymmetryChordSvg({
                            halfLen: halfVal,
                            showHalfLabels: true,
                            caption: `直径 PQ に関する対称性より CM ＝ DM ＝ ${halfVal} cm ⇒ CD ＝ ${fullVal} cm`
                        })}
                    `,
                    selfCheck: [
                        `弦と直径が垂直に交わるときは、対称性を使って CM ＝ DM になることに気づけたか？`,
                        `${halfVal} cm を 2 倍して弦 CD の長さ ${fullVal} cm を正しく求められたか確認しよう。`
                    ]
                };
            }
        },
        "共通弦": {
            category: "円",
            level: "公立",
            formula: `
                <div style="line-height: 1.65;">
                    <strong>共通弦の性質と解き方：</strong><br>
                    ・<strong>基本の補助線：</strong>2 つの円が交わるときは、<strong>2 つの交点 A、B を結んで共通弦 AB をひく</strong>。さらに<strong>各円の中心 O<sub>1</sub>、O<sub>2</sub> と弦の端 A、B を結ぶ</strong>と、<strong>二等辺三角形</strong>（O<sub>1</sub>A ＝ O<sub>1</sub>B、O<sub>2</sub>A ＝ O<sub>2</sub>B）や<strong>内接四角形</strong>が利用できる。<br>
                    ・<strong>中心線と共通弦の関係：</strong>2 つの円の中心を結ぶ線分 O<sub>1</sub>O<sub>2</sub> は、共通弦 AB の<strong>垂直二等分線</strong>になる（<strong>O<sub>1</sub>O<sub>2</sub> ⊥ AB</strong>、<strong>AM ＝ MB</strong>）。直角三角形 O<sub>1</sub>MA・O<sub>2</sub>MA で<strong>三平方の定理</strong>が使える。<br>
                    ・<strong>内接四角形の活用：</strong>2 つの円が交わるとき、共通弦 AB をはさんでそれぞれの円に内接する四角形ができる。<strong>向かい合う内角の和は 180°</strong>・<strong>外角は隣り合わない内角（内対角）に等しい</strong>性質を使って、一方の円からもう一方の円へ角度を移して求める。
                </div>

                <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        2 円の交点 A、B を結ぶ共通弦 AB と中心 O<sub>1</sub>、O<sub>2</sub>
                    </div>
                    <svg viewBox="0 0 260 162" width="260" height="162" style="width: 100%; max-width: 280px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                        <!-- 円 O1（中心 (96, 81), 半径 r1=52）と円 O2（中心 (164, 81), 半径 r2=52） -->
                        <circle cx="96" cy="81" r="52" fill="#eff6ff" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.65"/>
                        <circle cx="164" cy="81" r="52" fill="#f0fdf4" fill-opacity="0.55" stroke="#059669" stroke-width="1.65"/>

                        <!-- 中心線 O1O2（水平線 y=81） -->
                        <line x1="96" y1="81" x2="164" y2="81" stroke="#64748b" stroke-width="1.25" stroke-dasharray="3,2"/>

                        <!-- 二等辺三角形 O1AB と O2AB：A(130, 41.7), B(130, 120.3), 交点 M(130, 81) -->
                        <polygon points="96,81 130,41.7 130,120.3" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.5"/>
                        <polygon points="164,81 130,41.7 130,120.3" fill="#dcfce7" fill-opacity="0.55" stroke="#059669" stroke-width="1.5"/>

                        <!-- 共通弦 AB を赤系で強調 -->
                        <line x1="130" y1="41.7" x2="130" y2="120.3" stroke="#dc2626" stroke-width="2.2"/>

                        <!-- 交点 M の直角記号 -->
                        <polyline points="124,81 124,75 130,75" fill="none" stroke="#dc2626" stroke-width="1.15"/>

                        <!-- 点 O1, O2, A, B, M -->
                        <circle cx="96" cy="81" r="2.7" fill="#2563eb"/>
                        <circle cx="164" cy="81" r="2.7" fill="#059669"/>
                        <circle cx="130" cy="41.7" r="2.7" fill="#dc2626"/>
                        <circle cx="130" cy="120.3" r="2.7" fill="#dc2626"/>
                        <circle cx="130" cy="81" r="2.2" fill="#dc2626"/>

                        <!-- ラベル -->
                        <text x="84" y="81" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.4px;">O₁</text>
                        <text x="176" y="81" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.4px;">O₂</text>
                        <text x="130" y="30" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.4px;">A</text>
                        <text x="130" y="132" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.4px;">B</text>
                        <text x="139" y="90" font-size="8.8" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.4px;">M</text>
                        <text x="142" y="61" font-size="8.2" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.4px;">共通弦</text>
                    </svg>
                    <div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #2563eb;">
                        O₁A ＝ O₁B、O₂A ＝ O₂B の二等辺三角形と、O₁O₂ ⊥ AB（AM ＝ MB）を活用
                    </div>
                </div>
            `,
            selfCheck: [
                "2 つの円が交わるとき、交点 A、B を結んで共通弦 AB をひけているか？",
                "中心線 O₁O₂ が共通弦 AB の垂直二等分線になる（O₁O₂ ⊥ AB、AM ＝ MB）ことを使えるか？",
                "一方の円の内接四角形の性質から求めた角を使って、もう一方の円の角度へつなげられているか？"
            ],
            generateRandom: function () {
                const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
                const rotDeg = randInt(-18, 18);

                const uprightText = (x, y, fontSize, fill, text) => {
                    const xf = Number(x).toFixed(1);
                    const yf = Number(y).toFixed(1);
                    return `<text x="${xf}" y="${yf}" font-size="${fontSize}" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${fill}" transform="rotate(${-rotDeg} ${xf} ${yf})" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px; stroke-linejoin: round;">${text}</text>`;
                };

                // 2つの円と共通弦 AB のSVG描画ヘルパー（パターン0・1用）
                const drawTwoCirclesChordSvg = (opts = {}) => {
                    const {
                        showCenters = true,
                        showCommonChord = true,
                        showCenterLine = false,
                        showPerpMark = false,
                        showInnerTriangles = false,
                        angle1Label = "",
                        amLabel = "",
                        o1mLabel = "",
                        r1Label = "",
                        caption = ""
                    } = opts;

                    const c1x = 96;
                    const c1y = 80;
                    const c2x = 164;
                    const c2y = 80;
                    const r = 50;
                    const halfDist = (c2x - c1x) / 2;
                    const mx = (c1x + c2x) / 2;
                    const my = c1y;
                    const chordHalfPx = Math.sqrt(r * r - halfDist * halfDist);
                    const ay = my - chordHalfPx;
                    const by = my + chordHalfPx;

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a;">
                            <svg viewBox="0 0 260 160" width="260" height="160" style="width: 100%; max-width: 280px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                                <g transform="rotate(${rotDeg} ${mx} ${my})">
                                    <circle cx="${c1x}" cy="${c1y}" r="${r}" fill="#eff6ff" fill-opacity="0.5" stroke="#2563eb" stroke-width="1.65"/>
                                    <circle cx="${c2x}" cy="${c2y}" r="${r}" fill="#f0fdf4" fill-opacity="0.5" stroke="#059669" stroke-width="1.65"/>

                                    ${
                                        showCenterLine
                                            ? `<line x1="${c1x}" y1="${c1y}" x2="${c2x}" y2="${c2y}" stroke="#64748b" stroke-width="1.35" stroke-dasharray="3,2"/>`
                                            : ""
                                    }

                                    ${
                                        showInnerTriangles
                                            ? `
                                            <polygon points="${c1x},${c1y} ${mx},${ay.toFixed(1)} ${mx},${by.toFixed(1)}" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.5"/>
                                            <polygon points="${c2x},${c2y} ${mx},${ay.toFixed(1)} ${mx},${by.toFixed(1)}" fill="#dcfce7" fill-opacity="0.55" stroke="#059669" stroke-width="1.5"/>
                                            `
                                            : ""
                                    }

                                    ${
                                        showCommonChord
                                            ? `<line x1="${mx}" y1="${ay.toFixed(1)}" x2="${mx}" y2="${by.toFixed(1)}" stroke="#dc2626" stroke-width="2.1"/>`
                                            : ""
                                    }

                                    ${
                                        showPerpMark
                                            ? `<polyline points="${mx - 5.5},${my} ${mx - 5.5},${my - 5.5} ${mx},${my - 5.5}" fill="none" stroke="#dc2626" stroke-width="1.15"/>`
                                            : ""
                                    }

                                    ${
                                        showCenters
                                            ? `
                                            <circle cx="${c1x}" cy="${c1y}" r="2.6" fill="#2563eb"/>
                                            <circle cx="${c2x}" cy="${c2y}" r="2.6" fill="#059669"/>
                                            ${uprightText(c1x - 11, c1y, "9.2", "#2563eb", "O₁")}
                                            ${uprightText(c2x + 11, c2y, "9.2", "#059669", "O₂")}
                                            `
                                            : ""
                                    }

                                    <circle cx="${mx}" cy="${ay.toFixed(1)}" r="2.6" fill="#dc2626"/>
                                    <circle cx="${mx}" cy="${by.toFixed(1)}" r="2.6" fill="#dc2626"/>
                                    ${
                                        showCenterLine || showPerpMark
                                            ? `<circle cx="${mx}" cy="${my}" r="2.2" fill="#dc2626"/>`
                                            : ""
                                    }

                                    ${uprightText(mx, ay - 10, "9.8", "#dc2626", "A")}
                                    ${uprightText(mx, by + 10, "9.8", "#dc2626", "B")}

                                    ${
                                        (showCenterLine || showPerpMark)
                                            ? uprightText(mx + 8, my + 9, "8.2", "#dc2626", "M")
                                            : ""
                                    }
                                    ${angle1Label ? uprightText(c1x + 15, c1y, "8.0", "#1d4ed8", angle1Label) : ""}
                                    ${amLabel ? uprightText(mx - 14, (ay + my) / 2, "7.8", "#dc2626", amLabel) : ""}
                                    ${o1mLabel ? uprightText((c1x + mx) / 2, my - 10, "7.8", "#2563eb", o1mLabel) : ""}
                                    ${r1Label ? uprightText((c1x + mx) / 2 - 4, (c1y + ay) / 2 - 7, "7.8", "#2563eb", r1Label) : ""}
                                </g>
                            </svg>
                            ${caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #2563eb;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                // パターン2専用：左の円の内接四角形 APQB と、直線 PAR・QBS が右の円と交わる点 R・S を描くSVG
                const drawTwoCirclesCyclicTransferSvg = (opts = {}) => {
                    const {
                        pDeg = 82,
                        qbaDeg = 98,
                        absDeg = 82,
                        rDeg = 98,
                        showCommonChord = true,
                        showSolution = false,
                        caption = ""
                    } = opts;

                    const c1x = 96;
                    const c1y = 82;
                    const c2x = 164;
                    const c2y = 82;
                    const r = 50;
                    const halfDist = (c2x - c1x) / 2;
                    const mx = (c1x + c2x) / 2;
                    const my = c1y;
                    const chordHalfPx = Math.sqrt(r * r - halfDist * halfDist);
                    const ax = mx;
                    const ay = my - chordHalfPx;
                    const bx = mx;
                    const by = my + chordHalfPx;

                    const toRad = (deg) => (deg * Math.PI) / 180;
                    const px = c1x + r * Math.cos(toRad(-145));
                    const py = c1y + r * Math.sin(toRad(-145));
                    const qx = c1x + r * Math.cos(toRad(142));
                    const qy = c1y + r * Math.sin(toRad(142));

                    const calcSecondCircleIntersection = (x0, y0, x1, y1, cx, cy, rad) => {
                        const dx = x1 - x0;
                        const dy = y1 - y0;
                        const fx = x0 - cx;
                        const fy = y0 - cy;
                        const a = dx * dx + dy * dy;
                        const b = 2 * (fx * dx + fy * dy);
                        const c = fx * fx + fy * fy - rad * rad;
                        const disc = Math.max(0, b * b - 4 * a * c);
                        const sqrtD = Math.sqrt(disc);
                        const t1 = (-b - sqrtD) / (2 * a);
                        const t2 = (-b + sqrtD) / (2 * a);
                        const t = Math.abs(t1 - 1) > Math.abs(t2 - 1) ? t1 : t2;
                        return { x: x0 + t * dx, y: y0 + t * dy };
                    };

                    const ptR = calcSecondCircleIntersection(px, py, ax, ay, c2x, c2y, r);
                    const ptS = calcSecondCircleIntersection(qx, qy, bx, by, c2x, c2y, r);

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a;">
                            <svg viewBox="0 0 260 164" width="260" height="164" style="width: 100%; max-width: 280px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                                <g transform="rotate(${rotDeg} ${mx} ${my})">
                                    <!-- 2つの円 -->
                                    <circle cx="${c1x}" cy="${c1y}" r="${r}" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.65"/>
                                    <circle cx="${c2x}" cy="${c2y}" r="${r}" fill="#f0fdf4" fill-opacity="0.45" stroke="#059669" stroke-width="1.65"/>

                                    <!-- 左の円の内接四角形 APQB（解説時は塗り強調） -->
                                    <polygon
                                        points="${ax.toFixed(1)},${ay.toFixed(1)} ${px.toFixed(1)},${py.toFixed(1)} ${qx.toFixed(1)},${qy.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}"
                                        fill="${showSolution ? "#dbeafe" : "none"}"
                                        fill-opacity="0.65"
                                        stroke="#2563eb"
                                        stroke-width="1.45"
                                        stroke-linejoin="round"
                                    />

                                    <!-- 直線 PAR と直線 QBS -->
                                    <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${ptR.x.toFixed(1)}" y2="${ptR.y.toFixed(1)}" stroke="#0f172a" stroke-width="1.45"/>
                                    <line x1="${qx.toFixed(1)}" y1="${qy.toFixed(1)}" x2="${ptS.x.toFixed(1)}" y2="${ptS.y.toFixed(1)}" stroke="#0f172a" stroke-width="1.45"/>
                                    <!-- 弦 RS -->
                                    <line x1="${ptR.x.toFixed(1)}" y1="${ptR.y.toFixed(1)}" x2="${ptS.x.toFixed(1)}" y2="${ptS.y.toFixed(1)}" stroke="#059669" stroke-width="1.5"/>

                                    ${
                                        showCommonChord
                                            ? `<line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#dc2626" stroke-width="2.1"/>`
                                            : ""
                                    }

                                    <!-- 頂点 -->
                                    <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="2.6" fill="#dc2626"/>
                                    <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="2.6" fill="#dc2626"/>
                                    <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.5" fill="#2563eb"/>
                                    <circle cx="${qx.toFixed(1)}" cy="${qy.toFixed(1)}" r="2.5" fill="#2563eb"/>
                                    <circle cx="${ptR.x.toFixed(1)}" cy="${ptR.y.toFixed(1)}" r="2.5" fill="#059669"/>
                                    <circle cx="${ptS.x.toFixed(1)}" cy="${ptS.y.toFixed(1)}" r="2.5" fill="#059669"/>

                                    <!-- 頂点ラベル -->
                                    ${uprightText(ax, ay - 10, "9.5", "#dc2626", "A")}
                                    ${uprightText(bx, by + 10, "9.5", "#dc2626", "B")}
                                    ${uprightText(px - 10, py - 5, "9.2", "#2563eb", "P")}
                                    ${uprightText(qx - 10, qy + 5, "9.2", "#2563eb", "Q")}
                                    ${uprightText(ptR.x + 10, ptR.y - 4, "9.2", "#059669", "R")}
                                    ${uprightText(ptS.x + 10, ptS.y + 5, "9.2", "#059669", "S")}

                                    ${
                                        showSolution
                                            ? `
                                            ${uprightText(px + 12, py + 7, "7.8", "#1d4ed8", `${pDeg}°`)}
                                            ${uprightText(bx - 12, by - 12, "7.6", "#1d4ed8", `${qbaDeg}°`)}
                                            ${uprightText(bx + 12, by - 12, "7.6", "#dc2626", `${absDeg}°`)}
                                            ${uprightText(ptR.x - 13, ptR.y + 9, "7.8", "#047857", `${rDeg}°`)}
                                            `
                                            : ""
                                    }
                                </g>
                            </svg>
                            ${caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #2563eb;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                const pattern = Math.floor(Math.random() * 3);

                // パターン0：2円の中心と共通弦 AB が作る二等辺三角形の底角を求める
                if (pattern === 0) {
                    const cases = [
                        { centerAng: 80, baseAng: 50 },
                        { centerAng: 100, baseAng: 40 },
                        { centerAng: 120, baseAng: 30 }
                    ];
                    const c = cases[Math.floor(Math.random() * cases.length)];

                    return {
                        problem: `
                            <div>
                                中心が O<sub>1</sub>、O<sub>2</sub> の 2 つの円が 2 点 A、B で交わっている。共通弦 AB をひいたとき、△O<sub>1</sub>AB において ∠AO<sub>1</sub>B ＝ ${c.centerAng}° となった。∠O<sub>1</sub>AB の大きさを求めなさい。
                            </div>
                            ${drawTwoCirclesChordSvg({
                                showCenters: true,
                                showCommonChord: false,
                                showCenterLine: false,
                                showInnerTriangles: false
                            })}
                        `,
                        answer: `<strong>${c.baseAng}°</strong>`,
                        explanation: `
                            <strong>① O<sub>1</sub>A ＝ O<sub>1</sub>B の二等辺三角形に注目する</strong><br>
                            O<sub>1</sub>A と O<sub>1</sub>B はともに円 O<sub>1</sub> の半径なので、O<sub>1</sub>A ＝ O<sub>1</sub>B となり △O<sub>1</sub>AB は二等辺三角形である。<br><br>
                            <strong>② 二等辺三角形の性質から ∠O<sub>1</sub>AB を求める</strong><br>
                            二等辺三角形の 2 つの底角は等しいので ∠O<sub>1</sub>AB ＝ ∠O<sub>1</sub>BA。<br>
                            三角形の内角の和は 180° なので、<br>
                            ∠O<sub>1</sub>AB ＝ (180° ー ${c.centerAng}°) ÷ 2 ＝ <strong>${c.baseAng}°</strong> である。
                            ${drawTwoCirclesChordSvg({
                                showCenters: true,
                                showCommonChord: true,
                                showCenterLine: false,
                                showInnerTriangles: true,
                                angle1Label: `${c.centerAng}°`,
                                caption: `△O₁AB は O₁A ＝ O₁B の二等辺三角形 ⇒ ∠O₁AB ＝ (180° − ${c.centerAng}°) ÷ 2 ＝ ${c.baseAng}°`
                            })}
                        `,
                        selfCheck: [
                            `2 つの円の交点 A、B を結んで共通弦 AB をひき、二等辺三角形 O₁AB を見つけられたか？`,
                            `180° から中心角 ${c.centerAng}° をひいて 2 でわる計算を正しく行えたか確かめよう。`
                        ]
                    };
                }

                // パターン1：2円の中心線 O1O2 が共通弦 AB を垂直二等分する性質と三平方の定理から半径を求める
                if (pattern === 1) {
                    const triples = [
                        { am: 3, o1m: 4, r1: 5 },
                        { am: 4, o1m: 3, r1: 5 },
                        { am: 6, o1m: 8, r1: 10 },
                        { am: 8, o1m: 6, r1: 10 }
                    ];
                    const t = triples[Math.floor(Math.random() * triples.length)];
                    const abVal = t.am * 2;
                    const r1Sq = t.am * t.am + t.o1m * t.o1m;

                    return {
                        problem: `
                            <div>
                                中心が O<sub>1</sub>、O<sub>2</sub> の 2 つの円が 2 点 A、B で交わり、共通弦 AB の長さが ${abVal} cm である。線分 O<sub>1</sub>O<sub>2</sub> と共通弦 AB の交点を M とすると、O<sub>1</sub>M ＝ ${t.o1m} cm であった。円 O<sub>1</sub> の半径を求めなさい。
                            </div>
                            ${drawTwoCirclesChordSvg({
                                showCenters: true,
                                showCommonChord: false,
                                showCenterLine: false,
                                showPerpMark: false
                            })}
                        `,
                        answer: `<strong>${t.r1} cm</strong>`,
                        explanation: `
                            <strong>① 中心線 O<sub>1</sub>O<sub>2</sub> と共通弦 AB の垂直二等分を利用する</strong><br>
                            2 つの円の中心を結ぶ線分 O<sub>1</sub>O<sub>2</sub> は共通弦 AB の垂直二等分線になるため、O<sub>1</sub>O<sub>2</sub> ⊥ AB かつ AM ＝ MB。<br>
                            AB ＝ ${abVal} cm より AM ＝ ${abVal} ÷ 2 ＝ ${t.am} cm である。<br><br>
                            <strong>② 直角三角形 O<sub>1</sub>MA で三平方の定理を使う</strong><br>
                            ∠O<sub>1</sub>MA ＝ 90° の直角三角形 O<sub>1</sub>MA において、<br>
                            O<sub>1</sub>A<sup>2</sup> ＝ AM<sup>2</sup> ＋ O<sub>1</sub>M<sup>2</sup> ＝ ${t.am}<sup>2</sup> ＋ ${t.o1m}<sup>2</sup> ＝ ${t.am * t.am} ＋ ${t.o1m * t.o1m} ＝ ${r1Sq}<br>
                            O<sub>1</sub>A ＞ 0 なので、円 O<sub>1</sub> の半径 O<sub>1</sub>A ＝ √${r1Sq} ＝ <strong>${t.r1} cm</strong> である。
                            ${drawTwoCirclesChordSvg({
                                showCenters: true,
                                showCommonChord: true,
                                showCenterLine: true,
                                showPerpMark: true,
                                showInnerTriangles: true,
                                amLabel: `${t.am} cm`,
                                o1mLabel: `${t.o1m} cm`,
                                r1Label: `${t.r1} cm`,
                                caption: `AM ＝ ${t.am} cm、O₁M ＝ ${t.o1m} cm ⇒ 三平方の定理より円 O₁ の半径は ${t.r1} cm`
                            })}
                        `,
                        selfCheck: [
                            `2 円の中心線 O₁O₂ が共通弦 AB を垂直二等分し、AM ＝ ${t.am} cm になることを使えたか？`,
                            `直角三角形 O₁MA で三平方の定理から半径 ${t.r1} cm を正しく求められたか確認しよう。`
                        ]
                    };
                }

                // パターン2：わかっている ∠APQ から内接四角形の性質で ∠ABS を求め、∠ABS から ∠ARS を求める
                const pAngles = [68, 72, 76, 82, 85];
                const pVal = pAngles[Math.floor(Math.random() * pAngles.length)];
                const qbaVal = 180 - pVal;
                const absVal = 180 - qbaVal;
                const rVal = 180 - absVal;

                return {
                    problem: `
                        <div>
                            2 つの円が 2 点 A、B で交わり、共通弦 AB をひいている。左の円の周上に 2 点 P、Q をとり、直線 PA、QB と右の円との交点をそれぞれ R、S とする。∠APQ ＝ ${pVal}° のとき、右の円の周上の角 ∠ARS の大きさを求めなさい。
                        </div>
                        ${drawTwoCirclesCyclicTransferSvg({
                            pDeg: pVal,
                            qbaDeg: qbaVal,
                            absDeg: absVal,
                            rDeg: rVal,
                            showCommonChord: false,
                            showSolution: false
                        })}
                    `,
                    answer: `<strong>${rVal}°</strong>`,
                    explanation: `
                        <strong>① 左の円の内接四角形 APQB の性質から ∠ABS を求める</strong><br>
                        四角形 APQB は左の円に内接しているので、向かい合う内角の和は 180° である。<br>
                        ∠APQ ＝ ${pVal}° より、対角の ∠QBA ＝ 180° ー ${pVal}° ＝ ${qbaVal}°。<br>
                        また Q、B、S は一直線上にあるので、右の円の内接四角形 ABSR の 1 つの角 ∠ABS は、<br>
                        ∠ABS ＝ 180° ー ∠QBA ＝ 180° ー ${qbaVal}° ＝ <strong>${absVal}°</strong> である。<br>
                        （※ 円に内接する四角形の外角は隣り合わない内角（内対角）に等しいので、∠ABS ＝ ∠APQ ＝ ${absVal}° と直接求めることもできる。）<br><br>
                        <strong>② 右の円の内接四角形 ABSR の性質から ∠ARS を求める</strong><br>
                        四角形 ABSR は右の円に内接しているので、向かい合う内角の和は 180° となる。<br>
                        ∠ABS ＝ ${absVal}° の対角である ∠ARS は、<br>
                        ∠ARS ＝ 180° ー ∠ABS ＝ 180° ー ${absVal}° ＝ <strong>${rVal}°</strong> である。
                        ${drawTwoCirclesCyclicTransferSvg({
                            pDeg: pVal,
                            qbaDeg: qbaVal,
                            absDeg: absVal,
                            rDeg: rVal,
                            showCommonChord: true,
                            showSolution: true,
                            caption: `∠APQ ＝ ${pVal}° ⇒ ∠ABS ＝ ${absVal}° ⇒ 内接四角形 ABSR より ∠ARS ＝ ${rVal}°`
                        })}
                    `,
                    selfCheck: [
                        `左の円に内接する四角形 APQB の性質から、まず右の円の内接四角形の 1 つの角 ∠ABS ＝ ${absVal}° を求められたか？`,
                        `右の円の内接四角形 ABSR の対角の和（180°）から ∠ARS ＝ 180° ー ${absVal}° ＝ ${rVal}° を求められたか確認しよう。`
                    ]
                };
            }
        },
          "共通接線": {
            category: "円",
            level: "公立",
            formula: `
                <div style="line-height: 1.7;">
                    <strong>接点があれば接点半径をひく。</strong><br>
                    <strong>台形や直角三角形ができる。</strong><br>
                    <strong>円が外接している場合、中心間距離も忘れずに。</strong><br>
                    <strong>とくに円が外接している場合、接点同士の距離は 2√ab で表すことができる。</strong>
                </div>

                <div style="margin-top: 10px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; text-align: center; color: #0f172a; color-scheme: light;">
                    <div style="font-size: 12px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        図1：下側の共通接線 AB と接点半径 O₁A・O₂B（AB ＝ 2√ab）
                    </div>
                    <svg viewBox="0 0 320 198" style="width: 100%; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                        <circle cx="106" cy="78" r="46" fill="#eff6ff" fill-opacity="0.65" stroke="#2563eb" stroke-width="1.9"/>
                        <circle cx="182" cy="78" r="30" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="1.85"/>

                        <!-- 下側の共通接線 AB -->
                        <line x1="74.0" y1="132.0" x2="229.0" y2="98.6" stroke="#0f172a" stroke-width="1.9"/>

                        <!-- 接点半径 O1A(a), O2B(b) -->
                        <line x1="106" y1="78" x2="115.7" y2="123.0" stroke="#2563eb" stroke-width="1.8"/>
                        <line x1="182" y1="78" x2="188.3" y2="107.3" stroke="#d97706" stroke-width="1.8"/>

                        <!-- 中心間線分 O1O2 -->
                        <line x1="106" y1="78" x2="182" y2="78" stroke="#059669" stroke-width="1.85"/>

                        <!-- ∠O1AB = 90° 直角マーク -->
                        <polyline points="114.3,116.6 120.7,115.2 122.0,121.6" fill="none" stroke="#2563eb" stroke-width="1.5"/>
                        <!-- ∠O2BA = 90° 直角マーク -->
                        <polyline points="187.0,101.0 180.6,102.3 182.0,108.7" fill="none" stroke="#d97706" stroke-width="1.5"/>

                        <!-- 点 -->
                        <circle cx="106" cy="78" r="3.2" fill="#2563eb"/>
                        <circle cx="182" cy="78" r="3.2" fill="#d97706"/>
                        <circle cx="152" cy="78" r="3.2" fill="#dc2626"/>
                        <circle cx="115.7" cy="123.0" r="3.0" fill="#0f172a"/>
                        <circle cx="188.3" cy="107.3" r="3.0" fill="#0f172a"/>

                        <!-- ラベル -->
                        <text x="94" y="75" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">O₁</text>
                        <text x="194" y="75" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">O₂</text>
                        <text x="152" y="66" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">T</text>
                        <text x="113" y="136" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                        <text x="192" y="119" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>

                        <!-- 半径 a, b と接点間距離 2√ab ラベル -->
                        <text x="101" y="104" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">a</text>
                        <text x="195" y="92" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">b</text>
                        <text x="156" y="128" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">AB ＝ 2√ab</text>
                    </svg>
                    <div style="margin-top: 5px; font-size: 11px; font-weight: bold; color: #059669;">
                        ∠O₁AB ＝ ∠O₂BA ＝ 90°（台形 ABO₂O₁ と接点間の距離 AB ＝ 2√ab）
                    </div>
                </div>

                <div style="margin-top: 10px; line-height: 1.65;">
                    <strong>【角の和と直角（○○ ＋ ×× ＝ 180° ⇒ ○ ＋ × ＝ 90°）の考え方】</strong><br>
                    ・T を通る共通接線と AB の交点を M とすると、MA ＝ MT ＝ MB より △AMO₁ ≡ △TMO₁（<strong>∠AMO₁ ＝ ∠TMO₁</strong> ＝ ○）、△BMO₂ ≡ △TMO₂（<strong>∠BMO₂ ＝ ∠TMO₂</strong> ＝ ×）となり、<strong>○○ ＋ ×× ＝ 180° ⇒ ○ ＋ × ＝ 90°</strong>、<strong>∠ATB ＝ 90°</strong> が成り立つ。
                </div>

                <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; text-align: center; color: #0f172a; color-scheme: light;">
                    <div style="font-size: 12px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        図2：T を通る共通接線と AB の交点 M（∠ATB ＝ 90°・○・×）
                    </div>
                    <svg viewBox="0 0 320 202" style="width: 100%; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                        <circle cx="106" cy="78" r="46" fill="#eff6ff" fill-opacity="0.65" stroke="#2563eb" stroke-width="1.85"/>
                        <circle cx="182" cy="78" r="30" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="1.8"/>

                        <!-- 下側の共通接線 AB -->
                        <line x1="74.0" y1="132.0" x2="229.0" y2="98.6" stroke="#0f172a" stroke-width="1.85"/>

                        <!-- 接点半径 O1A, O2B と中心間線分 O1O2 -->
                        <line x1="106" y1="78" x2="115.7" y2="123.0" stroke="#2563eb" stroke-width="1.65"/>
                        <line x1="182" y1="78" x2="188.3" y2="107.3" stroke="#d97706" stroke-width="1.65"/>
                        <line x1="106" y1="78" x2="182" y2="78" stroke="#059669" stroke-width="1.75"/>

                        <!-- T(152, 78) を通る共通接線（x = 152）と AB の交点 M(152, 115.15) -->
                        <line x1="152" y1="42" x2="152" y2="132" stroke="#dc2626" stroke-width="1.85" stroke-dasharray="4,2.5"/>

                        <!-- MO1, MO2 の補助線 -->
                        <line x1="152" y1="115.15" x2="106" y2="78" stroke="#2563eb" stroke-width="1.45" stroke-dasharray="3,2"/>
                        <line x1="152" y1="115.15" x2="182" y2="78" stroke="#d97706" stroke-width="1.45" stroke-dasharray="3,2"/>

                        <!-- TA, TB を結んで ∠ATB = 90° を明示 -->
                        <line x1="152" y1="78" x2="115.7" y2="123.0" stroke="#0f172a" stroke-width="1.6"/>
                        <line x1="152" y1="78" x2="188.3" y2="107.3" stroke="#0f172a" stroke-width="1.6"/>

                        <!-- ∠O1AB = 90° と ∠O2BA = 90° 直角マーク -->
                        <polyline points="114.3,116.6 120.7,115.2 122.0,121.6" fill="none" stroke="#2563eb" stroke-width="1.45"/>
                        <polyline points="187.0,101.0 180.6,102.3 182.0,108.7" fill="none" stroke="#d97706" stroke-width="1.45"/>

                        <!-- ∠ATB = 90° 直角マーク -->
                        <polyline points="148.2,82.7 152.9,86.5 156.7,81.8" fill="none" stroke="#0f172a" stroke-width="1.5"/>

                        <!-- ∠AMO1 = ∠TMO1 の等角 ○ マーク -->
                        <circle cx="137.5" cy="112.5" r="2.7" fill="none" stroke="#2563eb" stroke-width="1.5"/>
                        <circle cx="145.5" cy="103.5" r="2.7" fill="none" stroke="#2563eb" stroke-width="1.5"/>

                        <!-- ∠BMO2 = ∠TMO2 の等角 × マーク -->
                        <g stroke="#d97706" stroke-width="1.5" stroke-linecap="round">
                            <line x1="163.5" y1="104.5" x2="167.5" y2="108.5"/>
                            <line x1="167.5" y1="104.5" x2="163.5" y2="108.5"/>
                            <line x1="156.5" y1="98.5" x2="160.5" y2="102.5"/>
                            <line x1="160.5" y1="98.5" x2="156.5" y2="102.5"/>
                        </g>

                        <!-- 点 -->
                        <circle cx="106" cy="78" r="3.1" fill="#2563eb"/>
                        <circle cx="182" cy="78" r="3.1" fill="#d97706"/>
                        <circle cx="152" cy="78" r="3.2" fill="#dc2626"/>
                        <circle cx="115.7" cy="123.0" r="2.9" fill="#0f172a"/>
                        <circle cx="188.3" cy="107.3" r="2.9" fill="#0f172a"/>
                        <circle cx="152" cy="115.15" r="3.2" fill="#dc2626"/>

                        <!-- ラベル -->
                        <text x="94" y="75" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">O₁</text>
                        <text x="194" y="75" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">O₂</text>
                        <text x="160" y="68" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">T</text>
                        <text x="113" y="136" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                        <text x="192" y="119" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                        <text x="154" y="128" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">M</text>
                    </svg>
                    <div style="margin-top: 5px; font-size: 11px; font-weight: bold; color: #059669;">
                        ∠AMO₁ ＝ ∠TMO₁（○）、∠BMO₂ ＝ ∠TMO₂（×）、∠ATB ＝ 90°
                    </div>
                </div>
            `,
            selfCheck: [
                "接点があれば接点半径をひき、∠O₁AB ＝ ∠O₂BA ＝ 90° を使えたか？",
                "円が外接しているとき、中心間距離（r₁ ＋ r₂）や接点間距離（2√ab）を使えるか？",
                "直角三角形 △AOB の三枚相似（AH : OH ＝ OH : BH）から半径を求められたか？"
            ],
            _lastPattern: -1,
            generateRandom: function () {
                const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

                const rightAnglePath = (px, py, e1x, e1y, e2x, e2y, size = 6.0) => {
                    const p1x = (px + size * e1x).toFixed(2);
                    const p1y = (py + size * e1y).toFixed(2);
                    const p2x = (px + size * (e1x + e2x)).toFixed(2);
                    const p2y = (py + size * (e1y + e2y)).toFixed(2);
                    const p3x = (px + size * e2x).toFixed(2);
                    const p3y = (py + size * e2y).toFixed(2);
                    return `${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}`;
                };

                const drawTwoCirclesTangentSvg = ({ r1Val, r2Val, r1Label, r2Label, abLabel, showGuide = false, caption = "" }) => {
                    const ratio = r2Val / Math.max(1, r1Val);
                    const r1 = ratio >= 1 ? 34 : 44;
                    const r2 = ratio >= 1 ? 42 : Math.max(22, r1 * Math.sqrt(ratio));
                    const svgDist = r1 + r2;

                    const o1x = 96;
                    const o1y = 74;
                    const o2x = o1x + svgDist;
                    const o2y = o1y;

                    const sinA = (r1 - r2) / svgDist;
                    const cosA = Math.sqrt(Math.max(0, 1 - sinA * sinA));
                    const nx = sinA;
                    const ny = cosA;

                    const ax = o1x + r1 * nx;
                    const ay = o1y + r1 * ny;
                    const bx = o2x + r2 * nx;
                    const by = o2y + r2 * ny;
                    const hx = o1x + (r1 - r2) * nx;
                    const hy = o1y + (r1 - r2) * ny;

                    const abDx = bx - ax;
                    const abDy = by - ay;
                    const abLen = Math.hypot(abDx, abDy) || 1;
                    const txDir = abDx / abLen;
                    const tyDir = abDy / abLen;

                    const tx = (r2 * o1x + r1 * o2x) / (r1 + r2);
                    const ty = o1y;

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                            <svg viewBox="0 0 300 184" style="width: 100%; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                <circle cx="${o1x.toFixed(2)}" cy="${o1y.toFixed(2)}" r="${r1.toFixed(2)}" fill="#eff6ff" fill-opacity="0.65" stroke="#2563eb" stroke-width="1.8"/>
                                <circle cx="${o2x.toFixed(2)}" cy="${o2y.toFixed(2)}" r="${r2.toFixed(2)}" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="1.75"/>

                                <line x1="${(ax - 22 * txDir).toFixed(2)}" y1="${(ay - 22 * tyDir).toFixed(2)}" x2="${(bx + 26 * txDir).toFixed(2)}" y2="${(by + 26 * tyDir).toFixed(2)}" stroke="#0f172a" stroke-width="1.8"/>

                                <line x1="${o1x.toFixed(2)}" y1="${o1y.toFixed(2)}" x2="${ax.toFixed(2)}" y2="${ay.toFixed(2)}" stroke="#2563eb" stroke-width="1.65"/>
                                <line x1="${o2x.toFixed(2)}" y1="${o2y.toFixed(2)}" x2="${bx.toFixed(2)}" y2="${by.toFixed(2)}" stroke="#d97706" stroke-width="1.65"/>

                                <polyline points="${rightAnglePath(ax, ay, -nx, -ny, txDir, tyDir, 6.0)}" fill="none" stroke="#2563eb" stroke-width="1.35"/>
                                <polyline points="${rightAnglePath(bx, by, -nx, -ny, -txDir, -tyDir, 6.0)}" fill="none" stroke="#d97706" stroke-width="1.35"/>

                                ${
                                    showGuide
                                        ? `
                                        <line x1="${o1x.toFixed(2)}" y1="${o1y.toFixed(2)}" x2="${o2x.toFixed(2)}" y2="${o2y.toFixed(2)}" stroke="#059669" stroke-width="1.7"/>
                                        <line x1="${hx.toFixed(2)}" y1="${hy.toFixed(2)}" x2="${bx.toFixed(2)}" y2="${by.toFixed(2)}" stroke="#dc2626" stroke-width="1.55" stroke-dasharray="3.5,2"/>
                                        <polyline points="${rightAnglePath(hx, hy, -nx, -ny, txDir, tyDir, 5.6)}" fill="none" stroke="#dc2626" stroke-width="1.3"/>
                                        <circle cx="${hx.toFixed(2)}" cy="${hy.toFixed(2)}" r="2.5" fill="#dc2626"/>
                                        <text x="${(hx - 11).toFixed(1)}" y="${(hy + 2).toFixed(1)}" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">H</text>
                                        `
                                        : ""
                                }

                                <circle cx="${tx.toFixed(2)}" cy="${ty.toFixed(2)}" r="2.6" fill="#dc2626"/>
                                <circle cx="${o1x.toFixed(2)}" cy="${o1y.toFixed(2)}" r="2.9" fill="#2563eb"/>
                                <circle cx="${o2x.toFixed(2)}" cy="${o2y.toFixed(2)}" r="2.9" fill="#d97706"/>
                                <circle cx="${ax.toFixed(2)}" cy="${ay.toFixed(2)}" r="2.7" fill="#0f172a"/>
                                <circle cx="${bx.toFixed(2)}" cy="${by.toFixed(2)}" r="2.7" fill="#0f172a"/>

                                <text x="${(o1x - 11).toFixed(1)}" y="${(o1y - 4).toFixed(1)}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">O₁</text>
                                <text x="${(o2x + 12).toFixed(1)}" y="${(o2y - 4).toFixed(1)}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">O₂</text>
                                <text x="${(ax - 4).toFixed(1)}" y="${(ay + 12).toFixed(1)}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">A</text>
                                <text x="${(bx + 5).toFixed(1)}" y="${(by + 12).toFixed(1)}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">B</text>

                                ${r1Label ? `<text x="${(o1x - 15).toFixed(1)}" y="${((o1y + ay) / 2 + 4).toFixed(1)}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">${r1Label}</text>` : ""}
                                ${r2Label ? `<text x="${(o2x + 17).toFixed(1)}" y="${((o2y + by) / 2 + 2).toFixed(1)}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">${r2Label}</text>` : ""}
                                ${abLabel ? `<text x="${((ax + bx) / 2 + 3).toFixed(1)}" y="${((ay + by) / 2 + 13).toFixed(1)}" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">${abLabel}</text>` : ""}
                            </svg>
                            ${caption ? `<div style="margin-top: 4px; font-size: 10px; font-weight: bold; color: #059669;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                const drawThreeCirclesSvg = ({ aVal, bVal, cVal, bigText, smallText, midText, showCenters = false, caption = "" }) => {
                    const maxVal = Math.max(aVal, bVal, cVal);
                    const sBig = (aVal / maxVal) * 114;
                    const sSmall = (bVal / maxVal) * 114;
                    const sMid = (cVal / maxVal) * 114;

                    const baseY = 258;
                    const dxBigSmall = 2 * Math.sqrt(sBig * sSmall);
                    const dxSmallMid = 2 * Math.sqrt(sSmall * sMid);

                    const totalWidth = sBig + dxBigSmall + dxSmallMid + sMid;
                    const vbWidth = Math.max(440, Math.ceil(totalWidth + 24));
                    const vbHeight = 278;
                    const startX = (vbWidth - totalWidth) / 2 + sBig;

                    const xBig = startX;
                    const yBig = baseY - sBig;

                    const xSmall = xBig + dxBigSmall;
                    const ySmall = baseY - sSmall;

                    const xMid = xSmall + dxSmallMid;
                    const yMid = baseY - sMid;

                    const pBigSmallX = (sSmall * xBig + sBig * xSmall) / (sBig + sSmall);
                    const pBigSmallY = (sSmall * yBig + sBig * ySmall) / (sBig + sSmall);

                    const pSmallMidX = (sMid * xSmall + sSmall * xMid) / (sSmall + sMid);
                    const pSmallMidY = (sMid * ySmall + sSmall * yMid) / (sSmall + sMid);

                    const pBigMidX = (sMid * xBig + sBig * xMid) / (sBig + sMid);
                    const pBigMidY = (sMid * yBig + sBig * yMid) / (sBig + sMid);

                    return `
                        <div style="margin: 12px auto 10px auto; width: 100%; max-width: 100%; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                            <svg viewBox="0 0 ${vbWidth} ${vbHeight}" style="width: 100%; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                <circle cx="${xBig.toFixed(3)}" cy="${yBig.toFixed(3)}" r="${sBig.toFixed(3)}" fill="#eff6ff" fill-opacity="0.65" stroke="#2563eb" stroke-width="2.2"/>
                                <circle cx="${xSmall.toFixed(3)}" cy="${ySmall.toFixed(3)}" r="${sSmall.toFixed(3)}" fill="#fef3c7" fill-opacity="0.72" stroke="#d97706" stroke-width="2.1"/>
                                <circle cx="${xMid.toFixed(3)}" cy="${yMid.toFixed(3)}" r="${sMid.toFixed(3)}" fill="#dcfce7" fill-opacity="0.72" stroke="#059669" stroke-width="2.2"/>

                                <line x1="6" y1="${baseY}" x2="${vbWidth - 6}" y2="${baseY}" stroke="#0f172a" stroke-width="2.2"/>

                                <line x1="${xBig.toFixed(3)}" y1="${yBig.toFixed(3)}" x2="${xBig.toFixed(3)}" y2="${baseY}" stroke="#2563eb" stroke-width="1.7"/>
                                <line x1="${xSmall.toFixed(3)}" y1="${ySmall.toFixed(3)}" x2="${xSmall.toFixed(3)}" y2="${baseY}" stroke="#d97706" stroke-width="1.7"/>
                                <line x1="${xMid.toFixed(3)}" y1="${yMid.toFixed(3)}" x2="${xMid.toFixed(3)}" y2="${baseY}" stroke="#059669" stroke-width="1.7"/>

                                <polyline points="${rightAnglePath(xBig, baseY, 0, -1, 1, 0, 7.5)}" fill="none" stroke="#2563eb" stroke-width="1.5"/>
                                <polyline points="${rightAnglePath(xSmall, baseY, 0, -1, 1, 0, 7.5)}" fill="none" stroke="#d97706" stroke-width="1.5"/>
                                <polyline points="${rightAnglePath(xMid, baseY, 0, -1, 1, 0, 7.5)}" fill="none" stroke="#059669" stroke-width="1.5"/>

                                ${
                                    showCenters
                                        ? `
                                        <line x1="${xBig.toFixed(3)}" y1="${yBig.toFixed(3)}" x2="${xSmall.toFixed(3)}" y2="${ySmall.toFixed(3)}" stroke="#d97706" stroke-width="1.7" stroke-dasharray="4,2.5"/>
                                        <line x1="${xSmall.toFixed(3)}" y1="${ySmall.toFixed(3)}" x2="${xMid.toFixed(3)}" y2="${yMid.toFixed(3)}" stroke="#059669" stroke-width="1.7" stroke-dasharray="4,2.5"/>
                                        <line x1="${xBig.toFixed(3)}" y1="${yBig.toFixed(3)}" x2="${xMid.toFixed(3)}" y2="${yMid.toFixed(3)}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3.5,2"/>
                                        `
                                        : ""
                                }

                                <circle cx="${pBigSmallX.toFixed(3)}" cy="${pBigSmallY.toFixed(3)}" r="3.6" fill="#dc2626"/>
                                <circle cx="${pSmallMidX.toFixed(3)}" cy="${pSmallMidY.toFixed(3)}" r="3.6" fill="#dc2626"/>
                                <circle cx="${pBigMidX.toFixed(3)}" cy="${pBigMidY.toFixed(3)}" r="3.6" fill="#dc2626"/>

                                <circle cx="${xBig.toFixed(3)}" cy="${yBig.toFixed(3)}" r="3.6" fill="#2563eb"/>
                                <circle cx="${xSmall.toFixed(3)}" cy="${ySmall.toFixed(3)}" r="3.6" fill="#d97706"/>
                                <circle cx="${xMid.toFixed(3)}" cy="${yMid.toFixed(3)}" r="3.6" fill="#059669"/>

                                <text x="${xBig.toFixed(1)}" y="${(yBig - 14).toFixed(1)}" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 3.2px;">大 (${bigText})</text>
                                <text x="${xSmall.toFixed(1)}" y="${(ySmall - 14).toFixed(1)}" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 3.2px;">小 (${smallText})</text>
                                <text x="${xMid.toFixed(1)}" y="${(yMid - 14).toFixed(1)}" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 3.2px;">中 (${midText})</text>
                            </svg>
                            ${caption ? `<div style="margin-top: 6px; font-size: 12px; font-weight: bold; color: #059669;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                const drawInscribedTrapezoidSvg = ({ topVal, botVal, topText, bottomText, rText, showTriangle = false, caption = "" }) => {
                    const maxVal = Math.max(1, topVal, botVal);
                    const pxPerUnit = Math.min(24, Math.max(7.5, 190 / maxVal));

                    const topLen = topVal * pxPerUnit;
                    const botLen = botVal * pxPerUnit;
                    const h = Math.sqrt(topLen * botLen);
                    const rad = h / 2;

                    const padX = 56;
                    const padTop = 34;
                    const padBot = 36;

                    const maxWidth = Math.max(topLen, botLen);
                    const vbW = Math.max(320, Math.ceil(maxWidth + padX * 2));
                    const vbH = Math.max(200, Math.ceil(h + padTop + padBot));

                    const cx = vbW / 2;
                    const yTop = padTop;
                    const yBot = yTop + h;
                    const cy = yTop + rad;

                    const xA = cx - topLen / 2;
                    const xD = cx + topLen / 2;
                    const xB = cx - botLen / 2;
                    const xC = cx + botLen / 2;

                    const abx = xB - xA;
                    const aby = yBot - yTop;
                    const abLenSq = abx * abx + aby * aby || 1;
                    const tProj = ((cx - xA) * abx + (cy - yTop) * aby) / abLenSq;
                    const hx = xA + tProj * abx;
                    const hy = yTop + tProj * aby;

                    const abLen = Math.hypot(abx, aby) || 1;
                    const uABx = abx / abLen;
                    const uABy = aby / abLen;
                    const ohx = hx - cx;
                    const ohy = hy - cy;
                    const ohLen = Math.hypot(ohx, ohy) || 1;
                    const uOHx = ohx / ohLen;
                    const uOHy = ohy / ohLen;

                    const aox = xA - cx;
                    const aoy = yTop - cy;
                    const aoLen = Math.hypot(aox, aoy) || 1;
                    const uAOx = aox / aoLen;
                    const uAOy = aoy / aoLen;

                    const box = xB - cx;
                    const boy = yBot - cy;
                    const boLen = Math.hypot(box, boy) || 1;
                    const uBOx = box / boLen;
                    const uBOy = boy / boLen;

                    return `
                        <div style="margin: 6px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 4px; color: #0f172a; color-scheme: light;">
                            <svg viewBox="0 0 ${vbW} ${vbH}" style="width: 100%; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                <polygon points="${xA.toFixed(3)},${yTop.toFixed(3)} ${xB.toFixed(3)},${yBot.toFixed(3)} ${xC.toFixed(3)},${yBot.toFixed(3)} ${xD.toFixed(3)},${yTop.toFixed(3)}" fill="#f8fafc" stroke="#0f172a" stroke-width="2.1"/>

                                <circle cx="${cx.toFixed(3)}" cy="${cy.toFixed(3)}" r="${rad.toFixed(3)}" fill="#eff6ff" fill-opacity="0.72" stroke="#2563eb" stroke-width="2.1"/>

                                ${
                                    showTriangle
                                        ? `
                                        <polygon points="${xA.toFixed(3)},${yTop.toFixed(3)} ${xB.toFixed(3)},${yBot.toFixed(3)} ${cx.toFixed(3)},${cy.toFixed(3)}" fill="#dcfce7" fill-opacity="0.72" stroke="#059669" stroke-width="1.9" stroke-dasharray="4,2.2"/>
                                        <line x1="${cx.toFixed(3)}" y1="${cy.toFixed(3)}" x2="${xA.toFixed(3)}" y2="${yTop.toFixed(3)}" stroke="#059669" stroke-width="1.8"/>
                                        <line x1="${cx.toFixed(3)}" y1="${cy.toFixed(3)}" x2="${xB.toFixed(3)}" y2="${yBot.toFixed(3)}" stroke="#059669" stroke-width="1.8"/>
                                        <line x1="${cx.toFixed(3)}" y1="${cy.toFixed(3)}" x2="${hx.toFixed(3)}" y2="${hy.toFixed(3)}" stroke="#dc2626" stroke-width="2.0"/>
                                        <polyline points="${rightAnglePath(hx, hy, -uOHx, -uOHy, uABx, uABy, 6.2)}" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                                        <polyline points="${rightAnglePath(cx, cy, uAOx, uAOy, uBOx, uBOy, 6.2)}" fill="none" stroke="#059669" stroke-width="1.5"/>
                                        <circle cx="${hx.toFixed(3)}" cy="${hy.toFixed(3)}" r="2.8" fill="#dc2626"/>
                                        <text x="${(hx - 12).toFixed(1)}" y="${(hy + 1).toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">H</text>
                                        <text x="${((cx + hx) / 2 + 12).toFixed(1)}" y="${((cy + hy) / 2 - 2).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">OH</text>
                                        `
                                        : ""
                                }

                                <circle cx="${cx.toFixed(3)}" cy="${cy.toFixed(3)}" r="3.0" fill="#2563eb"/>
                                <circle cx="${xA.toFixed(3)}" cy="${yTop.toFixed(3)}" r="2.8" fill="#0f172a"/>
                                <circle cx="${xB.toFixed(3)}" cy="${yBot.toFixed(3)}" r="2.8" fill="#0f172a"/>

                                <text x="${(cx + 12).toFixed(1)}" y="${(cy - 8).toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">O</text>
                                <text x="${(xA - 11).toFixed(1)}" y="${(yTop + 2).toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                <text x="${(xB - 11).toFixed(1)}" y="${(yBot - 2).toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                                <text x="${(xC + 11).toFixed(1)}" y="${(yBot - 2).toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                                <text x="${(xD + 11).toFixed(1)}" y="${(yTop + 2).toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>

                                <text x="${((xA + xD) / 2).toFixed(1)}" y="${(yTop - 13).toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">上底 ${topText}</text>
                                <text x="${((xB + xC) / 2).toFixed(1)}" y="${(yBot + 15).toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">下底 ${bottomText}</text>
                                <text x="${(cx + 26).toFixed(1)}" y="${(cy + 16).toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">r ${rText}</text>
                            </svg>
                            ${caption ? `<div style="margin-top: 2px; font-size: 11px; font-weight: bold; color: #059669;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                // 1回目から 0, 1, 2, 3 をランダムに出題（2回目以降は直前と異なるパターン）
                const candidates = [0, 1, 2, 3].filter((p) => p !== this._lastPattern);
                const pattern = candidates[randInt(0, candidates.length - 1)];
                this._lastPattern = pattern;

                if (pattern === 0) {
                    const outerCases = [
                        { r1: 9, r2: 4, d: 13, ab: 12 },
                        { r1: 8, r2: 2, d: 10, ab: 8 },
                        { r1: 18, r2: 2, d: 20, ab: 12 }
                    ];
                    const oc = outerCases[randInt(0, outerCases.length - 1)];

                    return {
                        problem: `
                            <div>
                                半径がそれぞれ ${oc.r1} cm、${oc.r2} cm の 2 つの円が互いに外接しているとき、共通外接線 AB（A、B は接点）の長さを求めなさい。
                            </div>
                            ${drawTwoCirclesTangentSvg({
                                r1Val: oc.r1,
                                r2Val: oc.r2,
                                r1Label: `${oc.r1}cm`,
                                r2Label: `${oc.r2}cm`,
                                abLabel: "AB = ?",
                                showGuide: false
                            })}
                        `,
                        answer: `<strong>${oc.ab} cm</strong>`,
                        explanation: `
                            <strong>① 外接する 2 円の接点間距離（2√ab）または直角三角形を使う</strong><br>
                            2 円が外接しているとき、接点同士の距離は AB ＝ 2√(a × b) で求められる。<br>
                            AB ＝ 2√(${oc.r1} × ${oc.r2}) ＝ 2√${oc.r1 * oc.r2} ＝ <strong>${oc.ab} cm</strong> である。<br><br>
                            <strong>【別解（直角三角形 △O₁HO₂）】</strong><br>
                            中心間距離 O₁O₂ ＝ ${oc.r1} ＋ ${oc.r2} ＝ ${oc.d} cm、O₁H ＝ ${oc.r1} − ${oc.r2} ＝ ${oc.r1 - oc.r2} cm より、<br>
                            AB ＝ √(${oc.d}² − (${oc.r1 - oc.r2})²) ＝ <strong>${oc.ab} cm</strong>。
                            ${drawTwoCirclesTangentSvg({
                                r1Val: oc.r1,
                                r2Val: oc.r2,
                                r1Label: `${oc.r1}cm`,
                                r2Label: `${oc.r2}cm`,
                                abLabel: `${oc.ab} cm`,
                                showGuide: true,
                                caption: `外接 ⇒ AB ＝ 2√(${oc.r1}×${oc.r2}) ＝ ${oc.ab} cm`
                            })}
                        `,
                        selfCheck: [
                            `接点半径をひき、外接する 2 円の中心間距離や 2√ab を使えたか？`,
                            `接点間の距離 AB ＝ ${oc.ab} cm を正しく求められたか確認しよう。`
                        ]
                    };
                }

                if (pattern === 1) {
                    const targetType = randInt(0, 2);
                    const c = { a: 36, b: 4, c: 9 };

                    const sqrtA = Math.sqrt(c.a);
                    const sqrtB = Math.sqrt(c.b);
                    const sqrtC = Math.sqrt(c.c);

                    if (targetType === 1) {
                        return {
                            problem: `
                                <div>
                                    共通接線に接する大円、小円（半径 ${c.b} cm）、中円（半径 ${c.c} cm）の 3 つの円が、大円・小円・中円のそれぞれと外接し合っているとき、大円の半径を求めなさい。
                                </div>
                                ${drawThreeCirclesSvg({
                                    aVal: c.a,
                                    bVal: c.b,
                                    cVal: c.c,
                                    bigText: "= ?cm",
                                    smallText: `${c.b}cm`,
                                    midText: `${c.c}cm`,
                                    showCenters: false
                                })}
                            `,
                            answer: `<strong>${c.a} cm</strong>`,
                            explanation: `
                                <strong>① 大円・小円・中円が互いに外接するときの関係式を立てる</strong><br>
                                大円の半径を a cm とすると、大円と中円の中心間距離は、大円と小円の距離 ＋ 小円と中円の距離に等しいので、<br>
                                2√(a × ${c.c}) ＝ 2√(a × ${c.b}) ＋ 2√(${c.b} × ${c.c}) が成り立つ。<br><br>
                                <strong>② 大円の半径 a を求める</strong><br>
                                両辺を 2 でわり、√${c.b} ＝ ${sqrtB}、√${c.c} ＝ ${sqrtC} を代入すると、<br>
                                ${sqrtC}√a ＝ ${sqrtB}√a ＋ ${sqrtB * sqrtC}<br>
                                (${sqrtC} − ${sqrtB})√a ＝ ${sqrtB * sqrtC} ⇒ √a ＝ ${sqrtA}<br>
                                よって a ＝ <strong>${c.a} cm</strong> である。
                                ${drawThreeCirclesSvg({
                                    aVal: c.a,
                                    bVal: c.b,
                                    cVal: c.c,
                                    bigText: `= ${c.a}cm`,
                                    smallText: `${c.b}cm`,
                                    midText: `${c.c}cm`,
                                    showCenters: true,
                                    caption: `大円・小円・中円がすべて外接 ⇒ 大円の半径 a ＝ ${c.a} cm`
                                })}
                            `,
                            selfCheck: [
                                `小円が大円と中円に挟まれている位置関係から関係式を立てられたか？`,
                                `大円の半径 a ＝ ${c.a} cm を正しく求められたか確認しよう。`
                            ]
                        };
                    }

                    if (targetType === 2) {
                        return {
                            problem: `
                                <div>
                                    共通接線に接する大円（半径 ${c.a} cm）、小円（半径 ${c.b} cm）、中円の 3 つの円が、大円・小円・中円のそれぞれと外接し合っているとき、中円の半径を求めなさい。
                                </div>
                                ${drawThreeCirclesSvg({
                                    aVal: c.a,
                                    bVal: c.b,
                                    cVal: c.c,
                                    bigText: `${c.a}cm`,
                                    smallText: `${c.b}cm`,
                                    midText: "= ?cm",
                                    showCenters: false
                                })}
                            `,
                            answer: `<strong>${c.c} cm</strong>`,
                            explanation: `
                                <strong>① 大円・小円・中円が互いに外接するときの関係式を立てる</strong><br>
                                中円の半径を r cm とすると、<br>
                                2√(${c.a} × r) ＝ 2√(${c.a} × ${c.b}) ＋ 2√(${c.b} × r) が成り立つ。<br><br>
                                <strong>② 中円の半径 r を求める</strong><br>
                                両辺を 2 でわり、√${c.a} ＝ ${sqrtA}、√${c.b} ＝ ${sqrtB} を代入すると、<br>
                                ${sqrtA}√r ＝ ${sqrtA * sqrtB} ＋ ${sqrtB}√r<br>
                                (${sqrtA} − ${sqrtB})√r ＝ ${sqrtA * sqrtB} ⇒ √r ＝ ${sqrtC}<br>
                                よって r ＝ <strong>${c.c} cm</strong> である。
                                ${drawThreeCirclesSvg({
                                    aVal: c.a,
                                    bVal: c.b,
                                    cVal: c.c,
                                    bigText: `${c.a}cm`,
                                    smallText: `${c.b}cm`,
                                    midText: `= ${c.c}cm`,
                                    showCenters: true,
                                    caption: `大円・小円・中円がすべて外接 ⇒ 中円の半径 r ＝ ${c.c} cm`
                                })}
                            `,
                            selfCheck: [
                                `小円が大円と中円に挟まれている位置関係から関係式を立てられたか？`,
                                `中円の半径 r ＝ ${c.c} cm を正しく求められたか確認しよう。`
                            ]
                        };
                    }

                    return {
                        problem: `
                            <div>
                                共通接線に接する大円（半径 ${c.a} cm）、小円、中円（半径 ${c.c} cm）の 3 つの円が、大円・小円・中円のそれぞれと外接し合っているとき、小円の半径を求めなさい。
                            </div>
                            ${drawThreeCirclesSvg({
                                aVal: c.a,
                                bVal: c.b,
                                cVal: c.c,
                                bigText: `${c.a}cm`,
                                smallText: "= ?cm",
                                midText: `${c.c}cm`,
                                showCenters: false
                            })}
                        `,
                        answer: `<strong>${c.b} cm</strong>`,
                        explanation: `
                            <strong>① 大円・小円・中円が互いに外接するときの関係式を立てる</strong><br>
                            小円の半径を r cm とすると、大円・小円・中円が互いに外接することから、<br>
                            2√(${c.a} × ${c.c}) ＝ 2√(${c.a}r) ＋ 2√(${c.c}r) が成り立つ。<br><br>
                            <strong>② 小円の半径 r を求める</strong><br>
                            両辺を 2 でわり、√${c.a} ＝ ${sqrtA}、√${c.c} ＝ ${sqrtC} を代入すると、<br>
                            ${sqrtA * sqrtC} ＝ (${sqrtA} ＋ ${sqrtC})√r<br>
                            ${sqrtA * sqrtC} ＝ ${sqrtA + sqrtC}√r ⇒ √r ＝ ${sqrtB}<br>
                            よって r ＝ <strong>${c.b} cm</strong> である。
                            ${drawThreeCirclesSvg({
                                aVal: c.a,
                                bVal: c.b,
                                cVal: c.c,
                                bigText: `${c.a}cm`,
                                smallText: `= ${c.b}cm`,
                                midText: `${c.c}cm`,
                                showCenters: true,
                                caption: `大円・小円・中円がすべて外接 ⇒ 小円の半径 r ＝ ${c.b} cm`
                            })}
                        `,
                        selfCheck: [
                            `小円が大円と中円に挟まれている位置関係から関係式を立てられたか？`,
                            `小円の半径 r ＝ ${c.b} cm を正しく求められたか確認しよう。`
                        ]
                    };
                }

                if (pattern === 2) {
                    const trapCases = [
                        { top: 9, bot: 4, r: 6 },
                        { top: 16, bot: 9, r: 12 },
                        { top: 8, bot: 2, r: 4 },
                        { top: 4, bot: 9, r: 6 },
                        { top: 2, bot: 8, r: 4 }
                    ];
                    const tr = trapCases[randInt(0, trapCases.length - 1)];

                    return {
                        problem: `
                            <div>
                                上底が ${tr.top} cm、下底が ${tr.bot} cm の台形 ABCD に内接する円の半径 r を求めなさい。
                            </div>
                            ${drawInscribedTrapezoidSvg({
                                topVal: tr.top,
                                botVal: tr.bot,
                                topText: `＝ ${tr.top}cm`,
                                bottomText: `＝ ${tr.bot}cm`,
                                rText: "= ?",
                                showTriangle: false
                            })}
                        `,
                        answer: `<strong>${tr.r} cm</strong>`,
                        explanation: `
                            <strong>① 直角三角形 △AOB に注目し、接点半径 OH をひく</strong><br>
                            台形 ABCD に内接する円の中心を O とすると、<strong>△AOB は直角三角形（∠AOB ＝ 90°）</strong>になる。<br>
                            そこで、中心 O から辺 AB に<strong>接点半径 OH</strong>（OH ⊥ AB）をひく。<br><br>
                            <strong>② 三枚相似（AH : OH ＝ OH : BH）から OH を求める</strong><br>
                            ∠AOB ＝ 90° かつ OH ⊥ AB なので、<strong>三枚相似</strong>（△AOB ∽ △AHO ∽ △OHB）が成立する。<br>
                            よって、<strong>AH : OH ＝ OH : BH</strong>（OH² ＝ AH × BH）が成り立つ。<br>
                            AH ＝ ${tr.top} cm、BH ＝ ${tr.bot} cm とすると、<br>
                            OH² ＝ ${tr.top} × ${tr.bot} ＝ ${tr.top * tr.bot} となるので、OH ＝ √${tr.top * tr.bot} ＝ <strong>${tr.r} cm</strong> である。
                            ${drawInscribedTrapezoidSvg({
                                topVal: tr.top,
                                botVal: tr.bot,
                                topText: `＝ ${tr.top}cm`,
                                bottomText: `＝ ${tr.bot}cm`,
                                rText: `＝ ${tr.r}cm`,
                                showTriangle: true,
                                caption: `∠AOB ＝ 90°・三枚相似 ⇒ AH : OH ＝ OH : BH ⇒ OH ＝ ${tr.r} cm`
                            })}
                        `,
                        selfCheck: [
                            `△AOB が直角三角形（∠AOB ＝ 90°）であることを捉え、中心 O から AB に接点半径 OH をひけたか？`,
                            `三枚相似から AH : OH ＝ OH : BH を立てて、OH ＝ ${tr.r} cm を求められたか確認しよう。`
                        ]
                    };
                }

                // パターン 3（追加）：上底＜下底の台形 ABCD に内接する円の半径を求める問題
                const extraTrapCases = [
                    { top: 4, bot: 9, r: 6 },
                    { top: 2, bot: 8, r: 4 },
                    { top: 4, bot: 16, r: 8 },
                    { top: 3, bot: 12, r: 6 },
                    { top: 2, bot: 18, r: 6 }
                ];
                const et = extraTrapCases[randInt(0, extraTrapCases.length - 1)];

                return {
                    problem: `
                        <div>
                            上底（${et.top} cm）が下底（${et.bot} cm）より短い台形 ABCD に内接する円の半径 r を求めなさい。
                        </div>
                        ${drawInscribedTrapezoidSvg({
                            topVal: et.top,
                            botVal: et.bot,
                            topText: `＝ ${et.top}cm`,
                            bottomText: `＝ ${et.bot}cm`,
                            rText: "= ?",
                            showTriangle: false
                        })}
                    `,
                    answer: `<strong>${et.r} cm</strong>`,
                    explanation: `
                        <strong>① 直角三角形 △AOB に注目し、接点半径 OH をひく</strong><br>
                        上底（${et.top} cm）＜下底（${et.bot} cm）の台形 ABCD に内接する円の中心を O とすると、<strong>△AOB は直角三角形（∠AOB ＝ 90°）</strong>になる。<br>
                        そこで、中心 O から辺 AB に<strong>接点半径 OH</strong>（OH ⊥ AB）をひく。<br><br>
                        <strong>② 三枚相似（AH : OH ＝ OH : BH）から OH を求める</strong><br>
                        ∠AOB ＝ 90° かつ OH ⊥ AB なので、<strong>三枚相似</strong>（△AOB ∽ △AHO ∽ △OHB）が成立する。<br>
                        よって、<strong>AH : OH ＝ OH : BH</strong>（OH² ＝ AH × BH）が成り立つ。<br>
                        AH ＝ ${et.top} cm、BH ＝ ${et.bot} cm とすると、<br>
                        OH² ＝ ${et.top} × ${et.bot} ＝ ${et.top * et.bot} となるので、OH ＝ √${et.top * et.bot} ＝ <strong>${et.r} cm</strong> である。
                        ${drawInscribedTrapezoidSvg({
                            topVal: et.top,
                            botVal: et.bot,
                            topText: `＝ ${et.top}cm`,
                            bottomText: `＝ ${et.bot}cm`,
                            rText: `＝ ${et.r}cm`,
                            showTriangle: true,
                            caption: `∠AOB ＝ 90°・三枚相似 ⇒ AH : OH ＝ OH : BH ⇒ OH ＝ ${et.r} cm`
                        })}
                    `,
                    selfCheck: [
                        `上底＜下底のときでも △AOB が直角三角形（∠AOB ＝ 90°）になることを捉え、接点半径 OH をひけたか？`,
                        `三枚相似から AH : OH ＝ OH : BH を立てて、OH ＝ ${et.r} cm を求められたか確認しよう。`
                    ]
                };
            }
        },
                  "2つの円の内接・外接": {
            category: "円",
            level: "公立",
            formula: (function () {
              return `
                <div style="line-height: 1.75;">
                  <strong>2つの円（中心 $O_1, O_2$、半径 $r_1, r_2$、中心間距離 $d = O_1O_2$）の関係（$r_1$ を大きい方の半径とする）：</strong><br>
                  ・<strong>外接する</strong>：$d = r_1 + r_2$（接点は線分 $O_1O_2$ 上）<br>
                  ・<strong>内接する</strong>：$d = r_1 - r_2$（接点は直線 $O_1O_2$ の延長上）<br>
                  <div style="margin: 10px 0 8px 0; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px;">
                      <!-- 1. 外接 -->
                      <div style="border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px; background: #ffffff;">
                        <svg viewBox="0 0 184 148" style="width: 100%; height: auto; display: block; background: #ffffff; color-scheme: light;">
                          <circle cx="62" cy="64" r="34" fill="none" stroke="#2563eb" stroke-width="2"/>
                          <circle cx="118" cy="64" r="22" fill="none" stroke="#dc2626" stroke-width="2"/>
                          <line x1="62" y1="64" x2="118" y2="64" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4,2"/>
                          <path d="M 62 60 Q 68 57 74 60" fill="none" stroke="#2563eb" stroke-width="1.5"/>
                          <path d="M 84 60 Q 90 57 96 60" fill="none" stroke="#2563eb" stroke-width="1.5"/>
                          <path d="M 96 60 Q 100 57 103 60" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                          <path d="M 111 60 Q 115 57 118 60" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                          <path d="M 62 69 Q 72 72 82 69" fill="none" stroke="#0f172a" stroke-width="1.5"/>
                          <path d="M 98 69 Q 108 72 118 69" fill="none" stroke="#0f172a" stroke-width="1.5"/>
                          <circle cx="62" cy="64" r="2.6" fill="#2563eb"/>
                          <circle cx="118" cy="64" r="2.6" fill="#dc2626"/>
                          <circle cx="96" cy="64" r="3" fill="#059669"/>
                          <text x="46" y="114" font-size="15" font-weight="bold" text-anchor="middle" fill="#2563eb">O₁</text>
                          <text x="134" y="114" font-size="15" font-weight="bold" text-anchor="middle" fill="#dc2626">O₂</text>
                          <text x="79" y="61" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#2563eb">r₁</text>
                          <text x="107" y="61" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#dc2626">r₂</text>
                          <text x="90" y="72" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">d</text>
                          <text x="92" y="138" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">外接：d = r₁ + r₂</text>
                        </svg>
                      </div>

                      <!-- 2. 内接 -->
                      <div style="border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px; background: #ffffff;">
                        <svg viewBox="0 0 184 148" style="width: 100%; height: auto; display: block; background: #ffffff; color-scheme: light;">
                          <circle cx="64" cy="64" r="44" fill="none" stroke="#2563eb" stroke-width="2"/>
                          <circle cx="82" cy="64" r="26" fill="none" stroke="#dc2626" stroke-width="2"/>
                          <line x1="64" y1="64" x2="108" y2="64" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4,2"/>
                          <path d="M 64 60 Q 67 57 70 60" fill="none" stroke="#0f172a" stroke-width="1.5"/>
                          <path d="M 76 60 Q 79 57 82 60" fill="none" stroke="#0f172a" stroke-width="1.5"/>
                          <path d="M 82 60 Q 87 57 92 60" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                          <path d="M 103 60 Q 106 57 108 60" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                          <path d="M 64 69 Q 72 72 80 69" fill="none" stroke="#2563eb" stroke-width="1.5"/>
                          <path d="M 92 69 Q 100 72 108 69" fill="none" stroke="#2563eb" stroke-width="1.5"/>
                          <circle cx="64" cy="64" r="2.6" fill="#2563eb"/>
                          <circle cx="82" cy="64" r="2.6" fill="#dc2626"/>
                          <circle cx="108" cy="64" r="3" fill="#059669"/>
                          <text x="34" y="114" font-size="15" font-weight="bold" text-anchor="middle" fill="#2563eb">O₁</text>
                          <text x="118" y="114" font-size="15" font-weight="bold" text-anchor="middle" fill="#dc2626">O₂</text>
                          <text x="73" y="61" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">d</text>
                          <text x="97.5" y="61" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#dc2626">r₂</text>
                          <text x="86" y="72" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#2563eb">r₁</text>
                          <text x="92" y="138" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">内接：d = r₁ - r₂</text>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              `;
            })(),
            selfCheck: [
              "外接（r₁ + r₂）と内接（r₁ - r₂）の式を問題文の図と照らし合わせたか？",
              "接点と中心を結ぶ線分が、接線と垂直（90°）になっているか？",
              "中心間距離 d の計算で、引き算の順序や平方根の簡約を間違えていないか？"
            ],
            _lastPattern: -1,
            generateRandom: function () {
              const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
              const candidates = [0, 1, 2].filter((p) => p !== this._lastPattern);
              const pattern = candidates[randInt(0, candidates.length - 1)];
              this._lastPattern = pattern;

              if (pattern === 0) {
                // パターン1：長方形の内部に、上下・左辺に接する大円O1と、上辺・右辺に接しO1に外接する小円O2
                const presets = [
                  { r1: 9, r2: 4 },
                  { r1: 12, r2: 3 },
                  { r1: 8, r2: 2 }
                ];
                const pick = presets[randInt(0, presets.length - 1)];
                const rectH = pick.r1 * 2;
                const d = pick.r1 + pick.r2;
                const dy = pick.r1 - pick.r2;
                const dxSq = d * d - dy * dy;
                const dx = Math.sqrt(dxSq);
                const rectW = Math.round(pick.r1 + dx + pick.r2);
                const o1hConst = rectW - pick.r1;

                const s = 5.2;
                const padX = 16;
                const padY = 30;
                const rw = rectW * s;
                const rh = rectH * s;
                const cx1 = padX + pick.r1 * s;
                const cy1 = padY + pick.r1 * s;
                const cx2 = padX + rw - pick.r2 * s;
                const cy2 = padY + pick.r2 * s;
                const contactX = cx1 + ((cx2 - cx1) * pick.r1) / (pick.r1 + pick.r2);
                const contactY = cy1 + ((cy2 - cy1) * pick.r1) / (pick.r1 + pick.r2);

                const vbW = Math.ceil(padX * 2 + rw);
                const vbH = Math.ceil(padY + rh + 12);

                const problemSvg = `
                  <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a; color-scheme: light;">
                    <svg viewBox="0 0 ${vbW} ${vbH}" style="width: 100%; max-width: 340px; height: auto; display: block; margin: 0 auto; background: #ffffff; color-scheme: light;">
                      <rect x="${padX}" y="${padY}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="none" stroke="#0f172a" stroke-width="2"/>
                      <circle cx="${cx1.toFixed(1)}" cy="${cy1.toFixed(1)}" r="${(pick.r1 * s).toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="2"/>
                      <circle cx="${cx2.toFixed(1)}" cy="${cy2.toFixed(1)}" r="${(pick.r2 * s).toFixed(1)}" fill="none" stroke="#dc2626" stroke-width="2"/>
                      <circle cx="${contactX.toFixed(1)}" cy="${contactY.toFixed(1)}" r="2.8" fill="#059669"/>
                      <text x="${cx1.toFixed(1)}" y="${(cy1 + 4).toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#2563eb">O₁</text>
                      <text x="${cx2.toFixed(1)}" y="${(cy2 + 4).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" fill="#dc2626">O₂</text>
                      <text x="${(vbW / 2).toFixed(1)}" y="18" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">縦 = ${rectH}、横 = ${rectW}</text>
                    </svg>
                  </div>
                `;

                const expSvg = `
                  <div style="margin: 8px 0 4px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a; color-scheme: light;">
                    <svg viewBox="0 0 ${vbW} ${vbH}" style="width: 100%; max-width: 340px; height: auto; display: block; margin: 0 auto; background: #ffffff; color-scheme: light;">
                      <rect x="${padX}" y="${padY}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
                      <circle cx="${cx1.toFixed(1)}" cy="${cy1.toFixed(1)}" r="${(pick.r1 * s).toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.8"/>
                      <circle cx="${cx2.toFixed(1)}" cy="${cy2.toFixed(1)}" r="${(pick.r2 * s).toFixed(1)}" fill="none" stroke="#dc2626" stroke-width="1.8"/>
                      <line x1="${cx1.toFixed(1)}" y1="${cy1.toFixed(1)}" x2="${padX}" y2="${cy1.toFixed(1)}" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4,2"/>
                      <line x1="${cx1.toFixed(1)}" y1="${cy1.toFixed(1)}" x2="${cx1.toFixed(1)}" y2="${padY}" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4,2"/>
                      <line x1="${cx1.toFixed(1)}" y1="${cy1.toFixed(1)}" x2="${cx1.toFixed(1)}" y2="${(padY + rh).toFixed(1)}" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4,2"/>
                      <line x1="${cx2.toFixed(1)}" y1="${cy2.toFixed(1)}" x2="${cx2.toFixed(1)}" y2="${padY}" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4,2"/>
                      <line x1="${cx2.toFixed(1)}" y1="${cy2.toFixed(1)}" x2="${(padX + rw).toFixed(1)}" y2="${cy2.toFixed(1)}" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4,2"/>
                      <polygon points="${cx1.toFixed(1)},${cy1.toFixed(1)} ${cx2.toFixed(1)},${cy2.toFixed(1)} ${cx2.toFixed(1)},${cy1.toFixed(1)}" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="2"/>
                      <line x1="${cx1.toFixed(1)}" y1="${cy1.toFixed(1)}" x2="${contactX.toFixed(1)}" y2="${contactY.toFixed(1)}" stroke="#2563eb" stroke-width="2"/>
                      <line x1="${contactX.toFixed(1)}" y1="${contactY.toFixed(1)}" x2="${cx2.toFixed(1)}" y2="${cy2.toFixed(1)}" stroke="#dc2626" stroke-width="2"/>
                      <circle cx="${contactX.toFixed(1)}" cy="${contactY.toFixed(1)}" r="3.2" fill="#059669"/>
                      <text x="${cx1.toFixed(1)}" y="${(cy1 + 14).toFixed(1)}" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#2563eb">O₁</text>
                      <text x="${cx2.toFixed(1)}" y="${(cy2 - 4).toFixed(1)}" font-size="10" font-weight="bold" text-anchor="middle" fill="#dc2626">O₂</text>
                      <text x="${(cx2 + 8).toFixed(1)}" y="${(cy1 + 4).toFixed(1)}" font-size="10" font-weight="bold" fill="#d97706">H</text>
                      <text x="${((cx1 + contactX) / 2 - 8).toFixed(1)}" y="${((cy1 + contactY) / 2 - 4).toFixed(1)}" font-size="9.5" font-weight="bold" fill="#2563eb">${pick.r1}</text>
                      <text x="${((contactX + cx2) / 2 + 6).toFixed(1)}" y="${((contactY + cy2) / 2 - 4).toFixed(1)}" font-size="9.5" font-weight="bold" fill="#dc2626">r</text>
                      <text x="${((cx1 + cx2) / 2).toFixed(1)}" y="${(cy1 + 13).toFixed(1)}" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#059669">${o1hConst}-r</text>
                      <text x="${(cx2 + 4).toFixed(1)}" y="${((cy1 + cy2) / 2 + 4).toFixed(1)}" font-size="9.5" font-weight="bold" fill="#d97706">${pick.r1}-r</text>
                    </svg>
                  </div>
                `;

                return {
                  pattern: 0,
                  problem: `
                    <div>
                      縦 $${rectH}$、横 $${rectW}$ の長方形の内部に、上下と左の3辺に接する円 $O_1$（半径 $${pick.r1}$）がある。さらに、上辺と右の辺に接し、円 $O_1$ に外接する円 $O_2$ の半径 $r$ を求めなさい。
                    </div>
                    ${problemSvg}
                  `,
                  answer: `<strong>$${pick.r2}$</strong>`,
                  explanation: `
                    <strong>① 中心間距離 $O_1O_2$</strong><br>
                    2つの円は外接しているので、中心どうしを結ぶ線は接点を通ります。よって $O_1O_2 = ${pick.r1} + r$。<br>
                    <strong>② 直角三角形 $O_1HO_2$ の辺の長さ</strong><br>
                    $O_2$ から $O_1$ の高さ（水平線）に垂線を下ろし、交点を $H$ とします。<br>
                    ・縦の差：$O_2H = ${pick.r1} - r$（$O_1$ の高さ $${pick.r1}$ から $O_2$ の高さ $r$ をひく）<br>
                    ・横の長さ：$O_1H = ${rectW} - ${pick.r1} - r = ${o1hConst} - r$（長方形の横から両側の半径をひく）<br>
                    <strong>③ 三平方の定理で方程式を作る</strong><br>
                    $(${pick.r1} + r)^2 = (${o1hConst} - r)^2 + (${pick.r1} - r)^2$<br>
                    これを $r > 0$ に気をつけて解くと $r = ${pick.r2}$ になります。
                    ${expSvg}
                  `
                };
              }

              if (pattern === 1) {
                // パターン2：おうぎ形の3辺（2半径と弧）すべてに内接する円
                const presets = [
                  { angle: 90, R: 10, rText: "10\\sqrt{2} - 10" },
                  { angle: 60, R: 9, rText: "3" },
                  { angle: 60, R: 12, rText: "4" }
                ];
                const pick = presets[randInt(0, presets.length - 1)];
                const is90 = pick.angle === 90;
                const alphaRad = (pick.angle * Math.PI) / 180;
                const halfRad = alphaRad / 2;

                const ox = 72;
                const oy = 158;
                const rDraw = 128;
                const ax = ox + rDraw;
                const ay = oy;
                const bx = ox + rDraw * Math.cos(alphaRad);
                const by = oy - rDraw * Math.sin(alphaRad);

                const sinHalf = Math.sin(halfRad);
                const rInDraw = (rDraw * sinHalf) / (1 + sinHalf);
                const distIn = rDraw - rInDraw;
                const ix = ox + distIn * Math.cos(halfRad);
                const iy = oy - distIn * Math.sin(halfRad);

                const hx = ix;
                const hy = oy;
                const tx = ox + rDraw * Math.cos(halfRad);
                const ty = oy - rDraw * Math.sin(halfRad);

                const sectorPath = `M ${ox} ${oy} L ${ax.toFixed(1)} ${ay.toFixed(1)} A ${rDraw} ${rDraw} 0 0 0 ${bx.toFixed(1)} ${by.toFixed(1)} Z`;

                const problemSvg = `
                  <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                    <svg viewBox="0 0 320 188" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; background: #ffffff; color-scheme: light;">
                      <path d="${sectorPath}" fill="none" stroke="#0f172a" stroke-width="2"/>
                      <circle cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" r="${rInDraw.toFixed(1)}" fill="none" stroke="#dc2626" stroke-width="2"/>
                      <text x="${ox - 12}" y="${oy + 12}" font-size="11" font-weight="bold" fill="#0f172a">O</text>
                      <text x="${ax + 8}" y="${ay + 4}" font-size="11" font-weight="bold" fill="#0f172a">A</text>
                      <text x="${bx - 12}" y="${by - 4}" font-size="11" font-weight="bold" fill="#0f172a">B</text>
                      <text x="${ix.toFixed(1)}" y="${(iy + 4).toFixed(1)}" font-size="10" font-weight="bold" text-anchor="middle" fill="#dc2626">O'</text>
                      <text x="215" y="179" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">中心角 ${pick.angle}° / R = ${pick.R}</text>
                    </svg>
                  </div>
                `;

                const expSvg = `
                  <div style="margin: 8px 0 4px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a; color-scheme: light;">
                    <svg viewBox="0 0 320 188" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; background: #ffffff; color-scheme: light;">
                      <path d="${sectorPath}" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
                      <circle cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" r="${rInDraw.toFixed(1)}" fill="none" stroke="#dc2626" stroke-width="2"/>
                      <polygon points="${ox},${oy} ${hx.toFixed(1)},${hy.toFixed(1)} ${ix.toFixed(1)},${iy.toFixed(1)}" fill="#fef3c7" fill-opacity="0.8" stroke="#d97706" stroke-width="2.2"/>
                      <line x1="${ox}" y1="${oy}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="4,2"/>
                      <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="3" fill="#059669"/>
                      <text x="${ox - 12}" y="${oy + 12}" font-size="11" font-weight="bold" fill="#0f172a">O</text>
                      <text x="${hx.toFixed(1)}" y="${hy + 14}" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#d97706">H</text>
                      <text x="${ix.toFixed(1)}" y="${(iy - 4).toFixed(1)}" font-size="10" font-weight="bold" text-anchor="middle" fill="#dc2626">O'</text>
                      <text x="${(tx + 8).toFixed(1)}" y="${(ty - 4).toFixed(1)}" font-size="10" font-weight="bold" fill="#059669">T</text>
                      <text x="${((ox + ix) / 2 - 14).toFixed(1)}" y="${((oy + iy) / 2 - 6).toFixed(1)}" font-size="9.5" font-weight="bold" fill="#0f172a">${pick.R}-r</text>
                      <text x="${(hx + 6).toFixed(1)}" y="${((hy + iy) / 2 + 4).toFixed(1)}" font-size="9.5" font-weight="bold" fill="#dc2626">r</text>
                      <text x="${(tx + 12).toFixed(1)}" y="${((iy + ty) / 2).toFixed(1)}" font-size="9.5" font-weight="bold" fill="#059669">r</text>
                    </svg>
                  </div>
                `;

                const detailNote = is90
                  ? `中心角を2等分するので $\\angle HOO' = 45^\\circ$、接点 $H$ で $\\angle OHO' = 90^\\circ$。よって $\\triangle OHO'$ は $1:1:\\sqrt{2}$ の直角二等辺三角形になり、$OO' = \\sqrt{2}r$。`
                  : `中心角を2等分するので $\\angle HOO' = 30^\\circ$、接点 $H$ で $\\angle OHO' = 90^\\circ$。よって $\\triangle OHO'$ は $1:2:\\sqrt{3}$ の直角三角形になり、$OO' = 2r$。`;
                const eqText = is90 ? `\\sqrt{2}r = ${pick.R} - r` : `2r = ${pick.R} - r`;

                return {
                  pattern: 1,
                  problem: `
                    <div>
                      中心角 $${pick.angle}^\\circ$、半径 $${pick.R}$ のおうぎ形 $OAB$ の内部に、<strong>半径 $OA$、半径 $OB$、弧 $AB$ のすべてに接する</strong>円 $O'$ をかくとき、円 $O'$ の半径 $r$ を求めなさい。
                    </div>
                    ${problemSvg}
                  `,
                  answer: `<strong>$${pick.rText}$</strong>`,
                  explanation: `
                    <strong>① 弧と円が内接するときの中心間距離</strong><br>
                    おうぎ形の弧 $AB$ の端 $T$ まで線をのばすと $OT = ${pick.R}$。円 $O'$ の半径を $r$ とすると、$OO' = ${pick.R} - r$。<br>
                    <strong>② 直角三角形の辺の比を使う</strong><br>
                    ${detailNote}<br>
                    <strong>③ 方程式を解く</strong><br>
                    $${eqText}$ より、$r = ${pick.rText}$ になります。
                    ${expSvg}
                  `
                };
              }

              // pattern === 2: 長方形の内部に異なる2つの円（どちらも半径 < 短辺）を左右交互に接させながら斜めジグザグに外接させて積む
              const presets = [
                { r1: 6, r2: 3, diff: 3, count: 4 },
                { r1: 5, r2: 3, diff: 2, count: 5 },
                { r1: 7, r2: 4, diff: 3, count: 4 },
                { r1: 5, r2: 2, diff: 3, count: 4 },
                { r1: 6, r2: 4, diff: 2, count: 3 },
                { r1: 8, r2: 4, diff: 4, count: 3 }
              ];
              const pick = presets[randInt(0, presets.length - 1)];
              const radii = Array.from({ length: pick.count }, (_, idx) => (idx % 2 === 0 ? pick.r1 : pick.r2));

              const shortSide = pick.r1 + pick.r2 + pick.diff;
              const s = 8.0;
              const padX = 24;
              const padY = 36;
              const rw = shortSide * s;

              const centers = [];
              let cursorY = padY + radii[0] * s;
              for (let i = 0; i < radii.length; i++) {
                const r = radii[i];
                const rPx = r * s;
                const cy = cursorY;
                const cx = i % 2 === 0 ? padX + rPx : padX + rw - rPx;
                centers.push({ cx, cy, r, rPx });
                if (i < radii.length - 1) {
                  const nextR = radii[i + 1];
                  const dSum = (r + nextR) * s;
                  const diffPx = Math.abs((padX + rw - nextR * s) - (padX + rPx));
                  const dy = Math.sqrt(Math.max(0, dSum * dSum - diffPx * diffPx));
                  cursorY += dy;
                }
              }

              const last = centers[centers.length - 1];
              const rh = last.cy + last.rPx - padY;
              const vbW = Math.ceil(padX * 2 + rw);
              const vbH = Math.ceil(padY + rh + 16);

              const simplifySqrt = (n) => {
                let outside = 1;
                let inside = n;
                for (let k = 2; k * k <= inside; k++) {
                  while (inside % (k * k) === 0) {
                    outside *= k;
                    inside /= k * k;
                  }
                }
                return { outside, inside };
              };

              const dSumVal = pick.r1 + pick.r2;
              const dySq = dSumVal * dSumVal - pick.diff * pick.diff;
              const dySimp = simplifySqrt(dySq);
              const gapCount = pick.count - 1;
              const endSum = radii[0] + radii[radii.length - 1];
              const totalCoeff = dySimp.outside * gapCount;

              const dyText =
                dySimp.inside === 1
                  ? `${dySimp.outside}`
                  : dySimp.outside === 1
                    ? `\\sqrt{${dySimp.inside}}`
                    : `${dySimp.outside}\\sqrt{${dySimp.inside}}`;

              const dySvgText =
                dySimp.inside === 1
                  ? `${dySimp.outside}`
                  : dySimp.outside === 1
                    ? `√${dySimp.inside}`
                    : `${dySimp.outside}√${dySimp.inside}`;

              const answerText =
                dySimp.inside === 1
                  ? `${endSum + totalCoeff}`
                  : `${endSum} + ${totalCoeff}\\sqrt{${dySimp.inside}}`;

              const problemCirclesSvg = centers
                .map((c, idx) => {
                  const color = idx % 2 === 0 ? "#2563eb" : "#dc2626";
                  return `<circle cx="${c.cx.toFixed(1)}" cy="${c.cy.toFixed(1)}" r="${c.rPx.toFixed(1)}" fill="none" stroke="${color}" stroke-width="2"/>`;
                })
                .join("");

              const problemContactsSvg = centers
                .slice(0, -1)
                .map((c, idx) => {
                  const n = centers[idx + 1];
                  const t = c.rPx / (c.rPx + n.rPx);
                  const tx = c.cx + (n.cx - c.cx) * t;
                  const ty = c.cy + (n.cy - c.cy) * t;
                  return `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="2.8" fill="#059669"/>`;
                })
                .join("");

              const problemSvg = `
                <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a; color-scheme: light;">
                  <svg viewBox="0 0 ${vbW} ${vbH}" style="width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto; overflow: visible; background: #ffffff; color-scheme: light;">
                    <rect x="${padX}" y="${padY}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="none" stroke="#0f172a" stroke-width="2"/>
                    ${problemCirclesSvg}
                    ${problemContactsSvg}
                    <text x="${(vbW / 2).toFixed(1)}" y="21" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">短辺 = ${shortSide}（斜めジグザグ外接 ${pick.count} 個）</text>
                  </svg>
                </div>
              `;

              const c1 = centers[0];
              const c2 = centers[1];
              const hx = c2.cx;
              const hy = c1.cy;
              const t12 = c1.rPx / (c1.rPx + c2.rPx);
              const contact12X = c1.cx + (c2.cx - c1.cx) * t12;
              const contact12Y = c1.cy + (c2.cy - c1.cy) * t12;

              const expCirclesSvg = centers
                .map((c, idx) => {
                  const color = idx % 2 === 0 ? "#2563eb" : "#dc2626";
                  const opacity = idx <= 1 ? "1" : "0.35";
                  return `<circle cx="${c.cx.toFixed(1)}" cy="${c.cy.toFixed(1)}" r="${c.rPx.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${idx <= 1 ? "2" : "1.5"}" stroke-opacity="${opacity}"/>`;
                })
                .join("");

              const expSvg = `
                <div style="margin: 8px 0 4px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a; color-scheme: light;">
                  <svg viewBox="0 0 ${vbW} ${vbH}" style="width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto; overflow: visible; background: #ffffff; color-scheme: light;">
                    <rect x="${padX}" y="${padY}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
                    ${expCirclesSvg}
                    <polygon points="${c1.cx.toFixed(1)},${c1.cy.toFixed(1)} ${hx.toFixed(1)},${hy.toFixed(1)} ${c2.cx.toFixed(1)},${c2.cy.toFixed(1)}" fill="#fef3c7" fill-opacity="0.85" stroke="#d97706" stroke-width="2"/>
                    <circle cx="${c1.cx.toFixed(1)}" cy="${c1.cy.toFixed(1)}" r="2.6" fill="#2563eb"/>
                    <circle cx="${c2.cx.toFixed(1)}" cy="${c2.cy.toFixed(1)}" r="2.6" fill="#dc2626"/>
                    <circle cx="${contact12X.toFixed(1)}" cy="${contact12Y.toFixed(1)}" r="3" fill="#059669"/>
                    <text x="${(c1.cx - 10).toFixed(1)}" y="${(c1.cy + 4).toFixed(1)}" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#2563eb">O₁</text>
                    <text x="${(c2.cx + 10).toFixed(1)}" y="${(c2.cy + 4).toFixed(1)}" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#dc2626">O₂</text>
                    <text x="${(hx + 8).toFixed(1)}" y="${(hy + 4).toFixed(1)}" font-size="9.5" font-weight="bold" fill="#d97706">H</text>
                    <text x="${((c1.cx + hx) / 2).toFixed(1)}" y="${(hy - 5).toFixed(1)}" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">${pick.diff}</text>
                    <text x="${(hx + 5).toFixed(1)}" y="${((hy + c2.cy) / 2 + 3).toFixed(1)}" font-size="9.5" font-weight="bold" fill="#d97706">${dySvgText}</text>
                    <text x="${((c1.cx + c2.cx) / 2 - 10).toFixed(1)}" y="${((c1.cy + c2.cy) / 2 + 8).toFixed(1)}" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#059669">${dSumVal}</text>
                  </svg>
                </div>
              `;

              return {
                pattern: 2,
                problem: `
                  <div>
                    短辺が $${shortSide}$ の長方形の内部に、半径 $${pick.r1}$ と半径 $${pick.r2}$ の円を交互に $${pick.count}$ 個並べ、隣り合う円どうしを<strong>斜めジグザグに外接</strong>させる。一番上の円は左の長辺に、次の円は右の長辺に、と交互に長辺に接するように配置したとき、長方形の縦の長さを求めなさい。
                  </div>
                  ${problemSvg}
                `,
                answer: `<strong>$${answerText}$</strong>`,
                explanation: `
                  <strong>① 隣り合う2つの円の中心の「横の差」を求める</strong><br>
                  短辺が $${shortSide}$ なので、左辺と右辺に交互に接する2つの円の中心の横の差は、<br>
                  $${shortSide} - ${pick.r1} - ${pick.r2} = ${pick.diff}$。<br>
                  <strong>② 中心の「縦の間隔」を三平方の定理で求める</strong><br>
                  外接する2つの円の中心間距離は $${pick.r1} + ${pick.r2} = ${dSumVal}$ なので、<br>
                  縦の間隔 $= \\sqrt{${dSumVal}^2 - ${pick.diff}^2} = \\sqrt{${dySq}} = ${dyText}$。<br>
                  <strong>③ 全体の縦の長さを足す</strong><br>
                  隣り合う円の組み合わせが $${gapCount}$ 組あるので、縦の間隔の合計は $${dyText} \\times ${gapCount}$。<br>
                  これに一番上の円の半径 $${radii[0]}$ と一番下の円の半径 $${radii[radii.length - 1]}$ を足すと、<br>
                  $${radii[0]} + ${radii[radii.length - 1]} + ${dyText} \\times ${gapCount} = ${answerText}$ になります。
                  ${expSvg}
                `
              };
            }
          },
          "等円並列": {
            category: "円",
            level: "難関私立",
            formula: (function () {
              // 三角形ABC（AB=13, BC=14, AC=15, BH=5, HC=9, h=12）
              const bx = 36, by = 182, basePx = 268;
              const cx = bx + basePx;
              const ax = bx + (5 / 14) * basePx;
              const ay = by - 154;

              // 半角の正接から BT, CS の比率を厳密計算
              const angB = Math.atan2(by - ay, ax - bx);
              const angC = Math.atan2(by - ay, cx - ax);
              const cotHalfB = 1 / Math.tan(angB / 2); // 3/2
              const cotHalfC = 1 / Math.tan(angC / 2); // 2

              // BT + 6r + CS = basePx
              const rPx = basePx / (cotHalfB + 6 + cotHalfC);
              const cy = by - rPx;
              const btPx = rPx * cotHalfB;
              const csPx = rPx * cotHalfC;

              const px = bx + btPx;
              const qx = cx - csPx;
              const stepPx = (qx - px) / 3; // = 2 * rPx

              const triCirclesSvg = Array.from({ length: 4 }, (_, i) => {
                const x = px + i * stepPx;
                return `<circle cx="${x.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rPx.toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.8"/>`;
              }).join("");

              const pqPointsSvg = `
                <line x1="${px.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${qx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="3,2"/>
                <line x1="${px.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${px.toFixed(1)}" y2="${by}" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="2,2"/>
                <line x1="${qx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${qx.toFixed(1)}" y2="${by}" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="2,2"/>
                <circle cx="${px.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.6" fill="#1d4ed8"/>
                <circle cx="${qx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.6" fill="#1d4ed8"/>
                <text x="${(px - 10).toFixed(1)}" y="${(cy - 5).toFixed(1)}" font-size="10" font-weight="bold" fill="#1d4ed8">P</text>
                <text x="${(px - 4).toFixed(1)}" y="${by + 12}" font-size="10" font-weight="bold" fill="#1d4ed8">T</text>
                <text x="${(qx + 5).toFixed(1)}" y="${(cy - 5).toFixed(1)}" font-size="10" font-weight="bold" fill="#1d4ed8">Q</text>
                <text x="${(qx - 4).toFixed(1)}" y="${by + 12}" font-size="10" font-weight="bold" fill="#1d4ed8">S</text>
              `;

              // 内接円（3辺すべてに接する厳密な内心 I と半径 rIn）
              const sideA = Math.hypot(cx - bx, 0);          // BC
              const sideB = Math.hypot(cx - ax, ay - by);    // CA
              const sideC = Math.hypot(ax - bx, ay - by);    // AB
              const perim = sideA + sideB + sideC;
              const ix = (sideB * bx + sideC * cx + sideA * ax) / perim;
              const iy = (sideB * by + sideC * by + sideA * ay) / perim;
              const rIn = by - iy;

              const baseTriSvg = `
                <polygon points="${ax.toFixed(1)},${ay.toFixed(1)} ${bx},${by} ${cx},${by}" fill="none" stroke="#0f172a" stroke-width="2"/>
                <line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${ax.toFixed(1)}" y2="${by}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,2"/>
                <text x="${(ax - 8).toFixed(1)}" y="${(ay - 5).toFixed(1)}" font-size="10.5" font-weight="bold" fill="#0f172a">A</text>
                <text x="${bx - 13}" y="${by + 5}" font-size="10.5" font-weight="bold" fill="#0f172a">B</text>
                <text x="${cx + 6}" y="${by + 5}" font-size="10.5" font-weight="bold" fill="#0f172a">C</text>
                <text x="${(bx + basePx / 2).toFixed(1)}" y="${by + 24}" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f172a">BC = 14（AB = 13, AC = 15）</text>
              `;

              const incircleLayerSvg = `
                <circle cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" r="${rIn.toFixed(1)}" fill="none" stroke="#059669" stroke-width="2"/>
                <line x1="${ix.toFixed(1)}" y1="${iy.toFixed(1)}" x2="${ix.toFixed(1)}" y2="${by}" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3,2"/>
                <line x1="${bx}" y1="${by}" x2="${ix.toFixed(1)}" y2="${iy.toFixed(1)}" stroke="#d97706" stroke-width="1.5"/>
                <line x1="${cx}" y1="${by}" x2="${ix.toFixed(1)}" y2="${iy.toFixed(1)}" stroke="#d97706" stroke-width="1.5"/>
                <circle cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" r="2.8" fill="#059669"/>
                <circle cx="${ix.toFixed(1)}" cy="${by}" r="2.8" fill="#dc2626"/>
                <text x="${(ix + 7).toFixed(1)}" y="${(iy - 4).toFixed(1)}" font-size="10" font-weight="bold" fill="#059669">I</text>
                <text x="${(ix + 4).toFixed(1)}" y="${by + 12}" font-size="10" font-weight="bold" fill="#dc2626">D</text>
              `;

              const mkBtnHandler = (mode) =>
                `var box=this.parentNode.parentNode;var svg=box.querySelector('svg');var l1=svg.querySelector('.eq-l1');var l2=svg.querySelector('.eq-l2');l1.style.display=(${mode}===1||${mode}===3)?'inline':'none';l2.style.display=(${mode}===2||${mode}===3)?'inline':'none';var bs=this.parentNode.children;var cs=['#2563eb','#059669','#d97706'];for(var i=0;i<bs.length;i++){var on=(i===${mode}-1);bs[i].style.background=on?cs[i]:'#ffffff';bs[i].style.color=on?'#ffffff':cs[i];}`;

              return `
                <div style="line-height: 1.75;">
                  <strong>同じ半径 $r$ の円（等円）をぴったり並べるときの基本：</strong><br>
                  ・<strong>横一列に $n$ 個</strong>：中心どうしの距離は $2r$、全体の幅は $2rn$。ぴったり囲むひもの長さは $2\\pi r + 2r \\times (n - 1) \\times 2$。<br>
                  ・<strong>三角に積む（2段・3段）</strong>：隣り合う3つの円の中心を結ぶと、1辺 $2r$ の<strong>正三角形</strong>ができる。1段ふえるごとの高さは $\\sqrt{3}r$。<br>
                  ・<strong>菱形と組み合わせる</strong>：内角 $60^\\circ$ の菱形は、1つの対角線で<strong>正三角形2個</strong>に分けて考える。<br>
                  <div style="margin: 10px 0 8px 0; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px;">
                      <div style="border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px; background: #ffffff;">
                        <svg viewBox="0 0 184 128" style="width: 100%; height: auto; display: block; background: #ffffff; color-scheme: light;">
                          <rect x="26" y="36" width="132" height="44" rx="22" ry="22" fill="none" stroke="#059669" stroke-width="2.2"/>
                          <circle cx="48" cy="58" r="22" fill="none" stroke="#2563eb" stroke-width="1.8"/>
                          <circle cx="92" cy="58" r="22" fill="none" stroke="#2563eb" stroke-width="1.8"/>
                          <circle cx="136" cy="58" r="22" fill="none" stroke="#2563eb" stroke-width="1.8"/>
                          <text x="92" y="102" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">曲線＝円周1個分(2πr)</text>
                          <text x="92" y="116" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#059669">直線＝中心の合計×2</text>
                        </svg>
                      </div>
                      <div style="border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px; background: #ffffff;">
                        <svg viewBox="0 0 184 128" style="width: 100%; height: auto; display: block; background: #ffffff; color-scheme: light;">
                          <circle cx="68" cy="78" r="24" fill="none" stroke="#2563eb" stroke-width="1.8"/>
                          <circle cx="116" cy="78" r="24" fill="none" stroke="#2563eb" stroke-width="1.8"/>
                          <circle cx="92" cy="36.4" r="24" fill="none" stroke="#2563eb" stroke-width="1.8"/>
                          <polygon points="68,78 116,78 92,36.4" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="1.8"/>
                          <text x="92" y="116" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">1段の高さ＝√3 r</text>
                        </svg>
                      </div>
                    </div>

                    <div style="margin-top: 10px; border-top: 1px dashed #cbd5e1; padding-top: 8px;">
                      <div style="font-size: 12px; font-weight: bold; color: #1e293b; margin-bottom: 6px;">
                        応用問題（典型パターン）：三辺が13、14、15の三角形ABCのBCに接するように円が4個並列している（左端の円の中心を $P$、垂線の足を $T$、右端の円の中心を $Q$、垂線の足を $S$ とし、$P$ は $AB$、$Q$ は $AC$ に接する）。その時の円の半径 $r$ を求めなさい。
                      </div>
                      <div style="display: flex; gap: 6px; justify-content: center; margin-bottom: 8px; flex-wrap: wrap;">
                        <button type="button" onclick="${mkBtnHandler(1)}" style="padding: 4px 10px; font-size: 11px; font-weight: bold; border: 1px solid #2563eb; background: #2563eb; color: #ffffff; border-radius: 4px; cursor: pointer;">ボタン1：もとの問題</button>
                        <button type="button" onclick="${mkBtnHandler(2)}" style="padding: 4px 10px; font-size: 11px; font-weight: bold; border: 1px solid #059669; background: #ffffff; color: #059669; border-radius: 4px; cursor: pointer;">ボタン2：内心I・垂線D</button>
                        <button type="button" onclick="${mkBtnHandler(3)}" style="padding: 4px 10px; font-size: 11px; font-weight: bold; border: 1px solid #d97706; background: #ffffff; color: #d97706; border-radius: 4px; cursor: pointer;">ボタン3：重ねた図</button>
                      </div>
                      <svg viewBox="0 0 340 216" style="width: 100%; max-width: 360px; height: auto; display: block; margin: 0 auto; background: #ffffff; color-scheme: light;">
                        ${baseTriSvg}
                        <g class="eq-l1">${triCirclesSvg}${pqPointsSvg}</g>
                        <g class="eq-l2" style="display:none;">${incircleLayerSvg}</g>
                      </svg>
                      <div style="font-size: 12px; color: #334155; margin-top: 6px; line-height: 1.65;">
                        <strong>【解説】</strong><br>
                        ボタン2の図で、内心 $I$ から $BC$ に下ろした垂線の足を $D$ とすると、$\\angle B, \\angle C$ の二等分線上に $I, P, Q$ があるので、$\\triangle BID \\sim \\triangle BPT$、$\\triangle CID \\sim \\triangle CQS$ が成り立ちます。<br>
                        ① <strong>$BT$ を $r$ で表す</strong>：三辺 $13, 14, 15$ の $\\triangle ABC$ で $BC$ への垂線の足を $H$ とすると $BH = 5, AH = 12$。内接円の接線と直角三角形の比から $BD : ID = 5 : 12$ に加え、$\\triangle BID \\sim \\triangle BPT$ の辺の比（底辺と高さの対応：$\\dfrac{BT}{PT} = \\dfrac{3}{2}$、$PT = r$）より、$BT = \\dfrac{3}{2}r$。<br>
                        ② <strong>$PQ$（中心同士を結んだ長さ）</strong>：4個の等円が互いに外接しているので、隣り合う中心間距離は $2r$。よって $PQ = 3 \\times 2r = 6r$。<br>
                        ③ <strong>$CS$ を $r$ で表す</strong>：$CH = 9$、$CH : AH = 9 : 12 = 3 : 4$ と $\\triangle CID \\sim \\triangle CQS$ の辺の比（$\\dfrac{CS}{QS} = 2$、$QS = r$）より、$CS = 2r$。<br>
                        ④ <strong>$BT + PQ + CS = 14$ を解く</strong>：<br>
                        $\\dfrac{3}{2}r + 6r + 2r = 14 \\implies \\dfrac{19}{2}r = 14 \\implies r = \\dfrac{28}{19}$。
                      </div>
                    </div>
                  </div>
                </div>
              `;
            })(),
            selfCheck: [
              "外接する同じ半径の円どうしの中心間距離が 2r になっているか？",
              "ひもの長さを求めるとき、直線部分と曲線部分（合計で円1個分）を分けて考えたか？",
              "高さや縦の長さを求めるとき、一番上の半径 r と一番下の半径 r を足し忘れていないか？"
            ],
            _lastPattern: -1,
            generateRandom: function () {
              const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
              const candidates = [0, 1, 2, 3].filter((p) => p !== this._lastPattern);
              const pattern = candidates[randInt(0, candidates.length - 1)];
              this._lastPattern = pattern;

              if (pattern === 0) {
                const r = randInt(2, 6);
                const n = randInt(2, 5);
                const straightOne = 2 * r * (n - 1);
                const straightTotal = straightOne * 2;
                const curve = 2 * r;
                const ansText = `${curve}\\pi + ${straightTotal}`;
                const rPx = 22, padX = 20, padY = 34, dPx = rPx * 2;
                const totalW = dPx * n, vbW = padX * 2 + totalW, vbH = padY + dPx + 20;
                const circles = Array.from({ length: n }, (_, i) =>
                  `<circle cx="${padX + rPx + i * dPx}" cy="${padY + rPx}" r="${rPx}" fill="none" stroke="#2563eb" stroke-width="2"/>`
                ).join("");
                return {
                  pattern: 0,
                  problem: `<div>半径 $${r}\\text{ cm}$ の円柱を $${n}$ 本、横一列にぴったり並べて、まわりをひもで1周しばる。ひもの長さは何 $\\text{cm}$ か求めなさい。</div><div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;"><svg viewBox="0 0 ${vbW} ${vbH}" style="width:100%;max-width:340px;height:auto;display:block;margin:0 auto;"><rect x="${padX}" y="${padY}" width="${totalW}" height="${dPx}" rx="${rPx}" ry="${rPx}" fill="none" stroke="#059669" stroke-width="2.2"/>${circles}<text x="${vbW / 2}" y="20" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">半径 ${r} の円を横に ${n} 個並べる</text></svg></div>`,
                  answer: `<strong>$${ansText}\\text{ cm}$</strong>`,
                  explanation: `直線部分 $${straightTotal}\\text{ cm}$ ＋ 曲線部分 $${curve}\\pi\\text{ cm}$ ＝ <strong>$${ansText}\\text{ cm}$</strong>。`
                };
              }

              if (pattern === 1) {
                const r = randInt(2, 6);
                const rows = randInt(2, 3);
                const sqrtCoeff = r * (rows - 1);
                const endSum = 2 * r;
                const ansText = `${endSum} + ${sqrtCoeff}\\sqrt{3}`;
                const rPx = rows === 2 ? 26 : 22, dPx = rPx * 2, dyPx = Math.sqrt(3) * rPx;
                const padX = 28, padY = 34, vbW = padX * 2 + rows * dPx, vbH = padY + (rows - 1) * dyPx + dPx + 18;
                const allCircles = [];
                for (let row = 0; row < rows; row++) {
                  const countInRow = row + 1;
                  const cy = padY + rPx + row * dyPx;
                  const rowStartX = vbW / 2 - ((countInRow - 1) * dPx) / 2;
                  for (let j = 0; j < countInRow; j++) allCircles.push({ cx: rowStartX + j * dPx, cy });
                }
                const circlesSvg = allCircles.map((c) => `<circle cx="${c.cx.toFixed(1)}" cy="${c.cy.toFixed(1)}" r="${rPx}" fill="none" stroke="#2563eb" stroke-width="2"/>`).join("");
                const baseLineY = padY + (rows - 1) * dyPx + dPx;
                return {
                  pattern: 1,
                  problem: `<div>半径 $${r}\\text{ cm}$ の円を $${rows}$ 段ぴったり積んだときの全体の高さを求めなさい。</div><div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;"><svg viewBox="0 0 ${vbW} ${vbH}" style="width:100%;max-width:300px;height:auto;display:block;margin:0 auto;"><line x1="${padX - 10}" y1="${baseLineY.toFixed(1)}" x2="${vbW - padX + 10}" y2="${baseLineY.toFixed(1)}" stroke="#0f172a" stroke-width="2"/>${circlesSvg}<text x="${vbW / 2}" y="20" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">半径 ${r} の円を ${rows} 段積んだ全体の高さ</text></svg></div>`,
                  answer: `<strong>$${ansText}\\text{ cm}$</strong>`,
                  explanation: `1段の高さ $\\sqrt{3}r$ が $${rows - 1}$ 回分と上下の半径 $2r$ を足して <strong>$${ansText}\\text{ cm}$</strong>。`
                };
              }

              if (pattern === 2) {
                // パターン3：図は変更せず、数値バリエーションを拡充、答えは展開した和の形
                const presets = [
                  { rLabel: "1",               dLabel: "2",               aTerm: "2",               bTerm: "2\\sqrt{2}" },
                  { rLabel: "2",               dLabel: "4",               aTerm: "4",               bTerm: "4\\sqrt{2}" },
                  { rLabel: "3",               dLabel: "6",               aTerm: "6",               bTerm: "6\\sqrt{2}" },
                  { rLabel: "4",               dLabel: "8",               aTerm: "8",               bTerm: "8\\sqrt{2}" },
                  { rLabel: "5",               dLabel: "10",              aTerm: "10",              bTerm: "10\\sqrt{2}" },
                  { rLabel: "6",               dLabel: "12",              aTerm: "12",              bTerm: "12\\sqrt{2}" },
                  { rLabel: "7",               dLabel: "14",              aTerm: "14",              bTerm: "14\\sqrt{2}" },
                  { rLabel: "8",               dLabel: "16",              aTerm: "16",              bTerm: "16\\sqrt{2}" },
                  { rLabel: "\\dfrac{3}{2}",   dLabel: "3",               aTerm: "3",               bTerm: "3\\sqrt{2}" },
                  { rLabel: "\\dfrac{5}{2}",   dLabel: "5",               aTerm: "5",               bTerm: "5\\sqrt{2}" },
                  { rLabel: "\\sqrt{2}",       dLabel: "2\\sqrt{2}",      aTerm: "2\\sqrt{2}",      bTerm: "4" },
                  { rLabel: "2\\sqrt{3}",      dLabel: "4\\sqrt{3}",      aTerm: "4\\sqrt{3}",      bTerm: "4\\sqrt{6}" }
                ];
                const pick = presets[randInt(0, presets.length - 1)];
                const R = 28;
                const cx = 160, cy = 136;

                const centers = [
                  { x: cx - R, y: cy - R },
                  { x: cx + R, y: cy - R },
                  { x: cx + R, y: cy + R },
                  { x: cx - R, y: cy + R }
                ];

                const halfDiag = R * (1 + Math.SQRT2) * Math.SQRT2;
                const rhombusPts = [
                  `${(cx - halfDiag).toFixed(1)},${cy}`,
                  `${cx},${(cy - halfDiag).toFixed(1)}`,
                  `${(cx + halfDiag).toFixed(1)},${cy}`,
                  `${cx},${(cy + halfDiag).toFixed(1)}`
                ].join(" ");

                const vbH = Math.ceil(cy + halfDiag + 24);
                const circlesSvg = centers
                  .map((c) => `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${R}" fill="none" stroke="#2563eb" stroke-width="2"/>`)
                  .join("");

                const outerSideText = `${pick.aTerm} + ${pick.bTerm}`;

                return {
                  pattern: 2,
                  problem: `
                    <div>菱形の4辺と互いに外接するように、半径 $${pick.rLabel}\\text{ cm}$ の円が4個入っている。外側の菱形の1辺の長さを求めなさい。</div>
                    <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px;">
                      <svg viewBox="0 0 320 ${vbH}" style="width: 100%; max-width: 340px; height: auto; display: block; margin: 0 auto; overflow: visible; background: #ffffff;">
                        <polygon points="${rhombusPts}" fill="none" stroke="#0f172a" stroke-width="2"/>
                        ${circlesSvg}
                        <text x="${cx}" y="20" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">菱形と接する半径 ${pick.rLabel.replace(/\\dfrac\{(\d+)\}\{(\d+)\}/, "$1/$2").replace(/\\sqrt\{(\d+)\}/, "√$1")} の等円 4 個</text>
                      </svg>
                    </div>
                  `,
                  answer: `<strong>$${outerSideText}\\text{ cm}$</strong>`,
                  explanation: `
                    <strong>① 4円の中心を結ぶ図形</strong><br>
                    互いに外接する等円の中心間距離は $2r = ${pick.dLabel}\\text{ cm}$。上下・左右に並ぶ4円の中心を結ぶと、対角線どうしが直交する菱形ができる。<br>
                    <strong>② 接線から外側の辺までの広がり</strong><br>
                    菱形の各辺は円に接しているため、中心線から辺までの垂直距離は $r$。斜め45°方向の頂点側の張り出し分は $\\sqrt{2}r$ になる。<br>
                    <strong>③ 外側の菱形の1辺</strong><br>
                    $2r + 2\\sqrt{2}r = ${pick.aTerm} + ${pick.bTerm} =$ <strong>$${outerSideText}\\text{ cm}$</strong> になる。
                  `
                };
              }

              // pattern === 3：応用問題の数値違い（解説を公式と同様の4段階に統一）
              const presets = [
                { a: 13, b: 14, c: 15, bh: 5,  h: 12, count: 4, cotB: 1.5, cotC: 2.0, cotBText: "\\dfrac{3}{2}", cotCText: "2", ratioBText: "5 : 12", ratioCText: "9 : 12 = 3 : 4" },
                { a: 26, b: 28, c: 30, bh: 10, h: 24, count: 4, cotB: 1.5, cotC: 2.0, cotBText: "\\dfrac{3}{2}", cotCText: "2", ratioBText: "10 : 24", ratioCText: "18 : 24 = 3 : 4" },
                { a: 10, b: 12, c: 10, bh: 6,  h: 8,  count: 4, cotB: 1.0, cotC: 1.0, cotBText: "1",           cotCText: "1", ratioBText: "6 : 8",   ratioCText: "6 : 8 = 3 : 4" }
              ];
              const pick = presets[randInt(0, presets.length - 1)];
              const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));

              const centerSpanCoeff = 2 * (pick.count - 1);
              const totalCoeffNum = Math.round((pick.cotB + centerSpanCoeff + pick.cotC) * 2);
              const totalCoeffDen = 2;
              const num = pick.b * totalCoeffDen;
              const den = totalCoeffNum;
              const g = gcd(num, den);
              const rNum = num / g, rDen = den / g;
              const rText = rDen === 1 ? `${rNum}` : `\\dfrac{${rNum}}{${rDen}}`;

              const bx = 36, by = 182, basePx = 268;
              const cx = bx + basePx;
              const ax = bx + (pick.bh / pick.b) * basePx;
              const ay = by - 154;
              const angB = Math.atan2(by - ay, ax - bx);
              const angC = Math.atan2(by - ay, cx - ax);
              const cotHalfB = 1 / Math.tan(angB / 2);
              const cotHalfC = 1 / Math.tan(angC / 2);
              const rPx = basePx / (cotHalfB + centerSpanCoeff + cotHalfC);
              const cy = by - rPx;
              const px = bx + rPx * cotHalfB;
              const qx = cx - rPx * cotHalfC;
              const stepPx = (qx - px) / (pick.count - 1);
              const triCircles = Array.from({ length: pick.count }, (_, i) =>
                `<circle cx="${(px + i * stepPx).toFixed(1)}" cy="${cy.toFixed(1)}" r="${rPx.toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.8"/>`
              ).join("");

              return {
                pattern: 3,
                problem: `
                  <div>三辺が $${pick.a}, ${pick.b}, ${pick.c}$ の三角形 $ABC$ の辺 $BC$ に接するように、同じ半径 $r$ の円が $${pick.count}$ 個並列している（左端の円の中心を $P$、垂線の足を $T$、右端の円の中心を $Q$、垂線の足を $S$ とし、$P$ は $AB$、$Q$ は $AC$ に接する）。半径 $r$ を求めなさい。</div>
                  <div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                    <svg viewBox="0 0 340 216" style="width:100%;max-width:360px;height:auto;display:block;margin:0 auto;">
                      <polygon points="${ax.toFixed(1)},${ay.toFixed(1)} ${bx},${by} ${cx},${by}" fill="none" stroke="#0f172a" stroke-width="2"/>
                      <line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${ax.toFixed(1)}" y2="${by}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,2"/>
                      ${triCircles}
                      <line x1="${px.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${qx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="3,2"/>
                      <circle cx="${px.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.5" fill="#1d4ed8"/>
                      <circle cx="${qx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.5" fill="#1d4ed8"/>
                      <text x="${(px - 10).toFixed(1)}" y="${(cy - 5).toFixed(1)}" font-size="10" font-weight="bold" fill="#1d4ed8">P</text>
                      <text x="${(px - 4).toFixed(1)}" y="${by + 12}" font-size="10" font-weight="bold" fill="#1d4ed8">T</text>
                      <text x="${(qx + 5).toFixed(1)}" y="${(cy - 5).toFixed(1)}" font-size="10" font-weight="bold" fill="#1d4ed8">Q</text>
                      <text x="${(qx - 4).toFixed(1)}" y="${by + 12}" font-size="10" font-weight="bold" fill="#1d4ed8">S</text>
                      <text x="${(ax - 8).toFixed(1)}" y="${(ay - 5).toFixed(1)}" font-size="10.5" font-weight="bold" fill="#0f172a">A</text>
                      <text x="${bx - 13}" y="${by + 5}" font-size="10.5" font-weight="bold" fill="#0f172a">B</text>
                      <text x="${cx + 6}" y="${by + 5}" font-size="10.5" font-weight="bold" fill="#0f172a">C</text>
                      <text x="${(bx + basePx / 2).toFixed(1)}" y="${by + 24}" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f172a">BC = ${pick.b}</text>
                    </svg>
                  </div>
                `,
                answer: `<strong>$r = ${rText}$</strong>`,
                explanation: `
                  内接円の中心（内心 $I$）から $BC$ への垂線の足を $D$ とすると、$\\triangle BID \\sim \\triangle BPT$、$\\triangle CID \\sim \\triangle CQS$ が成り立ちます。<br>
                  ① <strong>$BT$ を $r$ で表す</strong>：垂線の比 $${pick.ratioBText}$ と $\\triangle BID \\sim \\triangle BPT$（$PT = r$）より、$BT = ${pick.cotBText}r$。<br>
                  ② <strong>$PQ$（中心同士を結んだ長さ）</strong>：${pick.count} 個の等円が互いに外接しているので、$PQ = ${centerSpanCoeff}r$。<br>
                  ③ <strong>$CS$ を $r$ で表す</strong>：垂線の比 $${pick.ratioCText}$ と $\\triangle CID \\sim \\triangle CQS$（$QS = r$）より、$CS = ${pick.cotCText}r$。<br>
                  ④ <strong>$BT + PQ + CS = ${pick.b}$ を解く</strong>：<br>
                  $${pick.cotBText}r + ${centerSpanCoeff}r + ${pick.cotCText}r = ${pick.b} \\implies \\dfrac{${totalCoeffNum}}{2}r = ${pick.b} \\implies r = ${rText}$。
                `
              };
            }
          },
          "ゆで卵の形": {
            category: "円",
            level: "難関私立",
            formula: `
                <div style="line-height: 1.65;">
                    <strong>ゆで卵の形（内接する 2 円と接線・角の二等分線）：</strong><br>
                    ・<strong>基本の性質：</strong>2 つの円が点 P で<strong>内接</strong>し、大円の中で小円に接する直線（接点 T）が大円と 2 点 A、B で交わるとき、<strong>内接している点 P と接点 T を結ぶと、∠APB の二等分線になる</strong>（∠APT ＝ ∠BPT）。<br>
                    ・<strong>角の二等分線の定理の活用：</strong>PT が ∠APB の二等分線なので、△PAB において <strong>AT ： BT ＝ AP ： BP</strong> が成り立つ。
                </div>

                <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        点 P で内接する 2 円と接点 T を結ぶと ∠APB の二等分線になる
                    </div>
                    <svg viewBox="0 0 260 166" width="260" height="166" style="width: 100%; max-width: 280px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                        <!-- 大円：中心 (130, 80), 半径 R=56 / 小円：中心 (130, 100), 半径 r=36（P(130, 136) で内接） -->
                        <!-- 接点 T(154.1, 73.2) における厳密な接線と大円の交点：A(105.6, 29.6), B(182.7, 99.0) -->
                        <circle cx="130" cy="80" r="56" fill="#eff6ff" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.7"/>
                        <circle cx="130" cy="100" r="36" fill="#fef3c7" fill-opacity="0.65" stroke="#d97706" stroke-width="1.6"/>

                        <!-- 小円に T(154.1, 73.2) で厳密に接する傾いた弦 AB -->
                        <line x1="105.6" y1="29.6" x2="182.7" y2="99.0" stroke="#0f172a" stroke-width="1.65"/>

                        <!-- PA, PB と角の二等分線 PT -->
                        <line x1="130" y1="136" x2="105.6" y2="29.6" stroke="#2563eb" stroke-width="1.5"/>
                        <line x1="130" y1="136" x2="182.7" y2="99.0" stroke="#2563eb" stroke-width="1.5"/>
                        <line x1="130" y1="136" x2="168.4" y2="35.9" stroke="#dc2626" stroke-width="2.0" stroke-dasharray="4,2"/>

                        <!-- 二等分線等角マーク（・）：∠APT と ∠BPT の内側にフィット -->
                        <circle cx="130.5" cy="119.5" r="1.9" fill="#dc2626"/>
                        <circle cx="141.0" cy="121.8" r="1.9" fill="#dc2626"/>

                        <!-- 点 P, T, A, B -->
                        <circle cx="130" cy="136" r="2.8" fill="#dc2626"/>
                        <circle cx="154.1" cy="73.2" r="2.8" fill="#d97706"/>
                        <circle cx="105.6" cy="29.6" r="2.5" fill="#0f172a"/>
                        <circle cx="182.7" cy="99.0" r="2.5" fill="#0f172a"/>

                        <!-- ラベル -->
                        <text x="130" y="148" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">P</text>
                        <text x="158" y="63" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">T</text>
                        <text x="97" y="23" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">A</text>
                        <text x="192" y="104" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">B</text>
                    </svg>
                    <div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #dc2626;">
                        内接点 P と接点 T を結ぶと ∠APT ＝ ∠BPT（∠APB の二等分線）
                    </div>
                </div>

                <div style="margin-top: 10px; line-height: 1.65;">
                    <strong>【証明】</strong><br>
                    内接点 P を通り、大円・小円に共通な接線 PQ をひき、小円と線分 BP の交点を S とする。<br>
                    ・<strong>接弦定理</strong>より、大円において <strong>∠QPA ＝ ∠ATP</strong>（×） … ①<br>
                    ・同じく<strong>接弦定理</strong>より、小円において <strong>∠QPS ＝ ∠TSP</strong> … ②<br>
                    ここで、∠QPA と ∠QPS は同じ角なので、①・②より <strong>∠ATP ＝ ∠TSP</strong> である。<br>
                    また、∠P（・）は共通なので 2 組の角がそれぞれ等しく、<strong>△ATP ∽ △TSP</strong> となる。<br>
                    相似な三角形の対応する角は等しいので、<strong>∠APT ＝ ∠TPS（＝ ∠BPT）</strong>（・） となり、PT は ∠APB の二等分線である。
                </div>

                <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        接弦定理と △ATP ∽ △TSP による証明の図
                    </div>
                    <svg viewBox="0 0 260 172" width="260" height="172" style="width: 100%; max-width: 280px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                        <!-- 大円・小円・接線 AB は上図と完全に同じ配置 -->
                        <circle cx="130" cy="80" r="56" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.65"/>
                        <circle cx="130" cy="100" r="36" fill="#fef3c7" fill-opacity="0.55" stroke="#d97706" stroke-width="1.55"/>

                        <!-- 小円に T(154.1, 73.2) で厳密に接する傾いた弦 AB -->
                        <line x1="105.6" y1="29.6" x2="182.7" y2="99.0" stroke="#0f172a" stroke-width="1.55"/>

                        <!-- P を通る大円・小円の共通接線 PQ（水平線 y=136） -->
                        <line x1="56" y1="136" x2="204" y2="136" stroke="#059669" stroke-width="1.65"/>

                        <!-- PA, PB, PT, TS（S は小円と PB の正確な交点：(163.9, 112.2)） -->
                        <line x1="130" y1="136" x2="105.6" y2="29.6" stroke="#2563eb" stroke-width="1.5"/>
                        <line x1="130" y1="136" x2="182.7" y2="99.0" stroke="#2563eb" stroke-width="1.5"/>
                        <line x1="130" y1="136" x2="154.1" y2="73.2" stroke="#dc2626" stroke-width="1.85"/>
                        <line x1="154.1" y1="73.2" x2="163.9" y2="112.2" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3,2"/>

                        <!-- 二等分線等角マーク（・）：∠APT と ∠BPT の内側にフィット -->
                        <circle cx="130.5" cy="119.5" r="1.9" fill="#dc2626"/>
                        <circle cx="141.0" cy="121.8" r="1.9" fill="#dc2626"/>

                        <!-- 接弦定理等角マーク（×）：∠QPA と ∠ATP の内側にフィット -->
                        <g stroke="#059669" stroke-width="1.3" stroke-linecap="round">
                            <line x1="116.8" y1="131.5" x2="119.6" y2="134.3"/>
                            <line x1="119.6" y1="131.5" x2="116.8" y2="134.3"/>
                            <line x1="142.4" y1="78.2" x2="145.2" y2="81.0"/>
                            <line x1="145.2" y1="78.2" x2="142.4" y2="81.0"/>
                        </g>

                        <!-- △マーク（指定3か所のみ：∠PAT、∠PTS、PBと大円の接線PQがつくる角） -->
                        <!-- 1. ∠PAT 内側 -->
                        <polygon points="112.3,40.1 110.4,43.5 114.2,43.5" fill="none" stroke="#059669" stroke-width="1.25" stroke-linejoin="round"/>
                        <!-- 2. ∠PTS 内側 -->
                        <polygon points="153.3,84.4 151.4,87.8 155.2,87.8" fill="none" stroke="#059669" stroke-width="1.25" stroke-linejoin="round"/>
                        <!-- 3. PB と大円の接線 PQ が織りなす角（Pの右側）の内側 -->
                        <polygon points="147.1,128.6 145.2,132.0 149.0,132.0" fill="none" stroke="#059669" stroke-width="1.25" stroke-linejoin="round"/>

                        <!-- 頂点 -->
                        <circle cx="130" cy="136" r="2.8" fill="#dc2626"/>
                        <circle cx="154.1" cy="73.2" r="2.7" fill="#d97706"/>
                        <circle cx="105.6" cy="29.6" r="2.5" fill="#0f172a"/>
                        <circle cx="182.7" cy="99.0" r="2.5" fill="#0f172a"/>
                        <circle cx="163.9" cy="112.2" r="2.6" fill="#059669"/>

                        <!-- ラベル -->
                        <text x="130" y="148" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">P</text>
                        <text x="64" y="146" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">Q</text>
                        <text x="158" y="63" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">T</text>
                        <text x="174" y="114" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">S</text>
                        <text x="97" y="23" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">A</text>
                        <text x="192" y="104" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">B</text>
                    </svg>
                    <div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #059669;">
                        △：∠PAT・∠PTS・PBと接線の角 ／ ・：∠APT＝∠BPT ／ ×：接弦定理
                    </div>
                </div>
            `,
            selfCheck: [
                "2 つの円が内接している点と、小円の接線の接点を結んでいるか？",
                "半直線 PT が ∠APB の二等分線になる（∠APT ＝ ∠BPT）ことを使えるか？",
                "角の二等分線の定理（AT ： BT ＝ AP ： BP）を使って比や線分の長さを求められているか？"
            ],
            generateRandom: function () {
                const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
                const rotDeg = randInt(-18, 18);

                const uprightText = (x, y, fontSize, fill, text) => {
                    const xf = Number(x).toFixed(1);
                    const yf = Number(y).toFixed(1);
                    return `<text x="${xf}" y="${yf}" font-size="${fontSize}" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${fill}" transform="rotate(${-rotDeg} ${xf} ${yf})" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px; stroke-linejoin: round;">${text}</text>`;
                };

                const getInteriorBisector = (vx, vy, p1x, p1y, p2x, p2y) => {
                    const v1x = p1x - vx;
                    const v1y = p1y - vy;
                    const v2x = p2x - vx;
                    const v2y = p2y - vy;
                    const len1 = Math.hypot(v1x, v1y) || 1;
                    const len2 = Math.hypot(v2x, v2y) || 1;
                    const u1x = v1x / len1;
                    const u1y = v1y / len1;
                    const u2x = v2x / len2;
                    const u2y = v2y / len2;

                    const dot = Math.max(-1, Math.min(1, u1x * u2x + u1y * u2y));
                    const angle = Math.acos(dot);
                    const halfAngle = angle / 2;

                    let bx = u1x + u2x;
                    let by = u1y + u2y;
                    const bLen = Math.hypot(bx, by);
                    if (bLen < 1e-5) {
                        bx = -u1y;
                        by = u1x;
                    } else {
                        bx /= bLen;
                        by /= bLen;
                    }
                    return { ux: bx, uy: by, halfAngle };
                };

                /**
                 * 小円上の接点角度 thetaT から、接線と大円の交点 A, B および
                 * 実際の線分比 AP / BP（＝ AT / BT）を計算するヘルパー
                 */
                const computeGeometryForTheta = (cx, bigCy, bigR, smallCx, smallCy, smallR, px, py, thetaT) => {
                    const nCos = Math.cos(thetaT);
                    const nSin = Math.sin(thetaT);
                    const tx = smallCx + smallR * nCos;
                    const ty = smallCy + smallR * nSin;

                    // T における小円の接線単位ベクトル（左方向 A 側へ向かう向き）
                    let tdx = nSin;
                    let tdy = -nCos;
                    if (tdx > 0) {
                        tdx = -tdx;
                        tdy = -tdy;
                    }

                    const relTx = tx - cx;
                    const relTy = ty - bigCy;
                    const bCoef = 2 * (relTx * tdx + relTy * tdy);
                    const cCoef = relTx * relTx + relTy * relTy - bigR * bigR;
                    const disc = Math.max(0, bCoef * bCoef - 4 * cCoef);
                    const sqrtDisc = Math.sqrt(disc);
                    const sMinus = (-bCoef - sqrtDisc) / 2;
                    const sPlus = (-bCoef + sqrtDisc) / 2;

                    const pt1x = tx + sMinus * tdx;
                    const pt1y = ty + sMinus * tdy;
                    const pt2x = tx + sPlus * tdx;
                    const pt2y = ty + sPlus * tdy;

                    // 左側を A、右側を B に揃える
                    let ax = pt1x, ay = pt1y, bx = pt2x, by = pt2y;
                    if (ax > bx) {
                        [ax, bx] = [bx, ax];
                        [ay, by] = [by, ay];
                    }

                    const ap = Math.hypot(ax - px, ay - py);
                    const bp = Math.hypot(bx - px, by - py);
                    return { ax, ay, bx, by, tx, ty, nCos, nSin, ap, bp, ratio: ap / Math.max(1e-6, bp) };
                };

                const drawBoiledEggSvg = (opts = {}) => {
                    const {
                        showBisector = false,
                        paRatio = 1,
                        pbRatio = 1,
                        aptLabel = "",
                        bptLabel = "",
                        apbLabel = "",
                        extraAngleLabel = "",
                        paLabel = "",
                        pbLabel = "",
                        abLabel = "",
                        caption = ""
                    } = opts;

                    const cx = 130;
                    const bigCy = 80;
                    const bigR = 54;
                    const px = 130;
                    const py = bigCy + bigR; // 134

                    const smallR = 30;
                    const smallCx = px;
                    const smallCy = py - smallR; // 104

                    // ターゲット比率 targetRatio = paRatio / pbRatio と一致する接点角度 thetaT を二分法で探索
                    // thetaT = -155° のとき A が P に近く AP < BP（ratio < 1）
                    // thetaT = -25° のとき B が P に近く AP > BP（ratio > 1）
                    const targetRatio = paRatio / Math.max(1e-6, pbRatio);
                    let lowDeg = -155;
                    let highDeg = -25;
                    for (let i = 0; i < 32; i++) {
                        const midDeg = (lowDeg + highDeg) / 2;
                        const gMid = computeGeometryForTheta(
                            cx, bigCy, bigR, smallCx, smallCy, smallR, px, py,
                            (midDeg * Math.PI) / 180
                        );
                        if (gMid.ratio < targetRatio) {
                            lowDeg = midDeg;
                        } else {
                            highDeg = midDeg;
                        }
                    }

                    const bestTheta = (((lowDeg + highDeg) / 2) * Math.PI) / 180;
                    const geom = computeGeometryForTheta(cx, bigCy, bigR, smallCx, smallCy, smallR, px, py, bestTheta);
                    const { ax, ay, bx, by, tx, ty, nCos, nSin } = geom;

                    // 半直線 PT を大円まで延長した交点
                    const vxPT = tx - px;
                    const vyPT = ty - py;
                    const pfx = px - cx;
                    const pfy = py - bigCy;
                    const quadA = vxPT * vxPT + vyPT * vyPT;
                    const quadB = 2 * (pfx * vxPT + pfy * vyPT);
                    const quadC = pfx * pfx + pfy * pfy - bigR * bigR;
                    const pDisc = Math.max(0, quadB * quadB - 4 * quadA * quadC);
                    const tExt = (-quadB + Math.sqrt(pDisc)) / (2 * Math.max(1e-6, quadA));
                    const extX = px + tExt * vxPT;
                    const extY = py + tExt * vyPT;

                    // 角度ラベル・マークを角の内側にフィット
                    const bisAPB = getInteriorBisector(px, py, ax, ay, bx, by);
                    const apbDist = Math.min(34, Math.max(19, 13 / Math.max(0.25, Math.sin(bisAPB.halfAngle))));
                    const apbPosX = px + apbDist * bisAPB.ux;
                    const apbPosY = py + apbDist * bisAPB.uy;

                    const bisAPT = getInteriorBisector(px, py, ax, ay, extX, extY);
                    const aptDist = Math.min(28, Math.max(17, 12 / Math.max(0.25, Math.sin(bisAPT.halfAngle))));
                    const aptPosX = px + aptDist * bisAPT.ux;
                    const aptPosY = py + aptDist * bisAPT.uy;
                    const dot1X = px + 15 * bisAPT.ux;
                    const dot1Y = py + 15 * bisAPT.uy;

                    const bisBPT = getInteriorBisector(px, py, extX, extY, bx, by);
                    const bptDist = Math.min(28, Math.max(17, 12 / Math.max(0.25, Math.sin(bisBPT.halfAngle))));
                    const bptPosX = px + bptDist * bisBPT.ux;
                    const bptPosY = py + bptDist * bisBPT.uy;
                    const dot2X = px + 15 * bisBPT.ux;
                    const dot2Y = py + 15 * bisBPT.uy;

                    const bisPTA = getInteriorBisector(tx, ty, px, py, ax, ay);
                    const ptaDist = Math.min(21, Math.max(14, 11 / Math.max(0.25, Math.sin(bisPTA.halfAngle))));
                    const ptaPosX = tx + ptaDist * bisPTA.ux;
                    const ptaPosY = ty + ptaDist * bisPTA.uy;

                    // 辺ラベル（PA, PB, AB）は三角形 PAB の外側に配置して線や円と重なりにくくする
                    const paMidX = (px + ax) / 2;
                    const paMidY = (py + ay) / 2;
                    const paDirX = ax - px;
                    const paDirY = ay - py;
                    const paLen = Math.hypot(paDirX, paDirY) || 1;
                    let paNx = -paDirY / paLen;
                    let paNy = paDirX / paLen;
                    // 三角形 PAB の外側（T の反対側）へ向ける
                    if (paNx * (tx - paMidX) + paNy * (ty - paMidY) > 0) {
                        paNx = -paNx;
                        paNy = -paNy;
                    }

                    const pbMidX = (px + bx) / 2;
                    const pbMidY = (py + by) / 2;
                    const pbDirX = bx - px;
                    const pbDirY = by - py;
                    const pbLen = Math.hypot(pbDirX, pbDirY) || 1;
                    let pbNx = -pbDirY / pbLen;
                    let pbNy = pbDirX / pbLen;
                    if (pbNx * (tx - pbMidX) + pbNy * (ty - pbMidY) > 0) {
                        pbNx = -pbNx;
                        pbNy = -pbNy;
                    }

                    const abMidX = (ax + bx) / 2;
                    const abMidY = (ay + by) / 2;
                    const abDirX = bx - ax;
                    const abDirY = by - ay;
                    const abLen = Math.hypot(abDirX, abDirY) || 1;
                    let abNx = -abDirY / abLen;
                    let abNy = abDirX / abLen;
                    // P の反対側（弦 AB の外側）へ向ける
                    if (abNx * (px - abMidX) + abNy * (py - abMidY) > 0) {
                        abNx = -abNx;
                        abNy = -abNy;
                    }

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a;">
                            <svg viewBox="0 0 260 164" width="260" height="164" style="width: 100%; max-width: 280px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                                <g transform="rotate(${rotDeg} ${cx} ${bigCy + 12})">
                                    <circle cx="${cx}" cy="${bigCy}" r="${bigR}" fill="#eff6ff" fill-opacity="0.5" stroke="#2563eb" stroke-width="1.65"/>
                                    <circle cx="${smallCx}" cy="${smallCy}" r="${smallR}" fill="#fef3c7" fill-opacity="0.6" stroke="#d97706" stroke-width="1.55"/>

                                    <line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#0f172a" stroke-width="1.6"/>

                                    <line x1="${px}" y1="${py}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#2563eb" stroke-width="1.45"/>
                                    <line x1="${px}" y1="${py}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#2563eb" stroke-width="1.45"/>

                                    ${
                                        showBisector
                                            ? `
                                            <line x1="${px}" y1="${py}" x2="${extX.toFixed(1)}" y2="${extY.toFixed(1)}" stroke="#dc2626" stroke-width="2.0" stroke-dasharray="3.5,2"/>
                                            <circle cx="${dot1X.toFixed(1)}" cy="${dot1Y.toFixed(1)}" r="1.8" fill="#dc2626"/>
                                            <circle cx="${dot2X.toFixed(1)}" cy="${dot2Y.toFixed(1)}" r="1.8" fill="#dc2626"/>
                                            `
                                            : ""
                                    }

                                    <circle cx="${px}" cy="${py}" r="2.8" fill="#dc2626"/>
                                    <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="2.7" fill="#d97706"/>
                                    <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="2.5" fill="#0f172a"/>
                                    <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="2.5" fill="#0f172a"/>

                                    ${uprightText(px, py + 11, "9.8", "#dc2626", "P")}
                                    ${uprightText(tx + 8 * nCos, ty + 8 * nSin, "9.2", "#d97706", "T")}
                                    ${uprightText(ax - 9, ay - 5, "9.8", "#0f172a", "A")}
                                    ${uprightText(bx + 9, by + 3, "9.8", "#0f172a", "B")}

                                    ${aptLabel ? uprightText(aptPosX, aptPosY, "7.6", "#dc2626", aptLabel) : ""}
                                    ${bptLabel ? uprightText(bptPosX, bptPosY, "7.6", "#dc2626", bptLabel) : ""}
                                    ${apbLabel ? uprightText(apbPosX, apbPosY, "7.6", "#1d4ed8", apbLabel) : ""}
                                    ${extraAngleLabel ? uprightText(ptaPosX, ptaPosY, "7.6", "#0f172a", extraAngleLabel) : ""}
                                    ${paLabel ? uprightText(paMidX + 13 * paNx, paMidY + 13 * paNy, "7.6", "#1d4ed8", paLabel) : ""}
                                    ${pbLabel ? uprightText(pbMidX + 13 * pbNx, pbMidY + 13 * pbNy, "7.6", "#1d4ed8", pbLabel) : ""}
                                    ${abLabel ? uprightText(abMidX + 11 * abNx, abMidY + 11 * abNy, "7.6", "#0f172a", abLabel) : ""}
                                </g>
                            </svg>
                            ${caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #dc2626;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                const gcd = (a, b) => {
                    let x = Math.abs(a);
                    let y = Math.abs(b);
                    while (y !== 0) {
                        const t = y;
                        y = x % y;
                        x = t;
                    }
                    return x || 1;
                };

                const pattern = Math.floor(Math.random() * 4);

                if (pattern === 0) {
                    const halfAngles = [24, 28, 32, 36, 40];
                    const halfVal = halfAngles[Math.floor(Math.random() * halfAngles.length)];
                    const fullVal = halfVal * 2;

                    return {
                        pattern: 0,
                        problem: `
                            <div>
                                2 つの円が点 P で内接しており、大円の中で小円に点 T で接する直線が大円と 2 点 A、B で交わっている。∠APB ＝ ${fullVal}° のとき、∠APT の大きさを求めなさい。
                            </div>
                            ${drawBoiledEggSvg({
                                showBisector: false,
                                paRatio: 3,
                                pbRatio: 2,
                                apbLabel: `${fullVal}°`
                            })}
                        `,
                        answer: `<strong>${halfVal}°</strong>`,
                        explanation: `
                            <strong>① 内接点 P と接点 T を結ぶと ∠APB の二等分線になる</strong><br>
                            2 つの円が点 P で内接し、小円の接線の接点が T なので、半直線 PT は ∠APB の二等分線になる。<br>
                            よって、∠APT ＝ ∠BPT である。<br><br>
                            <strong>② ∠APT の大きさを求める</strong><br>
                            ∠APB ＝ ${fullVal}° なので、<br>
                            ∠APT ＝ ${fullVal}° ÷ 2 ＝ <strong>${halfVal}°</strong> である。
                            ${drawBoiledEggSvg({
                                showBisector: true,
                                paRatio: 3,
                                pbRatio: 2,
                                aptLabel: `${halfVal}°`,
                                bptLabel: `${halfVal}°`,
                                apbLabel: `${fullVal}°`,
                                caption: `半直線 PT は ∠APB の二等分線 ⇒ ∠APT ＝ ${fullVal}° ÷ 2 ＝ ${halfVal}°`
                            })}
                        `,
                        selfCheck: [
                            `内接する点 P と接線の接点 T を結ぶと ∠APB の二等分線になることに気づけたか？`,
                            `${fullVal}° を 2 でわって ∠APT ＝ ${halfVal}° を正しく求められたか確認しよう。`
                        ]
                    };
                }

                if (pattern === 1) {
                    const halfAngles = [25, 30, 35, 40];
                    const patAngles = [65, 70, 75, 80];
                    const halfVal = halfAngles[Math.floor(Math.random() * halfAngles.length)];
                    const apbVal = halfVal * 2;
                    const patVal = patAngles[Math.floor(Math.random() * patAngles.length)];
                    const ptaVal = 180 - halfVal - patVal;

                    return {
                        pattern: 1,
                        problem: `
                            <div>
                                2 つの円が点 P で内接しており、大円の中で小円に点 T で接する直線が大円と 2 点 A、B で交わっている。∠APB ＝ ${apbVal}°、∠PAT ＝ ${patVal}° のとき、∠PTA の大きさを求めなさい。
                            </div>
                            ${drawBoiledEggSvg({
                                showBisector: false,
                                paRatio: 3,
                                pbRatio: 2,
                                apbLabel: `${apbVal}°`
                            })}
                        `,
                        answer: `<strong>${ptaVal}°</strong>`,
                        explanation: `
                            <strong>① 半直線 PT が ∠APB を二等分することから ∠APT を求める</strong><br>
                            内接点 P と接点 T を結ぶと ∠APB の二等分線になるので、<br>
                            ∠APT ＝ ∠APB ÷ 2 ＝ ${apbVal}° ÷ 2 ＝ ${halfVal}° である。<br><br>
                            <strong>② △PAT の内角の和から ∠PTA を求める</strong><br>
                            三角形の内角の和は 180° なので、△PAT において、<br>
                            ∠PTA ＝ 180° ー (∠APT ＋ ∠PAT) ＝ 180° ー (${halfVal}° ＋ ${patVal}°) ＝ <strong>${ptaVal}°</strong> である。
                            ${drawBoiledEggSvg({
                                showBisector: true,
                                paRatio: 3,
                                pbRatio: 2,
                                aptLabel: `${halfVal}°`,
                                bptLabel: `${halfVal}°`,
                                apbLabel: `${apbVal}°`,
                                extraAngleLabel: `${ptaVal}°`,
                                caption: `∠APT ＝ ${halfVal}° ⇒ △PAT で ∠PTA ＝ 180° − (${halfVal}° ＋ ${patVal}°) ＝ ${ptaVal}°`
                            })}
                        `,
                        selfCheck: [
                            `まず PT が ∠APB の二等分線であることから ∠APT ＝ ${halfVal}° を求められたか？`,
                            `△PAT の内角の和 180° から ${halfVal}° と ${patVal}° をひいて ∠PTA ＝ ${ptaVal}° を出せたか確認しよう。`
                        ]
                    };
                }

                if (pattern === 2) {
                    const ratioPairs = [
                        { rA: 2, rB: 3, k: 3 },
                        { rA: 3, rB: 2, k: 3 },
                        { rA: 3, rB: 4, k: 2 },
                        { rA: 4, rB: 3, k: 2 },
                        { rA: 3, rB: 5, k: 2 }
                    ];
                    const pair = ratioPairs[Math.floor(Math.random() * ratioPairs.length)];
                    const paLen = pair.rA * pair.k;
                    const pbLen = pair.rB * pair.k;
                    const g = gcd(paLen, pbLen);
                    const ansA = paLen / g;
                    const ansB = pbLen / g;

                    return {
                        pattern: 2,
                        problem: `
                            <div>
                                2 つの円が点 P で内接しており、大円の中で小円に点 T で接する直線が大円と 2 点 A、B で交わっている。AP ＝ ${paLen} cm、BP ＝ ${pbLen} cm のとき、線分の比 AT ： BT を最も簡単な整数の比で表しなさい。
                            </div>
                            ${drawBoiledEggSvg({
                                showBisector: false,
                                paRatio: ansA,
                                pbRatio: ansB,
                                paLabel: `${paLen} cm`,
                                pbLabel: `${pbLen} cm`
                            })}
                        `,
                        answer: `<strong>${ansA} ： ${ansB}</strong>`,
                        explanation: `
                            <strong>① 内接点 P と接点 T を結ぶと ∠APB の二等分線になる</strong><br>
                            2 つの円が点 P で内接し、小円の接線の接点が T なので、半直線 PT は ∠APB の二等分線になる。<br><br>
                            <strong>② 角の二等分線の定理から AT ： BT を求める</strong><br>
                            △PAB において、PT は ∠APB の二等分線なので、角の二等分線の定理より、<br>
                            AT ： BT ＝ AP ： BP ＝ ${paLen} ： ${pbLen} ＝ <strong>${ansA} ： ${ansB}</strong> である。
                            ${drawBoiledEggSvg({
                                showBisector: true,
                                paRatio: ansA,
                                pbRatio: ansB,
                                paLabel: `${paLen} cm`,
                                pbLabel: `${pbLen} cm`,
                                caption: `PT は ∠APB の二等分線 ⇒ AT ： BT ＝ AP ： BP ＝ ${paLen} ： ${pbLen} ＝ ${ansA} ： ${ansB}`
                            })}
                        `,
                        selfCheck: [
                            `PT が ∠APB の二等分線になることから、角の二等分線の定理（AT ： BT ＝ AP ： BP）を使えたか？`,
                            `${paLen} ： ${pbLen} を最も簡単な整数の比 ${ansA} ： ${ansB} にできたか確認しよう。`
                        ]
                    };
                }

                const cases3 = [
                    { pa: 6, pb: 4, totalUnits: 5, unitLen: 2, target: "AT" },
                    { pa: 4, pb: 6, totalUnits: 5, unitLen: 2, target: "BT" },
                    { pa: 9, pb: 6, totalUnits: 5, unitLen: 3, target: "AT" },
                    { pa: 6, pb: 9, totalUnits: 5, unitLen: 3, target: "BT" },
                    { pa: 8, pb: 4, totalUnits: 3, unitLen: 3, target: "AT" },
                    { pa: 4, pb: 8, totalUnits: 3, unitLen: 3, target: "BT" }
                ];
                const c3 = cases3[Math.floor(Math.random() * cases3.length)];
                const abLen = c3.totalUnits * c3.unitLen;
                const g3 = gcd(c3.pa, c3.pb);
                const rA3 = c3.pa / g3;
                const rB3 = c3.pb / g3;
                const targetLen = c3.target === "AT" ? rA3 * c3.unitLen : rB3 * c3.unitLen;

                return {
                    pattern: 3,
                    problem: `
                        <div>
                            2 つの円が点 P で内接しており、大円の中で小円に点 T で接する直線が大円と 2 点 A、B で交わっている。AP ＝ ${c3.pa} cm、BP ＝ ${c3.pb} cm、AB ＝ ${abLen} cm のとき、${c3.target} の長さを求めなさい。
                        </div>
                        ${drawBoiledEggSvg({
                            showBisector: false,
                            paRatio: rA3,
                            pbRatio: rB3,
                            paLabel: `${c3.pa} cm`,
                            pbLabel: `${c3.pb} cm`,
                            abLabel: `${abLen} cm`
                        })}
                    `,
                    answer: `<strong>${targetLen} cm</strong>`,
                    explanation: `
                        <strong>① 角の二等分線の定理から AT ： BT を求める</strong><br>
                        半直線 PT は ∠APB の二等分線なので、角の二等分線の定理より、<br>
                        AT ： BT ＝ AP ： BP ＝ ${c3.pa} ： ${c3.pb} ＝ ${rA3} ： ${rB3} である。<br><br>
                        <strong>② AB ＝ ${abLen} cm を比に分けて ${c3.target} を求める</strong><br>
                        全体の比は ${rA3} ＋ ${rB3} ＝ ${c3.totalUnits} なので、<br>
                        ${c3.target} ＝ ${abLen} × (${c3.target === "AT" ? rA3 : rB3} ÷ ${c3.totalUnits}) ＝ <strong>${targetLen} cm</strong> である。
                        ${drawBoiledEggSvg({
                            showBisector: true,
                            paRatio: rA3,
                            pbRatio: rB3,
                            paLabel: `${c3.pa} cm`,
                            pbLabel: `${c3.pb} cm`,
                            abLabel: `${abLen} cm`,
                            caption: `AT ： BT ＝ ${rA3} ： ${rB3}、AB ＝ ${abLen} cm ⇒ ${c3.target} ＝ ${targetLen} cm`
                        })}
                    `,
                    selfCheck: [
                        `AT ： BT ＝ AP ： BP ＝ ${c3.pa} ： ${c3.pb} ＝ ${rA3} ： ${rB3} を正しく立てられたか？`,
                        `AB ＝ ${abLen} cm を比の和（${c3.totalUnits}）で比例配分し、${c3.target} ＝ ${targetLen} cm を求められたか確認しよう。`
                    ]
                };
            }
        },
          "ゆで卵の形": {
            category: "円",
            level: "難関私立",
            formula: `
                <div style="line-height: 1.65;">
                    <strong>ゆで卵の形（内接する 2 円と接線・角の二等分線）：</strong><br>
                    ・<strong>基本の性質：</strong>2 つの円が点 P で<strong>内接</strong>し、大円の中で小円に接する直線（接点 T）が大円と 2 点 A、B で交わるとき、<strong>内接している点 P と接点 T を結ぶと、∠APB の二等分線になる</strong>（∠APT ＝ ∠BPT）。<br>
                    ・<strong>角の二等分線の定理の活用：</strong>PT が ∠APB の二等分線なので、△PAB において <strong>AT ： BT ＝ AP ： BP</strong> が成り立つ。
                </div>

                <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        点 P で内接する 2 円と接点 T を結ぶと ∠APB の二等分線になる
                    </div>
                    <svg viewBox="0 0 260 166" width="260" height="166" style="width: 100%; max-width: 280px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                        <!-- 大円：中心 (130, 80), 半径 R=56 / 小円：中心 (130, 100), 半径 r=36（P(130, 136) で内接） -->
                        <!-- 接点 T(154.1, 73.2) における厳密な接線と大円の交点：A(105.6, 29.6), B(182.7, 99.0) -->
                        <circle cx="130" cy="80" r="56" fill="#eff6ff" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.7"/>
                        <circle cx="130" cy="100" r="36" fill="#fef3c7" fill-opacity="0.65" stroke="#d97706" stroke-width="1.6"/>

                        <!-- 小円に T(154.1, 73.2) で厳密に接する傾いた弦 AB -->
                        <line x1="105.6" y1="29.6" x2="182.7" y2="99.0" stroke="#0f172a" stroke-width="1.65"/>

                        <!-- PA, PB と角の二等分線 PT -->
                        <line x1="130" y1="136" x2="105.6" y2="29.6" stroke="#2563eb" stroke-width="1.5"/>
                        <line x1="130" y1="136" x2="182.7" y2="99.0" stroke="#2563eb" stroke-width="1.5"/>
                        <line x1="130" y1="136" x2="168.4" y2="35.9" stroke="#dc2626" stroke-width="2.0" stroke-dasharray="4,2"/>

                        <!-- 二等分線等角マーク（・）：∠APT と ∠BPT の内側にフィット -->
                        <circle cx="130.5" cy="119.5" r="1.9" fill="#dc2626"/>
                        <circle cx="141.0" cy="121.8" r="1.9" fill="#dc2626"/>

                        <!-- 点 P, T, A, B -->
                        <circle cx="130" cy="136" r="2.8" fill="#dc2626"/>
                        <circle cx="154.1" cy="73.2" r="2.8" fill="#d97706"/>
                        <circle cx="105.6" cy="29.6" r="2.5" fill="#0f172a"/>
                        <circle cx="182.7" cy="99.0" r="2.5" fill="#0f172a"/>

                        <!-- ラベル -->
                        <text x="130" y="148" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">P</text>
                        <text x="158" y="63" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">T</text>
                        <text x="97" y="23" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">A</text>
                        <text x="192" y="104" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">B</text>
                    </svg>
                    <div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #dc2626;">
                        内接点 P と接点 T を結ぶと ∠APT ＝ ∠BPT（∠APB の二等分線）
                    </div>
                </div>

                <div style="margin-top: 10px; line-height: 1.65;">
                    <strong>【証明】</strong><br>
                    内接点 P を通り、大円・小円に共通な接線 PQ をひき、小円と線分 BP の交点を S とする。<br>
                    ・<strong>接弦定理</strong>より、大円において <strong>∠QPA ＝ ∠ATP</strong>（×） … ①<br>
                    ・同じく<strong>接弦定理</strong>より、小円において <strong>∠QPS ＝ ∠TSP</strong> … ②<br>
                    ここで、∠QPA と ∠QPS は同じ角なので、①・②より <strong>∠ATP ＝ ∠TSP</strong> である。<br>
                    また、∠P（・）は共通なので 2 組の角がそれぞれ等しく、<strong>△ATP ∽ △TSP</strong> となる。<br>
                    相似な三角形の対応する角は等しいので、<strong>∠APT ＝ ∠TPS（＝ ∠BPT）</strong>（・） となり、PT は ∠APB の二等分線である。
                </div>

                <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a;">
                    <div style="font-size: 11px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        接弦定理と △ATP ∽ △TSP による証明の図
                    </div>
                    <svg viewBox="0 0 260 172" width="260" height="172" style="width: 100%; max-width: 280px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                        <!-- 大円・小円・接線 AB は上図と完全に同じ配置 -->
                        <circle cx="130" cy="80" r="56" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.65"/>
                        <circle cx="130" cy="100" r="36" fill="#fef3c7" fill-opacity="0.55" stroke="#d97706" stroke-width="1.55"/>

                        <!-- 小円に T(154.1, 73.2) で厳密に接する傾いた弦 AB -->
                        <line x1="105.6" y1="29.6" x2="182.7" y2="99.0" stroke="#0f172a" stroke-width="1.55"/>

                        <!-- P を通る大円・小円の共通接線 PQ（水平線 y=136） -->
                        <line x1="56" y1="136" x2="204" y2="136" stroke="#059669" stroke-width="1.65"/>

                        <!-- PA, PB, PT, TS（S は小円と PB の正確な交点：(163.9, 112.2)） -->
                        <line x1="130" y1="136" x2="105.6" y2="29.6" stroke="#2563eb" stroke-width="1.5"/>
                        <line x1="130" y1="136" x2="182.7" y2="99.0" stroke="#2563eb" stroke-width="1.5"/>
                        <line x1="130" y1="136" x2="154.1" y2="73.2" stroke="#dc2626" stroke-width="1.85"/>
                        <line x1="154.1" y1="73.2" x2="163.9" y2="112.2" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3,2"/>

                        <!-- 二等分線等角マーク（・）：∠APT と ∠BPT の内側にフィット -->
                        <circle cx="130.5" cy="119.5" r="1.9" fill="#dc2626"/>
                        <circle cx="141.0" cy="121.8" r="1.9" fill="#dc2626"/>

                        <!-- 接弦定理等角マーク（×）：∠QPA と ∠ATP の内側にフィット -->
                        <g stroke="#059669" stroke-width="1.3" stroke-linecap="round">
                            <line x1="116.8" y1="131.5" x2="119.6" y2="134.3"/>
                            <line x1="119.6" y1="131.5" x2="116.8" y2="134.3"/>
                            <line x1="142.4" y1="78.2" x2="145.2" y2="81.0"/>
                            <line x1="145.2" y1="78.2" x2="142.4" y2="81.0"/>
                        </g>

                        <!-- △マーク（指定3か所のみ：∠PAT、∠PTS、PBと大円の接線PQがつくる角） -->
                        <!-- 1. ∠PAT 内側 -->
                        <polygon points="112.3,40.1 110.4,43.5 114.2,43.5" fill="none" stroke="#059669" stroke-width="1.25" stroke-linejoin="round"/>
                        <!-- 2. ∠PTS 内側 -->
                        <polygon points="153.3,84.4 151.4,87.8 155.2,87.8" fill="none" stroke="#059669" stroke-width="1.25" stroke-linejoin="round"/>
                        <!-- 3. PB と大円の接線 PQ が織りなす角（Pの右側）の内側 -->
                        <polygon points="147.1,128.6 145.2,132.0 149.0,132.0" fill="none" stroke="#059669" stroke-width="1.25" stroke-linejoin="round"/>

                        <!-- 頂点 -->
                        <circle cx="130" cy="136" r="2.8" fill="#dc2626"/>
                        <circle cx="154.1" cy="73.2" r="2.7" fill="#d97706"/>
                        <circle cx="105.6" cy="29.6" r="2.5" fill="#0f172a"/>
                        <circle cx="182.7" cy="99.0" r="2.5" fill="#0f172a"/>
                        <circle cx="163.9" cy="112.2" r="2.6" fill="#059669"/>

                        <!-- ラベル -->
                        <text x="130" y="148" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">P</text>
                        <text x="64" y="146" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">Q</text>
                        <text x="158" y="63" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">T</text>
                        <text x="174" y="114" font-size="9.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">S</text>
                        <text x="97" y="23" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">A</text>
                        <text x="192" y="104" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.5px;">B</text>
                    </svg>
                    <div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #059669;">
                        △：∠PAT・∠PTS・PBと接線の角 ／ ・：∠APT＝∠BPT ／ ×：接弦定理
                    </div>
                </div>
            `,
            selfCheck: [
                "2 つの円が内接している点と、小円の接線の接点を結んでいるか？",
                "半直線 PT が ∠APB の二等分線になる（∠APT ＝ ∠BPT）ことを使えるか？",
                "角の二等分線の定理（AT ： BT ＝ AP ： BP）を使って比や線分の長さを求められているか？"
            ],
            generateRandom: function () {
                const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
                const rotDeg = randInt(-18, 18);

                const uprightText = (x, y, fontSize, fill, text) => {
                    const xf = Number(x).toFixed(1);
                    const yf = Number(y).toFixed(1);
                    return `<text x="${xf}" y="${yf}" font-size="${fontSize}" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${fill}" transform="rotate(${-rotDeg} ${xf} ${yf})" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px; stroke-linejoin: round;">${text}</text>`;
                };

                const getInteriorBisector = (vx, vy, p1x, p1y, p2x, p2y) => {
                    const v1x = p1x - vx;
                    const v1y = p1y - vy;
                    const v2x = p2x - vx;
                    const v2y = p2y - vy;
                    const len1 = Math.hypot(v1x, v1y) || 1;
                    const len2 = Math.hypot(v2x, v2y) || 1;
                    const u1x = v1x / len1;
                    const u1y = v1y / len1;
                    const u2x = v2x / len2;
                    const u2y = v2y / len2;

                    const dot = Math.max(-1, Math.min(1, u1x * u2x + u1y * u2y));
                    const angle = Math.acos(dot);
                    const halfAngle = angle / 2;

                    let bx = u1x + u2x;
                    let by = u1y + u2y;
                    const bLen = Math.hypot(bx, by);
                    if (bLen < 1e-5) {
                        bx = -u1y;
                        by = u1x;
                    } else {
                        bx /= bLen;
                        by /= bLen;
                    }
                    return { ux: bx, uy: by, halfAngle };
                };

                /**
                 * 小円上の接点角度 thetaT から、接線と大円の交点 A, B および
                 * 実際の線分比 AP / BP（＝ AT / BT）を計算するヘルパー
                 */
                const computeGeometryForTheta = (cx, bigCy, bigR, smallCx, smallCy, smallR, px, py, thetaT) => {
                    const nCos = Math.cos(thetaT);
                    const nSin = Math.sin(thetaT);
                    const tx = smallCx + smallR * nCos;
                    const ty = smallCy + smallR * nSin;

                    // T における小円の接線単位ベクトル（左方向 A 側へ向かう向き）
                    let tdx = nSin;
                    let tdy = -nCos;
                    if (tdx > 0) {
                        tdx = -tdx;
                        tdy = -tdy;
                    }

                    const relTx = tx - cx;
                    const relTy = ty - bigCy;
                    const bCoef = 2 * (relTx * tdx + relTy * tdy);
                    const cCoef = relTx * relTx + relTy * relTy - bigR * bigR;
                    const disc = Math.max(0, bCoef * bCoef - 4 * cCoef);
                    const sqrtDisc = Math.sqrt(disc);
                    const sMinus = (-bCoef - sqrtDisc) / 2;
                    const sPlus = (-bCoef + sqrtDisc) / 2;

                    const pt1x = tx + sMinus * tdx;
                    const pt1y = ty + sMinus * tdy;
                    const pt2x = tx + sPlus * tdx;
                    const pt2y = ty + sPlus * tdy;

                    // 左側を A、右側を B に揃える
                    let ax = pt1x, ay = pt1y, bx = pt2x, by = pt2y;
                    if (ax > bx) {
                        [ax, bx] = [bx, ax];
                        [ay, by] = [by, ay];
                    }

                    const ap = Math.hypot(ax - px, ay - py);
                    const bp = Math.hypot(bx - px, by - py);
                    return { ax, ay, bx, by, tx, ty, nCos, nSin, ap, bp, ratio: ap / Math.max(1e-6, bp) };
                };

                const drawBoiledEggSvg = (opts = {}) => {
                    const {
                        showBisector = false,
                        paRatio = 1,
                        pbRatio = 1,
                        aptLabel = "",
                        bptLabel = "",
                        apbLabel = "",
                        extraAngleLabel = "",
                        paLabel = "",
                        pbLabel = "",
                        abLabel = "",
                        caption = ""
                    } = opts;

                    const cx = 130;
                    const bigCy = 80;
                    const bigR = 54;
                    const px = 130;
                    const py = bigCy + bigR; // 134

                    const smallR = 30;
                    const smallCx = px;
                    const smallCy = py - smallR; // 104

                    // ターゲット比率 targetRatio = paRatio / pbRatio と一致する接点角度 thetaT を二分法で探索
                    // thetaT = -155° のとき A が P に近く AP < BP（ratio < 1）
                    // thetaT = -25° のとき B が P に近く AP > BP（ratio > 1）
                    const targetRatio = paRatio / Math.max(1e-6, pbRatio);
                    let lowDeg = -155;
                    let highDeg = -25;
                    for (let i = 0; i < 32; i++) {
                        const midDeg = (lowDeg + highDeg) / 2;
                        const gMid = computeGeometryForTheta(
                            cx, bigCy, bigR, smallCx, smallCy, smallR, px, py,
                            (midDeg * Math.PI) / 180
                        );
                        if (gMid.ratio < targetRatio) {
                            lowDeg = midDeg;
                        } else {
                            highDeg = midDeg;
                        }
                    }

                    const bestTheta = (((lowDeg + highDeg) / 2) * Math.PI) / 180;
                    const geom = computeGeometryForTheta(cx, bigCy, bigR, smallCx, smallCy, smallR, px, py, bestTheta);
                    const { ax, ay, bx, by, tx, ty, nCos, nSin } = geom;

                    // 半直線 PT を大円まで延長した交点
                    const vxPT = tx - px;
                    const vyPT = ty - py;
                    const pfx = px - cx;
                    const pfy = py - bigCy;
                    const quadA = vxPT * vxPT + vyPT * vyPT;
                    const quadB = 2 * (pfx * vxPT + pfy * vyPT);
                    const quadC = pfx * pfx + pfy * pfy - bigR * bigR;
                    const pDisc = Math.max(0, quadB * quadB - 4 * quadA * quadC);
                    const tExt = (-quadB + Math.sqrt(pDisc)) / (2 * Math.max(1e-6, quadA));
                    const extX = px + tExt * vxPT;
                    const extY = py + tExt * vyPT;

                    // 角度ラベル・マークを角の内側にフィット
                    const bisAPB = getInteriorBisector(px, py, ax, ay, bx, by);
                    const apbDist = Math.min(34, Math.max(19, 13 / Math.max(0.25, Math.sin(bisAPB.halfAngle))));
                    const apbPosX = px + apbDist * bisAPB.ux;
                    const apbPosY = py + apbDist * bisAPB.uy;

                    const bisAPT = getInteriorBisector(px, py, ax, ay, extX, extY);
                    const aptDist = Math.min(28, Math.max(17, 12 / Math.max(0.25, Math.sin(bisAPT.halfAngle))));
                    const aptPosX = px + aptDist * bisAPT.ux;
                    const aptPosY = py + aptDist * bisAPT.uy;
                    const dot1X = px + 15 * bisAPT.ux;
                    const dot1Y = py + 15 * bisAPT.uy;

                    const bisBPT = getInteriorBisector(px, py, extX, extY, bx, by);
                    const bptDist = Math.min(28, Math.max(17, 12 / Math.max(0.25, Math.sin(bisBPT.halfAngle))));
                    const bptPosX = px + bptDist * bisBPT.ux;
                    const bptPosY = py + bptDist * bisBPT.uy;
                    const dot2X = px + 15 * bisBPT.ux;
                    const dot2Y = py + 15 * bisBPT.uy;

                    const bisPTA = getInteriorBisector(tx, ty, px, py, ax, ay);
                    const ptaDist = Math.min(21, Math.max(14, 11 / Math.max(0.25, Math.sin(bisPTA.halfAngle))));
                    const ptaPosX = tx + ptaDist * bisPTA.ux;
                    const ptaPosY = ty + ptaDist * bisPTA.uy;

                    // 辺ラベル（PA, PB, AB）は三角形 PAB の外側に配置して線や円と重なりにくくする
                    const paMidX = (px + ax) / 2;
                    const paMidY = (py + ay) / 2;
                    const paDirX = ax - px;
                    const paDirY = ay - py;
                    const paLen = Math.hypot(paDirX, paDirY) || 1;
                    let paNx = -paDirY / paLen;
                    let paNy = paDirX / paLen;
                    // 三角形 PAB の外側（T の反対側）へ向ける
                    if (paNx * (tx - paMidX) + paNy * (ty - paMidY) > 0) {
                        paNx = -paNx;
                        paNy = -paNy;
                    }

                    const pbMidX = (px + bx) / 2;
                    const pbMidY = (py + by) / 2;
                    const pbDirX = bx - px;
                    const pbDirY = by - py;
                    const pbLen = Math.hypot(pbDirX, pbDirY) || 1;
                    let pbNx = -pbDirY / pbLen;
                    let pbNy = pbDirX / pbLen;
                    if (pbNx * (tx - pbMidX) + pbNy * (ty - pbMidY) > 0) {
                        pbNx = -pbNx;
                        pbNy = -pbNy;
                    }

                    const abMidX = (ax + bx) / 2;
                    const abMidY = (ay + by) / 2;
                    const abDirX = bx - ax;
                    const abDirY = by - ay;
                    const abLen = Math.hypot(abDirX, abDirY) || 1;
                    let abNx = -abDirY / abLen;
                    let abNy = abDirX / abLen;
                    // P の反対側（弦 AB の外側）へ向ける
                    if (abNx * (px - abMidX) + abNy * (py - abMidY) > 0) {
                        abNx = -abNx;
                        abNy = -abNy;
                    }

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; color: #0f172a;">
                            <svg viewBox="0 0 260 164" width="260" height="164" style="width: 100%; max-width: 280px; height: auto; display: block; margin: 0 auto; color-scheme: light;">
                                <g transform="rotate(${rotDeg} ${cx} ${bigCy + 12})">
                                    <circle cx="${cx}" cy="${bigCy}" r="${bigR}" fill="#eff6ff" fill-opacity="0.5" stroke="#2563eb" stroke-width="1.65"/>
                                    <circle cx="${smallCx}" cy="${smallCy}" r="${smallR}" fill="#fef3c7" fill-opacity="0.6" stroke="#d97706" stroke-width="1.55"/>

                                    <line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#0f172a" stroke-width="1.6"/>

                                    <line x1="${px}" y1="${py}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#2563eb" stroke-width="1.45"/>
                                    <line x1="${px}" y1="${py}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#2563eb" stroke-width="1.45"/>

                                    ${
                                        showBisector
                                            ? `
                                            <line x1="${px}" y1="${py}" x2="${extX.toFixed(1)}" y2="${extY.toFixed(1)}" stroke="#dc2626" stroke-width="2.0" stroke-dasharray="3.5,2"/>
                                            <circle cx="${dot1X.toFixed(1)}" cy="${dot1Y.toFixed(1)}" r="1.8" fill="#dc2626"/>
                                            <circle cx="${dot2X.toFixed(1)}" cy="${dot2Y.toFixed(1)}" r="1.8" fill="#dc2626"/>
                                            `
                                            : ""
                                    }

                                    <circle cx="${px}" cy="${py}" r="2.8" fill="#dc2626"/>
                                    <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="2.7" fill="#d97706"/>
                                    <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="2.5" fill="#0f172a"/>
                                    <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="2.5" fill="#0f172a"/>

                                    ${uprightText(px, py + 11, "9.8", "#dc2626", "P")}
                                    ${uprightText(tx + 8 * nCos, ty + 8 * nSin, "9.2", "#d97706", "T")}
                                    ${uprightText(ax - 9, ay - 5, "9.8", "#0f172a", "A")}
                                    ${uprightText(bx + 9, by + 3, "9.8", "#0f172a", "B")}

                                    ${aptLabel ? uprightText(aptPosX, aptPosY, "7.6", "#dc2626", aptLabel) : ""}
                                    ${bptLabel ? uprightText(bptPosX, bptPosY, "7.6", "#dc2626", bptLabel) : ""}
                                    ${apbLabel ? uprightText(apbPosX, apbPosY, "7.6", "#1d4ed8", apbLabel) : ""}
                                    ${extraAngleLabel ? uprightText(ptaPosX, ptaPosY, "7.6", "#0f172a", extraAngleLabel) : ""}
                                    ${paLabel ? uprightText(paMidX + 13 * paNx, paMidY + 13 * paNy, "7.6", "#1d4ed8", paLabel) : ""}
                                    ${pbLabel ? uprightText(pbMidX + 13 * pbNx, pbMidY + 13 * pbNy, "7.6", "#1d4ed8", pbLabel) : ""}
                                    ${abLabel ? uprightText(abMidX + 11 * abNx, abMidY + 11 * abNy, "7.6", "#0f172a", abLabel) : ""}
                                </g>
                            </svg>
                            ${caption ? `<div style="margin-top: 4px; font-size: 9.5px; font-weight: bold; color: #dc2626;">${caption}</div>` : ""}
                        </div>
                    `;
                };

                const gcd = (a, b) => {
                    let x = Math.abs(a);
                    let y = Math.abs(b);
                    while (y !== 0) {
                        const t = y;
                        y = x % y;
                        x = t;
                    }
                    return x || 1;
                };

                const pattern = Math.floor(Math.random() * 4);

                if (pattern === 0) {
                    const halfAngles = [24, 28, 32, 36, 40];
                    const halfVal = halfAngles[Math.floor(Math.random() * halfAngles.length)];
                    const fullVal = halfVal * 2;

                    return {
                        pattern: 0,
                        problem: `
                            <div>
                                2 つの円が点 P で内接しており、大円の中で小円に点 T で接する直線が大円と 2 点 A、B で交わっている。∠APB ＝ ${fullVal}° のとき、∠APT の大きさを求めなさい。
                            </div>
                            ${drawBoiledEggSvg({
                                showBisector: false,
                                paRatio: 3,
                                pbRatio: 2,
                                apbLabel: `${fullVal}°`
                            })}
                        `,
                        answer: `<strong>${halfVal}°</strong>`,
                        explanation: `
                            <strong>① 内接点 P と接点 T を結ぶと ∠APB の二等分線になる</strong><br>
                            2 つの円が点 P で内接し、小円の接線の接点が T なので、半直線 PT は ∠APB の二等分線になる。<br>
                            よって、∠APT ＝ ∠BPT である。<br><br>
                            <strong>② ∠APT の大きさを求める</strong><br>
                            ∠APB ＝ ${fullVal}° なので、<br>
                            ∠APT ＝ ${fullVal}° ÷ 2 ＝ <strong>${halfVal}°</strong> である。
                            ${drawBoiledEggSvg({
                                showBisector: true,
                                paRatio: 3,
                                pbRatio: 2,
                                aptLabel: `${halfVal}°`,
                                bptLabel: `${halfVal}°`,
                                apbLabel: `${fullVal}°`,
                                caption: `半直線 PT は ∠APB の二等分線 ⇒ ∠APT ＝ ${fullVal}° ÷ 2 ＝ ${halfVal}°`
                            })}
                        `,
                        selfCheck: [
                            `内接する点 P と接線の接点 T を結ぶと ∠APB の二等分線になることに気づけたか？`,
                            `${fullVal}° を 2 でわって ∠APT ＝ ${halfVal}° を正しく求められたか確認しよう。`
                        ]
                    };
                }

                if (pattern === 1) {
                    const halfAngles = [25, 30, 35, 40];
                    const patAngles = [65, 70, 75, 80];
                    const halfVal = halfAngles[Math.floor(Math.random() * halfAngles.length)];
                    const apbVal = halfVal * 2;
                    const patVal = patAngles[Math.floor(Math.random() * patAngles.length)];
                    const ptaVal = 180 - halfVal - patVal;

                    return {
                        pattern: 1,
                        problem: `
                            <div>
                                2 つの円が点 P で内接しており、大円の中で小円に点 T で接する直線が大円と 2 点 A、B で交わっている。∠APB ＝ ${apbVal}°、∠PAT ＝ ${patVal}° のとき、∠PTA の大きさを求めなさい。
                            </div>
                            ${drawBoiledEggSvg({
                                showBisector: false,
                                paRatio: 3,
                                pbRatio: 2,
                                apbLabel: `${apbVal}°`
                            })}
                        `,
                        answer: `<strong>${ptaVal}°</strong>`,
                        explanation: `
                            <strong>① 半直線 PT が ∠APB を二等分することから ∠APT を求める</strong><br>
                            内接点 P と接点 T を結ぶと ∠APB の二等分線になるので、<br>
                            ∠APT ＝ ∠APB ÷ 2 ＝ ${apbVal}° ÷ 2 ＝ ${halfVal}° である。<br><br>
                            <strong>② △PAT の内角の和から ∠PTA を求める</strong><br>
                            三角形の内角の和は 180° なので、△PAT において、<br>
                            ∠PTA ＝ 180° ー (∠APT ＋ ∠PAT) ＝ 180° ー (${halfVal}° ＋ ${patVal}°) ＝ <strong>${ptaVal}°</strong> である。
                            ${drawBoiledEggSvg({
                                showBisector: true,
                                paRatio: 3,
                                pbRatio: 2,
                                aptLabel: `${halfVal}°`,
                                bptLabel: `${halfVal}°`,
                                apbLabel: `${apbVal}°`,
                                extraAngleLabel: `${ptaVal}°`,
                                caption: `∠APT ＝ ${halfVal}° ⇒ △PAT で ∠PTA ＝ 180° − (${halfVal}° ＋ ${patVal}°) ＝ ${ptaVal}°`
                            })}
                        `,
                        selfCheck: [
                            `まず PT が ∠APB の二等分線であることから ∠APT ＝ ${halfVal}° を求められたか？`,
                            `△PAT の内角の和 180° から ${halfVal}° と ${patVal}° をひいて ∠PTA ＝ ${ptaVal}° を出せたか確認しよう。`
                        ]
                    };
                }

                if (pattern === 2) {
                    const ratioPairs = [
                        { rA: 2, rB: 3, k: 3 },
                        { rA: 3, rB: 2, k: 3 },
                        { rA: 3, rB: 4, k: 2 },
                        { rA: 4, rB: 3, k: 2 },
                        { rA: 3, rB: 5, k: 2 }
                    ];
                    const pair = ratioPairs[Math.floor(Math.random() * ratioPairs.length)];
                    const paLen = pair.rA * pair.k;
                    const pbLen = pair.rB * pair.k;
                    const g = gcd(paLen, pbLen);
                    const ansA = paLen / g;
                    const ansB = pbLen / g;

                    return {
                        pattern: 2,
                        problem: `
                            <div>
                                2 つの円が点 P で内接しており、大円の中で小円に点 T で接する直線が大円と 2 点 A、B で交わっている。AP ＝ ${paLen} cm、BP ＝ ${pbLen} cm のとき、線分の比 AT ： BT を最も簡単な整数の比で表しなさい。
                            </div>
                            ${drawBoiledEggSvg({
                                showBisector: false,
                                paRatio: ansA,
                                pbRatio: ansB,
                                paLabel: `${paLen} cm`,
                                pbLabel: `${pbLen} cm`
                            })}
                        `,
                        answer: `<strong>${ansA} ： ${ansB}</strong>`,
                        explanation: `
                            <strong>① 内接点 P と接点 T を結ぶと ∠APB の二等分線になる</strong><br>
                            2 つの円が点 P で内接し、小円の接線の接点が T なので、半直線 PT は ∠APB の二等分線になる。<br><br>
                            <strong>② 角の二等分線の定理から AT ： BT を求める</strong><br>
                            △PAB において、PT は ∠APB の二等分線なので、角の二等分線の定理より、<br>
                            AT ： BT ＝ AP ： BP ＝ ${paLen} ： ${pbLen} ＝ <strong>${ansA} ： ${ansB}</strong> である。
                            ${drawBoiledEggSvg({
                                showBisector: true,
                                paRatio: ansA,
                                pbRatio: ansB,
                                paLabel: `${paLen} cm`,
                                pbLabel: `${pbLen} cm`,
                                caption: `PT は ∠APB の二等分線 ⇒ AT ： BT ＝ AP ： BP ＝ ${paLen} ： ${pbLen} ＝ ${ansA} ： ${ansB}`
                            })}
                        `,
                        selfCheck: [
                            `PT が ∠APB の二等分線になることから、角の二等分線の定理（AT ： BT ＝ AP ： BP）を使えたか？`,
                            `${paLen} ： ${pbLen} を最も簡単な整数の比 ${ansA} ： ${ansB} にできたか確認しよう。`
                        ]
                    };
                }

                const cases3 = [
                    { pa: 6, pb: 4, totalUnits: 5, unitLen: 2, target: "AT" },
                    { pa: 4, pb: 6, totalUnits: 5, unitLen: 2, target: "BT" },
                    { pa: 9, pb: 6, totalUnits: 5, unitLen: 3, target: "AT" },
                    { pa: 6, pb: 9, totalUnits: 5, unitLen: 3, target: "BT" },
                    { pa: 8, pb: 4, totalUnits: 3, unitLen: 3, target: "AT" },
                    { pa: 4, pb: 8, totalUnits: 3, unitLen: 3, target: "BT" }
                ];
                const c3 = cases3[Math.floor(Math.random() * cases3.length)];
                const abLen = c3.totalUnits * c3.unitLen;
                const g3 = gcd(c3.pa, c3.pb);
                const rA3 = c3.pa / g3;
                const rB3 = c3.pb / g3;
                const targetLen = c3.target === "AT" ? rA3 * c3.unitLen : rB3 * c3.unitLen;

                return {
                    pattern: 3,
                    problem: `
                        <div>
                            2 つの円が点 P で内接しており、大円の中で小円に点 T で接する直線が大円と 2 点 A、B で交わっている。AP ＝ ${c3.pa} cm、BP ＝ ${c3.pb} cm、AB ＝ ${abLen} cm のとき、${c3.target} の長さを求めなさい。
                        </div>
                        ${drawBoiledEggSvg({
                            showBisector: false,
                            paRatio: rA3,
                            pbRatio: rB3,
                            paLabel: `${c3.pa} cm`,
                            pbLabel: `${c3.pb} cm`,
                            abLabel: `${abLen} cm`
                        })}
                    `,
                    answer: `<strong>${targetLen} cm</strong>`,
                    explanation: `
                        <strong>① 角の二等分線の定理から AT ： BT を求める</strong><br>
                        半直線 PT は ∠APB の二等分線なので、角の二等分線の定理より、<br>
                        AT ： BT ＝ AP ： BP ＝ ${c3.pa} ： ${c3.pb} ＝ ${rA3} ： ${rB3} である。<br><br>
                        <strong>② AB ＝ ${abLen} cm を比に分けて ${c3.target} を求める</strong><br>
                        全体の比は ${rA3} ＋ ${rB3} ＝ ${c3.totalUnits} なので、<br>
                        ${c3.target} ＝ ${abLen} × (${c3.target === "AT" ? rA3 : rB3} ÷ ${c3.totalUnits}) ＝ <strong>${targetLen} cm</strong> である。
                        ${drawBoiledEggSvg({
                            showBisector: true,
                            paRatio: rA3,
                            pbRatio: rB3,
                            paLabel: `${c3.pa} cm`,
                            pbLabel: `${c3.pb} cm`,
                            abLabel: `${abLen} cm`,
                            caption: `AT ： BT ＝ ${rA3} ： ${rB3}、AB ＝ ${abLen} cm ⇒ ${c3.target} ＝ ${targetLen} cm`
                        })}
                    `,
                    selfCheck: [
                        `AT ： BT ＝ AP ： BP ＝ ${c3.pa} ： ${c3.pb} ＝ ${rA3} ： ${rB3} を正しく立てられたか？`,
                        `AB ＝ ${abLen} cm を比の和（${c3.totalUnits}）で比例配分し、${c3.target} ＝ ${targetLen} cm を求められたか確認しよう。`
                    ]
                };
            }
        },
          "円に外接する四角形": {
            category: "円",
            level: "公立",
            formula: `
                <div style="line-height: 1.7;">
                    <strong>下図のような四角形ABCDが円に外接するとき、対辺の和が等しいのでAB ＋ CD ＝ AD ＋ BC が成り立つ。</strong><br>
                    <strong>ポイントは「円の外部の 1 点からひいた 2 本の接線の長さは等しい」こと。</strong>
                </div>

                <div style="margin-top: 10px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; text-align: center; color: #0f172a; color-scheme: light;">
                    <div style="font-size: 12px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        図：円に外接する四角形 ABCD（反時計回り：A→B→C→D）と接線の長さ
                    </div>
                    <svg viewBox="0 0 320 206" style="width: 100%; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                        <!-- 中心 O(156, 104), 半径 r=48 の円に厳密に外接する四角形 ABCD -->
                        <!-- 接点角度: E(-95°), F(188°), G(86°), H(-8°) から接線交点を正確に算出 -->
                        <polygon points="103.5,52.3 115.2,154.9 206.7,148.5 199.6,60.7" fill="#f8fafc" stroke="#0f172a" stroke-width="2.0"/>

                        <!-- 内接する円 -->
                        <circle cx="156" cy="104" r="48" fill="#eff6ff" fill-opacity="0.72" stroke="#2563eb" stroke-width="2.0"/>

                        <!-- 中心 O と接点半径 -->
                        <circle cx="156" cy="104" r="2.8" fill="#2563eb"/>
                        <line x1="156" y1="104" x2="151.8" y2="56.2" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <line x1="156" y1="104" x2="108.5" y2="110.7" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <line x1="156" y1="104" x2="159.3" y2="151.9" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <line x1="156" y1="104" x2="203.5" y2="97.3" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3,2"/>

                        <!-- 4つの接点 E, F, G, H（4辺上の厳密な接点座標） -->
                        <circle cx="151.8" cy="56.2" r="2.8" fill="#dc2626"/>
                        <circle cx="108.5" cy="110.7" r="2.8" fill="#dc2626"/>
                        <circle cx="159.3" cy="151.9" r="2.8" fill="#dc2626"/>
                        <circle cx="203.5" cy="97.3" r="2.8" fill="#dc2626"/>

                        <!-- 頂点ラベル（反時計回り A, B, C, D） -->
                        <text x="93" y="45" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                        <text x="105" y="163" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                        <text x="217" y="156" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                        <text x="210" y="53" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                        <text x="166" y="112" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">O</text>

                        <!-- 接点ラベル -->
                        <text x="152" y="45" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">E</text>
                        <text x="97" y="111" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">F</text>
                        <text x="160" y="163" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">G</text>
                        <text x="215" y="97" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">H</text>

                        <!-- 等しい接線区間の表示 -->
                        <text x="128" y="44" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">a</text>
                        <text x="96" y="82" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">a</text>
                        <text x="102" y="135" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">b</text>
                        <text x="137" y="163" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">b</text>
                        <text x="184" y="160" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">c</text>
                        <text x="214" y="124" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">c</text>
                        <text x="212" y="78" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">d</text>
                        <text x="176" y="48" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">d</text>
                    </svg>
                    <div style="margin-top: 5px; font-size: 11px; font-weight: bold; color: #059669;">
                        AB ＋ CD ＝ (a ＋ b) ＋ (c ＋ d) ＝ AD ＋ BC ＝ (a ＋ d) ＋ (b ＋ c)
                    </div>
                </div>

                <div style="margin-top: 10px; line-height: 1.7;">
                    <strong>【証明】</strong><br>
                    四角形 ABCD と内接円の接点を、辺 AD 上に E、辺 AB 上に F、辺 BC 上に G、辺 CD 上に H とする。<br>
                    円の外部の 1 点から円にひいた 2 本の接線の長さは等しいので、<br>
                    ・頂点 A から：<strong>AE ＝ AF ＝ a</strong><br>
                    ・頂点 B から：<strong>BF ＝ BG ＝ b</strong><br>
                    ・頂点 C から：<strong>CG ＝ CH ＝ c</strong><br>
                    ・頂点 D から：<strong>DH ＝ DE ＝ d</strong><br>
                    したがって、<br>
                    AB ＋ CD ＝ (AF ＋ BF) ＋ (CH ＋ DH) ＝ (a ＋ b) ＋ (c ＋ d) ＝ a ＋ b ＋ c ＋ d<br>
                    AD ＋ BC ＝ (AE ＋ DE) ＋ (BG ＋ CG) ＝ (a ＋ d) ＋ (b ＋ c) ＝ a ＋ b ＋ c ＋ d<br>
                    ゆえに、<strong>AB ＋ CD ＝ AD ＋ BC</strong> が成り立つ。
                </div>
            `,
            selfCheck: [
                "左上の頂点から反時計回りに A、B、C、D と並んでいるか確認したか？",
                "向かい合う辺の和 AB ＋ CD ＝ AD ＋ BC を正しく立てられたか？",
                "∠A ＝ ∠B ＝ 90° の台形では、AB が円の直径・台形の高さになることに気づけたか？"
            ],
            _lastPattern: -1,
            _lastCase: -1,
            generateRandom: function () {
                const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

                const rightAnglePath = (px, py, e1x, e1y, e2x, e2y, size = 7.0) => {
                    const p1x = (px + size * e1x).toFixed(2);
                    const p1y = (py + size * e1y).toFixed(2);
                    const p2x = (px + size * (e1x + e2x)).toFixed(2);
                    const p2y = (py + size * (e1y + e2y)).toFixed(2);
                    const p3x = (px + size * e2x).toFixed(2);
                    const p3y = (py + size * e2y).toFixed(2);
                    return `${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}`;
                };

                // パターン0: 一般の円に外接する四角形の辺の長さ
                // パターン1: ∠A = ∠B = 90°, AD // BC の台形ABCDで円の直径と台形の面積を求める
                const pattern = this._lastPattern === 0 ? 1 : this._lastPattern === 1 ? 0 : randInt(0, 1);
                this._lastPattern = pattern;

                if (pattern === 1) {
                    const trapCases = [
                        { ad: 4, bc: 12, diam: 6, cd: 10, diff: 8, area: 48 },
                        { ad: 6, bc: 12, diam: 8, cd: 10, diff: 6, area: 72 },
                        { ad: 3, bc: 6, diam: 4, cd: 5, diff: 3, area: 18 },
                        { ad: 8, bc: 24, diam: 12, cd: 20, diff: 16, area: 192 },
                        { ad: 9, bc: 18, diam: 12, cd: 15, diff: 9, area: 162 }
                    ];

                    const candidates = trapCases.map((_, i) => i).filter((i) => i !== this._lastCase);
                    const idx = candidates[randInt(0, candidates.length - 1)];
                    this._lastCase = idx;
                    const t = trapCases[idx];

                    const drawRightTrapezoidSvg = ({ showSolution = false }) => {
                        // 数値が小さい問題でも図形が大きく表示されるよう、横幅 228px 基準で拡大スケール
                        const maxBase = Math.max(t.ad, t.bc);
                        const scale = Math.min(34, Math.max(9.5, 228 / maxBase));
                        const adPx = t.ad * scale;
                        const bcPx = t.bc * scale;
                        const abPx = t.diam * scale;
                        const rPx = abPx / 2;

                        const padLeft = 56;
                        const padRight = 62;
                        const padTop = 34;
                        const padBot = 36;

                        const vbW = Math.max(340, Math.ceil(bcPx + padLeft + padRight));
                        const vbH = Math.max(214, Math.ceil(abPx + padTop + padBot));

                        const xA = padLeft;
                        const yA = padTop;
                        const xB = padLeft;
                        const yB = padTop + abPx;
                        const xC = padLeft + bcPx;
                        const yC = yB;
                        const xD = padLeft + adPx;
                        const yD = yA;

                        const cx = xA + rPx;
                        const cy = yA + rPx;

                        const xH = xD;
                        const yH = yB;

                        const cdx = xC - xD;
                        const cdy = yC - yD;
                        const cdLenSq = cdx * cdx + cdy * cdy || 1;
                        const proj = ((cx - xD) * cdx + (cy - yD) * cdy) / cdLenSq;
                        const xP = xD + proj * cdx;
                        const yP = yD + proj * cdy;

                        return `
                            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                                <svg viewBox="0 0 ${vbW} ${vbH}" style="width: 100%; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                    <!-- 台形 ABCD -->
                                    <polygon points="${xA.toFixed(2)},${yA.toFixed(2)} ${xB.toFixed(2)},${yB.toFixed(2)} ${xC.toFixed(2)},${yC.toFixed(2)} ${xD.toFixed(2)},${yD.toFixed(2)}" fill="#f8fafc" stroke="#0f172a" stroke-width="2.1"/>

                                    <!-- 内接円 -->
                                    <circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${rPx.toFixed(2)}" fill="${showSolution ? "#dcfce7" : "#eff6ff"}" fill-opacity="0.72" stroke="${showSolution ? "#059669" : "#2563eb"}" stroke-width="2.1"/>

                                    <!-- ∠A = 90°, ∠B = 90° 直角マーク -->
                                    <polyline points="${rightAnglePath(xA, yA, 1, 0, 0, 1, 7.0)}" fill="none" stroke="#0f172a" stroke-width="1.5"/>
                                    <polyline points="${rightAnglePath(xB, yB, 1, 0, 0, -1, 7.0)}" fill="none" stroke="#0f172a" stroke-width="1.5"/>

                                    ${
                                        showSolution
                                            ? `
                                            <!-- 垂線 DH と直角マーク -->
                                            <line x1="${xD.toFixed(2)}" y1="${yD.toFixed(2)}" x2="${xH.toFixed(2)}" y2="${yH.toFixed(2)}" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,2.5"/>
                                            <polyline points="${rightAnglePath(xH, yH, 0, -1, 1, 0, 6.6)}" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                                            <circle cx="${xH.toFixed(2)}" cy="${yH.toFixed(2)}" r="2.8" fill="#dc2626"/>
                                            <text x="${(xH - 9).toFixed(1)}" y="${(yH + 13).toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">H</text>

                                            <!-- 直径（高さ）表示線 -->
                                            <line x1="${cx.toFixed(2)}" y1="${yA.toFixed(2)}" x2="${cx.toFixed(2)}" y2="${yB.toFixed(2)}" stroke="#2563eb" stroke-width="1.7" stroke-dasharray="3.5,2"/>
                                            <text x="${(cx + 24).toFixed(1)}" y="${cy.toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">直径 ${t.diam}</text>
                                            `
                                            : ""
                                    }

                                    <!-- 4つの接点 -->
                                    <circle cx="${cx.toFixed(2)}" cy="${yA.toFixed(2)}" r="2.6" fill="#dc2626"/>
                                    <circle cx="${xA.toFixed(2)}" cy="${cy.toFixed(2)}" r="2.6" fill="#dc2626"/>
                                    <circle cx="${cx.toFixed(2)}" cy="${yB.toFixed(2)}" r="2.6" fill="#dc2626"/>
                                    <circle cx="${xP.toFixed(2)}" cy="${yP.toFixed(2)}" r="2.6" fill="#dc2626"/>

                                    <!-- 中心 O -->
                                    <circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="2.9" fill="#2563eb"/>
                                    <text x="${(cx - 11).toFixed(1)}" y="${(cy - 9).toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">O</text>

                                    <!-- 頂点ラベル -->
                                    <text x="${(xA - 12).toFixed(1)}" y="${(yA - 4).toFixed(1)}" font-size="12.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                    <text x="${(xB - 12).toFixed(1)}" y="${(yB + 5).toFixed(1)}" font-size="12.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                                    <text x="${(xC + 12).toFixed(1)}" y="${(yC + 5).toFixed(1)}" font-size="12.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                                    <text x="${(xD + 12).toFixed(1)}" y="${(yD - 4).toFixed(1)}" font-size="12.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>

                                    <!-- 辺の長さラベル -->
                                    <text x="${((xA + xD) / 2).toFixed(1)}" y="${(yA - 15).toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">AD ＝ ${t.ad}cm</text>
                                    <text x="${((xB + xC) / 2).toFixed(1)}" y="${(yB + 17).toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">BC ＝ ${t.bc}cm</text>
                                    <text x="${(xA - 28).toFixed(1)}" y="${cy.toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">${showSolution ? `AB=${t.diam}` : "AB=?"}</text>
                                    ${
                                        showSolution
                                            ? `<text x="${((xC + xD) / 2 + 28).toFixed(1)}" y="${((yC + yD) / 2 - 4).toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">CD=${t.cd}cm</text>`
                                            : ""
                                    }
                                </svg>
                                ${
                                    showSolution
                                        ? `<div style="margin-top: 4px; font-size: 11px; font-weight: bold; color: #059669;">AB ＋ CD ＝ ${t.diam} ＋ ${t.cd} ＝ ${t.ad + t.bc} ＝ AD ＋ BC ／ 面積 ＝ ${t.area} cm²</div>`
                                        : ""
                                }
                            </div>
                        `;
                    };

                    const sumAdBc = t.ad + t.bc;

                    return {
                        problem: `
                            <div>
                                ∠A ＝ ∠B ＝ 90°、AD ⫽ BC である台形 ABCD が円に外接している。<br>
                                AD ＝ ${t.ad} cm、BC ＝ ${t.bc} cm のとき、この円の<strong>直径</strong>と台形 ABCD の<strong>面積</strong>をそれぞれ求めなさい。
                            </div>
                            ${drawRightTrapezoidSvg({ showSolution: false })}
                        `,
                        answer: `<strong>円の直径：${t.diam} cm、台形の面積：${t.area} cm²</strong>`,
                        explanation: `
                            <strong>① 円に外接する四角形の公式から CD を直径 x で表す</strong><br>
                            ∠A ＝ ∠B ＝ 90° なので、辺 AB は内接円の直径（＝ 台形の高さ）に等しい。<br>
                            円の直径を x cm（AB ＝ x cm）とすると、台形 ABCD は円に外接しているので、<br>
                            <strong>AB ＋ CD ＝ AD ＋ BC</strong> より、<br>
                            x ＋ CD ＝ ${t.ad} ＋ ${t.bc} ＝ ${sumAdBc} ⇒ <strong>CD ＝ ${sumAdBc} − x</strong> (cm) と表せる。<br><br>
                            <strong>② 直角三角形 △DHC で三平方の定理を使って直径 x を求める</strong><br>
                            頂点 D から辺 BC に垂線 DH をひくと、DH ＝ AB ＝ x cm、HC ＝ ${t.bc} − ${t.ad} ＝ ${t.diff} cm となる。<br>
                            直角三角形 △DHC において三平方の定理より、<br>
                            (${sumAdBc} − x)² ＝ x² ＋ ${t.diff}²<br>
                            ${sumAdBc * sumAdBc} − ${2 * sumAdBc}x ＋ x² ＝ x² ＋ ${t.diff * t.diff}<br>
                            ${2 * sumAdBc}x ＝ ${sumAdBc * sumAdBc - t.diff * t.diff} ⇒ <strong>x ＝ ${t.diam} cm</strong>（CD ＝ ${t.cd} cm）。<br><br>
                            <strong>③ 台形 ABCD の面積を求める</strong><br>
                            台形の高さは円の直径と同じ ${t.diam} cm なので、<br>
                            面積 ＝ (${t.ad} ＋ ${t.bc}) × ${t.diam} ÷ 2 ＝ ${sumAdBc} × ${t.diam} ÷ 2 ＝ <strong>${t.area} cm²</strong> である。
                            ${drawRightTrapezoidSvg({ showSolution: true })}
                        `,
                        selfCheck: [
                            `∠A ＝ ∠B ＝ 90° より、辺 AB が円の直径（台形の高さ）になることを捉えられたか？`,
                            `AB ＋ CD ＝ AD ＋ BC を使って CD を直径 x の式で表し、三平方の定理で解けたか？`,
                            `直径 ${t.diam} cm と面積 ${t.area} cm² の両方を正しく答えられたか確認しよう。`
                        ]
                    };
                }

                // 中心(cx, cy), 半径 r の円に4接点角度(deg)で外接する四角形ABCDの頂点と接点を厳密計算
                const buildCircumscribedQuad = (cx, cy, r, degTop, degLeft, degBot, degRight) => {
                    const toRad = (deg) => (deg * Math.PI) / 180;
                    const tE = toRad(degTop);
                    const tF = toRad(degLeft);
                    const tG = toRad(degBot);
                    const tH = toRad(degRight);

                    const intersectTangents = (t1, t2) => {
                        const c1 = Math.cos(t1);
                        const s1 = Math.sin(t1);
                        const c2 = Math.cos(t2);
                        const s2 = Math.sin(t2);
                        const det = c1 * s2 - s1 * c2;
                        const dx = (r * (s2 - s1)) / det;
                        const dy = (r * (c1 - c2)) / det;
                        return { x: cx + dx, y: cy + dy };
                    };

                    const pt = (t) => ({ x: cx + r * Math.cos(t), y: cy + r * Math.sin(t) });

                    return {
                        A: intersectTangents(tE, tF),
                        B: intersectTangents(tF, tG),
                        C: intersectTangents(tG, tH),
                        D: intersectTangents(tH, tE),
                        E: pt(tE),
                        F: pt(tF),
                        G: pt(tG),
                        H: pt(tH)
                    };
                };

                const cases = [
                    { ab: 8, cd: 6, ad: 7, missing: "bc", ans: 7, note: "8 ＋ 6 ＝ 7 ＋ BC より BC ＝ 7 cm", angles: [-94, 187, 86, -6] },
                    { ab: 9, cd: 5, bc: 8, missing: "ad", ans: 6, note: "9 ＋ 5 ＝ AD ＋ 8 より AD ＝ 6 cm", angles: [-88, 192, 92, -10] },
                    { ad: 10, bc: 6, cd: 7, missing: "ab", ans: 9, note: "AB ＋ 7 ＝ 10 ＋ 6 より AB ＝ 9 cm", angles: [-96, 185, 84, -4] },
                    { ab: 7, ad: 8, bc: 5, missing: "cd", ans: 6, note: "7 ＋ CD ＝ 8 ＋ 5 より CD ＝ 6 cm", angles: [-92, 188, 88, -8] },
                    { ab: 11, cd: 9, ad: 12, missing: "bc", ans: 8, note: "11 ＋ 9 ＝ 12 ＋ BC より BC ＝ 8 cm", angles: [-95, 190, 85, -7] },
                    { ab: 6, cd: 10, bc: 9, missing: "ad", ans: 7, note: "6 ＋ 10 ＝ AD ＋ 9 より AD ＝ 7 cm", angles: [-87, 186, 93, -9] }
                ];

                const candidates = cases.map((_, idx) => idx).filter((idx) => idx !== this._lastCase);
                const idx = candidates[randInt(0, candidates.length - 1)];
                this._lastCase = idx;
                const c = cases[idx];

                const abLabel = c.missing === "ab" ? "AB ＝ ?" : `AB ＝ ${c.ab}cm`;
                const bcLabel = c.missing === "bc" ? "BC ＝ ?" : `BC ＝ ${c.bc}cm`;
                const cdLabel = c.missing === "cd" ? "CD ＝ ?" : `CD ＝ ${c.cd}cm`;
                const adLabel = c.missing === "ad" ? "AD ＝ ?" : `AD ＝ ${c.ad}cm`;

                const abAnsLabel = `AB ＝ ${c.missing === "ab" ? c.ans : c.ab}cm`;
                const bcAnsLabel = `BC ＝ ${c.missing === "bc" ? c.ans : c.bc}cm`;
                const cdAnsLabel = `CD ＝ ${c.missing === "cd" ? c.ans : c.cd}cm`;
                const adAnsLabel = `AD ＝ ${c.missing === "ad" ? c.ans : c.ad}cm`;

                const drawQuadSvg = ({ lAB, lBC, lCD, lAD, highlight = false }) => {
                    const cx = 160;
                    const cy = 108;
                    const r = 56;
                    const q = buildCircumscribedQuad(cx, cy, r, c.angles[0], c.angles[1], c.angles[2], c.angles[3]);
                    const pts = `${q.A.x.toFixed(2)},${q.A.y.toFixed(2)} ${q.B.x.toFixed(2)},${q.B.y.toFixed(2)} ${q.C.x.toFixed(2)},${q.C.y.toFixed(2)} ${q.D.x.toFixed(2)},${q.D.y.toFixed(2)}`;

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                            <svg viewBox="0 0 320 218" style="width: 100%; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                <polygon points="${pts}" fill="#f8fafc" stroke="#0f172a" stroke-width="2.1"/>
                                <circle cx="${cx}" cy="${cy}" r="${r}" fill="${highlight ? "#dcfce7" : "#eff6ff"}" fill-opacity="0.72" stroke="${highlight ? "#059669" : "#2563eb"}" stroke-width="2.1"/>

                                <!-- 4つの接点 -->
                                <circle cx="${q.E.x.toFixed(2)}" cy="${q.E.y.toFixed(2)}" r="2.6" fill="#dc2626"/>
                                <circle cx="${q.F.x.toFixed(2)}" cy="${q.F.y.toFixed(2)}" r="2.6" fill="#dc2626"/>
                                <circle cx="${q.G.x.toFixed(2)}" cy="${q.G.y.toFixed(2)}" r="2.6" fill="#dc2626"/>
                                <circle cx="${q.H.x.toFixed(2)}" cy="${q.H.y.toFixed(2)}" r="2.6" fill="#dc2626"/>

                                <!-- 頂点ラベル -->
                                <text x="${(q.A.x - 11).toFixed(1)}" y="${(q.A.y - 8).toFixed(1)}" font-size="12.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                <text x="${(q.B.x - 11).toFixed(1)}" y="${(q.B.y + 9).toFixed(1)}" font-size="12.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                                <text x="${(q.C.x + 12).toFixed(1)}" y="${(q.C.y + 9).toFixed(1)}" font-size="12.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                                <text x="${(q.D.x + 12).toFixed(1)}" y="${(q.D.y - 8).toFixed(1)}" font-size="12.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>

                                <!-- 各辺の長さラベル（接点の外側に配置） -->
                                <text x="${q.E.x.toFixed(1)}" y="${(q.E.y - 16).toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">${lAD}</text>
                                <text x="${(q.F.x - 38).toFixed(1)}" y="${q.F.y.toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#d97706" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">${lAB}</text>
                                <text x="${q.G.x.toFixed(1)}" y="${(q.G.y + 18).toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">${lBC}</text>
                                <text x="${(q.H.x + 40).toFixed(1)}" y="${q.H.y.toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">${lCD}</text>
                            </svg>
                            ${highlight ? `<div style="margin-top: 4px; font-size: 11px; font-weight: bold; color: #059669;">${c.note}</div>` : ""}
                        </div>
                    `;
                };

                const lhsText = c.missing === "ab" ? `AB ＋ ${c.cd}` : c.missing === "cd" ? `${c.ab} ＋ CD` : `${c.ab} ＋ ${c.cd}`;
                const rhsText = c.missing === "ad" ? `AD ＋ ${c.bc}` : c.missing === "bc" ? `${c.ad} ＋ BC` : `${c.ad} ＋ ${c.bc}`;

                return {
                    problem: `
                        <div>
                            左上の頂点から反時計回りに A、B、C、D の頂点をもつ四角形 ABCD が円に外接している。<br>
                            ${[abLabel, bcLabel, cdLabel, adLabel].join("、")} のとき、${c.missing.toUpperCase()} の長さを求めなさい。
                        </div>
                        ${drawQuadSvg({ lAB: abLabel, lBC: bcLabel, lCD: cdLabel, lAD: adLabel, highlight: false })}
                    `,
                    answer: `<strong>${c.ans} cm</strong>`,
                    explanation: `
                        <strong>① 円に外接する四角形の性質を使う</strong><br>
                        四角形 ABCD が円に外接するとき、向かい合う辺の和は等しいので、<br>
                        <strong>AB ＋ CD ＝ AD ＋ BC</strong> が成り立つ。<br><br>
                        <strong>② 方程式を解いて求める</strong><br>
                        ${lhsText} ＝ ${rhsText} より、<br>
                        ${c.note} となる。<br>
                        よって、<strong>${c.missing.toUpperCase()} ＝ ${c.ans} cm</strong> である。
                        ${drawQuadSvg({ lAB: abAnsLabel, lBC: bcAnsLabel, lCD: cdAnsLabel, lAD: adAnsLabel, highlight: true })}
                    `,
                    selfCheck: [
                        `AB ＋ CD ＝ AD ＋ BC の式を正しく立てられたか？`,
                        `移項と計算を間違えずに ${c.ans} cm を求められたか確認しよう。`
                    ]
                };
            }
        },
          "方べきの定理": {
            category: "円",
            level: "公立",
            formula: `
                <div style="line-height: 1.7;">
                    <strong>① 2 弦 AB、CD の交点を P とすると、<span style="color: #dc2626;">PA × PB ＝ PC × PD</span> が成り立つ。</strong><br>
                    <strong>② 半直線 AD と半直線 CB の交点を Q とすると、<span style="color: #2563eb;">QD × QA ＝ QB × QC</span> が成り立つ。</strong><br>
                    <strong>③ 円外の点 Q からひいた接線 QT と割線 QAB については、<span style="color: #059669;">QT² ＝ QA × QB</span> が成り立つ。</strong>
                </div>

                <div style="margin-top: 10px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; text-align: center; color: #0f172a; color-scheme: light;">
                    <div style="font-size: 12px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        図1：2 弦 AB・CD の交点 P と半直線 AD・CB の交点 Q
                    </div>
                    <svg viewBox="0 0 330 206" style="width: 100%; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                        <!-- 円：中心(136, 106), 半径 r=62 -->
                        <circle cx="136" cy="106" r="62" fill="#f8fafc" stroke="#0f172a" stroke-width="2.0"/>

                        <!-- 青グループ：QD × QA ＝ QB × QC に関わる相似（△QDB ∽ △QCA） -->
                        <g data-role="blue-sim" style="opacity: 0; transition: opacity 0.2s ease;">
                            <polygon points="255.6,106.0 92.2,149.8 92.2,62.2" fill="#dbeafe" fill-opacity="0.72"/>
                            <polygon points="255.6,106.0 195.9,90.0 195.9,122.0" fill="#93c5fd" fill-opacity="0.62"/>
                            <line x1="92.2" y1="62.2" x2="92.2" y2="149.8" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3.5,2"/>
                            <line x1="195.9" y1="90.0" x2="195.9" y2="122.0" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3.5,2"/>
                        </g>

                        <!-- 赤グループ：PA × PB ＝ PC × PD に関わる相似（△PAD ∽ △PCB） -->
                        <g data-role="red-sim" style="opacity: 0; transition: opacity 0.2s ease;">
                            <polygon points="168.1,106.0 92.2,62.2 195.9,90.0" fill="#fee2e2" fill-opacity="0.82"/>
                            <polygon points="168.1,106.0 92.2,149.8 195.9,122.0" fill="#fecaca" fill-opacity="0.82"/>
                            <line x1="92.2" y1="62.2" x2="195.9" y2="90.0" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3.5,2"/>
                            <line x1="92.2" y1="149.8" x2="195.9" y2="122.0" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3.5,2"/>
                        </g>

                        <!-- 2弦 AB, CD -->
                        <line x1="92.2" y1="62.2" x2="195.9" y2="122.0" stroke="#dc2626" stroke-width="1.9"/>
                        <line x1="92.2" y1="149.8" x2="195.9" y2="90.0" stroke="#dc2626" stroke-width="1.9"/>

                        <!-- 半直線 AD と半直線 CB -->
                        <line x1="92.2" y1="62.2" x2="255.6" y2="106.0" stroke="#2563eb" stroke-width="1.8"/>
                        <line x1="92.2" y1="149.8" x2="255.6" y2="106.0" stroke="#2563eb" stroke-width="1.8"/>

                        <!-- 交点 P と交点 Q -->
                        <circle cx="168.1" cy="106.0" r="3.2" fill="#dc2626"/>
                        <circle cx="255.6" cy="106.0" r="3.2" fill="#2563eb"/>

                        <!-- 円周上の点 A, B, C, D -->
                        <circle cx="92.2" cy="62.2" r="2.7" fill="#0f172a"/>
                        <circle cx="195.9" cy="122.0" r="2.7" fill="#0f172a"/>
                        <circle cx="92.2" cy="149.8" r="2.7" fill="#0f172a"/>
                        <circle cx="195.9" cy="90.0" r="2.7" fill="#0f172a"/>

                        <!-- ラベル -->
                        <text x="82" y="57" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                        <text x="197" y="135" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                        <text x="82" y="155" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                        <text x="197" y="77" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                        <text x="155" y="106" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">P</text>
                        <text x="268" y="106" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">Q</text>
                    </svg>

                    <div style="margin-top: 8px; display: flex; justify-content: center; gap: 8px; flex-wrap: wrap;">
                        <button type="button"
                            onclick="(function(btn){
                                var box = btn.parentElement.parentElement;
                                var red = box.querySelector('[data-role=red-sim]');
                                var blue = box.querySelector('[data-role=blue-sim]');
                                var blueBtn = box.querySelector('[data-btn=blue]');
                                var next = red.style.opacity === '1' ? '0' : '1';
                                red.style.opacity = next;
                                blue.style.opacity = '0';
                                btn.style.background = next === '1' ? '#dc2626' : '#fef2f2';
                                btn.style.color = next === '1' ? '#ffffff' : '#dc2626';
                                if (blueBtn) { blueBtn.style.background = '#eff6ff'; blueBtn.style.color = '#2563eb'; }
                            })(this)"
                            data-btn="red"
                            style="cursor: pointer; font-size: 11px; font-weight: bold; padding: 5px 10px; border-radius: 5px; border: 1.5px solid #dc2626; background: #fef2f2; color: #dc2626; transition: all 0.15s ease;">
                            PA × PB ＝ PC × PD
                        </button>
                        <button type="button"
                            onclick="(function(btn){
                                var box = btn.parentElement.parentElement;
                                var blue = box.querySelector('[data-role=blue-sim]');
                                var red = box.querySelector('[data-role=red-sim]');
                                var redBtn = box.querySelector('[data-btn=red]');
                                var next = blue.style.opacity === '1' ? '0' : '1';
                                blue.style.opacity = next;
                                red.style.opacity = '0';
                                btn.style.background = next === '1' ? '#2563eb' : '#eff6ff';
                                btn.style.color = next === '1' ? '#ffffff' : '#2563eb';
                                if (redBtn) { redBtn.style.background = '#fef2f2'; redBtn.style.color = '#dc2626'; }
                            })(this)"
                            data-btn="blue"
                            style="cursor: pointer; font-size: 11px; font-weight: bold; padding: 5px 10px; border-radius: 5px; border: 1.5px solid #2563eb; background: #eff6ff; color: #2563eb; transition: all 0.15s ease;">
                            QD × QA ＝ QB × QC
                        </button>
                    </div>
                    <div style="margin-top: 4px; font-size: 10.5px; color: #64748b;">
                        ※ ボタンを押すと関係する相似な三角形が色分け表示されます
                    </div>
                </div>

                <div style="margin-top: 8px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; text-align: center; color: #0f172a; color-scheme: light;">
                    <div style="font-size: 12px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        図2：接線 QT と割線 QAB の方べきの定理（<span style="color: #059669;">QT² ＝ QA × QB</span>）
                    </div>
                    <svg viewBox="0 0 330 202" style="width: 100%; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                        <!-- 円：中心(202, 108), 半径 r=56 -->
                        <circle cx="202" cy="108" r="56" fill="#f8fafc" stroke="#0f172a" stroke-width="2.0"/>

                        <!-- 緑：QT² ＝ QA × QB に関わる相似な三角形（△QTA ∽ △QBT）を薄く緑色に塗る -->
                        <polygon points="56,118 177.1,57.8 257.9,107.9" fill="#dcfce7" fill-opacity="0.62"/>
                        <polygon points="56,118 177.1,57.8 146.4,113.5" fill="#bbf7d0" fill-opacity="0.68"/>

                        <!-- 接線 QT と割線 QAB -->
                        <line x1="56" y1="118" x2="177.1" y2="57.8" stroke="#059669" stroke-width="2.1"/>
                        <line x1="56" y1="118" x2="257.9" y2="107.9" stroke="#0f172a" stroke-width="2.0"/>

                        <!-- 相似（△QTA ∽ △QBT）を示す補助線 TA, TB -->
                        <line x1="177.1" y1="57.8" x2="146.4" y2="113.5" stroke="#059669" stroke-width="1.45" stroke-dasharray="3.5,2"/>
                        <line x1="177.1" y1="57.8" x2="257.9" y2="107.9" stroke="#059669" stroke-width="1.45" stroke-dasharray="3.5,2"/>

                        <circle cx="56" cy="118" r="3.2" fill="#dc2626"/>
                        <circle cx="177.1" cy="57.8" r="3.0" fill="#059669"/>
                        <circle cx="146.4" cy="113.5" r="2.7" fill="#0f172a"/>
                        <circle cx="257.9" cy="107.9" r="2.7" fill="#0f172a"/>

                        <text x="45" y="118" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">Q</text>
                        <text x="180" y="46" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">T</text>
                        <text x="145" y="126" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                        <text x="268" y="106" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                    </svg>
                    <div style="margin-top: 5px; font-size: 11px; font-weight: bold; color: #059669;">
                        △QTA ∽ △QBT より QT : QB ＝ QA : QT ⇒ QT² ＝ QA × QB
                    </div>
                </div>

                <div style="margin-top: 10px; line-height: 1.7;">
                    <strong>【証明】</strong><br>
                    ・<strong>図1（交点 P・Q）</strong>：△PAD と △PCB で円周角より <strong>∠PAD ＝ ∠PCB</strong>、<strong>∠APD ＝ ∠CPB</strong> なので △PAD ∽ △PCB ⇒ <span style="color: #dc2626; font-weight: bold;">PA × PB ＝ PC × PD</span>。同様に △QDB ∽ △QCA より <span style="color: #2563eb; font-weight: bold;">QD × QA ＝ QB × QC</span>。<br>
                    ・<strong>図2（接線 QT）</strong>：接弦定理より <strong>∠QTA ＝ ∠QBT</strong>、共通角 ∠Q より △QTA ∽ △QBT ⇒ <span style="color: #059669; font-weight: bold;">QT² ＝ QA × QB</span>。
                </div>
            `,
            selfCheck: [
                "【見直し① 同じ直線ペア】1本の直線・半直線上の2線分同士（PA×PB と PC×PD、QD×QA と QB×QC）を掛けているか図の点を確認したか？",
                "【見直し② 全体と部分】円外の点では PB を「AB」ではなく「PA ＋ AB」にして全体で掛けているか？",
                "【見直し③ 接線の2乗】接線 QT がある式で QT² にしているか、また最後に長さ（＞0）の条件や部分（AB・CD）の引き算を忘れていないか？",
                "【見直し④ 逆代入検算】求めた答えを元の等式に代入し、左辺と右辺が等しくなるか確かめたか？"
            ],
            _lastPattern: -1,
            _lastCase: -1,
            generateRandom: function () {
                const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

                const rotDeg = randInt(0, 359);
                const rotRad = (rotDeg * Math.PI) / 180;
                const cosR = Math.cos(rotRad);
                const sinR = Math.sin(rotRad);
                const rotatePt = (x, y, cx, cy) => ({
                    x: cx + (x - cx) * cosR - (y - cy) * sinR,
                    y: cy + (x - cx) * sinR + (y - cy) * cosR
                });

                const labelOutward = (pt, cx, cy, dist = 13) => {
                    const dx = pt.x - cx;
                    const dy = pt.y - cy;
                    const len = Math.hypot(dx, dy) || 1;
                    return {
                        x: pt.x + (dx / len) * dist,
                        y: pt.y + (dy / len) * dist
                    };
                };

                const candidates = [0, 1, 2].filter((p) => p !== this._lastPattern);
                const pattern = candidates[randInt(0, candidates.length - 1)];
                this._lastPattern = pattern;

                if (pattern === 0) {
                    const innerCases = [
                        { pa: 4, pb: 6, pc: 3, pd: 8, missing: "pd", ans: 8 },
                        { pa: 3, pb: 8, pc: 6, pd: 4, missing: "pb", ans: 8 },
                        { pa: 5, pb: 6, pc: 10, pd: 3, missing: "pa", ans: 5 },
                        { pa: 6, pb: 4, pc: 8, pd: 3, missing: "pc", ans: 8 }
                    ];
                    const idx = randInt(0, innerCases.length - 1);
                    const c = innerCases[idx];

                    const lPA = c.missing === "pa" ? "" : `PA ＝ ${c.pa}`;
                    const lPB = c.missing === "pb" ? "" : `PB ＝ ${c.pb}`;
                    const lPC = c.missing === "pc" ? "" : `PC ＝ ${c.pc}`;
                    const lPD = c.missing === "pd" ? "" : `PD ＝ ${c.pd}`;

                    const drawInnerSvg = () => {
                        const cx = 160;
                        const cy = 103;
                        const r = 64;
                        const ptA = rotatePt(104.6, 70.0, cx, cy);
                        const ptB = rotatePt(221.8, 118.6, cx, cy);
                        const ptC = rotatePt(111.0, 143.1, cx, cy);
                        const ptD = rotatePt(212.4, 65.3, cx, cy);
                        const ptP = rotatePt(170.6, 97.4, cx, cy);

                        const lblA = labelOutward(ptA, cx, cy, 13);
                        const lblB = labelOutward(ptB, cx, cy, 13);
                        const lblC = labelOutward(ptC, cx, cy, 13);
                        const lblD = labelOutward(ptD, cx, cy, 13);
                        const lblP = rotatePt(172.0, 111.0, cx, cy);

                        return `
                            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                                <svg viewBox="0 0 320 206" style="width: 100%; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#eff6ff" fill-opacity="0.68" stroke="#2563eb" stroke-width="2.0"/>
                                    <line x1="${ptA.x.toFixed(2)}" y1="${ptA.y.toFixed(2)}" x2="${ptB.x.toFixed(2)}" y2="${ptB.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>
                                    <line x1="${ptC.x.toFixed(2)}" y1="${ptC.y.toFixed(2)}" x2="${ptD.x.toFixed(2)}" y2="${ptD.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>

                                    <circle cx="${ptP.x.toFixed(2)}" cy="${ptP.y.toFixed(2)}" r="3.2" fill="#dc2626"/>
                                    <circle cx="${ptA.x.toFixed(2)}" cy="${ptA.y.toFixed(2)}" r="2.7" fill="#0f172a"/>
                                    <circle cx="${ptB.x.toFixed(2)}" cy="${ptB.y.toFixed(2)}" r="2.7" fill="#0f172a"/>
                                    <circle cx="${ptC.x.toFixed(2)}" cy="${ptC.y.toFixed(2)}" r="2.7" fill="#0f172a"/>
                                    <circle cx="${ptD.x.toFixed(2)}" cy="${ptD.y.toFixed(2)}" r="2.7" fill="#0f172a"/>

                                    <text x="${lblA.x.toFixed(1)}" y="${lblA.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                    <text x="${lblB.x.toFixed(1)}" y="${lblB.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                                    <text x="${lblC.x.toFixed(1)}" y="${lblC.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                                    <text x="${lblD.x.toFixed(1)}" y="${lblD.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                                    <text x="${lblP.x.toFixed(1)}" y="${lblP.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">P</text>
                                </svg>
                            </div>
                        `;
                    };

                    const givenList = [lPA, lPB, lPC, lPD].filter(Boolean).join("、");
                    const lhs = c.missing === "pa" ? `x × ${c.pb}` : c.missing === "pb" ? `${c.pa} × x` : `${c.pa} × ${c.pb}`;
                    const rhs = c.missing === "pc" ? `x × ${c.pd}` : c.missing === "pd" ? `${c.pc} × x` : `${c.pc} × ${c.pd}`;

                    return {
                        problem: `
                            <div>
                                円内の 2 つの弦 AB と CD の交点を P とする。<br>
                                ${givenList} のとき、<strong>${c.missing.toUpperCase()}</strong> の長さを求めなさい。
                            </div>
                            ${drawInnerSvg()}
                        `,
                        answer: `<strong>${c.ans}</strong>`,
                        explanation: `
                            <strong>① 方べきの定理（PA × PB ＝ PC × PD）を立てる</strong><br>
                            円内の 2 本の弦 AB、CD の交点 P について、<strong>PA × PB ＝ PC × PD</strong> が成り立つ。<br><br>
                            <strong>② 方程式を解いて求める</strong><br>
                            ${c.missing.toUpperCase()} の長さを x とすると、<br>
                            ${lhs} ＝ ${rhs} ⇒ ${c.pa * c.pb} ＝ ${c.pc * c.pd}（x ＝ ${c.ans}）<br>
                            よって、<strong>${c.missing.toUpperCase()} ＝ ${c.ans}</strong> である。
                        `,
                        selfCheck: [
                            `図が回転していても、交点 P から A・B・C・D までの線分を1つずつ指差しで確認したか？`,
                            `同じ弦の上にある2線分同士（PA×PB と PC×PD）を掛けているか見直したか？`,
                            `${c.missing.toUpperCase()} ＝ ${c.ans} を元の式に代入して両辺の積が等しくなるか検算しよう。`
                        ]
                    };
                }

                if (pattern === 1) {
                    const secantCases = [
                        { pa: 4, ab: 8, pb: 12, pc: 3, pd: 16, cd: 13, ask: "pd", ans: 16 },
                        { pa: 3, ab: 9, pb: 12, pc: 4, pd: 9, cd: 5, ask: "cd", ans: 5 },
                        { pa: 5, ab: 7, pb: 12, pc: 6, pd: 10, cd: 4, ask: "ab", ans: 7 }
                    ];
                    const c = secantCases[randInt(0, secantCases.length - 1)];

                    const circleLineIntersections = (cx, cy, r, px, py, angleDeg) => {
                        const rad = (angleDeg * Math.PI) / 180;
                        const ux = Math.cos(rad);
                        const uy = Math.sin(rad);
                        const dx = px - cx;
                        const dy = py - cy;
                        const b = 2 * (dx * ux + dy * uy);
                        const cVal = dx * dx + dy * dy - r * r;
                        const disc = Math.sqrt(Math.max(0, b * b - 4 * cVal));
                        const t1 = (-b - disc) / 2;
                        const t2 = (-b + disc) / 2;
                        return [
                            { x: px + t1 * ux, y: py + t1 * uy },
                            { x: px + t2 * ux, y: py + t2 * uy }
                        ];
                    };

                    const drawSecantSvg = () => {
                        const pivX = 145;
                        const pivY = 145;
                        const baseCx = 185;
                        const baseCy = 145;
                        const r = 54;
                        const basePx = 46;
                        const basePy = 150;

                        const [rawA, rawB] = circleLineIntersections(baseCx, baseCy, r, basePx, basePy, -15.5);
                        const [rawC, rawD] = circleLineIntersections(baseCx, baseCy, r, basePx, basePy, 12.5);

                        const cRot = rotatePt(baseCx, baseCy, pivX, pivY);
                        const ptP = rotatePt(basePx, basePy, pivX, pivY);
                        const ptA = rotatePt(rawA.x, rawA.y, pivX, pivY);
                        const ptB = rotatePt(rawB.x, rawB.y, pivX, pivY);
                        const ptC = rotatePt(rawC.x, rawC.y, pivX, pivY);
                        const ptD = rotatePt(rawD.x, rawD.y, pivX, pivY);

                        const lblP = rotatePt(basePx - 12, basePy, pivX, pivY);
                        const lblA = rotatePt(rawA.x - 4, rawA.y - 13, pivX, pivY);
                        const lblB = rotatePt(rawB.x + 11, rawB.y - 7, pivX, pivY);
                        const lblC = rotatePt(rawC.x - 4, rawC.y + 13, pivX, pivY);
                        const lblD = rotatePt(rawD.x + 11, rawD.y + 7, pivX, pivY);

                        return `
                            <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                                <svg viewBox="0 0 290 290" style="width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                    <circle cx="${cRot.x.toFixed(2)}" cy="${cRot.y.toFixed(2)}" r="${r}" fill="#eff6ff" fill-opacity="0.68" stroke="#2563eb" stroke-width="2.0"/>

                                    <line x1="${ptP.x.toFixed(2)}" y1="${ptP.y.toFixed(2)}" x2="${ptB.x.toFixed(2)}" y2="${ptB.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>
                                    <line x1="${ptP.x.toFixed(2)}" y1="${ptP.y.toFixed(2)}" x2="${ptD.x.toFixed(2)}" y2="${ptD.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>

                                    <circle cx="${ptP.x.toFixed(2)}" cy="${ptP.y.toFixed(2)}" r="3.2" fill="#dc2626"/>
                                    <circle cx="${ptA.x.toFixed(2)}" cy="${ptA.y.toFixed(2)}" r="2.7" fill="#0f172a"/>
                                    <circle cx="${ptB.x.toFixed(2)}" cy="${ptB.y.toFixed(2)}" r="2.7" fill="#0f172a"/>
                                    <circle cx="${ptC.x.toFixed(2)}" cy="${ptC.y.toFixed(2)}" r="2.7" fill="#0f172a"/>
                                    <circle cx="${ptD.x.toFixed(2)}" cy="${ptD.y.toFixed(2)}" r="2.7" fill="#0f172a"/>

                                    <text x="${lblP.x.toFixed(1)}" y="${lblP.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">P</text>
                                    <text x="${lblA.x.toFixed(1)}" y="${lblA.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                    <text x="${lblB.x.toFixed(1)}" y="${lblB.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                                    <text x="${lblC.x.toFixed(1)}" y="${lblC.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                                    <text x="${lblD.x.toFixed(1)}" y="${lblD.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                                </svg>
                            </div>
                        `;
                    };

                    let problemCond = "";
                    let calcDetail = "";
                    if (c.ask === "pd") {
                        problemCond = `PA ＝ ${c.pa}、AB ＝ ${c.ab}、PC ＝ ${c.pc}`;
                        calcDetail = `PB ＝ PA ＋ AB ＝ ${c.pa} ＋ ${c.ab} ＝ ${c.pb} なので、<br>${c.pa} × ${c.pb} ＝ ${c.pc} × PD ⇒ PD ＝ ${c.ans}`;
                    } else if (c.ask === "cd") {
                        problemCond = `PA ＝ ${c.pa}、AB ＝ ${c.ab}、PC ＝ ${c.pc}`;
                        calcDetail = `PB ＝ ${c.pa} ＋ ${c.ab} ＝ ${c.pb} より、${c.pa} × ${c.pb} ＝ ${c.pc} × PD ⇒ PD ＝ ${c.pd}。<br>よって CD ＝ PD − PC ＝ ${c.pd} − ${c.pc} ＝ ${c.ans}`;
                    } else {
                        problemCond = `PA ＝ ${c.pa}、PC ＝ ${c.pc}、CD ＝ ${c.cd}`;
                        calcDetail = `PD ＝ PC ＋ CD ＝ ${c.pc} ＋ ${c.cd} ＝ ${c.pd} より、${c.pa} × PB ＝ ${c.pc} × ${c.pd} ⇒ PB ＝ ${c.pb}。<br>よって AB ＝ PB − PA ＝ ${c.pb} − ${c.pa} ＝ ${c.ans}`;
                    }

                    return {
                        problem: `
                            <div>
                                円の外部の点 P からひいた 2 本の直線が円とそれぞれ 2 点で交わり、順に A、B および C、D とする。<br>
                                ${problemCond} のとき、<strong>${c.ask.toUpperCase()}</strong> の長さを求めなさい。
                            </div>
                            ${drawSecantSvg()}
                        `,
                        answer: `<strong>${c.ans}</strong>`,
                        explanation: `
                            <strong>① 方べきの定理（PA × PB ＝ PC × PD）を使う</strong><br>
                            円の外部の点 P についても、<strong>PA × PB ＝ PC × PD</strong> が成り立つ。<br><br>
                            <strong>② 全体（PB、PD）と部分（AB、CD）に注意して計算する</strong><br>
                            ${calcDetail} となる。<br>
                            よって、<strong>${c.ask.toUpperCase()} ＝ ${c.ans}</strong> である。
                        `,
                        selfCheck: [
                            `PB を「AB」と間違えず、「PA ＋ AB」として割線の全体で掛けたか？`,
                            `問われているのが全体（PD）か、弦の部分（CD・AB）かを見直したか？`,
                            `求めた ${c.ask.toUpperCase()} ＝ ${c.ans} を戻して PA×PB ＝ PC×PD が成り立つか検算しよう。`
                        ]
                    };
                }

                // パターン2: 接線 PT と割線 PAB（PT² ＝ PA × PB）
                const tangentCases = [
                    { pa: 4, ab: 12, pb: 16, pt: 8, ask: "pt", ans: 8 },
                    { pa: 3, ab: 9, pb: 12, pt: 6, ask: "pt", ans: 6 },
                    { pa: 4, ab: 5, pb: 9, pt: 6, ask: "ab", ans: 5 }
                ];
                const c = tangentCases[randInt(0, tangentCases.length - 1)];

                const drawTangentSecantSvg = () => {
                    const pivX = 145;
                    const pivY = 145;
                    const baseCx = 188;
                    const baseCy = 152;
                    const r = 52;
                    const basePx = 48;
                    const basePy = 162;

                    const dx = basePx - baseCx;
                    const dy = basePy - baseCy;
                    const d = Math.hypot(dx, dy);
                    const ux = dx / d;
                    const uy = dy / d;
                    const nx = uy;
                    const ny = -ux;
                    const cosA = r / d;
                    const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
                    const rawTx = baseCx + r * cosA * ux + r * sinA * nx;
                    const rawTy = baseCy + r * cosA * uy + r * sinA * ny;

                    const wRad = (-4.5 * Math.PI) / 180;
                    const wux = Math.cos(wRad);
                    const wuy = Math.sin(wRad);
                    const wb = 2 * (dx * wux + dy * wuy);
                    const wc = dx * dx + dy * dy - r * r;
                    const wDisc = Math.sqrt(Math.max(0, wb * wb - 4 * wc));
                    const t1 = (-wb - wDisc) / 2;
                    const t2 = (-wb + wDisc) / 2;
                    const rawAx = basePx + t1 * wux;
                    const rawAy = basePy + t1 * wuy;
                    const rawBx = basePx + t2 * wux;
                    const rawBy = basePy + t2 * wuy;

                    const cRot = rotatePt(baseCx, baseCy, pivX, pivY);
                    const ptP = rotatePt(basePx, basePy, pivX, pivY);
                    const ptT = rotatePt(rawTx, rawTy, pivX, pivY);
                    const ptA = rotatePt(rawAx, rawAy, pivX, pivY);
                    const ptB = rotatePt(rawBx, rawBy, pivX, pivY);

                    const lblP = rotatePt(basePx - 12, basePy, pivX, pivY);
                    const lblT = rotatePt(rawTx + 3, rawTy - 13, pivX, pivY);
                    const lblA = rotatePt(rawAx - 2, rawAy + 13, pivX, pivY);
                    const lblB = rotatePt(rawBx + 11, rawBy - 2, pivX, pivY);

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                            <svg viewBox="0 0 290 290" style="width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                <circle cx="${cRot.x.toFixed(2)}" cy="${cRot.y.toFixed(2)}" r="${r}" fill="#eff6ff" fill-opacity="0.68" stroke="#2563eb" stroke-width="2.0"/>

                                <line x1="${ptP.x.toFixed(2)}" y1="${ptP.y.toFixed(2)}" x2="${ptT.x.toFixed(2)}" y2="${ptT.y.toFixed(2)}" stroke="#059669" stroke-width="2.1"/>
                                <line x1="${ptP.x.toFixed(2)}" y1="${ptP.y.toFixed(2)}" x2="${ptB.x.toFixed(2)}" y2="${ptB.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>

                                <circle cx="${ptP.x.toFixed(2)}" cy="${ptP.y.toFixed(2)}" r="3.2" fill="#dc2626"/>
                                <circle cx="${ptT.x.toFixed(2)}" cy="${ptT.y.toFixed(2)}" r="3.0" fill="#059669"/>
                                <circle cx="${ptA.x.toFixed(2)}" cy="${ptA.y.toFixed(2)}" r="2.7" fill="#0f172a"/>
                                <circle cx="${ptB.x.toFixed(2)}" cy="${ptB.y.toFixed(2)}" r="2.7" fill="#0f172a"/>

                                <text x="${lblP.x.toFixed(1)}" y="${lblP.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">P</text>
                                <text x="${lblT.x.toFixed(1)}" y="${lblT.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">T</text>
                                <text x="${lblA.x.toFixed(1)}" y="${lblA.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                <text x="${lblB.x.toFixed(1)}" y="${lblB.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                            </svg>
                        </div>
                    `;
                };

                const condText = c.ask === "pt"
                    ? `PA ＝ ${c.pa}、AB ＝ ${c.ab}`
                    : `PT ＝ ${c.pt}、PA ＝ ${c.pa}`;

                const stepText = c.ask === "pt"
                    ? `PB ＝ PA ＋ AB ＝ ${c.pa} ＋ ${c.ab} ＝ ${c.pb} なので、<br>PT² ＝ ${c.pa} × ${c.pb} ＝ ${c.pa * c.pb} ⇒ PT ＝ ${c.ans}（PT ＞ 0）`
                    : `${c.pt}² ＝ ${c.pa} × PB ⇒ PB ＝ ${c.pb}。<br>よって AB ＝ PB − PA ＝ ${c.pb} − ${c.pa} ＝ ${c.ans}`;

                return {
                    problem: `
                        <div>
                            円の外部の点 P から円に接線 PT（T は接点）をひき、P を通る直線が円と 2 点 A、B で交わっている。<br>
                            ${condText} のとき、<strong>${c.ask.toUpperCase()}</strong> の長さを求めなさい。
                        </div>
                        ${drawTangentSecantSvg()}
                    `,
                    answer: `<strong>${c.ans}</strong>`,
                    explanation: `
                        <strong>① 接線と割線の方べきの定理（PT² ＝ PA × PB）を使う</strong><br>
                        接点の 2 乗は、割線の外側の部分と全体の積に等しいので、<strong>PT² ＝ PA × PB</strong> が成り立つ。<br><br>
                        <strong>② 値を代入して求める</strong><br>
                        ${stepText} となる。<br>
                        よって、<strong>${c.ask.toUpperCase()} ＝ ${c.ans}</strong> である。
                    `,
                    selfCheck: [
                        `接線 PT の長さを 2 乗（PT²）にして式を立てられたか？`,
                        `PB ＝ PA ＋ AB であることを意識し、AB を求める場合は最後に PB − PA を引いたか？`,
                        `長さなので正（＞ 0）の値になっているか確認し、${c.pt}² ＝ ${c.pa} × ${c.pb} が成り立つか検算しよう。`
                    ]
                };
            }
        },
          "円と角の二等分線": {
            category: "円",
            level: "公立",
            formula: `
                <div style="line-height: 1.75;">
                    <strong>・円は円周角の定理などから等しい角度ができやすい。</strong><br>
                    <strong>・そのため、角の二等分線や二等辺三角形、相似が生まれやすい。</strong><br>
                    <strong>・特に角の二等分線があると、円周角の定理から弧と弦が等しくなり二等辺三角形ができる。</strong>
                </div>

                <div style="margin-top: 10px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; text-align: center; color: #0f172a; color-scheme: light;">
                    <div style="font-size: 12px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        図：∠ACB の二等分線 CD と等しい円周角（△ABD は二等辺三角形）
                    </div>
                    <svg viewBox="0 0 320 224" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                        <circle cx="160" cy="112" r="72" fill="#f8fafc" stroke="#0f172a" stroke-width="2.0"/>
                        <polygon points="88,112 232,112 160,184" fill="#dbeafe" fill-opacity="0.5"/>

                        <line x1="88" y1="112" x2="232" y2="112" stroke="#0f172a" stroke-width="2.0"/>
                        <line x1="88" y1="112" x2="124" y2="51" stroke="#dc2626" stroke-width="2.0"/>
                        <line x1="232" y1="112" x2="124" y2="51" stroke="#2563eb" stroke-width="2.0"/>
                        <line x1="124" y1="51" x2="160" y2="184" stroke="#059669" stroke-width="2.2"/>
                        <line x1="88" y1="112" x2="160" y2="184" stroke="#059669" stroke-width="1.8" stroke-dasharray="4,2"/>
                        <line x1="232" y1="112" x2="160" y2="184" stroke="#059669" stroke-width="1.8" stroke-dasharray="4,2"/>

                        <!-- 等角マーク（∠ACD と ∠BCD） -->
                        <path d="M 111.5,72.0 A 28,28 0 0,0 131.3,78.0" fill="none" stroke="#059669" stroke-width="1.8"/>
                        <line x1="118.2" y1="73.2" x2="123.3" y2="79.5" stroke="#059669" stroke-width="1.5"/>
                        <path d="M 131.3,78.0 A 28,28 0 0,0 148.4,64.8" fill="none" stroke="#059669" stroke-width="1.8"/>
                        <line x1="138.8" y1="70.2" x2="142.3" y2="77.6" stroke="#059669" stroke-width="1.5"/>

                        <circle cx="160" cy="112" r="3.0" fill="#0f172a"/>
                        <circle cx="88" cy="112" r="3.0" fill="#0f172a"/>
                        <circle cx="232" cy="112" r="3.0" fill="#0f172a"/>
                        <circle cx="124" cy="51" r="3.2" fill="#dc2626"/>
                        <circle cx="160" cy="184" r="3.2" fill="#059669"/>

                        <text x="74" y="112" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                        <text x="246" y="112" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                        <text x="119" y="38" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                        <text x="160" y="199" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                        <text x="160" y="99" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">O</text>
                    </svg>
                    <div style="margin-top: 4px; font-size: 10.5px; color: #475569;">
                        ※ ∠ACD ＝ ∠BCD（緑の弧）より 弧AD ＝ 弧BD かつ AD ＝ BD
                    </div>
                </div>
            `,
            selfCheck: [
                "直径に対する円周角が 90° であることを使って三平方の定理で直径 AB を求められたか？",
                "角の二等分線 CD によって 弧AD ＝ 弧BD（よって AD ＝ BD）になることを図で押さえたか？",
                "【見直し】AB と CD の交点を E とおいたとき、角の二等分線の定理（AE : EB ＝ AC : BC）を正しく使えたか？",
                "【見直し】円周角と対頂角から △ACE ∽ △DBE を見つけ、対応する辺の比を間違えずに出せたか？"
            ],
            _lastPattern: -1,
            _fixedShown: false,
            generateRandom: function () {
                const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

                // 方べきの定理と同様、1°単位でランダム回転
                const rotDeg = randInt(0, 359);
                const rotRad = (rotDeg * Math.PI) / 180;
                const cosR = Math.cos(rotRad);
                const sinR = Math.sin(rotRad);
                const rotatePt = (pt, cx, cy) => ({
                    x: cx + (pt.x - cx) * cosR - (pt.y - cy) * sinR,
                    y: cy + (pt.x - cx) * sinR + (pt.y - cy) * cosR
                });

                let pattern;
                if (!this._fixedShown) {
                    pattern = 0;
                    this._fixedShown = true;
                } else {
                    const candidates = [0, 1, 2].filter((p) => p !== this._lastPattern);
                    pattern = candidates[randInt(0, candidates.length - 1)];
                }
                this._lastPattern = pattern;

                const labelOutward = (pt, cx, cy, dist = 14) => {
                    const dx = pt.x - cx;
                    const dy = pt.y - cy;
                    const len = Math.hypot(dx, dy) || 1;
                    return { x: pt.x + (dx / len) * dist, y: pt.y + (dy / len) * dist };
                };

                const drawExactDiameterBisectorSvg = (acLen, bcLen) => {
                    const cx = 160;
                    const cy = 112;
                    const r = 68;
                    const baseA = { x: cx - r, y: cy };
                    const baseB = { x: cx + r, y: cy };

                    const abLen = Math.hypot(acLen, bcLen);
                    const cosTheta = acLen / abLen;
                    const theta = Math.acos(cosTheta);
                    const angleC = Math.PI - 2 * theta;
                    const baseC = {
                        x: cx + r * Math.cos(angleC),
                        y: cy - r * Math.sin(angleC)
                    };
                    const baseD = { x: cx, y: cy + r };

                    const ptA = rotatePt(baseA, cx, cy);
                    const ptB = rotatePt(baseB, cx, cy);
                    const ptC = rotatePt(baseC, cx, cy);
                    const ptD = rotatePt(baseD, cx, cy);

                    const lblA = labelOutward(ptA, cx, cy, 14);
                    const lblB = labelOutward(ptB, cx, cy, 14);
                    const lblC = labelOutward(ptC, cx, cy, 14);
                    const lblD = labelOutward(ptD, cx, cy, 14);

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                            <svg viewBox="0 0 320 224" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#0f172a" stroke-width="2.0"/>
                                <polygon points="${ptA.x.toFixed(2)},${ptA.y.toFixed(2)} ${ptB.x.toFixed(2)},${ptB.y.toFixed(2)} ${ptD.x.toFixed(2)},${ptD.y.toFixed(2)}" fill="none" stroke="#0f172a" stroke-width="1.6"/>

                                <line x1="${ptA.x.toFixed(2)}" y1="${ptA.y.toFixed(2)}" x2="${ptB.x.toFixed(2)}" y2="${ptB.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>
                                <line x1="${ptA.x.toFixed(2)}" y1="${ptA.y.toFixed(2)}" x2="${ptC.x.toFixed(2)}" y2="${ptC.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>
                                <line x1="${ptB.x.toFixed(2)}" y1="${ptB.y.toFixed(2)}" x2="${ptC.x.toFixed(2)}" y2="${ptC.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>
                                <line x1="${ptC.x.toFixed(2)}" y1="${ptC.y.toFixed(2)}" x2="${ptD.x.toFixed(2)}" y2="${ptD.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.2"/>
                                <line x1="${ptA.x.toFixed(2)}" y1="${ptA.y.toFixed(2)}" x2="${ptD.x.toFixed(2)}" y2="${ptD.y.toFixed(2)}" stroke="#0f172a" stroke-width="1.8"/>
                                <line x1="${ptB.x.toFixed(2)}" y1="${ptB.y.toFixed(2)}" x2="${ptD.x.toFixed(2)}" y2="${ptD.y.toFixed(2)}" stroke="#0f172a" stroke-width="1.8"/>

                                <circle cx="${cx}" cy="${cy}" r="3.0" fill="#0f172a"/>
                                <circle cx="${ptA.x.toFixed(2)}" cy="${ptA.y.toFixed(2)}" r="3.0" fill="#0f172a"/>
                                <circle cx="${ptB.x.toFixed(2)}" cy="${ptB.y.toFixed(2)}" r="3.0" fill="#0f172a"/>
                                <circle cx="${ptC.x.toFixed(2)}" cy="${ptC.y.toFixed(2)}" r="3.2" fill="#0f172a"/>
                                <circle cx="${ptD.x.toFixed(2)}" cy="${ptD.y.toFixed(2)}" r="3.2" fill="#0f172a"/>

                                <text x="${lblA.x.toFixed(1)}" y="${lblA.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                <text x="${lblB.x.toFixed(1)}" y="${lblB.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                                <text x="${lblC.x.toFixed(1)}" y="${lblC.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                                <text x="${lblD.x.toFixed(1)}" y="${lblD.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                                <text x="${cx}" y="${cy - 13}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">O</text>
                            </svg>
                        </div>
                    `;
                };

                // パターン0：固定問題（AC = 3, BC = 5 → AD = √17, CD = 4√2）
                if (pattern === 0) {
                    return {
                        problem: `
                            <div>
                                円周上に A、B、C、D がある円 O がある。AB は中心 O を通る。弧 AB の間に C があり、CD は ∠ACB の二等分線となる。<br>
                                <strong>AC ＝ 3、BC ＝ 5</strong> のとき、<strong>AD</strong> と <strong>CD</strong> の長さを求めなさい。
                            </div>
                            ${drawExactDiameterBisectorSvg(3, 5)}
                        `,
                        answer: `<strong>AD ＝ √17、CD ＝ 4√2</strong>`,
                        explanation: `
                            <strong>① 直径 AB の長さを求める</strong><br>
                            AB は中心 O を通る直径なので、円周角の定理より <strong>∠ACB ＝ 90°</strong>。三平方の定理より<br>
                            $AB = \\sqrt{3^2 + 5^2} = \\sqrt{9 + 25} = \\sqrt{34}$。<br><br>
                            <strong>② AD（および BD）の長さを求める</strong><br>
                            CD は ∠ACB の二等分線なので ∠ACD ＝ ∠BCD ＝ 45°。等しい円周角に対する弧と弦は等しいので <strong>AD ＝ BD</strong>。<br>
                            また AB は直径なので ∠ADB ＝ 90°。よって △ABD は直角二等辺三角形（辺の比 $1 : 1 : \\sqrt{2}$）となり、<br>
                            $AD = BD = \\dfrac{AB}{\\sqrt{2}} = \\dfrac{\\sqrt{34}}{\\sqrt{2}} = \\mathbf{\\sqrt{17}}$。<br><br>
                            <strong>③ 角の二等分線の定理と相似で CD を求める</strong><br>
                            AB と CD の交点を E とする。∠ACB の二等分線の定理より $AE : EB = AC : BC = 3 : 5$ なので、<br>
                            $AE = \\dfrac{3}{8}\\sqrt{34}$、$EB = \\dfrac{5}{8}\\sqrt{34}$。<br>
                            次に △ACE と △DBE において、弧 BC の円周角より <strong>∠CAE ＝ ∠BDE</strong>、弧 AD の円周角より <strong>∠ACE ＝ ∠DBE</strong> なので、2組の角がそれぞれ等しく <strong>△ACE ∽ △DBE</strong>。<br>
                            対応する辺の比 $AE : DE = AC : DB = CE : BE$ より、<br>
                            ・$CE = \\dfrac{AC \\cdot BE}{DB} = \\dfrac{3 \\cdot \\frac{5}{8}\\sqrt{34}}{\\sqrt{17}} = \\dfrac{15}{8}\\sqrt{2}$<br>
                            ・$DE = \\dfrac{AE \\cdot DB}{AC} = \\dfrac{\\frac{3}{8}\\sqrt{34} \\cdot \\sqrt{17}}{3} = \\dfrac{17}{8}\\sqrt{2}$<br>
                            よって $CD = CE + DE = \\dfrac{15 + 17}{8}\\sqrt{2} = \\dfrac{32}{8}\\sqrt{2} = \\mathbf{4\\sqrt{2}}$。
                        `,
                        selfCheck: [
                            "∠ACB ＝ 90° から AB ＝ √34、△ABD が直角二等辺三角形であることから AD ＝ BD ＝ √17 を導けたか？",
                            "交点 E をおいて AE : EB ＝ 3 : 5 と △ACE ∽ △DBE から CE と DE を求められたか？"
                        ]
                    };
                }

                // パターン1：AC = 6, BC = 8（角の二等分線の定理と相似で求める・黒実線）
                if (pattern === 1) {
                    return {
                        problem: `
                            <div>
                                円周上に A、B、C、D がある円 O がある。AB は中心 O を通る。弧 AB の間に C があり、CD は ∠ACB の二等分線となる。<br>
                                <strong>AC ＝ 6、BC ＝ 8</strong> のとき、<strong>AD</strong> と <strong>CD</strong> の長さを求めなさい。
                            </div>
                            ${drawExactDiameterBisectorSvg(6, 8)}
                        `,
                        answer: `<strong>AD ＝ 5√2、CD ＝ 7√2</strong>`,
                        explanation: `
                            <strong>① 直径 AB の長さを求める</strong><br>
                            AB は直径なので <strong>∠ACB ＝ 90°</strong>。三平方の定理より<br>
                            $AB = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$。<br><br>
                            <strong>② AD と BD の長さを求める</strong><br>
                            CD は ∠ACB の二等分線なので ∠ACD ＝ ∠BCD ＝ 45°。よって 弧AD ＝ 弧BD となり <strong>AD ＝ BD</strong>。<br>
                            AB は直径なので ∠ADB ＝ 90° となり、△ABD は $1 : 1 : \\sqrt{2}$ の直角二等辺三角形。<br>
                            $AD = BD = \\dfrac{10}{\\sqrt{2}} = \\dfrac{10\\sqrt{2}}{2} = \\mathbf{5\\sqrt{2}}$。<br><br>
                            <strong>③ 角の二等分線の定理で AE、EB を求める</strong><br>
                            AB と CD の交点を E とすると、CE は ∠ACB の二等分線なので<br>
                            $AE : EB = AC : BC = 6 : 8 = 3 : 4$。<br>
                            AB ＝ 10 を $3 : 4$ に分けるので、<br>
                            $AE = 10 \\times \\dfrac{3}{7} = \\dfrac{30}{7}$、$EB = 10 \\times \\dfrac{4}{7} = \\dfrac{40}{7}$。<br><br>
                            <strong>④ 相似（△ACE ∽ △DBE）で CE、DE を求めて CD を出す</strong><br>
                            △ACE と △DBE において、弧 BC の円周角より <strong>∠CAE ＝ ∠BDE</strong>、弧 AD の円周角より <strong>∠ACE ＝ ∠DBE</strong>（対頂角 ∠AEC ＝ ∠DEB も等しい）。<br>
                            よって 2 組の角がそれぞれ等しいので <strong>△ACE ∽ △DBE</strong>。<br>
                            対応する辺の比 $AE : DE = AC : DB = CE : BE$ より、<br>
                            ・$CE = \\dfrac{AC \\cdot BE}{DB} = \\dfrac{6 \\times \\frac{40}{7}}{5\\sqrt{2}} = \\dfrac{48}{7\\sqrt{2}} = \\dfrac{24\\sqrt{2}}{7}$<br>
                            ・$DE = \\dfrac{AE \\cdot DB}{AC} = \\dfrac{\\frac{30}{7} \\times 5\\sqrt{2}}{6} = \\dfrac{25\\sqrt{2}}{7}$<br>
                            したがって $CD = CE + DE = \\dfrac{24\\sqrt{2}}{7} + \\dfrac{25\\sqrt{2}}{7} = \\dfrac{49\\sqrt{2}}{7} = \\mathbf{7\\sqrt{2}}$。
                        `,
                        selfCheck: [
                            "6, 8, 10 の直角三角形から AB ＝ 10、AD ＝ BD ＝ 5√2 を導けたか？",
                            "角の二等分線の定理で AE ＝ 30/7、EB ＝ 40/7 と分けられたか？",
                            "△ACE ∽ △DBE の対応する辺（AC と DB、CE と BE、AE と DE）を正しく並べて計算できたか？"
                        ]
                    };
                }

                // パターン2：AC = 5, BC = 12（角の二等分線の定理と相似で求める・黒実線）
                return {
                    problem: `
                        <div>
                            円周上に A、B、C、D がある円 O がある。AB は中心 O を通る。弧 AB の間に C があり、CD は ∠ACB の二等分線となる。<br>
                            <strong>AC ＝ 5、BC ＝ 12</strong> のとき、<strong>AD</strong> と <strong>CD</strong> の長さを求めなさい。
                        </div>
                        ${drawExactDiameterBisectorSvg(5, 12)}
                    `,
                    answer: `<strong>AD ＝ 13√2/2、CD ＝ 17√2/2</strong>`,
                    explanation: `
                        <strong>① 直径 AB の長さを求める</strong><br>
                        AB は中心 O を通る直径なので、円周角の定理より <strong>∠ACB ＝ 90°</strong>。三平方の定理より<br>
                        $AB = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13$。<br><br>
                        <strong>② AD と BD の長さを求める</strong><br>
                        CD は ∠ACB の二等分線なので ∠ACD ＝ ∠BCD ＝ 45°。等しい円周角に対する弧と弦は等しいので <strong>AD ＝ BD</strong>。<br>
                        また AB は直径なので ∠ADB ＝ 90° となり、△ABD は $1 : 1 : \\sqrt{2}$ の直角二等辺三角形。<br>
                        $AD = BD = \\dfrac{13}{\\sqrt{2}} = \\dfrac{13\\sqrt{2}}{2} = \\mathbf{\\dfrac{13\\sqrt{2}}{2}}$。<br><br>
                        <strong>③ 角の二等分線の定理で AE、EB を求める</strong><br>
                        AB と CD の交点を E とすると、CE は ∠ACB の二等分線なので<br>
                        $AE : EB = AC : BC = 5 : 12$。<br>
                        AB ＝ 13 を $5 : 12$ に分けるので、<br>
                        $AE = 13 \\times \\dfrac{5}{17} = \\dfrac{65}{17}$、$EB = 13 \\times \\dfrac{12}{17} = \\dfrac{156}{17}$。<br><br>
                        <strong>④ 相似（△ACE ∽ △DBE）で CE、DE を求めて CD を出す</strong><br>
                        △ACE と △DBE において、弧 BC の円周角より <strong>∠CAE ＝ ∠BDE</strong>、弧 AD の円周角より <strong>∠ACE ＝ ∠DBE</strong>（対頂角 ∠AEC ＝ ∠DEB も等しい）。<br>
                        よって 2 組の角がそれぞれ等しいので <strong>△ACE ∽ △DBE</strong>。<br>
                        対応する辺の比 $AE : DE = AC : DB = CE : BE$ より、<br>
                        ・$CE = \\dfrac{AC \\cdot BE}{DB} = \\dfrac{5 \\times \\frac{156}{17}}{\\frac{13\\sqrt{2}}{2}} = \\dfrac{120}{17\\sqrt{2}} = \\dfrac{60\\sqrt{2}}{17}$<br>
                        ・$DE = \\dfrac{AE \\cdot DB}{AC} = \\dfrac{\\frac{65}{17} \\times \\frac{13\\sqrt{2}}{2}}{5} = \\dfrac{169\\sqrt{2}}{34}$<br>
                        したがって $CD = CE + DE = \\dfrac{120\\sqrt{2} + 169\\sqrt{2}}{34} = \\dfrac{289\\sqrt{2}}{34} = \\mathbf{\\dfrac{17\\sqrt{2}}{2}}$。
                    `,
                    selfCheck: [
                        "5, 12, 13 の直角三角形から AB ＝ 13、AD ＝ BD ＝ 13√2/2 を導けたか？",
                        "角の二等分線の定理で AE ＝ 65/17、EB ＝ 156/17 と分けられたか？",
                        "△ACE ∽ △DBE の対応する辺（AC と DB、CE と BE、AE と DE）を正しく並べて約分（289/34 ＝ 17/2）できたか？"
                    ]
                };
            }
        },
                  "トレミーの定理": {
            category: "円",
            level: "難関私立",
            formula: (function () {
              const frac = (num, den) => `
                <span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;">
                  <span style="padding: 0 3px 1px 3px; border-bottom: 1.3px solid currentColor;">${num}</span>
                  <span style="padding: 1px 3px 0 3px;">${den}</span>
                </span>
              `;
              return `
                <div style="line-height: 1.75;">
                    <strong>円に内接する四角形 ABCD について、向かい合う 2 組の対辺の積の和は、2 本の対角線の積に等しい。</strong><br>
                    <span style="color: #059669; font-weight: bold;">AB × CD ＋ BC × DA ＝ AC × BD</span>
                </div>

                <div style="margin-top: 10px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; text-align: center; color: #0f172a; color-scheme: light;">
                    <div style="font-size: 12px; font-weight: bold; color: #0f172a; margin-bottom: 6px;">
                        図：円に内接する四角形 ABCD（対辺の積の和 ＝ 対角線の積）
                    </div>
                    <svg viewBox="0 0 320 224" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                        <circle cx="160" cy="112" r="70" fill="#f8fafc" stroke="#0f172a" stroke-width="2.0"/>

                        <!-- 対角線 AC, BD -->
                        <line x1="106" y1="66" x2="210" y2="160" stroke="#059669" stroke-width="1.9" stroke-dasharray="4,2"/>
                        <line x1="224" y1="78" x2="96" y2="144" stroke="#059669" stroke-width="1.9" stroke-dasharray="4,2"/>

                        <!-- 対辺ペア1：AB, CD -->
                        <line x1="106" y1="66" x2="224" y2="78" stroke="#dc2626" stroke-width="2.2"/>
                        <line x1="210" y1="160" x2="96" y2="144" stroke="#dc2626" stroke-width="2.2"/>

                        <!-- 対辺ペア2：BC, DA -->
                        <line x1="224" y1="78" x2="210" y2="160" stroke="#2563eb" stroke-width="2.2"/>
                        <line x1="96" y1="144" x2="106" y2="66" stroke="#2563eb" stroke-width="2.2"/>

                        <!-- 頂点 -->
                        <circle cx="106" cy="66" r="3.2" fill="#0f172a"/>
                        <circle cx="224" cy="78" r="3.2" fill="#0f172a"/>
                        <circle cx="210" cy="160" r="3.2" fill="#0f172a"/>
                        <circle cx="96" cy="144" r="3.2" fill="#0f172a"/>

                        <!-- ラベル -->
                        <text x="92" y="56" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                        <text x="238" y="68" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                        <text x="224" y="172" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                        <text x="82" y="154" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                    </svg>
                    <div style="margin-top: 4px; font-size: 10.5px; color: #475569;">
                        ※ 赤（AB・CD）と青（BC・DA）の積の和 ＝ 緑（AC・BD）の積
                    </div>
                </div>

                <div style="margin-top: 10px; line-height: 1.85;">
                    <strong>【証明の考え方】</strong><br>
                    ∠BAE ＝ ∠CAD となる点 E を対角線 BD 上にとると、△ABE ∽ △ACD と △CBE ∽ △DAB が成り立つ。<br>
                    それぞれから BE ＝ ${frac("AB × CD", "AC")}、ED ＝ ${frac("BC × DA", "AC")} を得て、足し合わせると定理が導かれる。
                </div>
              `;
            })(),
            selfCheck: [
                "四角形 ABCD が円に内接しているか（4 点が同一円周上にあるか）を確認したか？",
                "頂点の並び順（A → B → C → D）に沿って、対辺ペア（AB×CD と BC×DA）と対角線ペア（AC×BD）を正しく対応させたか？",
                "【見直し】二次方程式になる場合、長さの条件（＞ 0）で解を絞り込めているか？",
                "【検算】求めた値を元の等式 AB×CD ＋ BC×DA ＝ AC×BD に代入して両辺が一致するか確認したか？"
            ],
            _lastPattern: -1,
            generateRandom: function () {
                const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

                const frac = (num, den) => `
                    <span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;">
                        <span style="padding: 0 3px 1px 3px; border-bottom: 1.3px solid currentColor;">${num}</span>
                        <span style="padding: 1px 3px 0 3px;">${den}</span>
                    </span>
                `;

                const rotDeg = randInt(0, 359);
                const rotRad = (rotDeg * Math.PI) / 180;
                const cosR = Math.cos(rotRad);
                const sinR = Math.sin(rotRad);
                const rotatePt = (pt, cx, cy) => ({
                    x: cx + (pt.x - cx) * cosR - (pt.y - cy) * sinR,
                    y: cy + (pt.x - cx) * sinR + (pt.y - cy) * cosR
                });

                const labelOutward = (pt, cx, cy, dist = 14) => {
                    const dx = pt.x - cx;
                    const dy = pt.y - cy;
                    const len = Math.hypot(dx, dy) || 1;
                    return { x: pt.x + (dx / len) * dist, y: pt.y + (dy / len) * dist };
                };

                const candidates = [0, 1, 2].filter((p) => p !== this._lastPattern);
                const pattern = candidates[randInt(0, candidates.length - 1)];
                this._lastPattern = pattern;

                const cx = 160;
                const cy = 112;
                const r = 68;
                const deg2rad = (d) => (d * Math.PI) / 180;
                const ptOnCircle = (deg) => ({
                    x: cx + r * Math.cos(deg2rad(deg)),
                    y: cy + r * Math.sin(deg2rad(deg))
                });

                // 正五角形 ABCDE のSVG（問題図・解説図共通）
                const drawPentagonSvg = (mode = "problem") => {
                    const angles = [-90, -18, 54, 126, 198];
                    const labels = ["A", "B", "C", "D", "E"];
                    const pts = angles.map((d) => rotatePt(ptOnCircle(d), cx, cy));
                    const lbls = pts.map((p) => labelOutward(p, cx, cy, 14));
                    const poly = pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");

                    const quadHighlight = mode === "explanation"
                        ? `<polygon points="${pts.slice(0, 4).map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ")}" fill="#dbeafe" fill-opacity="0.45"/>`
                        : "";

                    const acHighlight = mode === "explanation"
                        ? `<line x1="${pts[0].x.toFixed(2)}" y1="${pts[0].y.toFixed(2)}" x2="${pts[2].x.toFixed(2)}" y2="${pts[2].y.toFixed(2)}" stroke="#059669" stroke-width="2.6"/>`
                        : "";

                    const abCdHighlight = mode === "explanation"
                        ? `
                            <line x1="${pts[0].x.toFixed(2)}" y1="${pts[0].y.toFixed(2)}" x2="${pts[1].x.toFixed(2)}" y2="${pts[1].y.toFixed(2)}" stroke="#dc2626" stroke-width="2.5"/>
                            <line x1="${pts[2].x.toFixed(2)}" y1="${pts[2].y.toFixed(2)}" x2="${pts[3].x.toFixed(2)}" y2="${pts[3].y.toFixed(2)}" stroke="#dc2626" stroke-width="2.5"/>
                          `
                        : "";

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                            <svg viewBox="0 0 320 224" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,3"/>
                                ${quadHighlight}
                                <polygon points="${poly}" fill="none" stroke="#0f172a" stroke-width="2.0"/>
                                ${mode === "explanation" ? `
                                    <line x1="${pts[0].x.toFixed(2)}" y1="${pts[0].y.toFixed(2)}" x2="${pts[2].x.toFixed(2)}" y2="${pts[2].y.toFixed(2)}" stroke="#059669" stroke-width="1.5" stroke-dasharray="4,2"/>
                                    <line x1="${pts[1].x.toFixed(2)}" y1="${pts[1].y.toFixed(2)}" x2="${pts[3].x.toFixed(2)}" y2="${pts[3].y.toFixed(2)}" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4,2"/>
                                ` : ""}
                                ${abCdHighlight}
                                ${acHighlight}
                                ${pts.map((p) => `<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="3.0" fill="#0f172a"/>`).join("")}
                                ${lbls.map((l, i) => `
                                    <text x="${l.x.toFixed(1)}" y="${l.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">${labels[i]}</text>
                                `).join("")}
                            </svg>
                            ${mode === "explanation" ? `<div style="font-size: 10.5px; color: #475569;">※ 赤：AB・CD（＝1）、青：BD（＝x）、緑：AC（＝x）</div>` : ""}
                        </div>
                    `;
                };

                // 内接四角形 ABCD のSVG（問題図・解説図共通）
                const drawQuadSvg = (anglesDeg, mode = "problem", edgeNotes = null) => {
                    const labels = ["A", "B", "C", "D"];
                    const pts = anglesDeg.map((d) => rotatePt(ptOnCircle(d), cx, cy));
                    const lbls = pts.map((p) => labelOutward(p, cx, cy, 14));
                    const poly = pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");

                    const abCdStroke = mode === "explanation" ? "#dc2626" : "#0f172a";
                    const bcDaStroke = mode === "explanation" ? "#2563eb" : "#0f172a";
                    const diagStroke = mode === "explanation" ? "#059669" : "#64748b";
                    const diagWidth = mode === "explanation" ? "2.3" : "1.5";

                    const midPoint = (p1, p2) => ({ x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 });

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                            <svg viewBox="0 0 320 224" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                <circle cx="${cx}" cy="${cy}" r="${r}" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8"/>
                                ${mode === "explanation" ? `<polygon points="${poly}" fill="#dcfce7" fill-opacity="0.32"/>` : ""}

                                <line x1="${pts[0].x.toFixed(2)}" y1="${pts[0].y.toFixed(2)}" x2="${pts[1].x.toFixed(2)}" y2="${pts[1].y.toFixed(2)}" stroke="${abCdStroke}" stroke-width="${mode === "explanation" ? "2.5" : "2.0"}"/>
                                <line x1="${pts[2].x.toFixed(2)}" y1="${pts[2].y.toFixed(2)}" x2="${pts[3].x.toFixed(2)}" y2="${pts[3].y.toFixed(2)}" stroke="${abCdStroke}" stroke-width="${mode === "explanation" ? "2.5" : "2.0"}"/>

                                <line x1="${pts[1].x.toFixed(2)}" y1="${pts[1].y.toFixed(2)}" x2="${pts[2].x.toFixed(2)}" y2="${pts[2].y.toFixed(2)}" stroke="${bcDaStroke}" stroke-width="${mode === "explanation" ? "2.5" : "2.0"}"/>
                                <line x1="${pts[3].x.toFixed(2)}" y1="${pts[3].y.toFixed(2)}" x2="${pts[0].x.toFixed(2)}" y2="${pts[0].y.toFixed(2)}" stroke="${bcDaStroke}" stroke-width="${mode === "explanation" ? "2.5" : "2.0"}"/>

                                <line x1="${pts[0].x.toFixed(2)}" y1="${pts[0].y.toFixed(2)}" x2="${pts[2].x.toFixed(2)}" y2="${pts[2].y.toFixed(2)}" stroke="${diagStroke}" stroke-width="${diagWidth}" stroke-dasharray="4,2"/>
                                <line x1="${pts[1].x.toFixed(2)}" y1="${pts[1].y.toFixed(2)}" x2="${pts[3].x.toFixed(2)}" y2="${pts[3].y.toFixed(2)}" stroke="${diagStroke}" stroke-width="${diagWidth}" stroke-dasharray="4,2"/>

                                ${pts.map((p) => `<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="3.0" fill="#0f172a"/>`).join("")}
                                ${lbls.map((l, i) => `
                                    <text x="${l.x.toFixed(1)}" y="${l.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">${labels[i]}</text>
                                `).join("")}

                                ${mode === "explanation" && edgeNotes ? [
                                    { pt: midPoint(pts[0], pts[1]), text: edgeNotes.ab, color: "#dc2626" },
                                    { pt: midPoint(pts[1], pts[2]), text: edgeNotes.bc, color: "#2563eb" },
                                    { pt: midPoint(pts[2], pts[3]), text: edgeNotes.cd, color: "#dc2626" },
                                    { pt: midPoint(pts[3], pts[0]), text: edgeNotes.da, color: "#2563eb" }
                                ].map((n) => `
                                    <text x="${n.pt.x.toFixed(1)}" y="${n.pt.y.toFixed(1)}" font-size="10.5" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${n.color}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 3px;">${n.text}</text>
                                `).join("") : ""}
                            </svg>
                            ${mode === "explanation" ? `<div style="font-size: 10.5px; color: #475569;">※ 赤：AB・CD、青：BC・DA、緑の破線：対角線 AC・BD</div>` : ""}
                        </div>
                    `;
                };

                // パターン0：円に内接する正五角形の対角線の長さ
                if (pattern === 0) {
                    return {
                        problem: `
                            <div>
                                1 辺の長さが <strong>1</strong> の正五角形 ABCDE の対角線 AC の長さを求めなさい。
                            </div>
                            ${drawPentagonSvg("problem")}
                        `,
                        answer: `<strong>${frac("1 ＋ √5", "2")}</strong>`,
                        explanation: `
                            <strong>① トレミーの定理を適用する</strong><br>
                            正五角形 ABCDE の 1 辺を 1、対角線を x（x ＞ 0）とする。四角形 ABCD にトレミーの定理を使うと、<br>
                            AB × CD ＋ BC × DA ＝ AC × BD より <strong>1 × 1 ＋ 1 × x ＝ x × x</strong>。<br><br>
                            <strong>② 二次方程式を解く</strong><br>
                            x² − x − 1 ＝ 0 より x ＝ ${frac("1 ± √5", "2")}。x ＞ 0 なので <strong>AC ＝ ${frac("1 ＋ √5", "2")}</strong>。
                            ${drawPentagonSvg("explanation")}
                        `,
                        selfCheck: [
                            "正五角形の 4 点 A, B, C, D で対辺と対角線の長さを正しく置けたか？",
                            "x² − x − 1 ＝ 0 の解から正の解を選べたか？"
                        ]
                    };
                }

                // パターン1：対角線の長さを求める基本問題
                if (pattern === 1) {
                    const angles = [-145, -40, 52, 148];
                    return {
                        problem: `
                            <div>
                                円に内接する四角形 ABCD において、<strong>AB ＝ 3、BC ＝ 4、CD ＝ 5、DA ＝ 6、AC ＝ 7</strong> のとき、対角線 <strong>BD</strong> の長さを求めなさい。
                            </div>
                            ${drawQuadSvg(angles, "problem")}
                        `,
                        answer: `<strong>${frac("39", "7")}</strong>`,
                        explanation: `
                            <strong>① トレミーの定理を立てる</strong><br>
                            AB × CD ＋ BC × DA ＝ AC × BD に代入すると、<br>
                            <strong>3 × 5 ＋ 4 × 6 ＝ 7 × BD</strong>。<br><br>
                            <strong>② 計算して BD を求める</strong><br>
                            15 ＋ 24 ＝ 7 × BD ⇒ 39 ＝ 7 × BD ⇒ <strong>BD ＝ ${frac("39", "7")}</strong>。
                            ${drawQuadSvg(angles, "explanation", { ab: "3", bc: "4", cd: "5", da: "6" })}
                        `,
                        selfCheck: [
                            "3×5 ＋ 4×6 ＝ 39 の計算ミスはないか？",
                            "AC ＝ 7 で割る向きを逆にしていないか確認しよう。"
                        ]
                    };
                }

                // パターン2：対称な内接四角形での対角線計算
                const angles = [-135, -35, 45, 150];
                return {
                    problem: `
                        <div>
                            円に内接する四角形 ABCD において、<strong>AB ＝ 4、BC ＝ 6、CD ＝ 4、DA ＝ 6、AC ＝ 8</strong> のとき、対角線 <strong>BD</strong> の長さを求めなさい。
                        </div>
                        ${drawQuadSvg(angles, "problem")}
                    `,
                    answer: `<strong>${frac("13", "2")}</strong>`,
                    explanation: `
                        <strong>① トレミーの定理を立てる</strong><br>
                        AB × CD ＋ BC × DA ＝ AC × BD に代入すると、<br>
                        <strong>4 × 4 ＋ 6 × 6 ＝ 8 × BD</strong>。<br><br>
                        <strong>② 計算して BD を求める</strong><br>
                        16 ＋ 36 ＝ 8 × BD ⇒ 52 ＝ 8 × BD ⇒ <strong>BD ＝ ${frac("52", "8")} ＝ ${frac("13", "2")}</strong>。
                        ${drawQuadSvg(angles, "explanation", { ab: "4", bc: "6", cd: "4", da: "6" })}
                    `,
                    selfCheck: [
                        "16 ＋ 36 ＝ 52 を正しく足せたか？",
                        "52 / 8 を約分して 13 / 2 にできたか？"
                    ]
                };
            }
        },
          "2弧中点3三角形": {
            category: "円",
            level: "難関私立",
            formula: (function () {
              const frac = (num, den) => `
                <span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;">
                  <span style="padding: 0 3px 1px 3px; border-bottom: 1.3px solid currentColor;">${num}</span>
                  <span style="padding: 1px 3px 0 3px;">${den}</span>
                </span>
              `;

              const cx = 160;
              const cy = 112;
              const r = 70;
              const deg2rad = (d) => (d * Math.PI) / 180;
              const pt = (deg, rad = r) => ({
                x: cx + rad * Math.cos(deg2rad(deg)),
                y: cy + rad * Math.sin(deg2rad(deg))
              });

              const intersectLines = (p1, p2, p3, p4) => {
                const denom = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
                if (Math.abs(denom) < 1e-9) return { x: cx, y: cy };
                const t = ((p1.x - p3.x) * (p3.y - p4.y) - (p1.y - p3.y) * (p3.x - p4.x)) / denom;
                return {
                  x: p1.x + t * (p2.x - p1.x),
                  y: p1.y + t * (p2.y - p1.y)
                };
              };

              const tickOnSegment = (p1, p2, color, ticks = 1) => {
                const mx = (p1.x + p2.x) / 2;
                const my = (p1.y + p2.y) / 2;
                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                const len = Math.hypot(dx, dy) || 1;
                const nx = -dy / len;
                const ny = dx / len;
                const tx = dx / len;
                const ty = dy / len;
                const half = 4.2;

                let out = "";
                for (let i = 0; i < ticks; i++) {
                  const offset = ticks === 1 ? 0 : (i - (ticks - 1) / 2) * 4.0;
                  const px = mx + tx * offset;
                  const py = my + ty * offset;
                  out += `<line x1="${(px - nx * half).toFixed(2)}" y1="${(py - ny * half).toFixed(2)}" x2="${(px + nx * half).toFixed(2)}" y2="${(py + ny * half).toFixed(2)}" stroke="${color}" stroke-width="1.8"/>`;
                }
                return out;
              };

              const angleMark = (vertex, pFrom, pTo, kind, color, dist = 9, dx = 0, dy = 0) => {
                const a1 = Math.atan2(pFrom.y - vertex.y, pFrom.x - vertex.x);
                const a2 = Math.atan2(pTo.y - vertex.y, pTo.x - vertex.x);
                let diff = a2 - a1;
                while (diff <= -Math.PI) diff += Math.PI * 2;
                while (diff > Math.PI) diff -= Math.PI * 2;
                const mid = a1 + diff / 2;
                const mx = vertex.x + dist * Math.cos(mid) + dx;
                const my = vertex.y + dist * Math.sin(mid) + dy;

                if (kind === "circle") {
                  return `<circle cx="${mx.toFixed(2)}" cy="${my.toFixed(2)}" r="1.7" fill="none" stroke="${color}" stroke-width="1.3"/>`;
                }
                if (kind === "circleCross") {
                  const s = 1.5;
                  return `
                    <circle cx="${(mx - 2.3).toFixed(2)}" cy="${my.toFixed(2)}" r="1.5" fill="none" stroke="#2563eb" stroke-width="1.2"/>
                    <line x1="${(mx + 2.3 - s).toFixed(2)}" y1="${(my - s).toFixed(2)}" x2="${(mx + 2.3 + s).toFixed(2)}" y2="${(my + s).toFixed(2)}" stroke="#059669" stroke-width="1.2"/>
                    <line x1="${(mx + 2.3 - s).toFixed(2)}" y1="${(my + s).toFixed(2)}" x2="${(mx + 2.3 + s).toFixed(2)}" y2="${(my - s).toFixed(2)}" stroke="#059669" stroke-width="1.2"/>
                  `;
                }
                const s = 1.6;
                return `
                  <line x1="${(mx - s).toFixed(2)}" y1="${(my - s).toFixed(2)}" x2="${(mx + s).toFixed(2)}" y2="${(my + s).toFixed(2)}" stroke="${color}" stroke-width="1.3"/>
                  <line x1="${(mx - s).toFixed(2)}" y1="${(my + s).toFixed(2)}" x2="${(mx + s).toFixed(2)}" y2="${(my - s).toFixed(2)}" stroke="${color}" stroke-width="1.3"/>
                `;
              };

              const makeArcArrowMark = (d1, d2, color, kind = "circle") => {
                const rad = r + 7;
                const span = d2 - d1;
                const pad = Math.min(Math.abs(span) * 0.14, 5) * (span >= 0 ? 1 : -1);
                const s = d1 + pad;
                const e = d2 - pad;
                const pStart = pt(s, rad);
                const pEnd = pt(e, rad);
                const sweep = e - s >= 0 ? 1 : 0;
                const largeArc = Math.abs(e - s) > 180 ? 1 : 0;

                const headLen = 4.2;
                const headAng = 0.55;
                const drawArrowHead = (deg, dirSign) => {
                  const a = deg2rad(deg);
                  const tx = -Math.sin(a) * dirSign;
                  const ty = Math.cos(a) * dirSign;
                  const baseAng = Math.atan2(ty, tx);
                  const p = pt(deg, rad);
                  const x1 = p.x + headLen * Math.cos(baseAng + Math.PI - headAng);
                  const y1 = p.y + headLen * Math.sin(baseAng + Math.PI - headAng);
                  const x2 = p.x + headLen * Math.cos(baseAng + Math.PI + headAng);
                  const y2 = p.y + headLen * Math.sin(baseAng + Math.PI + headAng);
                  return `<polyline points="${x1.toFixed(2)},${y1.toFixed(2)} ${p.x.toFixed(2)},${p.y.toFixed(2)} ${x2.toFixed(2)},${y2.toFixed(2)}" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`;
                };

                const midDeg = (s + e) / 2;
                const pm = pt(midDeg, rad);

                let markSvg = "";
                if (kind === "circle") {
                  markSvg = `
                    <circle cx="${pm.x.toFixed(2)}" cy="${pm.y.toFixed(2)}" r="4.0" fill="#ffffff"/>
                    <circle cx="${pm.x.toFixed(2)}" cy="${pm.y.toFixed(2)}" r="2.2" fill="none" stroke="${color}" stroke-width="1.5"/>
                  `;
                } else {
                  const k = 2.1;
                  markSvg = `
                    <circle cx="${pm.x.toFixed(2)}" cy="${pm.y.toFixed(2)}" r="4.0" fill="#ffffff"/>
                    <line x1="${(pm.x - k).toFixed(2)}" y1="${(pm.y - k).toFixed(2)}" x2="${(pm.x + k).toFixed(2)}" y2="${(pm.y + k).toFixed(2)}" stroke="${color}" stroke-width="1.5"/>
                    <line x1="${(pm.x - k).toFixed(2)}" y1="${(pm.y + k).toFixed(2)}" x2="${(pm.x + k).toFixed(2)}" y2="${(pm.y - k).toFixed(2)}" stroke="${color}" stroke-width="1.5"/>
                  `;
                }

                return `
                  <path d="M ${pStart.x.toFixed(2)},${pStart.y.toFixed(2)} A ${rad},${rad} 0 ${largeArc},${sweep} ${pEnd.x.toFixed(2)},${pEnd.y.toFixed(2)}" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round"/>
                  ${drawArrowHead(s, sweep === 1 ? -1 : 1)}
                  ${drawArrowHead(e, sweep === 1 ? 1 : -1)}
                  ${markSvg}
                `;
              };

              const degA = -90;
              const degB = -170;
              const degC = 30;
              const degM = -130;
              const degN = -30;

              const pA = pt(degA);
              const pB = pt(degB);
              const pC = pt(degC);
              const pM = pt(degM);
              const pN = pt(degN);

              const rawLeft = intersectLines(pM, pN, pA, pB);
              const rawRight = intersectLines(pM, pN, pA, pC);
              const pE = rawLeft.x <= rawRight.x ? rawLeft : rawRight;
              const pD = rawLeft.x <= rawRight.x ? rawRight : rawLeft;

              const lbl = (deg, dist = 19) => pt(deg, r + dist);
              const lA = lbl(degA);
              const lB = lbl(degB);
              const lC = lbl(degC);
              const lM = lbl(degM);
              const lN = lbl(degN);

              return `
                <div style="line-height: 1.75;">
                    <strong>円周上の 2 つの弧の中点をとると、等しい円周角・二等辺三角形・相似が連鎖し、3 つの三角形の角や辺比が結びつく。</strong><br>
                    ・弧の中点 ⇔ 対応する円周角が等しい（角の二等分線と同じ働き）<br>
                    ・補助線（中点どうし・頂点との結線）で <strong>二等辺三角形(スリッパ型)</strong> と <strong>相似（2 組の角がそれぞれ等しい）</strong> を作る
                </div>

                <div style="margin-top: 10px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; text-align: center; color: #0f172a; color-scheme: light;">
                    <svg viewBox="0 0 320 224" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="#0f172a" stroke-width="2.0"/>

                        ${makeArcArrowMark(degB, degM, "#2563eb", "circle")}
                        ${makeArcArrowMark(degM, degA, "#2563eb", "circle")}
                        ${makeArcArrowMark(degA, degN, "#059669", "cross")}
                        ${makeArcArrowMark(degN, degC, "#059669", "cross")}

                        <polygon points="${pA.x.toFixed(2)},${pA.y.toFixed(2)} ${pM.x.toFixed(2)},${pM.y.toFixed(2)} ${pE.x.toFixed(2)},${pE.y.toFixed(2)}" fill="#fee2e2" fill-opacity="0.72" stroke="#dc2626" stroke-width="1.3"/>
                        <polygon points="${pA.x.toFixed(2)},${pA.y.toFixed(2)} ${pD.x.toFixed(2)},${pD.y.toFixed(2)} ${pE.x.toFixed(2)},${pE.y.toFixed(2)}" fill="#dcfce7" fill-opacity="0.72" stroke="#059669" stroke-width="1.3"/>
                        <polygon points="${pA.x.toFixed(2)},${pA.y.toFixed(2)} ${pN.x.toFixed(2)},${pN.y.toFixed(2)} ${pD.x.toFixed(2)},${pD.y.toFixed(2)}" fill="#dbeafe" fill-opacity="0.72" stroke="#2563eb" stroke-width="1.3"/>

                        <polygon points="${pA.x.toFixed(2)},${pA.y.toFixed(2)} ${pB.x.toFixed(2)},${pB.y.toFixed(2)} ${pC.x.toFixed(2)},${pC.y.toFixed(2)}" fill="none" stroke="#0f172a" stroke-width="2.0"/>

                        <line x1="${pM.x.toFixed(2)}" y1="${pM.y.toFixed(2)}" x2="${pN.x.toFixed(2)}" y2="${pN.y.toFixed(2)}" stroke="#0f172a" stroke-width="1.9"/>

                        ${tickOnSegment(pA, pD, "#059669", 1)}
                        ${tickOnSegment(pA, pE, "#059669", 1)}

                        ${angleMark(pA, pM, pE, "circle", "#2563eb", 11, -1.5, 0.5)}
                        ${angleMark(pM, pA, pE, "cross", "#059669", 9, 3.5, 0)}
                        ${angleMark(pA, pN, pD, "cross", "#059669", 10, 3.0, 3.0)}
                        ${angleMark(pN, pA, pD, "circle", "#2563eb", 10, -5.5, -3.0)}

                        <!-- 角AEDと角ADEに○×マーク（それぞれちょっと左下、右下に移動） -->
                        ${angleMark(pE, pA, pD, "circleCross", "#0f172a", 12, 0.5, -0.5)}
                        ${angleMark(pD, pA, pE, "circleCross", "#0f172a", 12, -0.5, -0.5)}

                        <circle cx="${pA.x.toFixed(2)}" cy="${pA.y.toFixed(2)}" r="3.2" fill="#0f172a"/>
                        <circle cx="${pB.x.toFixed(2)}" cy="${pB.y.toFixed(2)}" r="3.2" fill="#0f172a"/>
                        <circle cx="${pC.x.toFixed(2)}" cy="${pC.y.toFixed(2)}" r="3.2" fill="#0f172a"/>
                        <circle cx="${pM.x.toFixed(2)}" cy="${pM.y.toFixed(2)}" r="3.4" fill="#2563eb"/>
                        <circle cx="${pN.x.toFixed(2)}" cy="${pN.y.toFixed(2)}" r="3.4" fill="#059669"/>
                        <circle cx="${pD.x.toFixed(2)}" cy="${pD.y.toFixed(2)}" r="2.8" fill="#dc2626"/>
                        <circle cx="${pE.x.toFixed(2)}" cy="${pE.y.toFixed(2)}" r="2.8" fill="#2563eb"/>

                        <text x="${lA.x.toFixed(1)}" y="${lA.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                        <text x="${lB.x.toFixed(1)}" y="${lB.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                        <text x="${lC.x.toFixed(1)}" y="${lC.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                        <text x="${lM.x.toFixed(1)}" y="${lM.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">M</text>
                        <text x="${lN.x.toFixed(1)}" y="${lN.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">N</text>
                        <text x="${(pD.x + 11).toFixed(1)}" y="${(pD.y + 10).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                        <text x="${(pE.x - 11).toFixed(1)}" y="${(pE.y + 10).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">E</text>
                    </svg>
                    <div style="margin-top: 4px; font-size: 10.5px; color: #475569;">
                        ※ 赤：△AMD、緑：△ADE、青：△AND（AD＝AE）／ 両矢印の○・×：等しい弧と対応する等角（∠AED＝∠ADE＝○＋×）
                    </div>
                </div>
              `;
            })(),
            selfCheck: [
                "2 つの「弧の中点」が、どの 2 点間の弧の中点かを図で正確に押さえたか？",
                "等しい弧に対する円周角（∠BAM ＝ ∠BCM、∠CAN ＝ ∠CBN など）を書き出せたか？",
                "【見直し】二等辺三角形の底角と外角・円周角の足し算／引き算を逆にしていないか？",
                "【検算】3 つの三角形の内角の和（各 180°）や中心角＝2×円周角、辺の比の計算に矛盾がないか？"
            ],
            _lastPattern: -1,
            generateRandom: function () {
                const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

                const frac = (num, den) => `
                    <span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;">
                        <span style="padding: 0 3px 1px 3px; border-bottom: 1.3px solid currentColor;">${num}</span>
                        <span style="padding: 1px 3px 0 3px;">${den}</span>
                    </span>
                `;

                const rotDeg = randInt(0, 359);
                const rotRad = (rotDeg * Math.PI) / 180;
                const cosR = Math.cos(rotRad);
                const sinR = Math.sin(rotRad);
                const rotatePt = (pt, cx, cy) => ({
                    x: cx + (pt.x - cx) * cosR - (pt.y - cy) * sinR,
                    y: cy + (pt.x - cx) * sinR + (pt.y - cy) * cosR
                });

                const labelOutward = (pt, cx, cy, dist = 14) => {
                    const dx = pt.x - cx;
                    const dy = pt.y - cy;
                    const len = Math.hypot(dx, dy) || 1;
                    return { x: pt.x + (dx / len) * dist, y: pt.y + (dy / len) * dist };
                };

                const candidates = [0, 1, 2, 3, 4].filter((p) => p !== this._lastPattern);
                const pattern = candidates[randInt(0, candidates.length - 1)];
                this._lastPattern = pattern;

                const cx = 160;
                const cy = 112;
                const r = 68;
                const deg2rad = (d) => (d * Math.PI) / 180;
                const ptOnCircle = (deg, radius = r) => ({
                    x: cx + radius * Math.cos(deg2rad(deg)),
                    y: cy + radius * Math.sin(deg2rad(deg))
                });

                const intersectLines = (p1, p2, p3, p4) => {
                    const denom = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
                    if (Math.abs(denom) < 1e-9) return { x: cx, y: cy };
                    const t = ((p1.x - p3.x) * (p3.y - p4.y) - (p1.y - p3.y) * (p3.x - p4.x)) / denom;
                    return {
                        x: p1.x + t * (p2.x - p1.x),
                        y: p1.y + t * (p2.y - p1.y)
                    };
                };

                const makeArcTickMark = (deg1, deg2, color, ticks = 1, offsetRadius = r + 7) => {
                    const a1 = deg2rad(deg1 + rotDeg);
                    const a2 = deg2rad(deg2 + rotDeg);
                    let diff = a2 - a1;
                    while (diff <= -Math.PI) diff += Math.PI * 2;
                    while (diff > Math.PI) diff -= Math.PI * 2;

                    const pad = Math.min(Math.abs(diff) * 0.16, 0.14) * (diff >= 0 ? 1 : -1);
                    const sAngle = a1 + pad;
                    const eAngle = a2 - pad;
                    const sweep = diff >= 0 ? 1 : 0;
                    const largeArc = Math.abs(eAngle - sAngle) > Math.PI ? 1 : 0;

                    const pStart = { x: cx + offsetRadius * Math.cos(sAngle), y: cy + offsetRadius * Math.sin(sAngle) };
                    const pEnd = { x: cx + offsetRadius * Math.cos(eAngle), y: cy + offsetRadius * Math.sin(eAngle) };

                    let svg = `<path d="M ${pStart.x.toFixed(2)},${pStart.y.toFixed(2)} A ${offsetRadius},${offsetRadius} 0 ${largeArc},${sweep} ${pEnd.x.toFixed(2)},${pEnd.y.toFixed(2)}" fill="none" stroke="${color}" stroke-width="2.0" stroke-linecap="round"/>`;

                    const span = eAngle - sAngle;
                    for (let i = 0; i < ticks; i++) {
                        const fracPos = ticks === 1 ? 0.5 : (0.36 + 0.28 * i);
                        const tAngle = sAngle + span * fracPos;
                        const rIn = offsetRadius - 3.6;
                        const rOut = offsetRadius + 3.6;
                        svg += `<line x1="${(cx + rIn * Math.cos(tAngle)).toFixed(2)}" y1="${(cy + rIn * Math.sin(tAngle)).toFixed(2)}" x2="${(cx + rOut * Math.cos(tAngle)).toFixed(2)}" y2="${(cy + rOut * Math.sin(tAngle)).toFixed(2)}" stroke="${color}" stroke-width="1.6"/>`;
                    }
                    return svg;
                };

                const drawArcMidSvg = ({ degA, degB, degC, degM, degN, mode = "problem", showDE = false }) => {
                    const pts = {
                        A: rotatePt(ptOnCircle(degA), cx, cy),
                        B: rotatePt(ptOnCircle(degB), cx, cy),
                        C: rotatePt(ptOnCircle(degC), cx, cy),
                        M: rotatePt(ptOnCircle(degM), cx, cy),
                        N: rotatePt(ptOnCircle(degN), cx, cy)
                    };

                    const rawLeft = intersectLines(pts.M, pts.N, pts.A, pts.B);
                    const rawRight = intersectLines(pts.M, pts.N, pts.A, pts.C);
                    const pE = rawLeft.x <= rawRight.x ? rawLeft : rawRight;
                    const pD = rawLeft.x <= rawRight.x ? rawRight : rawLeft;

                    const lineColor = (role, fallback) => (mode === "explanation" ? role : fallback);

                    const equalArcMarks = mode === "explanation"
                        ? [
                            makeArcTickMark(degB, degM, "#2563eb", 1),
                            makeArcTickMark(degM, degA, "#2563eb", 1),
                            makeArcTickMark(degA, degN, "#059669", 2),
                            makeArcTickMark(degN, degC, "#059669", 2)
                          ].join("")
                        : "";

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                            <svg viewBox="0 0 320 224" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                <circle cx="${cx}" cy="${cy}" r="${r}" fill="#eff6ff" fill-opacity="0.4" stroke="#2563eb" stroke-width="1.8"/>
                                ${equalArcMarks}
                                ${mode === "explanation" && !showDE ? `
                                    <polygon points="${pts.A.x.toFixed(2)},${pts.A.y.toFixed(2)} ${pts.M.x.toFixed(2)},${pts.M.y.toFixed(2)} ${pts.N.x.toFixed(2)},${pts.N.y.toFixed(2)}" fill="#dbeafe" fill-opacity="0.65"/>
                                    <polygon points="${pts.B.x.toFixed(2)},${pts.B.y.toFixed(2)} ${pts.M.x.toFixed(2)},${pts.M.y.toFixed(2)} ${pts.C.x.toFixed(2)},${pts.C.y.toFixed(2)}" fill="#dcfce7" fill-opacity="0.45"/>
                                ` : ""}
                                ${mode === "explanation" && showDE ? `
                                    <polygon points="${pts.A.x.toFixed(2)},${pts.A.y.toFixed(2)} ${pD.x.toFixed(2)},${pD.y.toFixed(2)} ${pE.x.toFixed(2)},${pE.y.toFixed(2)}" fill="#dcfce7" fill-opacity="0.72" stroke="#059669" stroke-width="1.3"/>
                                ` : ""}

                                <line x1="${pts.A.x.toFixed(2)}" y1="${pts.A.y.toFixed(2)}" x2="${pts.B.x.toFixed(2)}" y2="${pts.B.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>
                                <line x1="${pts.B.x.toFixed(2)}" y1="${pts.B.y.toFixed(2)}" x2="${pts.C.x.toFixed(2)}" y2="${pts.C.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>
                                <line x1="${pts.C.x.toFixed(2)}" y1="${pts.C.y.toFixed(2)}" x2="${pts.A.x.toFixed(2)}" y2="${pts.A.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>

                                <line x1="${pts.A.x.toFixed(2)}" y1="${pts.A.y.toFixed(2)}" x2="${pts.M.x.toFixed(2)}" y2="${pts.M.y.toFixed(2)}" stroke="${lineColor("#2563eb", "#0f172a")}" stroke-width="1.8" stroke-dasharray="4,2"/>
                                <line x1="${pts.A.x.toFixed(2)}" y1="${pts.A.y.toFixed(2)}" x2="${pts.N.x.toFixed(2)}" y2="${pts.N.y.toFixed(2)}" stroke="${lineColor("#059669", "#0f172a")}" stroke-width="1.8" stroke-dasharray="4,2"/>
                                <line x1="${pts.M.x.toFixed(2)}" y1="${pts.M.y.toFixed(2)}" x2="${pts.N.x.toFixed(2)}" y2="${pts.N.y.toFixed(2)}" stroke="${lineColor("#dc2626", "#0f172a")}" stroke-width="2.0"/>

                                ${Object.entries(pts).map(([k, p]) => {
                                    const lbl = labelOutward(p, cx, cy, 18);
                                    const dotColor = k === "M" ? "#2563eb" : k === "N" ? "#059669" : "#0f172a";
                                    return `
                                        <circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="3.1" fill="${dotColor}"/>
                                        <text x="${lbl.x.toFixed(1)}" y="${lbl.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${dotColor}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">${k}</text>
                                    `;
                                }).join("")}
                                ${showDE ? `
                                    <circle cx="${pD.x.toFixed(2)}" cy="${pD.y.toFixed(2)}" r="2.8" fill="#dc2626"/>
                                    <circle cx="${pE.x.toFixed(2)}" cy="${pE.y.toFixed(2)}" r="2.8" fill="#2563eb"/>
                                    <text x="${(pD.x + 11).toFixed(1)}" y="${(pD.y + 10).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                                    <text x="${(pE.x - 11).toFixed(1)}" y="${(pE.y + 10).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">E</text>
                                ` : ""}
                            </svg>
                            ${mode === "explanation" ? `<div style="font-size: 10.5px; color: #475569;">※ ${showDE ? "緑：△ADE（AD＝AE）／ " : ""}青1本線：弧AM＝弧BM、緑2本線：弧AN＝弧CN、赤：MN</div>` : ""}
                        </div>
                    `;
                };

                const drawFivePtsSvg = (mode = "problem") => {
                    const dA = -165;
                    const dB = -115;
                    const dC = -65;
                    const dD = 5;
                    const dE = 75;
                    const pA = rotatePt(ptOnCircle(dA), cx, cy);
                    const pB = rotatePt(ptOnCircle(dB), cx, cy);
                    const pC = rotatePt(ptOnCircle(dC), cx, cy);
                    const pD = rotatePt(ptOnCircle(dD), cx, cy);
                    const pE = rotatePt(ptOnCircle(dE), cx, cy);
                    const pP = intersectLines(pD, pB, pC, pE);
                    const pQ = intersectLines(pD, pB, pC, pA);

                    const pts = { A: pA, B: pB, C: pC, D: pD, E: pE };
                    const equalArcMarks = mode === "explanation"
                        ? [
                            makeArcTickMark(dA, dB, "#2563eb", 1),
                            makeArcTickMark(dB, dC, "#2563eb", 1),
                            makeArcTickMark(dC, dD, "#059669", 2),
                            makeArcTickMark(dD, dE, "#059669", 2)
                          ].join("")
                        : "";

                    return `
                        <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                            <svg viewBox="0 0 320 224" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                <circle cx="${cx}" cy="${cy}" r="${r}" fill="#eff6ff" fill-opacity="0.35" stroke="#2563eb" stroke-width="1.8"/>
                                ${equalArcMarks}
                                ${mode === "explanation" ? `
                                    <polygon points="${pC.x.toFixed(2)},${pC.y.toFixed(2)} ${pP.x.toFixed(2)},${pP.y.toFixed(2)} ${pQ.x.toFixed(2)},${pQ.y.toFixed(2)}" fill="#dcfce7" fill-opacity="0.72" stroke="#059669" stroke-width="1.3"/>
                                ` : ""}
                                <line x1="${pD.x.toFixed(2)}" y1="${pD.y.toFixed(2)}" x2="${pB.x.toFixed(2)}" y2="${pB.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>
                                <line x1="${pC.x.toFixed(2)}" y1="${pC.y.toFixed(2)}" x2="${pE.x.toFixed(2)}" y2="${pE.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>
                                <line x1="${pC.x.toFixed(2)}" y1="${pC.y.toFixed(2)}" x2="${pA.x.toFixed(2)}" y2="${pA.y.toFixed(2)}" stroke="#0f172a" stroke-width="2.0"/>

                                ${Object.entries(pts).map(([k, p]) => {
                                    const lbl = labelOutward(p, cx, cy, 18);
                                    return `
                                        <circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="3.1" fill="#0f172a"/>
                                        <text x="${lbl.x.toFixed(1)}" y="${lbl.y.toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">${k}</text>
                                    `;
                                }).join("")}
                                <circle cx="${pP.x.toFixed(2)}" cy="${pP.y.toFixed(2)}" r="2.8" fill="#dc2626"/>
                                <circle cx="${pQ.x.toFixed(2)}" cy="${pQ.y.toFixed(2)}" r="2.8" fill="#2563eb"/>
                                <text x="${(pP.x + 10).toFixed(1)}" y="${(pP.y + 8).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">P</text>
                                <text x="${(pQ.x - 10).toFixed(1)}" y="${(pQ.y + 8).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">Q</text>
                            </svg>
                            ${mode === "explanation" ? `<div style="font-size: 10.5px; color: #475569;">※ 青1本線：弧AB＝弧BC、緑2本線：弧CD＝弧DE、緑：△CPQ</div>` : ""}
                        </div>
                    `;
                };

                if (pattern === 0) {
                    const cfg = { degA: -90, degB: -190, degC: 30, degM: -140, degN: -30 };
                    return {
                        problem: `
                            <div>
                                円 O の周上に 3 点 A、B、C があり、<strong>∠B ＝ 60°、∠C ＝ 50°</strong> である。<br>
                                弧 AB の中点を M、弧 AC の中点を N とするとき、<strong>∠MAN</strong> の大きさを求めなさい。
                            </div>
                            ${drawArcMidSvg({ ...cfg, mode: "problem" })}
                        `,
                        answer: `<strong>55°</strong>`,
                        explanation: `
                            <strong>① 弧の長さを中心角で表す</strong><br>
                            ∠B ＝ 60° より 弧AC ＝ 120°、∠C ＝ 50° より 弧AB ＝ 100°。<br>
                            △ABC の内角より ∠A ＝ 180° − (60° ＋ 50°) ＝ 70°（弧BC ＝ 140°）。<br><br>
                            <strong>② 2 つの弧の中点から ∠MAN を求める</strong><br>
                            M は弧 AB の中点なので 弧AM ＝ 50°、N は弧 AC の中点なので 弧AN ＝ 60°。<br>
                            弧 MN ＝ 360° − (50° ＋ 60° ＋ 140°) ＝ 110° なので、円周角より <strong>∠MAN ＝ ${frac("110°", "2")} ＝ 55°</strong>。
                            ${drawArcMidSvg({ ...cfg, mode: "explanation" })}
                        `,
                        selfCheck: [
                            "∠B ＝ 60° が弧 AC の中心角 120°、∠C ＝ 50° が弧 AB の中心角 100° に対応しているか？",
                            "弧 MN の中心角を 360° から引いて正しく出せたか？"
                        ]
                    };
                }

                if (pattern === 1) {
                    const cfg = { degA: -90, degB: -170, degC: 70, degM: -130, degN: -10 };
                    return {
                        problem: `
                            <div>
                                円 O の周上に 3 点 A、B、C があり、<strong>∠BAC ＝ 60°、∠ABC ＝ 80°</strong> である。<br>
                                弧 AB の中点を M、弧 AC の中点を N とするとき、<strong>△AMN の ∠AMN</strong> の大きさを求めなさい。
                            </div>
                            ${drawArcMidSvg({ ...cfg, mode: "problem" })}
                        `,
                        answer: `<strong>40°</strong>`,
                        explanation: `
                            <strong>① 弧 AC の中心角を求める</strong><br>
                            ∠ABC ＝ 80° は弧 AC に対する円周角なので、弧 AC の中心角は 80° × 2 ＝ <strong>160°</strong>。<br>
                            （※ ∠BAC ＝ 60° より 弧 BC ＝ 120°、残りの 弧 AB ＝ 360° − (160° ＋ 120°) ＝ 80° となり、弧 AM ≠ 弧 AN なので △AMN は二等辺三角形ではない）<br><br>
                            <strong>② 弧の中点 N から ∠AMN を求める</strong><br>
                            N は弧 AC の中点なので、弧 AN ＝ ${frac("160°", "2")} ＝ <strong>80°</strong>。<br>
                            ∠AMN は弧 AN に対する円周角なので、<strong>∠AMN ＝ ${frac("80°", "2")} ＝ 40°</strong>。
                            ${drawArcMidSvg({ ...cfg, mode: "explanation" })}
                        `,
                        selfCheck: [
                            "∠ABC ＝ 80° から 弧 AC ＝ 160°、中点 N から 弧 AN ＝ 80° を正しく出せたか？",
                            "∠AMN が弧 AN に対する円周角（中心角の半分）であることを見抜けたか？"
                        ]
                    };
                }

                if (pattern === 2) {
                    const cfg = { degA: -90, degB: -180, degC: 20, degM: -135, degN: -35 };
                    return {
                        problem: `
                            <div>
                                円 O の周上に 3 点 A、B、C があり、<strong>∠BAC ＝ 80°、∠ABC ＝ 55°</strong> である。<br>
                                弧 AB の中点を M、弧 AC の中点を N とするとき、<strong>∠MAB ＋ ∠NAC</strong> の大きさを求めなさい。
                            </div>
                            ${drawArcMidSvg({ ...cfg, mode: "problem" })}
                        `,
                        answer: `<strong>50°</strong>`,
                        explanation: `
                            <strong>① 各弧の中心角を求める</strong><br>
                            ∠BAC ＝ 80° ⇒ 弧BC ＝ 160°、∠ABC ＝ 55° ⇒ 弧AC ＝ 110°。<br>
                            よって 弧AB ＝ 360° − (160° ＋ 110°) ＝ 90°。<br><br>
                            <strong>② 2 つの弧の中点から求める</strong><br>
                            M は弧 AB の中点なので 弧BM ＝ 45° ⇒ <strong>∠MAB ＝ ${frac("45°", "2")}</strong>。<br>
                            N は弧 AC の中点なので 弧CN ＝ 55° ⇒ <strong>∠NAC ＝ ${frac("55°", "2")}</strong>。<br>
                            よって ∠MAB ＋ ∠NAC ＝ ${frac("45° ＋ 55°", "2")} ＝ <strong>50°</strong>。
                            ${drawArcMidSvg({ ...cfg, mode: "explanation" })}
                        `,
                        selfCheck: [
                            "弧 AB ＝ 90° を 360° − (160° ＋ 110°) で正しく求められたか？",
                            "弧の中点に対する円周角は「弧の中心角の 1/4」になる点を見抜けたか？"
                        ]
                    };
                }

                if (pattern === 3) {
                    const cfg = { degA: -90, degB: -170, degC: 30, degM: -130, degN: -30 };
                    return {
                        problem: `
                            <div>
                                円 O の周上に 3 点 A、B、C があり、弧 AB の中点を M、弧 AC の中点を N とする。<br>
                                弦 MN と辺 AB、AC の交点をそれぞれ E、D とする。<br>
                                <strong>AB ＝ 8、AC ＝ 12、AE ＝ 3</strong> のとき、<strong>AD</strong> と <strong>CD</strong> の長さを求めなさい。
                            </div>
                            ${drawArcMidSvg({ ...cfg, mode: "problem", showDE: true })}
                        `,
                        answer: `<strong>AD ＝ 3、CD ＝ 9</strong>`,
                        explanation: `
                            <strong>① 2 つの弧の中点から AD ＝ AE を導く</strong><br>
                            弧 AM ＝ 弧 BM、弧 AN ＝ 弧 CN より、円周角の定理から<br>
                            ∠AED ＝ ${frac("1", "2")}(弧AM ＋ 弧NC) ＝ ${frac("1", "2")}(弧BM ＋ 弧AN) ＝ ∠ADE。<br>
                            よって △ADE は <strong>AD ＝ AE</strong> の二等辺三角形となる。<br><br>
                            <strong>② AD と CD の長さを求める</strong><br>
                            AE ＝ 3 より、<strong>AD ＝ AE ＝ 3</strong>。<br>
                            さらに AC ＝ 12 なので、<strong>CD ＝ AC − AD ＝ 12 − 3 ＝ 9</strong>。
                            ${drawArcMidSvg({ ...cfg, mode: "explanation", showDE: true })}
                        `,
                        selfCheck: [
                            "∠AED ＝ ∠ADE から △ADE が AD ＝ AE の二等辺三角形になることを示せたか？",
                            "AC ＝ AD ＋ CD に代入して CD ＝ 9 を正しく求められたか？"
                        ]
                    };
                }

                // パターン4：弧AB=弧BC, 弧CD=弧DE で DB と CE, CA の交点が P, Q
                return {
                    problem: `
                        <div>
                            円 O の周上に 5 点 A、B、C、D、E が順にあり、<strong>弧 AB ＝ 弧 BC、弧 CD ＝ 弧 DE</strong> である。<br>
                            弦 DB と弦 CE、CA の交点をそれぞれ P、Q とする。<br>
                            <strong>CQ ＝ 3、BQ ＝ 3、AQ ＝ 8</strong> のとき、<strong>DP</strong> の長さを求めなさい。
                        </div>
                        ${drawFivePtsSvg("problem")}
                    `,
                    answer: `<strong>DP ＝ 5</strong>`,
                    explanation: `
                        <strong>① 方べきの定理で QD の長さを求める</strong><br>
                        弦 AC と弦 BD の交点が Q なので、方べきの定理より<br>
                        <strong>AQ × QC ＝ BQ × QD</strong><br>
                        8 × 3 ＝ 3 × QD より、<strong>QD ＝ 8</strong>。<br><br>
                        <strong>② 2 弧中点による二等辺三角形（スリッパ型）で CP ＝ CQ ＝ 3</strong><br>
                        弧 AB ＝ 弧 BC、弧 CD ＝ 弧 DE より、等しい弧の円周角を追うと △CPQ は <strong>CP ＝ CQ</strong> の二等辺三角形となり、さらに PQ ＝ 3 を得る。<br>
                        よって <strong>DP ＝ QD − PQ ＝ 8 − 3 ＝ 5</strong>。
                        ${drawFivePtsSvg("explanation")}
                    `,
                    selfCheck: [
                        "方べきの定理 AQ × QC ＝ BQ × QD から QD ＝ 8 を正しく求められたか？",
                        "弧の等分による角の追跡で PQ ＝ 3 を確認し、DP ＝ QD − PQ ＝ 5 とできたか？"
                    ]
                };
            }
          },
          "円の折り返し": {
            category: "円",
            level: "難関私立",
            formula: (function () {
              const frac = (num, den) => `
                <span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;">
                  <span style="padding: 0 3px 1px 3px; border-bottom: 1.3px solid currentColor;">${num}</span>
                  <span style="padding: 1px 3px 0 3px;">${den}</span>
                </span>
              `;

              const cx = 160;
              const cy = 148;
              const r = 56;
              const pO = { x: cx, y: cy };
              const pLeft = { x: cx - r, y: cy };
              const pRight = { x: cx + r, y: cy };

              // 折り返し後の円 O' が直径 y = cy と接する配置（dx != 0 で弦 AB は直径と非平行）
              const dx = 24;
              const pOPrime = { x: cx + dx, y: cy - r };
              const pH = { x: pOPrime.x, y: cy }; // 直径上の接点 H

              // OO' の垂直二等分線（中点 M）と円 O の交点 A, B
              const midM = { x: (pO.x + pOPrime.x) / 2, y: (pO.y + pOPrime.y) / 2 };
              const vx = pOPrime.x - pO.x;
              const vy = pOPrime.y - pO.y;
              const vLen = Math.hypot(vx, vy) || 1;
              const ux = vx / vLen;
              const uy = vy / vLen;
              const nx = -uy;
              const ny = ux;

              const relX = midM.x - pO.x;
              const relY = midM.y - pO.y;
              const bCoef = relX * nx + relY * ny;
              const cCoef = relX * relX + relY * relY - r * r;
              const disc = Math.sqrt(Math.max(0, bCoef * bCoef - cCoef));
              const rawA = { x: midM.x + (-bCoef - disc) * nx, y: midM.y + (-bCoef - disc) * ny };
              const rawB = { x: midM.x + (-bCoef + disc) * nx, y: midM.y + (-bCoef + disc) * ny };
              const [pA, pB] = rawA.x <= rawB.x ? [rawA, rawB] : [rawB, rawA];

              // 直角記号（M 付近）
              const s = 6;
              const q1 = { x: midM.x - ux * s, y: midM.y - uy * s };
              const q2 = { x: q1.x + nx * s, y: q1.y + ny * s };
              const q3 = { x: midM.x + nx * s, y: midM.y + ny * s };
              const rightAngleD = `M ${q1.x.toFixed(1)},${q1.y.toFixed(1)} L ${q2.x.toFixed(1)},${q2.y.toFixed(1)} L ${q3.x.toFixed(1)},${q3.y.toFixed(1)}`;

              // 線分 AB に関する線対称移動
              const reflect = (p) => {
                const abx = pB.x - pA.x;
                const aby = pB.y - pA.y;
                const len2 = abx * abx + aby * aby || 1;
                const t = ((p.x - pA.x) * abx + (p.y - pA.y) * aby) / len2;
                const px = pA.x + t * abx;
                const py = pA.y + t * aby;
                return { x: 2 * px - p.x, y: 2 * py - p.y };
              };

              const mod2Pi = (a) => ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
              const angA = mod2Pi(Math.atan2(pA.y - pO.y, pA.x - pO.x));
              const angB = mod2Pi(Math.atan2(pB.y - pO.y, pB.x - pO.x));
              const sampleArc = (startA, endA, steps = 18) => {
                const pts = [];
                for (let i = 0; i <= steps; i++) {
                  const a = startA + ((endA - startA) * i) / steps;
                  pts.push({ x: pO.x + r * Math.cos(a), y: pO.y + r * Math.sin(a) });
                }
                return pts;
              };
              const toPath = (pts) =>
                pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

              const leftToA = toPath(sampleArc(Math.PI, angA, 12));
              const origAB = sampleArc(angA, angB, 18);
              const bToRight = toPath(sampleArc(angB, Math.PI * 2, 12));
              const origABD = toPath(origAB);
              const foldedABPts = origAB.map(reflect);
              const foldedABD = toPath(foldedABPts);
              const pFoldMid = foldedABPts[Math.floor(foldedABPts.length / 2)];
              const semiFillD = `M ${pLeft.x.toFixed(1)},${pLeft.y.toFixed(1)} A ${r},${r} 0 0,1 ${pRight.x.toFixed(1)},${pRight.y.toFixed(1)} Z`;

              return `
                <div style="line-height: 1.75;">
                    <strong>円の折り返しの問題は元の円と合同な円を書く</strong>（接点があれば接点半径も追加する）。<br>
                    ・<strong>折り返し＝弧の曲がり具合（曲率）が等しい＝合同な円</strong><br>
                    ・追加する円の中心 O' は、元の円の中心 O を折り目 AB を対称の軸として対称移動した位置にある<br>
                    ・中心間距離（線分 OO'）を引くと、折り目 AB との中点 M と交わる（OO' ⊥ AB、AM ＝ MB）
                </div>

                <div class="fold-box" data-fold-state="before" style="margin-top: 10px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; text-align: center; color: #0f172a; color-scheme: light;">
                    <div style="display: flex; gap: 8px; justify-content: center; margin-bottom: 10px; flex-wrap: wrap;">
                        <button type="button" class="fold-btn-before" data-fold-target="before" style="padding: 5px 12px; font-size: 12px; font-weight: bold; border-radius: 5px; border: 1px solid #2563eb; cursor: pointer;">
                            合同な円を追加する前
                        </button>
                        <button type="button" class="fold-btn-after" data-fold-target="after" style="padding: 5px 12px; font-size: 12px; font-weight: bold; border-radius: 5px; border: 1px solid #059669; cursor: pointer;">
                            合同な円を追加した後
                        </button>
                    </div>

                    <svg viewBox="0 0 320 228" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                        <!-- 半円 O -->
                        <path d="${semiFillD}" fill="#eff6ff" fill-opacity="0.55" stroke="none"/>
                        <line x1="${pLeft.x.toFixed(1)}" y1="${pLeft.y.toFixed(1)}" x2="${pRight.x.toFixed(1)}" y2="${pRight.y.toFixed(1)}" stroke="#2563eb" stroke-width="2.0"/>
                        <path d="${leftToA}" fill="none" stroke="#2563eb" stroke-width="2.0"/>
                        <path d="${bToRight}" fill="none" stroke="#2563eb" stroke-width="2.0"/>

                        <!-- 折り返す前の弧 AB（破線）と折り返した後の弧 AB（実線） -->
                        <path d="${origABD}" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4,3"/>
                        <path d="${foldedABD}" fill="#dcfce7" fill-opacity="0.28" stroke="#059669" stroke-width="2.4"/>

                        <!-- 追加前ラベル -->
                        <g class="fold-layer-before">
                            <text x="${pFoldMid.x.toFixed(1)}" y="${(pFoldMid.y - 7).toFixed(1)}" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">折り返し弧</text>
                        </g>

                        <!-- 追加後レイヤー（O', 合同な円 O', 垂線 O'M, 接点 H・接点半径 O'H） -->
                        <g class="fold-layer-after">
                            <circle cx="${pOPrime.x.toFixed(1)}" cy="${pOPrime.y.toFixed(1)}" r="${r}" fill="#dcfce7" fill-opacity="0.16" stroke="#059669" stroke-width="1.8" stroke-dasharray="4,3"/>
                            <line x1="${pOPrime.x.toFixed(1)}" y1="${pOPrime.y.toFixed(1)}" x2="${midM.x.toFixed(1)}" y2="${midM.y.toFixed(1)}" stroke="#0f766e" stroke-width="2.0"/>
                            <line x1="${pO.x.toFixed(1)}" y1="${pO.y.toFixed(1)}" x2="${pOPrime.x.toFixed(1)}" y2="${pOPrime.y.toFixed(1)}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,3"/>
                            <path d="${rightAngleD}" fill="none" stroke="#0f766e" stroke-width="1.4"/>
                            <line x1="${pOPrime.x.toFixed(1)}" y1="${pOPrime.y.toFixed(1)}" x2="${pH.x.toFixed(1)}" y2="${pH.y.toFixed(1)}" stroke="#059669" stroke-width="1.6"/>
                            <circle cx="${pH.x.toFixed(1)}" cy="${pH.y.toFixed(1)}" r="3.4" fill="#059669"/>
                            <circle cx="${midM.x.toFixed(1)}" cy="${midM.y.toFixed(1)}" r="3.0" fill="#dc2626"/>
                            <circle cx="${pOPrime.x.toFixed(1)}" cy="${pOPrime.y.toFixed(1)}" r="3.6" fill="#059669"/>
                            <text x="${(pOPrime.x + 13).toFixed(1)}" y="${(pOPrime.y - 6).toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">O'</text>
                            <text x="${pH.x.toFixed(1)}" y="${(pH.y + 15).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">H</text>
                            <text x="${(midM.x - 11).toFixed(1)}" y="${(midM.y - 5).toFixed(1)}" font-size="10.5" font-weight="bold" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">M</text>
                        </g>

                        <!-- 折り目 AB -->
                        <line x1="${pA.x.toFixed(1)}" y1="${pA.y.toFixed(1)}" x2="${pB.x.toFixed(1)}" y2="${pB.y.toFixed(1)}" stroke="#dc2626" stroke-width="2.2"/>

                        <!-- O, A, B -->
                        <circle cx="${pO.x.toFixed(1)}" cy="${pO.y.toFixed(1)}" r="3.4" fill="#2563eb"/>
                        <circle cx="${pA.x.toFixed(1)}" cy="${pA.y.toFixed(1)}" r="3.2" fill="#0f172a"/>
                        <circle cx="${pB.x.toFixed(1)}" cy="${pB.y.toFixed(1)}" r="3.2" fill="#0f172a"/>
                        <text x="${pO.x.toFixed(1)}" y="${(pO.y + 15).toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">O</text>
                        <text x="${(pA.x - 12).toFixed(1)}" y="${(pA.y - 4).toFixed(1)}" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                        <text x="${(pB.x + 12).toFixed(1)}" y="${(pB.y - 4).toFixed(1)}" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                    </svg>

                    <div class="fold-cap-before" style="margin-top: 4px; font-size: 10.5px; color: #475569;">
                        ※ 折り返す前の弧 AB（青破線）・折り返した後の弧 AB（緑実線）を表示中（合同な円 O' なし）
                    </div>
                    <div class="fold-cap-after" style="margin-top: 4px; font-size: 10.5px; color: #475569;">
                        ※ 合同な円 O'（中心 O'）・O' から AB への垂線（中点 M）・接点 H と接点半径 O'H を表示中
                    </div>
                </div>
              `;
            })(),
            selfCheck: [
                "折り返した弧を「合同な円」として補い、中心 O' の位置を書き込めたか？",
                "中心間距離 OO' を引いたとき、折り目 AB との中点 M で垂直に交わることを使ったか？",
                "接点 H があれば接点半径 O'H を引き、O' から AB への垂線と三平方の定理で検算したか？"
            ],
            _lastPattern: -1,
            generateRandom: function () {
                const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
                const candidates = [0, 1, 2].filter((p) => p !== this._lastPattern);
                const pattern = candidates[randInt(0, candidates.length - 1)];
                this._lastPattern = pattern;

                const frac = (num, den) => `
                    <span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;">
                        <span style="padding: 0 3px 1px 3px; border-bottom: 1.3px solid currentColor;">${num}</span>
                        <span style="padding: 1px 3px 0 3px;">${den}</span>
                    </span>
                `;

                const cx = 160;
                const cy = 140;
                const r = 52;
                const pO = { x: cx, y: cy };
                const pLeft = { x: cx - r, y: cy };
                const pRight = { x: cx + r, y: cy };
                const dx = 20;
                const pOPrime = { x: cx + dx, y: cy - r };
                const pH = { x: pOPrime.x, y: cy };
                const midM = { x: (pO.x + pOPrime.x) / 2, y: (pO.y + pOPrime.y) / 2 };

                const vx = pOPrime.x - pO.x;
                const vy = pOPrime.y - pO.y;
                const vLen = Math.hypot(vx, vy) || 1;
                const ux = vx / vLen;
                const uy = vy / vLen;
                const nx = -vy / vLen;
                const ny = vx / vLen;
                const relX = midM.x - pO.x;
                const relY = midM.y - pO.y;
                const bCoef = relX * nx + relY * ny;
                const cCoef = relX * relX + relY * relY - r * r;
                const disc = Math.sqrt(Math.max(0, bCoef * bCoef - cCoef));
                const rawA = { x: midM.x + (-bCoef - disc) * nx, y: midM.y + (-bCoef - disc) * ny };
                const rawB = { x: midM.x + (-bCoef + disc) * nx, y: midM.y + (-bCoef + disc) * ny };
                const [pA, pB] = rawA.x <= rawB.x ? [rawA, rawB] : [rawB, rawA];

                const s = 5.5;
                const q1 = { x: midM.x - ux * s, y: midM.y - uy * s };
                const q2 = { x: q1.x + nx * s, y: q1.y + ny * s };
                const q3 = { x: midM.x + nx * s, y: midM.y + ny * s };
                const rightAngleD = `M ${q1.x.toFixed(1)},${q1.y.toFixed(1)} L ${q2.x.toFixed(1)},${q2.y.toFixed(1)} L ${q3.x.toFixed(1)},${q3.y.toFixed(1)}`;

                const reflect = (p) => {
                  const abx = pB.x - pA.x;
                  const aby = pB.y - pA.y;
                  const len2 = abx * abx + aby * aby || 1;
                  const t = ((p.x - pA.x) * abx + (p.y - pA.y) * aby) / len2;
                  const px = pA.x + t * abx;
                  const py = pA.y + t * aby;
                  return { x: 2 * px - p.x, y: 2 * py - p.y };
                };

                const mod2Pi = (a) => ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
                const angA = mod2Pi(Math.atan2(pA.y - pO.y, pA.x - pO.x));
                const angB = mod2Pi(Math.atan2(pB.y - pO.y, pB.x - pO.x));
                const pts = [];
                for (let i = 0; i <= 16; i++) {
                  const a = angA + ((angB - angA) * i) / 16;
                  pts.push(reflect({ x: pO.x + r * Math.cos(a), y: pO.y + r * Math.sin(a) }));
                }
                const foldedABD = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

                const makeSvg = (mode, noteText) => `
                    <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                        <svg viewBox="0 0 320 212" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                            <path d="M ${pLeft.x.toFixed(1)},${pLeft.y.toFixed(1)} A ${r},${r} 0 0,1 ${pRight.x.toFixed(1)},${pRight.y.toFixed(1)} Z" fill="#eff6ff" fill-opacity="0.48" stroke="#2563eb" stroke-width="1.9"/>
                            <path d="${foldedABD}" fill="none" stroke="#059669" stroke-width="2.1"/>
                            ${mode === "explanation" ? `
                                <circle cx="${pOPrime.x.toFixed(1)}" cy="${pOPrime.y.toFixed(1)}" r="${r}" fill="none" stroke="#059669" stroke-width="1.3" stroke-dasharray="3,3"/>
                                <line x1="${pOPrime.x.toFixed(1)}" y1="${pOPrime.y.toFixed(1)}" x2="${midM.x.toFixed(1)}" y2="${midM.y.toFixed(1)}" stroke="#0f766e" stroke-width="1.8"/>
                                <line x1="${pO.x.toFixed(1)}" y1="${pO.y.toFixed(1)}" x2="${pOPrime.x.toFixed(1)}" y2="${pOPrime.y.toFixed(1)}" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3,3"/>
                                <line x1="${pOPrime.x.toFixed(1)}" y1="${pOPrime.y.toFixed(1)}" x2="${pH.x.toFixed(1)}" y2="${pH.y.toFixed(1)}" stroke="#059669" stroke-width="1.4"/>
                                <line x1="${pO.x.toFixed(1)}" y1="${pO.y.toFixed(1)}" x2="${pH.x.toFixed(1)}" y2="${pH.y.toFixed(1)}" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="2,2"/>
                                <path d="${rightAngleD}" fill="none" stroke="#0f766e" stroke-width="1.3"/>
                                <circle cx="${pOPrime.x.toFixed(1)}" cy="${pOPrime.y.toFixed(1)}" r="3.2" fill="#059669"/>
                                <circle cx="${midM.x.toFixed(1)}" cy="${midM.y.toFixed(1)}" r="3.0" fill="#dc2626"/>
                                <circle cx="${pH.x.toFixed(1)}" cy="${pH.y.toFixed(1)}" r="3.2" fill="#059669"/>
                                <text x="${(pOPrime.x + 12).toFixed(1)}" y="${(pOPrime.y - 5).toFixed(1)}" font-size="11" font-weight="bold" fill="#059669">O'</text>
                                <text x="${(midM.x - 11).toFixed(1)}" y="${(midM.y - 5).toFixed(1)}" font-size="10.5" font-weight="bold" fill="#dc2626">M</text>
                                <text x="${pH.x.toFixed(1)}" y="${(pH.y + 14).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" fill="#059669">H</text>
                            ` : ""}
                            <line x1="${pA.x.toFixed(1)}" y1="${pA.y.toFixed(1)}" x2="${pB.x.toFixed(1)}" y2="${pB.y.toFixed(1)}" stroke="#dc2626" stroke-width="2.1"/>
                            <circle cx="${pO.x.toFixed(1)}" cy="${pO.y.toFixed(1)}" r="3.1" fill="#2563eb"/>
                            <circle cx="${pA.x.toFixed(1)}" cy="${pA.y.toFixed(1)}" r="3.0" fill="#0f172a"/>
                            <circle cx="${pB.x.toFixed(1)}" cy="${pB.y.toFixed(1)}" r="3.0" fill="#0f172a"/>
                            <text x="${pO.x.toFixed(1)}" y="${(pO.y + 14).toFixed(1)}" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#2563eb">O</text>
                            <text x="${(pA.x - 12).toFixed(1)}" y="${(pA.y - 4).toFixed(1)}" font-size="11.5" font-weight="bold">A</text>
                            <text x="${(pB.x + 12).toFixed(1)}" y="${(pB.y - 4).toFixed(1)}" font-size="11.5" font-weight="bold">B</text>
                        </svg>
                        ${mode === "explanation" ? `<div style="font-size: 10.5px; color: #475569;">${noteText}</div>` : ""}
                    </div>
                `;

                if (pattern === 0) {
                    const cases = [
                        { r: 8, oh: 6, dText: "10" },
                        { r: 5, oh: 12, dText: "13" },
                        { r: 13, oh: 12, dText: "√313" }
                    ];
                    const { r: rad, oh, dText } = cases[randInt(0, cases.length - 1)];
                    const dSq = rad * rad + oh * oh;

                    return {
                        problem: `
                            <div>
                                半径 <strong>${rad}</strong> の半円 O の弦 AB で弧 AB を折り返したところ、折り返した後の弧が直径と点 <strong>H</strong> で接し、<strong>OH ＝ ${oh}</strong> であった。<br>
                                合同な円 O' の中心間距離 <strong>OO'</strong> と、O' から AB へ下ろした垂線の長さ <strong>O'M</strong>（M は OO' と AB の交点）を求めなさい。
                            </div>
                            ${makeSvg("problem", "")}
                        `,
                        answer: `<strong>OO' ＝ ${dText}、O'M ＝ ${frac(dText, "2")}</strong>`,
                        explanation: `
                            <strong>① 合同な円 O' の中心位置を確認する</strong><br>
                            折り返し弧が直径と点 H で接するので O'H ⊥ OH かつ O'H ＝ <strong>${rad}</strong>。よって OO'² ＝ OH² ＋ O'H² ＝ ${oh}² ＋ ${rad}² ＝ ${dSq} より <strong>OO' ＝ ${dText}</strong>。<br><br>
                            <strong>② 垂線 O'M を求める</strong><br>
                            OO' は折り目 AB の垂直二等分線で中点 M と交わるので、<strong>O'M ＝ ${frac(dText, "2")}</strong>。
                            ${makeSvg("explanation", "※ M は OO' と AB の交点（中点）、H は直径上の接点")}
                        `,
                        selfCheck: ["折り返し弧が直径と H で接することから O'H ＝ r とおけたか？", "中点 M を図に書き込み、O'M が OO' の半分になることを使ったか？"]
                    };
                }

                if (pattern === 1) {
                    const cases = [
                        { r: 5, d: 6, halfChord: 4, chord: 8 },
                        { r: 13, d: 10, halfChord: 12, chord: 24 },
                        { r: 10, d: 12, halfChord: 8, chord: 16 }
                    ];
                    const { r: rad, d, halfChord, chord } = cases[randInt(0, cases.length - 1)];
                    const om = d / 2;

                    return {
                        problem: `
                            <div>
                                半径 <strong>${rad}</strong> の半円 O の弦 AB で弧 AB を折り返したところ、折り返した後の弧が直径と点 <strong>H</strong> で接し、中心間距離は <strong>OO' ＝ ${d}</strong> となった。<br>
                                弦 <strong>AB</strong> の長さを求めなさい。
                            </div>
                            ${makeSvg("problem", "")}
                        `,
                        answer: `<strong>${chord}</strong>`,
                        explanation: `
                            <strong>① 直角三角形 OMA の辺を確認する</strong><br>
                            OO' ⊥ AB で中点 M と交わるので、OM ＝ ${frac(d, "2")} ＝ <strong>${om}</strong>、OA ＝ <strong>${rad}</strong>。<br><br>
                            <strong>② 三平方の定理で AB を求める</strong><br>
                            AM ＝ √( ${rad}² − ${om}² ) ＝ <strong>${halfChord}</strong> より <strong>AB ＝ ${chord}</strong>。
                            ${makeSvg("explanation", `※ 中点 M で OM ＝ ${om}、AM ＝ ${halfChord} より AB ＝ ${chord}`)}
                        `,
                        selfCheck: ["OM ＝ OO'/2 を正しく計算できたか？", "AM だけでなく 2 倍して AB を答えたか？"]
                    };
                }

                const cases = [
                    { r: 5, oh: 12, dText: "13" },
                    { r: 13, oh: 12, dText: "√313" }
                ];
                const { r: rad, oh, dText } = cases[randInt(0, cases.length - 1)];

                return {
                    problem: `
                        <div>
                            半径 <strong>${rad}</strong> の半円 O の弦 AB で弧 AB を折り返したところ、折り返した後の弧が直径と点 <strong>H</strong> で接し、<strong>OH ＝ ${oh}</strong> であった。<br>
                            O' から AB に下ろした垂線と AB の交点（中点）を <strong>M</strong> とするとき、<strong>OM ＝ O'M</strong> を用いて <strong>OM</strong> の長さを求めなさい。
                        </div>
                        ${makeSvg("problem", "")}
                    `,
                    answer: `<strong>${frac(dText, "2")}</strong>`,
                    explanation: `
                        <strong>① 中心間距離 OO' を求める</strong><br>
                        OO'² ＝ OH² ＋ O'H² ＝ ${oh}² ＋ ${rad}² ＝ ${rad * rad + oh * oh} より <strong>OO' ＝ ${dText}</strong>。<br><br>
                        <strong>② OM ＝ O'M から求める</strong><br>
                        折り目 AB は OO' の垂直二等分線で中点 M と交わるので、<strong>OM ＝ O'M ＝ ${frac(dText, "2")}</strong>。
                        ${makeSvg("explanation", `※ 中点 M を通る垂直二等分線（OO' ＝ ${dText}）`)}
                    `,
                    selfCheck: ["接点 H に対する接点半径 O'H ＝ r を前提に OO' を出せたか？", "垂線の足 M が OO' の中点になることを確認したか？"]
                };
            }
          },
          "共円点": {
            category: "円",
            level: "公立",
            formula: (function () {
              const frac = (num, den) => `
                <span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;">
                  <span style="padding: 0 3px 1px 3px; border-bottom: 1.3px solid currentColor;">${num}</span>
                  <span style="padding: 1px 3px 0 3px;">${den}</span>
                </span>
              `;
              const svgBox = (svg, captionHtml = "") => `
                <div style="margin: 6px 0 12px 0; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a; color-scheme: light;">
                  ${svg}
                  ${captionHtml ? `<div style="margin-top: 2px; font-size: 11px; font-weight: bold; line-height: 1.4;">${captionHtml}</div>` : ""}
                </div>
              `;

              return `
                <div style="line-height: 1.75;">
                    <strong>4点（またはそれ以上）が同一円周上にあること（共円点）を示す判定条件：</strong><br>

                    ・<strong>見込む角が等しい</strong>：直線 AB の同じ側にある P, Q で <strong>∠APB ＝ ∠AQB</strong> ⇒ 4点 A, B, P, Q は共円
                    ${svgBox(`
                        <svg viewBox="0 0 324 188" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                            <circle cx="162" cy="96" r="64" fill="#eff6ff" fill-opacity="0.55" stroke="#2563eb" stroke-width="2.0" stroke-dasharray="5,3"/>
                            <line x1="110.9" y1="134.5" x2="213.1" y2="134.5" stroke="#0f172a" stroke-width="2.0"/>
                            <line x1="110.9" y1="134.5" x2="136.0" y2="37.5" stroke="#dc2626" stroke-width="1.8"/>
                            <line x1="213.1" y1="134.5" x2="136.0" y2="37.5" stroke="#dc2626" stroke-width="1.8"/>
                            <line x1="110.9" y1="134.5" x2="223.8" y2="79.4" stroke="#059669" stroke-width="1.8"/>
                            <line x1="213.1" y1="134.5" x2="223.8" y2="79.4" stroke="#059669" stroke-width="1.8"/>

                            <circle cx="110.9" cy="134.5" r="3.4" fill="#0f172a"/>
                            <circle cx="213.1" cy="134.5" r="3.4" fill="#0f172a"/>
                            <circle cx="136.0" cy="37.5" r="3.4" fill="#dc2626"/>
                            <circle cx="223.8" cy="79.4" r="3.4" fill="#059669"/>

                            <text x="95" y="147" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                            <text x="220" y="147" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                            <text x="128" y="28" font-size="12" font-weight="bold" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">P</text>
                            <text x="231" y="79" font-size="12" font-weight="bold" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">Q</text>

                            <text x="162" y="176" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">∠APB ＝ ∠AQB ⇒ 4点 A, B, P, Q は共円</text>
                        </svg>
                    `)}

                    ・<strong>対角の和</strong>：四角形 ABCD で <strong>∠A ＋ ∠C ＝ 180°</strong> ⇒ 4点 A, B, C, D は共円
                    ${svgBox(`
                        <svg viewBox="0 0 324 188" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                            <circle cx="162" cy="96" r="64" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>
                            <polygon points="113.0,137.1 214.4,132.7 203.1,47.0 113.0,54.9" fill="#fef3c7" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.9"/>

                            <path d="M 113.0 119.1 A 18 18 0 0 1 131.0 136.3" fill="none" stroke="#dc2626" stroke-width="1.8"/>
                            <path d="M 205.5 64.8 A 18 18 0 0 1 185.2 48.6" fill="none" stroke="#dc2626" stroke-width="1.8"/>

                            <circle cx="113.0" cy="137.1" r="3.4" fill="#0f172a"/>
                            <circle cx="214.4" cy="132.7" r="3.4" fill="#0f172a"/>
                            <circle cx="203.1" cy="47.0" r="3.4" fill="#0f172a"/>
                            <circle cx="113.0" cy="54.9" r="3.4" fill="#0f172a"/>

                            <text x="97" y="149" font-size="12" font-weight="bold" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                            <text x="222" y="143" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                            <text x="210" y="40" font-size="12" font-weight="bold" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                            <text x="97" y="48" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>

                            <text x="162" y="176" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">∠A ＋ ∠C ＝ 180° ⇒ 4点 A, B, C, D は共円</text>
                        </svg>
                    `)}

                    ・<strong>反対側の90°</strong>：斜辺 AB を共有する <strong>直角二等辺三角形 ABC（∠C＝90°）</strong> と反対側の <strong>直角三角形 ADB（∠D＝90°）</strong> があるとき ⇒ 4点 A, B, C, D は同一円周上
                    ${svgBox(`
                        <svg viewBox="0 0 324 188" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                            <circle cx="162" cy="92" r="62" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>
                            <polygon points="100,92 224,92 162,30" fill="#fef3c7" fill-opacity="0.30" stroke="#0f172a" stroke-width="1.8"/>
                            <polygon points="100,92 224,92 197.6,142.8" fill="#dcfce7" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.8"/>
                            <line x1="100" y1="92" x2="224" y2="92" stroke="#0f172a" stroke-width="2.0"/>

                            <line x1="127" y1="65" x2="135" y2="57" stroke="#dc2626" stroke-width="1.7"/>
                            <line x1="189" y1="57" x2="197" y2="65" stroke="#dc2626" stroke-width="1.7"/>

                            <polyline points="154.9,37.1 162,44.2 169.1,37.1" fill="none" stroke="#dc2626" stroke-width="1.4"/>
                            <polyline points="188.7,138.2 193.2,129.3 202.1,133.9" fill="none" stroke="#059669" stroke-width="1.4"/>

                            <circle cx="100" cy="92" r="3.4" fill="#0f172a"/>
                            <circle cx="224" cy="92" r="3.4" fill="#0f172a"/>
                            <circle cx="162" cy="30" r="3.4" fill="#dc2626"/>
                            <circle cx="197.6" cy="142.8" r="3.4" fill="#059669"/>

                            <text x="84" y="96" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                            <text x="232" y="96" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                            <text x="157" y="21" font-size="12" font-weight="bold" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                            <text x="204" y="154" font-size="12" font-weight="bold" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>

                            <text x="162" y="176" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">∠C ＝ ∠D ＝ 90° ⇒ 4点 A, B, C, D は共円</text>
                        </svg>
                    `)}

                    ・<strong>3本の線分が等しい</strong>：∠C ＝ 90° の直角三角形 ABC で、AB 上の点 D について <strong>AD ＝ CD ＝ BD</strong> のとき ⇒ 3点 A, B, C は D を中心とする同一円周上
                    ${svgBox(`
                        <svg viewBox="0 0 324 188" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                            <circle cx="162" cy="96" r="64" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>
                            <line x1="98" y1="96" x2="226" y2="96" stroke="#0f172a" stroke-width="2.0"/>
                            <line x1="98" y1="96" x2="204.8" y2="48.4" stroke="#0f172a" stroke-width="1.8"/>
                            <line x1="226" y1="96" x2="204.8" y2="48.4" stroke="#0f172a" stroke-width="1.8"/>
                            <line x1="162" y1="96" x2="204.8" y2="48.4" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,2"/>

                            <line x1="128" y1="91" x2="128" y2="101" stroke="#dc2626" stroke-width="1.7"/>
                            <line x1="132" y1="91" x2="132" y2="101" stroke="#dc2626" stroke-width="1.7"/>
                            <line x1="192" y1="91" x2="192" y2="101" stroke="#dc2626" stroke-width="1.7"/>
                            <line x1="196" y1="91" x2="196" y2="101" stroke="#dc2626" stroke-width="1.7"/>
                            <line x1="178.4" y1="70.4" x2="185.8" y2="77.0" stroke="#dc2626" stroke-width="1.7"/>
                            <line x1="181.0" y1="67.4" x2="188.4" y2="74.0" stroke="#dc2626" stroke-width="1.7"/>

                            <polyline points="195.7,52.5 199.7,61.6 208.8,57.5" fill="none" stroke="#0f172a" stroke-width="1.3"/>

                            <circle cx="98" cy="96" r="3.4" fill="#0f172a"/>
                            <circle cx="226" cy="96" r="3.4" fill="#0f172a"/>
                            <circle cx="204.8" cy="48.4" r="3.4" fill="#0f172a"/>
                            <circle cx="162" cy="96" r="3.6" fill="#dc2626"/>

                            <text x="82" y="100" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                            <text x="234" y="100" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                            <text x="211" y="42" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                            <text x="158" y="114" font-size="12" font-weight="bold" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>

                            <text x="162" y="176" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">AD ＝ CD ＝ BD（∠C＝90°）</text>
                        </svg>
                    `)}

                    ・<strong>方べきの定理の逆</strong>：2直線 AB, CD の交点 P について <strong>PA × PB ＝ PC × PD</strong>（${frac("PA", "PD")} ＝ ${frac("PC", "PB")} の向きに注意）⇒ 4点 A, B, C, D は共円
                    ${svgBox(`
                        <svg viewBox="0 0 324 188" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                            <circle cx="162" cy="96" r="64" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>
                            <line x1="106.6" y1="128.0" x2="220.0" y2="69.0" stroke="#0f172a" stroke-width="1.9"/>
                            <line x1="116.7" y1="50.7" x2="217.4" y2="128.0" stroke="#0f172a" stroke-width="1.9"/>

                            <circle cx="106.6" cy="128.0" r="3.4" fill="#0f172a"/>
                            <circle cx="220.0" cy="69.0" r="3.4" fill="#0f172a"/>
                            <circle cx="116.7" cy="50.7" r="3.4" fill="#0f172a"/>
                            <circle cx="217.4" cy="128.0" r="3.4" fill="#0f172a"/>
                            <circle cx="168.4" cy="95.8" r="3.6" fill="#dc2626"/>

                            <text x="90" y="138" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                            <text x="228" y="68" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                            <text x="103" y="45" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                            <text x="224" y="138" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                            <text x="164" y="114" font-size="12" font-weight="bold" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">P</text>

                            <text x="162" y="178" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#2563eb" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">PA × PB ＝ PC × PD ⇒ 共円</text>
                        </svg>
                    `)}

                    ・<strong>円周角の定理の逆</strong>：<strong>円周角 ＝ 中心角 × ${frac("1", "2")}</strong> が成り立つとき ⇒ 同一円周上にある
                    ${svgBox(`
                        <svg viewBox="0 0 324 172" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                            <circle cx="162" cy="92" r="64" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>
                            <line x1="162" y1="92" x2="112.3" y2="132.3" stroke="#059669" stroke-width="1.8"/>
                            <line x1="162" y1="92" x2="211.7" y2="132.3" stroke="#059669" stroke-width="1.8"/>
                            <line x1="112.3" y1="132.3" x2="120.9" y2="43.0" stroke="#dc2626" stroke-width="1.8"/>
                            <line x1="211.7" y1="132.3" x2="120.9" y2="43.0" stroke="#dc2626" stroke-width="1.8"/>

                            <path d="M 119.2 60.9 A 18 18 0 0 0 133.6 55.7" fill="none" stroke="#dc2626" stroke-width="1.5"/>
                            <text x="122" y="75" font-size="11.5" font-weight="bold" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">x</text>

                            <path d="M 148.0 103.3 A 18 18 0 0 0 176.0 103.3" fill="none" stroke="#059669" stroke-width="1.5"/>
                            <text x="162" y="124" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.6px;">2x</text>

                            <circle cx="112.3" cy="132.3" r="3.4" fill="#0f172a"/>
                            <circle cx="211.7" cy="132.3" r="3.4" fill="#0f172a"/>
                            <circle cx="120.9" cy="43.0" r="3.4" fill="#dc2626"/>
                            <circle cx="162" cy="92" r="3.6" fill="#059669"/>

                            <text x="97" y="144" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                            <text x="220" y="144" font-size="12" font-weight="bold" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                            <text x="108" y="34" font-size="12" font-weight="bold" fill="#dc2626" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">P</text>
                            <text x="171" y="92" font-size="12" font-weight="bold" fill="#059669" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">O</text>
                        </svg>
                    `, `<span style="color: #059669;">∠APB ＝ ${frac("1", "2")} ∠AOB</span>`)}
                </div>
              `;
            })(),
            selfCheck: [
                "【見込む角】2点 P, Q が直線 AB の「同じ側」にあり、∠APB ＝ ∠AQB が成り立つか確認したか？",
                "【対角の和】隣り合う角ではなく、向かい合う角（∠A と ∠C など）を足して 180° を確認したか？",
                "【反対側の90°】斜辺を共有する2つの直角（∠A＝∠C＝90° など）が反対側にあるか確認したか？三平方の定理で直角を見抜けたか？",
                "【3本の線分／中点】AD ＝ CD ＝ BD や、直角三角形の斜辺の中点 M（MB＝MC＝MD＝ME）から中心を特定できたか？",
                "【方べきの逆】交点 P からの積 PA×PB ＝ PC×PD を、同じ直線上どうしで正しく対応させたか？",
                "【円周角の逆】同じ弧に対する円周角と中心角の 1：2 の関係を確認して、中心 O を特定できたか？"
            ],
            _lastPattern: -1,
            generateRandom: function () {
                const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
                const frac = (num, den) => `
                  <span style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; margin: 0 2px; font-size: 0.9em;">
                    <span style="padding: 0 3px 1px 3px; border-bottom: 1.3px solid currentColor;">${num}</span>
                    <span style="padding: 1px 3px 0 3px;">${den}</span>
                  </span>
                `;
                const svgBox = (svg, captionHtml = "") => `
                  <div style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                    ${svg}
                    ${captionHtml ? `<div style="margin-top: 2px; font-size: 11px; font-weight: bold; line-height: 1.4;">${captionHtml}</div>` : ""}
                  </div>
                `;

                const rotDeg = randInt(0, 359);
                const rotRad = (rotDeg * Math.PI) / 180;
                const rotPt = (pt, cx = 162, cy = 98) => {
                    const dx = pt[0] - cx, dy = pt[1] - cy;
                    return [
                        cx + dx * Math.cos(rotRad) - dy * Math.sin(rotRad),
                        cy + dx * Math.sin(rotRad) + dy * Math.cos(rotRad)
                    ];
                };
                const fmt = (pt) => `${pt[0].toFixed(1)},${pt[1].toFixed(1)}`;
                const labelPos = (pt, cx = 162, cy = 98, dist = 14) => {
                    const dx = pt[0] - cx, dy = pt[1] - cy;
                    const len = Math.hypot(dx, dy) || 1;
                    return [pt[0] + (dx / len) * dist, pt[1] + (dy / len) * dist + 4];
                };

                const candidates = [0, 1, 2, 3, 4, 5, 6, 7].filter((p) => p !== this._lastPattern);
                const pattern = candidates[randInt(0, candidates.length - 1)];
                this._lastPattern = pattern;

                // パターン0：見込む角が等しい
                if (pattern === 0) {
                    const abAngle = randInt(30, 65);
                    const subAngle = randInt(22, 55);
                    const ans = subAngle;

                    const cx = 162, cy = 96;
                    const A = rotPt([110.9, 134.5], cx, cy);
                    const B = rotPt([213.1, 134.5], cx, cy);
                    const P = rotPt([136.0, 37.5], cx, cy);
                    const Q = rotPt([223.8, 79.4], cx, cy);

                    const makeSvg = (mode) => {
                        const isExp = mode === "explanation";
                        const lA = labelPos(A, cx, cy, 14);
                        const lB = labelPos(B, cx, cy, 14);
                        const lP = labelPos(P, cx, cy, 14);
                        const lQ = labelPos(Q, cx, cy, 14);
                        return svgBox(`
                            <svg viewBox="0 0 324 196" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                ${isExp ? `<circle cx="${cx}" cy="${cy}" r="64" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>` : ""}
                                <line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="#0f172a" stroke-width="2.0"/>
                                <line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${P[0].toFixed(1)}" y2="${P[1].toFixed(1)}" stroke="${isExp ? "#dc2626" : "#0f172a"}" stroke-width="1.8"/>
                                <line x1="${B[0].toFixed(1)}" y1="${B[1].toFixed(1)}" x2="${P[0].toFixed(1)}" y2="${P[1].toFixed(1)}" stroke="${isExp ? "#dc2626" : "#0f172a"}" stroke-width="1.8"/>
                                <line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${Q[0].toFixed(1)}" y2="${Q[1].toFixed(1)}" stroke="${isExp ? "#059669" : "#0f172a"}" stroke-width="1.8"/>
                                <line x1="${B[0].toFixed(1)}" y1="${B[1].toFixed(1)}" x2="${Q[0].toFixed(1)}" y2="${Q[1].toFixed(1)}" stroke="${isExp ? "#059669" : "#0f172a"}" stroke-width="1.8"/>
                                <line x1="${P[0].toFixed(1)}" y1="${P[1].toFixed(1)}" x2="${Q[0].toFixed(1)}" y2="${Q[1].toFixed(1)}" stroke="${isExp ? "#64748b" : "#0f172a"}" stroke-width="1.3" stroke-dasharray="${isExp ? "3,2" : "none"}"/>
                                <circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${P[0].toFixed(1)}" cy="${P[1].toFixed(1)}" r="3.4" fill="${isExp ? "#dc2626" : "#0f172a"}"/>
                                <circle cx="${Q[0].toFixed(1)}" cy="${Q[1].toFixed(1)}" r="3.4" fill="${isExp ? "#059669" : "#0f172a"}"/>
                                <text x="${lA[0].toFixed(1)}" y="${lA[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                <text x="${lB[0].toFixed(1)}" y="${lB[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                                <text x="${lP[0].toFixed(1)}" y="${lP[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="${isExp ? "#dc2626" : "#0f172a"}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">P</text>
                                <text x="${lQ[0].toFixed(1)}" y="${lQ[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="${isExp ? "#059669" : "#0f172a"}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">Q</text>
                                ${isExp ? `<text x="162" y="186" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#475569">回転 ${rotDeg}° / ∠APB＝∠AQB＝${abAngle}° / ∠BAQ＝${subAngle}°</text>` : ""}
                            </svg>
                        `);
                    };

                    return {
                        pattern: 0,
                        problem: `
                            <div>
                                直線 AB の同じ側に2点 P, Q があり、<strong>∠APB ＝ ∠AQB ＝ ${abAngle}°</strong> である。<br>
                                また、<strong>∠BAQ ＝ ${subAngle}°</strong> のとき、<strong>∠BPQ</strong> の大きさを求めなさい。
                            </div>
                            ${makeSvg("problem")}
                        `,
                        answer: `<strong>${ans}°</strong>`,
                        explanation: `
                            <strong>① 見込む角が等しいことから共円判定</strong><br>
                            直線 AB の同じ側で ∠APB ＝ ∠AQB ＝ ${abAngle}° なので、4点 A, B, P, Q は同一円周上にある。<br><br>
                            <strong>② 円周角の移動</strong><br>
                            同じ弧 BQ に対する円周角より、<strong>∠BPQ ＝ ∠BAQ ＝ ${ans}°</strong>。
                            ${makeSvg("explanation")}
                        `
                    };
                }

                // パターン1：対角の和
                if (pattern === 1) {
                    const angA = randInt(95, 135);
                    const angC = 180 - angA;
                    const angD = randInt(60, 115);
                    const angB = 180 - angD;

                    const cx = 162, cy = 96;
                    const A = rotPt([113.0, 137.1], cx, cy);
                    const B = rotPt([214.4, 132.7], cx, cy);
                    const C = rotPt([203.1, 47.0], cx, cy);
                    const D = rotPt([113.0, 54.9], cx, cy);

                    const makeSvg = (mode) => {
                        const isExp = mode === "explanation";
                        const lA = labelPos(A, cx, cy, 14);
                        const lB = labelPos(B, cx, cy, 14);
                        const lC = labelPos(C, cx, cy, 14);
                        const lD = labelPos(D, cx, cy, 14);
                        return svgBox(`
                            <svg viewBox="0 0 324 196" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                ${isExp ? `<circle cx="${cx}" cy="${cy}" r="64" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>` : ""}
                                <polygon points="${fmt(A)} ${fmt(B)} ${fmt(C)} ${fmt(D)}" fill="${isExp ? "#fef3c7" : "none"}" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.9"/>
                                <circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${D[0].toFixed(1)}" cy="${D[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <text x="${lA[0].toFixed(1)}" y="${lA[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="${isExp ? "#dc2626" : "#0f172a"}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                <text x="${lB[0].toFixed(1)}" y="${lB[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                                <text x="${lC[0].toFixed(1)}" y="${lC[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="${isExp ? "#dc2626" : "#0f172a"}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                                <text x="${lD[0].toFixed(1)}" y="${lD[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                                ${isExp ? `<text x="162" y="186" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#475569">回転 ${rotDeg}° / ∠A＝${angA}° / ∠C＝${angC}° / ∠D＝${angD}°</text>` : ""}
                            </svg>
                        `);
                    };

                    return {
                        pattern: 1,
                        problem: `
                            <div>
                                四角形 ABCD において、<strong>∠BAD ＝ ${angA}°</strong>、<strong>∠BCD ＝ ${angC}°</strong>、<strong>∠ADC ＝ ${angD}°</strong> である。<br>
                                4点 A, B, C, D が同一円周上にあることを用いて、<strong>∠ABC</strong> の大きさを求めなさい。
                            </div>
                            ${makeSvg("problem")}
                        `,
                        answer: `<strong>${angB}°</strong>`,
                        explanation: `
                            <strong>① 対角の和の確認</strong><br>
                            ∠BAD ＋ ∠BCD ＝ ${angA}° ＋ ${angC}° ＝ 180° なので、四角形 ABCD は円に内接する。<br><br>
                            <strong>② 残りの対角を求める</strong><br>
                            ∠ABC ＋ ∠ADC ＝ 180° より、<strong>∠ABC ＝ 180° − ${angD}° ＝ ${angB}°</strong>。
                            ${makeSvg("explanation")}
                        `
                    };
                }

                // パターン2：反対側の90°
                if (pattern === 2) {
                    const angBAD = randInt(25, 68);
                    const ansBDC = 45;
                    const angABD = 90 - angBAD;

                    const cx = 162, cy = 92;
                    const A = rotPt([100, 92], cx, cy);
                    const B = rotPt([224, 92], cx, cy);
                    const C = rotPt([162, 30], cx, cy);
                    const D = rotPt([197.6, 142.8], cx, cy);

                    const makeSvg = (mode) => {
                        const isExp = mode === "explanation";
                        const lA = labelPos(A, cx, cy, 14);
                        const lB = labelPos(B, cx, cy, 14);
                        const lC = labelPos(C, cx, cy, 14);
                        const lD = labelPos(D, cx, cy, 14);
                        return svgBox(`
                            <svg viewBox="0 0 324 196" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                ${isExp ? `<circle cx="${cx}" cy="${cy}" r="62" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>` : ""}
                                <polygon points="${fmt(A)} ${fmt(B)} ${fmt(C)}" fill="${isExp ? "#fef3c7" : "none"}" fill-opacity="0.30" stroke="#0f172a" stroke-width="1.8"/>
                                <polygon points="${fmt(A)} ${fmt(B)} ${fmt(D)}" fill="${isExp ? "#dcfce7" : "none"}" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.8"/>
                                <line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="#0f172a" stroke-width="2.0"/>
                                <line x1="${C[0].toFixed(1)}" y1="${C[1].toFixed(1)}" x2="${D[0].toFixed(1)}" y2="${D[1].toFixed(1)}" stroke="${isExp ? "#2563eb" : "#0f172a"}" stroke-width="1.4" stroke-dasharray="${isExp ? "3,2" : "none"}"/>
                                <circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="3.4" fill="${isExp ? "#dc2626" : "#0f172a"}"/>
                                <circle cx="${D[0].toFixed(1)}" cy="${D[1].toFixed(1)}" r="3.4" fill="${isExp ? "#059669" : "#0f172a"}"/>
                                <text x="${lA[0].toFixed(1)}" y="${lA[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                <text x="${lB[0].toFixed(1)}" y="${lB[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                                <text x="${lC[0].toFixed(1)}" y="${lC[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="${isExp ? "#dc2626" : "#0f172a"}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                                <text x="${lD[0].toFixed(1)}" y="${lD[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="${isExp ? "#059669" : "#0f172a"}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                                ${isExp ? `<text x="162" y="186" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#475569">回転 ${rotDeg}° / ∠C＝∠D＝90° / ∠BAD＝${angBAD}°</text>` : ""}
                            </svg>
                        `);
                    };

                    return {
                        pattern: 2,
                        problem: `
                            <div>
                                斜辺 AB を共有する <strong>直角二等辺三角形 ABC（∠C＝90°, AC＝BC）</strong> と、AB の反対側に <strong>直角三角形 ADB（∠D＝90°）</strong> がある。<br>
                                <strong>∠BAD ＝ ${angBAD}°</strong> のとき、<strong>∠BDC</strong> の大きさと <strong>∠ABD</strong> の大きさをそれぞれ求めなさい。
                            </div>
                            ${makeSvg("problem")}
                        `,
                        answer: `<strong>∠BDC ＝ ${ansBDC}°、∠ABD ＝ ${angABD}°</strong>`,
                        explanation: `
                            <strong>① 反対側の90°から共円判定</strong><br>
                            ∠ACB ＋ ∠ADB ＝ 90° ＋ 90° ＝ 180° なので、4点 A, B, C, D は AB を直径とする同一円周上にある。<br><br>
                            <strong>② 円周角と直角三角形</strong><br>
                            直角二等辺三角形 ABC より ∠BAC ＝ 45°。同じ弧 BC に対する円周角なので、<strong>∠BDC ＝ ∠BAC ＝ ${ansBDC}°</strong>。<br>
                            また △ADB の内角より、<strong>∠ABD ＝ 90° − ${angBAD}° ＝ ${angABD}°</strong>。
                            ${makeSvg("explanation")}
                        `
                    };
                }

                // パターン3：3本の線分が等しい
                if (pattern === 3) {
                    const angB = randInt(35, 75);
                    const ansACD = 90 - angB;

                    const cx = 162, cy = 96;
                    const A = rotPt([98, 96], cx, cy);
                    const B = rotPt([226, 96], cx, cy);
                    const C = rotPt([204.8, 48.4], cx, cy);
                    const D = rotPt([162, 96], cx, cy);

                    const makeSvg = (mode) => {
                        const isExp = mode === "explanation";
                        const lA = labelPos(A, cx, cy, 14);
                        const lB = labelPos(B, cx, cy, 14);
                        const lC = labelPos(C, cx, cy, 14);
                        const lD = [D[0], D[1] + 16];
                        return svgBox(`
                            <svg viewBox="0 0 324 196" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                ${isExp ? `<circle cx="${cx}" cy="${cy}" r="64" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>` : ""}
                                <line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="#0f172a" stroke-width="2.0"/>
                                <line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${C[0].toFixed(1)}" y2="${C[1].toFixed(1)}" stroke="#0f172a" stroke-width="1.8"/>
                                <line x1="${B[0].toFixed(1)}" y1="${B[1].toFixed(1)}" x2="${C[0].toFixed(1)}" y2="${C[1].toFixed(1)}" stroke="#0f172a" stroke-width="1.8"/>
                                <line x1="${D[0].toFixed(1)}" y1="${D[1].toFixed(1)}" x2="${C[0].toFixed(1)}" y2="${C[1].toFixed(1)}" stroke="${isExp ? "#dc2626" : "#0f172a"}" stroke-width="1.8" stroke-dasharray="${isExp ? "4,2" : "none"}"/>
                                <circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${D[0].toFixed(1)}" cy="${D[1].toFixed(1)}" r="3.6" fill="${isExp ? "#dc2626" : "#0f172a"}"/>
                                <text x="${lA[0].toFixed(1)}" y="${lA[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                <text x="${lB[0].toFixed(1)}" y="${lB[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                                <text x="${lC[0].toFixed(1)}" y="${lC[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                                <text x="${lD[0].toFixed(1)}" y="${lD[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="${isExp ? "#dc2626" : "#0f172a"}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                                ${isExp ? `<text x="162" y="186" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#475569">回転 ${rotDeg}° / AD＝CD＝BD / ∠B＝${angB}°</text>` : ""}
                            </svg>
                        `);
                    };

                    return {
                        pattern: 3,
                        problem: `
                            <div>
                                ∠C ＝ 90° の直角三角形 ABC の斜辺 AB 上に点 D があり、<strong>AD ＝ CD ＝ BD</strong> である。<br>
                                <strong>∠ABC ＝ ${angB}°</strong> のとき、<strong>∠ACD</strong> の大きさを求めなさい。
                            </div>
                            ${makeSvg("problem")}
                        `,
                        answer: `<strong>${ansACD}°</strong>`,
                        explanation: `
                            <strong>① 3本の線分が等しいことから中心 D を特定</strong><br>
                            AD ＝ CD ＝ BD より、3点 A, B, C は点 D を中心とする円周上にある（CD は半径）。<br><br>
                            <strong>② 二等辺三角形の利用</strong><br>
                            DB ＝ DC より ∠DCB ＝ ∠ABC ＝ ${angB}°。<br>
                            ∠ACB ＝ 90° なので、<strong>∠ACD ＝ 90° − ${angB}° ＝ ${ansACD}°</strong>。
                            ${makeSvg("explanation")}
                        `
                    };
                }

                // パターン4：方べきの定理の逆
                if (pattern === 4) {
                    const k = randInt(2, 5);
                    const a = randInt(2, 4);
                    const b = randInt(3, 6);
                    const pa = a * k;
                    const pb = b;
                    const pc = a;
                    const pd = b * k;

                    const cx = 162, cy = 96;
                    const A = rotPt([106.6, 128.0], cx, cy);
                    const B = rotPt([220.0, 69.0], cx, cy);
                    const C = rotPt([116.7, 50.7], cx, cy);
                    const D = rotPt([217.4, 128.0], cx, cy);
                    const P = rotPt([168.4, 95.8], cx, cy);

                    const makeSvg = (mode) => {
                        const isExp = mode === "explanation";
                        const lA = labelPos(A, cx, cy, 14);
                        const lB = labelPos(B, cx, cy, 14);
                        const lC = labelPos(C, cx, cy, 14);
                        const lD = labelPos(D, cx, cy, 14);
                        const lP = [P[0], P[1] + 16];
                        return svgBox(`
                            <svg viewBox="0 0 324 196" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                ${isExp ? `<circle cx="${cx}" cy="${cy}" r="64" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>` : ""}
                                <line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="#0f172a" stroke-width="1.9"/>
                                <line x1="${C[0].toFixed(1)}" y1="${C[1].toFixed(1)}" x2="${D[0].toFixed(1)}" y2="${D[1].toFixed(1)}" stroke="#0f172a" stroke-width="1.9"/>
                                <circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${D[0].toFixed(1)}" cy="${D[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${P[0].toFixed(1)}" cy="${P[1].toFixed(1)}" r="3.6" fill="${isExp ? "#dc2626" : "#0f172a"}"/>
                                <text x="${lA[0].toFixed(1)}" y="${lA[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                <text x="${lB[0].toFixed(1)}" y="${lB[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                                <text x="${lC[0].toFixed(1)}" y="${lC[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                                <text x="${lD[0].toFixed(1)}" y="${lD[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                                <text x="${lP[0].toFixed(1)}" y="${lP[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="${isExp ? "#dc2626" : "#0f172a"}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">P</text>
                                ${isExp ? `<text x="162" y="186" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#475569">回転 ${rotDeg}° / PA＝${pa}, PB＝${pb}, PC＝${pc}, PD＝${pd}</text>` : ""}
                            </svg>
                        `);
                    };

                    return {
                        pattern: 4,
                        problem: `
                            <div>
                                2直線 AB と CD が点 P で交わり、<strong>PA ＝ ${pa}</strong>、<strong>PB ＝ ${pb}</strong>、<strong>PC ＝ ${pc}</strong>、<strong>PD ＝ ${pd}</strong> である。<br>
                                4点 A, B, C, D が同一円周上にあることを確かめ、<strong>PA × PB</strong> の値を求めなさい。
                            </div>
                            ${makeSvg("problem")}
                        `,
                        answer: `<strong>${pa * pb}</strong>`,
                        explanation: `
                            <strong>① 方べきの定理の逆の確認</strong><br>
                            PA × PB ＝ ${pa} × ${pb} ＝ <strong>${pa * pb}</strong>、PC × PD ＝ ${pc} × ${pd} ＝ <strong>${pc * pd}</strong> より、PA × PB ＝ PC × PD が成り立つ。<br><br>
                            <strong>② 結論</strong><br>
                            4点 A, B, C, D は同一円周上にあり、求める値は <strong>${pa * pb}</strong>。
                            ${makeSvg("explanation")}
                        `
                    };
                }

                // パターン5：円周角の定理の逆
                if (pattern === 5) {
                    const x = randInt(35, 70);
                    const twoX = 2 * x;

                    const cx = 162, cy = 92;
                    const A = rotPt([112.3, 132.3], cx, cy);
                    const B = rotPt([211.7, 132.3], cx, cy);
                    const P = rotPt([120.9, 43.0], cx, cy);
                    const O = rotPt([162, 92], cx, cy);

                    const makeSvg = (mode) => {
                        const isExp = mode === "explanation";
                        const lA = labelPos(A, cx, cy, 14);
                        const lB = labelPos(B, cx, cy, 14);
                        const lP = labelPos(P, cx, cy, 14);
                        const lO = [O[0] + 12, O[1] + 4];
                        return svgBox(`
                            <svg viewBox="0 0 324 188" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                ${isExp ? `<circle cx="${cx}" cy="${cy}" r="64" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>` : ""}
                                <line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="#0f172a" stroke-width="1.9"/>
                                <line x1="${O[0].toFixed(1)}" y1="${O[1].toFixed(1)}" x2="${A[0].toFixed(1)}" y2="${A[1].toFixed(1)}" stroke="${isExp ? "#059669" : "#0f172a"}" stroke-width="1.8"/>
                                <line x1="${O[0].toFixed(1)}" y1="${O[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="${isExp ? "#059669" : "#0f172a"}" stroke-width="1.8"/>
                                <line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${P[0].toFixed(1)}" y2="${P[1].toFixed(1)}" stroke="${isExp ? "#dc2626" : "#0f172a"}" stroke-width="1.8"/>
                                <line x1="${B[0].toFixed(1)}" y1="${B[1].toFixed(1)}" x2="${P[0].toFixed(1)}" y2="${P[1].toFixed(1)}" stroke="${isExp ? "#dc2626" : "#0f172a"}" stroke-width="1.8"/>
                                <circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                                <circle cx="${P[0].toFixed(1)}" cy="${P[1].toFixed(1)}" r="3.4" fill="${isExp ? "#dc2626" : "#0f172a"}"/>
                                <circle cx="${O[0].toFixed(1)}" cy="${O[1].toFixed(1)}" r="3.6" fill="${isExp ? "#059669" : "#0f172a"}"/>
                                <text x="${lA[0].toFixed(1)}" y="${lA[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                <text x="${lB[0].toFixed(1)}" y="${lB[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                                <text x="${lP[0].toFixed(1)}" y="${lP[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="${isExp ? "#dc2626" : "#0f172a"}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">P</text>
                                <text x="${lO[0].toFixed(1)}" y="${lO[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="${isExp ? "#059669" : "#0f172a"}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">O</text>
                                ${isExp ? `<text x="162" y="178" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#059669">回転 ${rotDeg}° / ∠APB＝${x}° ＝ ${frac("1", "2")} ∠AOB（${twoX}°）</text>` : ""}
                            </svg>
                        `);
                    };

                    return {
                        pattern: 5,
                        problem: `
                            <div>
                                OA ＝ OB となる点 O があり、<strong>∠AOB ＝ ${twoX}°</strong>、直線 AB に対して O と同じ側にある点 P で <strong>∠APB ＝ ${x}°</strong> である。<br>
                                点 P はどの点を中心とする円周上にあるか。また、<strong>∠AOB − ∠APB</strong> の値を求めなさい。
                            </div>
                            ${makeSvg("problem")}
                        `,
                        answer: `<strong>点 O を中心とし、2点 A, B を通る円周上 ／ ${x}°</strong>`,
                        explanation: `
                            <strong>① 円周角の定理の逆</strong><br>
                            ∠APB ＝ ${x}° ＝ ${frac("1", "2")} × ${twoX}° ＝ ${frac("1", "2")} ∠AOB が成り立つため、3点 A, B, P は <strong>点 O を中心とする同一円周上</strong>にある。<br><br>
                            <strong>② 差の計算</strong><br>
                            ∠AOB − ∠APB ＝ ${twoX}° − ${x}° ＝ <strong>${x}°</strong>。
                            ${makeSvg("explanation")}
                        `
                    };
                }

                // パターン6：垂線 BD, CE と BC の中点 M（∠A のランダム化・1°単位回転・D∈AC, E∈AB）
                if (pattern === 6) {
                    const angA = randInt(50, 70);
                    const ansEMD = 4 * angA - 180;

                    const cx = 162, cy = 104;
                    const A = rotPt([162, 26], cx, cy);
                    const B = rotPt([98, 134], cx, cy);
                    const C = rotPt([226, 134], cx, cy);

                    const proj = (P, Q, R) => {
                        const vx = R[0] - Q[0], vy = R[1] - Q[1];
                        const wx = P[0] - Q[0], wy = P[1] - Q[1];
                        const t = (vx * wx + vy * wy) / (vx * vx + vy * vy);
                        return [Q[0] + t * vx, Q[1] + t * vy];
                    };
                    const perpMark = (foot, fromPt, toPt, size = 7.5) => {
                        const u1x = fromPt[0] - foot[0], u1y = fromPt[1] - foot[1];
                        const l1 = Math.hypot(u1x, u1y) || 1;
                        const u2x = toPt[0] - foot[0], u2y = toPt[1] - foot[1];
                        const l2 = Math.hypot(u2x, u2y) || 1;
                        const p1 = [foot[0] + (u1x / l1) * size, foot[1] + (u1y / l1) * size];
                        const p3 = [foot[0] + (u2x / l2) * size, foot[1] + (u2y / l2) * size];
                        const p2 = [p1[0] + (u2x / l2) * size, p1[1] + (u2y / l2) * size];
                        return `${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${p3[0].toFixed(1)},${p3[1].toFixed(1)}`;
                    };
                    const intersect = (p1, p2, p3, p4) => {
                        const x1 = p1[0], y1 = p1[1], x2 = p2[0], y2 = p2[1];
                        const x3 = p3[0], y3 = p3[1], x4 = p4[0], y4 = p4[1];
                        const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4) || 1;
                        const px = ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / den;
                        const py = ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / den;
                        return [px, py];
                    };

                    const D = proj(B, A, C);
                    const E = proj(C, A, B);
                    const F = intersect(B, D, C, E);
                    const M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
                    const rBC = Math.hypot(C[0] - B[0], C[1] - B[1]) / 2;

                    const makeSvg = (mode) => {
                        const isExp = mode === "explanation";
                        const lA = labelPos(A, cx, cy, 14);
                        const lB = labelPos(B, cx, cy, 15);
                        const lC = labelPos(C, cx, cy, 15);
                        const lD = labelPos(D, cx, cy, 14);
                        const lE = labelPos(E, cx, cy, 14);
                        const lF = [F[0] + 7, F[1] - 3];
                        const lM = [M[0] - 4, M[1] + 15];
                        return svgBox(`
                            <svg viewBox="0 0 324 216" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                                ${isExp ? `<circle cx="${M[0].toFixed(1)}" cy="${M[1].toFixed(1)}" r="${rBC.toFixed(1)}" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>` : ""}
                                <polygon points="${fmt(A)} ${fmt(B)} ${fmt(C)}" fill="none" stroke="#0f172a" stroke-width="1.9"/>
                                <line x1="${B[0].toFixed(1)}" y1="${B[1].toFixed(1)}" x2="${D[0].toFixed(1)}" y2="${D[1].toFixed(1)}" stroke="${isExp ? "#dc2626" : "#0f172a"}" stroke-width="1.6"/>
                                <line x1="${C[0].toFixed(1)}" y1="${C[1].toFixed(1)}" x2="${E[0].toFixed(1)}" y2="${E[1].toFixed(1)}" stroke="${isExp ? "#059669" : "#0f172a"}" stroke-width="1.6"/>
                                ${isExp ? `
                                    <line x1="${M[0].toFixed(1)}" y1="${M[1].toFixed(1)}" x2="${D[0].toFixed(1)}" y2="${D[1].toFixed(1)}" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3,2"/>
                                    <line x1="${M[0].toFixed(1)}" y1="${M[1].toFixed(1)}" x2="${E[0].toFixed(1)}" y2="${E[1].toFixed(1)}" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3,2"/>
                                    <polyline points="${perpMark(D, B, C)}" fill="none" stroke="#0f172a" stroke-width="1.2"/>
                                    <polyline points="${perpMark(E, C, B)}" fill="none" stroke="#0f172a" stroke-width="1.2"/>
                                    <text x="162" y="206" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#2563eb">回転 ${rotDeg}° / ∠A＝${angA}° ⇒ ∠EMD＝${ansEMD}°</text>
                                ` : ""}
                                <circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="3.2" fill="#0f172a"/>
                                <circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="3.2" fill="#0f172a"/>
                                <circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="3.2" fill="#0f172a"/>
                                <circle cx="${D[0].toFixed(1)}" cy="${D[1].toFixed(1)}" r="3.2" fill="#0f172a"/>
                                <circle cx="${E[0].toFixed(1)}" cy="${E[1].toFixed(1)}" r="3.2" fill="#0f172a"/>
                                <circle cx="${M[0].toFixed(1)}" cy="${M[1].toFixed(1)}" r="3.5" fill="${isExp ? "#2563eb" : "#0f172a"}"/>
                                <circle cx="${F[0].toFixed(1)}" cy="${F[1].toFixed(1)}" r="3.0" fill="${isExp ? "#dc2626" : "#0f172a"}"/>
                                <text x="${lA[0].toFixed(1)}" y="${lA[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                                <text x="${lB[0].toFixed(1)}" y="${lB[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                                <text x="${lC[0].toFixed(1)}" y="${lC[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                                <text x="${lD[0].toFixed(1)}" y="${lD[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                                <text x="${lE[0].toFixed(1)}" y="${lE[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">E</text>
                                <text x="${lF[0].toFixed(1)}" y="${lF[1].toFixed(1)}" font-size="12" font-weight="bold" fill="${isExp ? "#dc2626" : "#0f172a"}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">F</text>
                                <text x="${lM[0].toFixed(1)}" y="${lM[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="${isExp ? "#2563eb" : "#0f172a"}" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">M</text>
                            </svg>
                        `);
                    };

                    return {
                        pattern: 6,
                        problem: `
                            <div>
                                <strong>∠A ＝ ${angA}°</strong> の三角形 ABC がある。点 B, C からそれぞれ AC, AB に垂線 BD, CE を下す（D は AC 上, E は AB 上）。<br>
                                BD, EC の交点を F、BC の中点を M とするとき、<strong>∠EMD</strong> の大きさを求めなさい。
                            </div>
                            ${makeSvg("problem")}
                        `,
                        answer: `<strong>${ansEMD}°</strong>`,
                        explanation: `
                            <strong>① 直角三角形の斜辺の中点＝外心（共円）</strong><br>
                            ∠BEC ＝ ∠BDC ＝ 90° より、4点 B, C, D, E は BC を直径とする円周上にある。中点 M が中心なので <strong>MB ＝ MC ＝ MD ＝ ME</strong>。<br><br>
                            <strong>② 中心角から ∠EMD を求める</strong><br>
                            △ABC で ∠A ＝ ${angA}° より、∠BCE ＝ 90° − ${angA}° ＝ ${90 - angA}°、∠CBD ＝ 90° − ${angA}° ＝ ${90 - angA}°。<br>
                            よって弧 BE, 弧 CD に対する中心角はそれぞれ ∠BME ＝ 2∠BCE ＝ ${180 - 2 * angA}°、∠CMD ＝ 2∠CBD ＝ ${180 - 2 * angA}°。<br>
                            したがって、<strong>∠EMD ＝ 180° − (${180 - 2 * angA}° ＋ ${180 - 2 * angA}°) ＝ ${ansEMD}°</strong>。
                            ${makeSvg("explanation")}
                        `
                    };
                }

                // パターン7：AB＝AD＝√n の直角三角形ABD と直角三角形BCD（∠ACB を求める）
                const n = randInt(3, 10);
                const k = randInt(1, 3);
                const bc = 3 * k;
                const cd = 1 * k;
                const bdSq = 2 * n;
                const bcSqPlusCdSq = bc * bc + cd * cd;

                const cx = 162, cy = 98;
                const B = rotPt([98, 98], cx, cy);
                const D = rotPt([226, 98], cx, cy);
                const A = rotPt([162, 34], cx, cy);
                const C = rotPt([202, 158], cx, cy);

                const makeSvg = (mode) => {
                    const isExp = mode === "explanation";
                    const lB = labelPos(B, cx, cy, 14);
                    const lD = labelPos(D, cx, cy, 14);
                    const lA = labelPos(A, cx, cy, 14);
                    const lC = labelPos(C, cx, cy, 14);
                    return svgBox(`
                        <svg viewBox="0 0 324 204" style="width: 100%; max-width: 324px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                            ${isExp ? `<circle cx="${cx}" cy="${cy}" r="64" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>` : ""}
                            <polygon points="${fmt(B)} ${fmt(A)} ${fmt(D)} ${fmt(C)}" fill="none" stroke="#0f172a" stroke-width="1.9"/>
                            <line x1="${B[0].toFixed(1)}" y1="${B[1].toFixed(1)}" x2="${D[0].toFixed(1)}" y2="${D[1].toFixed(1)}" stroke="#0f172a" stroke-width="2.0"/>
                            ${isExp ? `
                                <line x1="${B[0].toFixed(1)}" y1="${B[1].toFixed(1)}" x2="${C[0].toFixed(1)}" y2="${C[1].toFixed(1)}" stroke="#dc2626" stroke-width="1.7"/>
                                <line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${C[0].toFixed(1)}" y2="${C[1].toFixed(1)}" stroke="#059669" stroke-width="1.6" stroke-dasharray="3,2"/>
                                <text x="162" y="194" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#2563eb">回転 ${rotDeg}° / BD²＝${bdSq}（∠A＝∠C＝90°）⇒ 共円</text>
                            ` : ""}
                            <circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                            <circle cx="${D[0].toFixed(1)}" cy="${D[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                            <circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                            <circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="3.4" fill="#0f172a"/>
                            <text x="${lB[0].toFixed(1)}" y="${lB[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">B</text>
                            <text x="${lD[0].toFixed(1)}" y="${lD[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">D</text>
                            <text x="${lA[0].toFixed(1)}" y="${lA[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">A</text>
                            <text x="${lC[0].toFixed(1)}" y="${lC[1].toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a" style="paint-order: stroke; stroke: #ffffff; stroke-width: 2.8px;">C</text>
                        </svg>
                    `);
                };

                return {
                    pattern: 7,
                    problem: `
                        <div>
                            <strong>AB ＝ AD ＝ √${n}</strong> の直角三角形 ABD と、<strong>BC ＝ ${bc}</strong>、<strong>CD ＝ ${cd}</strong> の直角三角形 BCD があるとき、<strong>∠ACB</strong> の大きさを求めなさい。
                        </div>
                        ${makeSvg("problem")}
                    `,
                    answer: `<strong>45°</strong>`,
                    explanation: `
                        <strong>① 三平方の定理と共円判定</strong><br>
                        直角三角形 ABD より BD² ＝ (√${n})² ＋ (√${n})² ＝ ${bdSq}。<br>
                        直角三角形 BCD で BC² ＋ CD² ＝ ${bc}² ＋ ${cd}² ＝ ${bcSqPlusCdSq} ＝ BD² なので、<strong>∠BCD ＝ 90°</strong>。<br>
                        斜辺 BD を共有する直角三角形 ABD（∠BAD ＝ 90°）と直角三角形 BCD（∠BCD ＝ 90°）が反対側にあるため、4点 A, B, C, D は BD を直径とする同一円周上にある。<br><br>
                        <strong>② 円周角の移動</strong><br>
                        △ABD は AB ＝ AD の直角二等辺三角形なので ∠ADB ＝ 45°。<br>
                        同じ弧 AB に対する円周角より、<strong>∠ACB ＝ ∠ADB ＝ 45°</strong>。
                        ${makeSvg("explanation")}
                    `
                };
            }
          },
          "軌跡": {
            category: "円",
            level: "難関私立",
            formula: (function () {
              const simId = "locus_sim_" + Math.random().toString(36).slice(2, 8);
              const theta = 45;
              const chordHalf = 48;
              const baseY = 215;
              const cx = 160;
              const ax = cx - chordHalf;
              const bx = cx + chordHalf;

              const rad = chordHalf / Math.sin((theta * Math.PI) / 180);
              const distCenter = rad * Math.cos((theta * Math.PI) / 180);

              const o1x = cx, o1y = baseY - distCenter;
              const o2x = cx, o2y = baseY + distCenter;

              const clamp01 = (v) => Math.min(1, Math.max(0, v));

              const getMajorArcRange = (ox, oy, axV, ayV, bxV, byV, wantTop) => {
                const start = Math.atan2(ayV - oy, axV - ox);
                const end = Math.atan2(byV - oy, bxV - ox);
                const twoPi = Math.PI * 2;
                const ccwSpan = (end - start + twoPi) % twoPi;
                const cwSpan = (start - end + twoPi) % twoPi;

                const ccwIsMajor = ccwSpan >= Math.PI;
                const cwIsMajor = cwSpan >= Math.PI;

                const sampleMidY = (dir, span) => {
                  const midAng = start + dir * span * 0.5;
                  return oy + Math.sin(midAng);
                };

                if (ccwIsMajor && cwIsMajor) {
                  const midCcw = sampleMidY(1, ccwSpan);
                  const midCw = sampleMidY(-1, cwSpan);
                  const pickCcw = wantTop ? midCcw < midCw : midCcw > midCw;
                  return pickCcw ? { start, dir: 1, span: ccwSpan } : { start, dir: -1, span: cwSpan };
                }
                if (ccwIsMajor) {
                  return { start, dir: 1, span: ccwSpan };
                }
                return { start, dir: -1, span: cwSpan };
              };

              const evalMajorArcPoint = (ox, oy, rV, axV, ayV, bxV, byV, wantTop, tRaw) => {
                const t = clamp01(tRaw);
                if (t <= 0) return { x: axV, y: ayV };
                if (t >= 1) return { x: bxV, y: byV };
                const range = getMajorArcRange(ox, oy, axV, ayV, bxV, byV, wantTop);
                const ang = range.start + range.dir * range.span * t;
                return { x: ox + rV * Math.cos(ang), y: oy + rV * Math.sin(ang) };
              };

              const buildAngleArc = (px, py, axV, ayV, bxV, byV, rArc = 20) => {
                const a1 = Math.atan2(ayV - py, axV - px);
                const a2 = Math.atan2(byV - py, bxV - px);
                let diff = a2 - a1;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                const sweep = diff >= 0 ? 1 : 0;
                const x1 = px + rArc * Math.cos(a1);
                const y1 = py + rArc * Math.sin(a1);
                const x2 = px + rArc * Math.cos(a2);
                const y2 = py + rArc * Math.sin(a2);
                return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rArc} ${rArc} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
              };

              const updateBothArcBox = (box, isFormulaBox) => {
                if (!box) return;
                const axV = Number(box.dataset.ax);
                const bxV = Number(box.dataset.bx);
                const baseYV = Number(box.dataset.baseY);
                const rV = Number(box.dataset.r);
                const o1xV = Number(box.dataset.o1x);
                const o1yV = Number(box.dataset.o1y);
                const o2xV = Number(box.dataset.o2x);
                const o2yV = Number(box.dataset.o2y);

                const topSlider = box.querySelector('[data-locus-slider="top"]');
                const botSlider = box.querySelector('[data-locus-slider="bottom"]');

                const raw1 = Math.min(100, Math.max(0, Number(topSlider ? topSlider.value : 50)));
                const raw2 = Math.min(100, Math.max(0, Number(botSlider ? botSlider.value : 50)));

                const p1 = evalMajorArcPoint(o1xV, o1yV, rV, axV, baseYV, bxV, baseYV, true, raw1 / 100);
                const p2 = evalMajorArcPoint(o2xV, o2yV, rV, axV, baseYV, bxV, baseYV, false, raw2 / 100);

                const setLine = (sel, x1, y1, x2, y2) => {
                  const el = box.querySelector(sel);
                  if (!el) return;
                  el.setAttribute("x1", x1.toFixed(1));
                  el.setAttribute("y1", y1.toFixed(1));
                  el.setAttribute("x2", x2.toFixed(1));
                  el.setAttribute("y2", y2.toFixed(1));
                };
                const setPt = (sel, x, y) => {
                  const el = box.querySelector(sel);
                  if (!el) return;
                  el.setAttribute("cx", x.toFixed(1));
                  el.setAttribute("cy", y.toFixed(1));
                };
                const setLbl = (sel, x, y) => {
                  const el = box.querySelector(sel);
                  if (!el) return;
                  el.setAttribute("x", x.toFixed(1));
                  el.setAttribute("y", y.toFixed(1));
                };

                setLine('[data-role="ap-top"]', axV, baseYV, p1.x, p1.y);
                setLine('[data-role="bp-top"]', bxV, baseYV, p1.x, p1.y);
                setPt('[data-role="p-top"]', p1.x, p1.y);
                setLbl('[data-role="p-top-lbl"]', p1.x, p1.y - 10);

                setLine('[data-role="ap-bot"]', axV, baseYV, p2.x, p2.y);
                setLine('[data-role="bp-bot"]', bxV, baseYV, p2.x, p2.y);
                setPt('[data-role="p-bot"]', p2.x, p2.y);
                setLbl('[data-role="p-bot-lbl"]', p2.x, p2.y + 18);

                if (isFormulaBox) {
                  const arcTop = box.querySelector('[data-role="arc-top"]');
                  const arcBot = box.querySelector('[data-role="arc-bot"]');
                  if (arcTop) arcTop.setAttribute("d", buildAngleArc(p1.x, p1.y, axV, baseYV, bxV, baseYV));
                  if (arcBot) arcBot.setAttribute("d", buildAngleArc(p2.x, p2.y, axV, baseYV, bxV, baseYV));
                }

                const topValEl = box.querySelector('[data-role="top-val"]');
                const botValEl = box.querySelector('[data-role="bot-val"]');
                if (topValEl) topValEl.textContent = `${Math.round(raw1)}%`;
                if (botValEl) botValEl.textContent = `${Math.round(raw2)}%`;
              };

              window.__locusUpdateSlider = function (el) {
                if (!el || !el.closest) return;
                const simBox = el.closest(".locus-sim-box");
                if (simBox) {
                  updateBothArcBox(simBox, true);
                  return;
                }
                const bothBox = el.closest(".locus-both-exp-box");
                if (bothBox) {
                  updateBothArcBox(bothBox, false);
                  return;
                }
                const expBox = el.closest(".locus-exp-sim-box");
                if (!expBox) return;

                const mode = expBox.dataset.mode;
                const val = Math.min(100, Math.max(0, Number(el.value)));
                const valEl = expBox.querySelector('[data-role="exp-val"]');

                if (mode === "p0") {
                  if (valEl) valEl.textContent = `${Math.round(val)}%`;
                  const ocx = Number(expBox.dataset.ocx);
                  const ocy = Number(expBox.dataset.ocy);
                  const rOuter = Number(expBox.dataset.rOuter);
                  const rax = Number(expBox.dataset.rax);
                  const ray = Number(expBox.dataset.ray);
                  const qAngle = (val / 100) * Math.PI * 2;
                  const qx = ocx + rOuter * Math.cos(qAngle);
                  const qy = ocy - rOuter * Math.sin(qAngle);
                  const px = (rax + qx) / 2;
                  const py = (ray + qy) / 2;

                  const aq = expBox.querySelector('[data-role="aq"]');
                  const qPt = expBox.querySelector('[data-role="q"]');
                  const pPt = expBox.querySelector('[data-role="p"]');
                  const qLbl = expBox.querySelector('[data-role="q-lbl"]');
                  const pLbl = expBox.querySelector('[data-role="p-lbl"]');
                  if (aq) { aq.setAttribute("x2", qx.toFixed(1)); aq.setAttribute("y2", qy.toFixed(1)); }
                  if (qPt) { qPt.setAttribute("cx", qx.toFixed(1)); qPt.setAttribute("cy", qy.toFixed(1)); }
                  if (pPt) { pPt.setAttribute("cx", px.toFixed(1)); pPt.setAttribute("cy", py.toFixed(1)); }
                  if (qLbl) { qLbl.setAttribute("x", (qx + 8).toFixed(1)); qLbl.setAttribute("y", (qy - 4).toFixed(1)); }
                  if (pLbl) { pLbl.setAttribute("x", (px + 8).toFixed(1)); pLbl.setAttribute("y", (py + 12).toFixed(1)); }
                } else if (mode === "p2_q" || mode === "p2_i") {
                  const ox = Number(expBox.dataset.ox);
                  const oy = Number(expBox.dataset.oy);
                  const radO = Number(expBox.dataset.radO);
                  const alphaDeg = Number(expBox.dataset.alphaDeg);
                  const scale = Number(expBox.dataset.scale);
                  const thetaDeg = (val / 100) * alphaDeg;
                  if (valEl) valEl.textContent = `${Math.round(thetaDeg)}°`;

                  const theta = (thetaDeg * Math.PI) / 180;
                  const alphaRad = (alphaDeg * Math.PI) / 180;

                  const px = ox + radO * scale * Math.cos(theta);
                  const py = oy - radO * scale * Math.sin(theta);
                  const hx = px;
                  const hy = oy;
                  const phLen = radO * Math.sin(theta);
                  const qx = ox + phLen * scale * Math.cos(theta);
                  const qy = oy - phLen * scale * Math.sin(theta);
                  const bx = ox + radO * scale * Math.cos(alphaRad);
                  const by = oy - radO * scale * Math.sin(alphaRad);

                  const sideOH = radO * Math.cos(theta);
                  const sidePH = radO * Math.sin(theta);
                  const sideOP = radO;
                  const peri = sideOH + sidePH + sideOP;
                  const ix = peri > 0 ? (sidePH * ox + sideOP * hx + sideOH * px) / peri : ox;
                  const iy = peri > 0 ? (sidePH * oy + sideOP * hy + sideOH * py) / peri : oy;

                  const setLine = (sel, x1, y1, x2, y2) => {
                    const elLine = expBox.querySelector(sel);
                    if (!elLine) return;
                    elLine.setAttribute("x1", x1.toFixed(1));
                    elLine.setAttribute("y1", y1.toFixed(1));
                    elLine.setAttribute("x2", x2.toFixed(1));
                    elLine.setAttribute("y2", y2.toFixed(1));
                  };
                  const setPt = (sel, x, y) => {
                    const elPt = expBox.querySelector(sel);
                    if (!elPt) return;
                    elPt.setAttribute("cx", x.toFixed(1));
                    elPt.setAttribute("cy", y.toFixed(1));
                  };
                  const setLbl = (sel, x, y) => {
                    const elLbl = expBox.querySelector(sel);
                    if (!elLbl) return;
                    elLbl.setAttribute("x", x.toFixed(1));
                    elLbl.setAttribute("y", y.toFixed(1));
                  };

                  setLine('[data-role="op"]', ox, oy, px, py);
                  setLine('[data-role="ph"]', px, py, hx, hy);
                  setPt('[data-role="p"]', px, py);
                  setPt('[data-role="h"]', hx, hy);
                  setLbl('[data-role="p-lbl"]', px + 8, py - 6);
                  setLbl('[data-role="h-lbl"]', hx, hy + 15);

                  if (mode === "p2_q") {
                    setLine('[data-role="bq"]', bx, by, qx, qy);
                    setPt('[data-role="q"]', qx, qy);
                    setLbl('[data-role="q-lbl"]', qx - 12, qy - 6);
                  } else {
                    setLine('[data-role="oi"]', ox, oy, ix, iy);
                    setLine('[data-role="pi"]', px, py, ix, iy);
                    setPt('[data-role="i"]', ix, iy);
                    setLbl('[data-role="i-lbl"]', ix + 8, iy + 4);

                    const inCircle = expBox.querySelector('[data-role="incircle"]');
                    if (inCircle) {
                      const rInScaled = Math.max(0, ((sideOH + sidePH - sideOP) * scale) / 2);
                      inCircle.setAttribute("cx", ix.toFixed(1));
                      inCircle.setAttribute("cy", iy.toFixed(1));
                      inCircle.setAttribute("r", rInScaled.toFixed(1));
                    }
                  }
                }
              };

              window.__locusEvalMajorArcPoint = evalMajorArcPoint;

              const p1Init = evalMajorArcPoint(o1x, o1y, rad, ax, baseY, bx, baseY, true, 0.5);
              const p2Init = evalMajorArcPoint(o2x, o2y, rad, ax, baseY, bx, baseY, false, 0.5);
              const arc1Init = buildAngleArc(p1Init.x, p1Init.y, ax, baseY, bx, baseY);
              const arc2Init = buildAngleArc(p2Init.x, p2Init.y, ax, baseY, bx, baseY);

              const majorArc1Path = `M ${ax} ${baseY} A ${rad.toFixed(1)} ${rad.toFixed(1)} 0 1 0 ${bx} ${baseY}`;
              const majorArc2Path = `M ${ax} ${baseY} A ${rad.toFixed(1)} ${rad.toFixed(1)} 0 1 1 ${bx} ${baseY}`;

              return `
                <div style="line-height: 1.75;">
                  <strong>代表的な「軌跡」の基本形（円・円周角・おうぎ形）：</strong><br>
                  ・<strong>定点からの等距離</strong>：定点 $O$ からの距離が $r$ である点 $P$ の軌跡 ⇒ <strong>$O$ を中心とする半径 $r$ の円</strong><br>
                  ・<strong>一定角で見込む軌跡</strong>：線分 $AB$ を一定の角 $\\theta$ で見込む点 $P$ の軌跡 ⇒ <strong>$\\triangle AOB$（$2\\theta$）の $O$ を中心・$OA$ を半径とする優弧</strong><br>
                  ・<strong>中点・内分点の軌跡</strong>：動点 $Q$ が円周上を動くとき、線分 $AQ$ の中点 $P$ の軌跡 ⇒ <strong>中心・半径が縮小した相似な円</strong>

                  <div class="locus-sim-box" id="${simId}"
                       data-ax="${ax}" data-bx="${bx}" data-base-y="${baseY}"
                       data-r="${rad.toFixed(2)}"
                       data-o1x="${o1x}" data-o1y="${o1y.toFixed(2)}"
                       data-o2x="${o2x}" data-o2y="${o2y.toFixed(2)}"
                       style="margin: 10px 0 6px 0; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                    <div style="font-size: 12px; font-weight: bold; margin-bottom: 6px; text-align: center;">
                      具体例：$\\angle APB = ${theta}^\\circ$（0% = A → 優弧AB → 100% = B）
                    </div>

                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px; font-size: 12px;">
                      <span style="white-space: nowrap; font-weight: bold; color: #dc2626;">上側 $P_1$（A→B）</span>
                      <input type="range" min="0" max="100" value="50" data-locus-slider="top" oninput="window.__locusUpdateSlider(this)" onchange="window.__locusUpdateSlider(this)" style="flex: 1; cursor: pointer;">
                      <span data-role="top-val" style="min-width: 38px; text-align: right; font-variant-numeric: tabular-nums;">50%</span>
                    </div>

                    <svg viewBox="0 0 320 420" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                      <path d="${majorArc1Path}" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-dasharray="5,3"/>
                      <path d="${majorArc2Path}" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-dasharray="5,3"/>

                      <line data-role="ap-top" x1="${ax}" y1="${baseY}" x2="${p1Init.x.toFixed(1)}" y2="${p1Init.y.toFixed(1)}" stroke="#dc2626" stroke-width="1.7"/>
                      <line data-role="bp-top" x1="${bx}" y1="${baseY}" x2="${p1Init.x.toFixed(1)}" y2="${p1Init.y.toFixed(1)}" stroke="#dc2626" stroke-width="1.7"/>
                      <path data-role="arc-top" d="${arc1Init}" fill="none" stroke="#dc2626" stroke-width="1.6"/>

                      <line data-role="ap-bot" x1="${ax}" y1="${baseY}" x2="${p2Init.x.toFixed(1)}" y2="${p2Init.y.toFixed(1)}" stroke="#059669" stroke-width="1.7"/>
                      <line data-role="bp-bot" x1="${bx}" y1="${baseY}" x2="${p2Init.x.toFixed(1)}" y2="${p2Init.y.toFixed(1)}" stroke="#059669" stroke-width="1.7"/>
                      <path data-role="arc-bot" d="${arc2Init}" fill="none" stroke="#059669" stroke-width="1.6"/>

                      <line x1="${ax}" y1="${baseY}" x2="${bx}" y2="${baseY}" stroke="#0f172a" stroke-width="2.2"/>

                      <circle cx="${o1x}" cy="${o1y.toFixed(1)}" r="3.4" fill="#2563eb"/>
                      <circle cx="${o2x}" cy="${o2y.toFixed(1)}" r="3.4" fill="#0284c7"/>
                      <text x="${o1x}" y="${(o1y - 8).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" fill="#2563eb">O₁</text>
                      <text x="${o2x}" y="${(o2y + 16).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" fill="#0284c7">O₂</text>

                      <circle cx="${ax}" cy="${baseY}" r="3.6" fill="#0f172a"/>
                      <circle cx="${bx}" cy="${baseY}" r="3.6" fill="#0f172a"/>
                      <circle data-role="p-top" cx="${p1Init.x.toFixed(1)}" cy="${p1Init.y.toFixed(1)}" r="4.2" fill="#dc2626"/>
                      <circle data-role="p-bot" cx="${p2Init.x.toFixed(1)}" cy="${p2Init.y.toFixed(1)}" r="4.2" fill="#059669"/>

                      <text x="${ax - 12}" y="${baseY + 4}" font-size="12" font-weight="bold" fill="#0f172a">A</text>
                      <text x="${bx + 8}" y="${baseY + 4}" font-size="12" font-weight="bold" fill="#0f172a">B</text>
                      <text data-role="p-top-lbl" x="${p1Init.x.toFixed(1)}" y="${(p1Init.y - 10).toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#dc2626">P₁</text>
                      <text data-role="p-bot-lbl" x="${p2Init.x.toFixed(1)}" y="${(p2Init.y + 18).toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#059669">P₂</text>
                    </svg>

                    <div style="display: flex; align-items: center; gap: 8px; margin-top: 6px; font-size: 12px;">
                      <span style="white-space: nowrap; font-weight: bold; color: #059669;">下側 $P_2$（A→B）</span>
                      <input type="range" min="0" max="100" value="50" data-locus-slider="bottom" oninput="window.__locusUpdateSlider(this)" onchange="window.__locusUpdateSlider(this)" style="flex: 1; cursor: pointer;">
                      <span data-role="bot-val" style="min-width: 38px; text-align: right; font-variant-numeric: tabular-nums;">50%</span>
                    </div>
                  </div>
                  <div style="margin-top: 8px; text-align: center;">
                    <strong style="color: #0f172a; background: #fef3c7; padding: 3px 8px; border-radius: 4px;">いくつか少し位置を変えながら条件に合う図を書いて軌跡を追うことが大事！</strong>
                  </div>
                </div>
              `;
            })(),
            selfCheck: [
              "「除外点（直線 $AB$ 上や重なる点など）」がないか問題文の条件を確認したか？",
              "「円周全体」か「優弧の一部」か、動く範囲（変域・角度）を見落としていないか？",
              "中点・内分点の軌跡で、中心と半径のスケール変換（$1/2$ 倍など）を正しく適用できたか？"
            ],
            _lastPattern: -1,
            _genSeq: 0,
            generateRandom: function () {
              const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
              const clamp01 = (v) => Math.min(1, Math.max(0, v));
              const evalMajorArcPoint = window.__locusEvalMajorArcPoint || function (ox, oy, rV, axV, ayV, bxV, byV, wantTop, tRaw) {
                const t = clamp01(tRaw);
                if (t <= 0) return { x: axV, y: ayV };
                if (t >= 1) return { x: bxV, y: byV };
                const start = Math.atan2(ayV - oy, axV - ox);
                const end = Math.atan2(byV - oy, bxV - ox);
                const twoPi = Math.PI * 2;
                const ccwSpan = (end - start + twoPi) % twoPi;
                const cwSpan = (start - end + twoPi) % twoPi;
                const dir = ccwSpan >= Math.PI ? 1 : -1;
                const span = dir === 1 ? ccwSpan : cwSpan;
                const ang = start + dir * span * t;
                return { x: ox + rV * Math.cos(ang), y: oy + rV * Math.sin(ang) };
              };

              const fracHtml = (num, den) =>
                `<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;vertical-align:middle;font-size:10px;margin:0 1px;">` +
                `<span style="border-bottom:1px solid currentColor;padding:0 2px;">${num}</span>` +
                `<span>${den}</span>` +
                `</span>`;

              const svgBox = (svg, captionHtml = "", sliderHtml = "", attrs = "", extraClass = "locus-exp-sim-box") => `
                <div class="${extraClass}" ${attrs} style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                  ${svg}
                  ${sliderHtml}
                  ${captionHtml ? `<div style="margin-top: 6px; font-size: 11px; font-weight: bold; line-height: 1.5;">${captionHtml}</div>` : ""}
                </div>
              `;

              const candidates = [0, 1, 2].filter((p) => p !== this._lastPattern);
              const pattern = candidates[randInt(0, candidates.length - 1)];
              this._lastPattern = pattern;
              const uid = "locus_g_" + (++this._genSeq) + "_" + Math.random().toString(36).slice(2, 6);

              if (pattern === 0) {
                const r = randInt(4, 12);
                const halfLatex = r % 2 === 0 ? `${r / 2}` : `\\frac{${r}}{2}`;
                const halfCaption = r % 2 === 0 ? `${r / 2}` : fracHtml(r, 2);
                const lenLatex = `${r}\\pi`;
                const rOuter = 38;
                const qDeg = randInt(15, 135);
                const qRad = (qDeg * Math.PI) / 180;
                const center = { x: 112, y: 104 };
                const ptA = { x: 246, y: 104 };
                const ptQ = { x: center.x + rOuter * Math.cos(qRad), y: center.y - rOuter * Math.sin(qRad) };
                const ptP = { x: (ptA.x + ptQ.x) / 2, y: (ptA.y + ptQ.y) / 2 };
                const pCenter = { x: (ptA.x + center.x) / 2, y: (ptA.y + center.y) / 2 };
                const rInner = rOuter / 2;
                const initPct = Math.round((qDeg / 360) * 100);

                const sliderHtml = `
                  <div style="display: flex; align-items: center; gap: 8px; margin-top: 6px; font-size: 11px;">
                    <span style="white-space: nowrap; font-weight: bold;">点Qの移動（円O上）</span>
                    <input type="range" min="0" max="100" value="${initPct}" data-locus-exp-slider="1" oninput="window.__locusUpdateSlider(this)" onchange="window.__locusUpdateSlider(this)" style="flex: 1; cursor: pointer;">
                    <span data-role="exp-val" style="min-width: 34px; text-align: right;">${initPct}%</span>
                  </div>
                `;
                const attrs = `id="${uid}" data-mode="p0" data-ocx="${center.x}" data-ocy="${center.y}" data-r-outer="${rOuter}" data-rax="${ptA.x}" data-ray="${ptA.y}"`;

                const problemSvg = svgBox(`
                  <svg viewBox="0 0 320 205" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                    <circle cx="${center.x}" cy="${center.y}" r="${rOuter}" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                    <circle cx="${center.x}" cy="${center.y}" r="3.2" fill="#0f172a"/>
                    <circle cx="${ptA.x}" cy="${ptA.y}" r="3.4" fill="#0f172a"/>
                    <circle cx="${ptQ.x.toFixed(1)}" cy="${ptQ.y.toFixed(1)}" r="3.4" fill="#0f172a"/>
                    <text x="${center.x - 10}" y="${center.y + 14}" font-size="12" font-weight="bold" fill="#0f172a">O</text>
                    <text x="${ptA.x + 8}" y="${ptA.y + 4}" font-size="12" font-weight="bold" fill="#0f172a">A</text>
                    <text x="${(ptQ.x + 8).toFixed(1)}" y="${(ptQ.y - 4).toFixed(1)}" font-size="12" font-weight="bold" fill="#0f172a">Q</text>
                  </svg>
                `, `r = ${r}`);

                const expMainSvg = svgBox(`
                  <svg viewBox="0 0 320 205" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                    <circle cx="${center.x}" cy="${center.y}" r="${rOuter}" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                    <circle cx="${pCenter.x}" cy="${pCenter.y}" r="${rInner}" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="2.0" stroke-dasharray="5,3"/>
                    <line data-role="aq" x1="${ptA.x}" y1="${ptA.y}" x2="${ptQ.x.toFixed(1)}" y2="${ptQ.y.toFixed(1)}" stroke="#dc2626" stroke-width="1.6"/>
                    <circle cx="${pCenter.x}" cy="${pCenter.y}" r="3.2" fill="#2563eb"/>
                    <circle cx="${center.x}" cy="${center.y}" r="3.2" fill="#0f172a"/>
                    <circle cx="${ptA.x}" cy="${ptA.y}" r="3.4" fill="#0f172a"/>
                    <circle data-role="q" cx="${ptQ.x.toFixed(1)}" cy="${ptQ.y.toFixed(1)}" r="3.4" fill="#0f172a"/>
                    <circle data-role="p" cx="${ptP.x.toFixed(1)}" cy="${ptP.y.toFixed(1)}" r="3.6" fill="#dc2626"/>
                    <text x="${pCenter.x}" y="${pCenter.y - 6}" font-size="11" font-weight="bold" text-anchor="middle" fill="#2563eb">O'</text>
                    <text x="${center.x - 10}" y="${center.y + 14}" font-size="12" font-weight="bold" fill="#0f172a">O</text>
                    <text x="${ptA.x + 8}" y="${ptA.y + 4}" font-size="12" font-weight="bold" fill="#0f172a">A</text>
                    <text data-role="q-lbl" x="${(ptQ.x + 8).toFixed(1)}" y="${(ptQ.y - 4).toFixed(1)}" font-size="12" font-weight="bold" fill="#0f172a">Q</text>
                    <text data-role="p-lbl" x="${(ptP.x + 8).toFixed(1)}" y="${(ptP.y + 12).toFixed(1)}" font-size="12" font-weight="bold" fill="#dc2626">P</text>
                  </svg>
                `, `軌跡の円 O' の半径：${halfCaption}（長さ ${r}π）`, sliderHtml, attrs);

                const simTriSvg = svgBox(`
                  <svg viewBox="0 0 320 185" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                    <polygon points="${ptA.x},${ptA.y} ${center.x},${center.y} ${ptQ.x.toFixed(1)},${ptQ.y.toFixed(1)}" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                    <polygon points="${ptA.x},${ptA.y} ${pCenter.x},${pCenter.y} ${ptP.x.toFixed(1)},${ptP.y.toFixed(1)}" fill="#eff6ff" fill-opacity="0.7" stroke="#2563eb" stroke-width="2.0"/>
                    <circle cx="${pCenter.x}" cy="${pCenter.y}" r="3.2" fill="#2563eb"/>
                    <circle cx="${center.x}" cy="${center.y}" r="3.2" fill="#0f172a"/>
                    <circle cx="${ptA.x}" cy="${ptA.y}" r="3.4" fill="#0f172a"/>
                    <circle cx="${ptQ.x.toFixed(1)}" cy="${ptQ.y.toFixed(1)}" r="3.4" fill="#0f172a"/>
                    <circle cx="${ptP.x.toFixed(1)}" cy="${ptP.y.toFixed(1)}" r="3.6" fill="#dc2626"/>
                    <text x="${pCenter.x}" y="${pCenter.y - 6}" font-size="11" font-weight="bold" text-anchor="middle" fill="#2563eb">O'</text>
                    <text x="${center.x - 10}" y="${center.y + 14}" font-size="12" font-weight="bold" fill="#0f172a">O</text>
                    <text x="${ptA.x + 8}" y="${ptA.y + 4}" font-size="12" font-weight="bold" fill="#0f172a">A</text>
                    <text x="${(ptQ.x + 8).toFixed(1)}" y="${(ptQ.y - 4).toFixed(1)}" font-size="12" font-weight="bold" fill="#0f172a">Q</text>
                    <text x="${(ptP.x + 8).toFixed(1)}" y="${(ptP.y + 12).toFixed(1)}" font-size="12" font-weight="bold" fill="#dc2626">P</text>
                  </svg>
                `, `△AO'P ∽ △AOQ（相似比 1：2）`);

                return {
                  pattern: 0,
                  problem: `
                    <div>
                      中心 $O$、半径 $${r}$ の円周上を点 $Q$ が動く。円外の定点 $A$ と $Q$ を結ぶ線分 $AQ$ の中点を $P$ とするとき、点 $P$ が描く図形の長さを求めなさい。
                    </div>
                    ${problemSvg}
                  `,
                  answer: `<strong>$${lenLatex}$</strong>`,
                  explanation: `
                    <strong>① $O'$ が $AO$ の中点になる理由</strong><br>
                    $Q$ が円 $O$ 上を1周するとき、線分 $AQ$ の中点 $P$ の集合も円をえがき、その中心 $O'$ は $A$ と $O$ の中点になる（$A$ を中心とする $1/2$ 倍の相似変換で円 $O$ が円 $O'$ にうつるため）。<br><br>
                    <strong>② 相似比と軌跡の長さ</strong><br>
                    $AO' : AO = 1 : 2$、$AP : AQ = 1 : 2$、$\\angle O'AP = \\angle OAQ$（共通）より $\\triangle AO'P \\sim \\triangle AOQ$（相似比 $1:2$）。<br>
                    よって $O'P = \\frac{1}{2} OQ = ${halfLatex}$ となり、軌跡の長さは $2\\pi \\times ${halfLatex} = ${lenLatex}$。
                    ${expMainSvg}
                    ${simTriSvg}
                  `
                };
              }

              if (pattern === 1) {
                const presetsB = [
                  { theta: 45, abLen: 10, radius: 8, arcDeg: 270, singleLen: "12\\pi", totalLen: "24\\pi" },
                  { theta: 60, abLen: 8, radius: 6, arcDeg: 240, singleLen: "8\\pi", totalLen: "16\\pi" },
                  { theta: 30, abLen: 12, radius: 6, arcDeg: 300, singleLen: "10\\pi", totalLen: "20\\pi" }
                ];
                const pickB = presetsB[randInt(0, presetsB.length - 1)];
                const thetaB = pickB.theta;
                const chordHalfB = 48;
                const baseYB = 215;
                const cxB = 160;
                const axB = cxB - chordHalfB;
                const bxB = cxB + chordHalfB;
                const radB = chordHalfB / Math.sin((thetaB * Math.PI) / 180);
                const distB = radB * Math.cos((thetaB * Math.PI) / 180);
                const o1xB = cxB, o1yB = baseYB - distB;
                const o2xB = cxB, o2yB = baseYB + distB;

                const p1B = evalMajorArcPoint(o1xB, o1yB, radB, axB, baseYB, bxB, baseYB, true, 0.5);
                const p2B = evalMajorArcPoint(o2xB, o2yB, radB, axB, baseYB, bxB, baseYB, false, 0.5);

                const arc1B = `M ${axB} ${baseYB} A ${radB.toFixed(1)} ${radB.toFixed(1)} 0 1 0 ${bxB} ${baseYB}`;
                const arc2B = `M ${axB} ${baseYB} A ${radB.toFixed(1)} ${radB.toFixed(1)} 0 1 1 ${bxB} ${baseYB}`;

                const problemSvg = svgBox(`
                  <svg viewBox="0 0 320 180" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                    <line x1="${axB}" y1="90" x2="${bxB}" y2="90" stroke="#0f172a" stroke-width="2.4"/>
                    <circle cx="${axB}" cy="90" r="3.8" fill="#0f172a"/>
                    <circle cx="${bxB}" cy="90" r="3.8" fill="#0f172a"/>
                    <text x="${axB - 12}" y="94" font-size="13" font-weight="bold" fill="#0f172a">A</text>
                    <text x="${bxB + 8}" y="94" font-size="13" font-weight="bold" fill="#0f172a">B</text>
                  </svg>
                `, `AB = ${pickB.abLen} / ∠APB = ${thetaB}° / 弧の半径 = ${pickB.radius}`);

                const bothAttrs = `id="${uid}" data-ax="${axB}" data-bx="${bxB}" data-base-y="${baseYB}" data-r="${radB.toFixed(2)}" data-o1x="${o1xB}" data-o1y="${o1yB.toFixed(2)}" data-o2x="${o2xB}" data-o2y="${o2yB.toFixed(2)}"`;
                const bothSliderTop = `
                  <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px; font-size: 11px;">
                    <span style="white-space: nowrap; font-weight: bold; color: #dc2626;">上側 P₁（A→B）</span>
                    <input type="range" min="0" max="100" value="50" data-locus-slider="top" oninput="window.__locusUpdateSlider(this)" onchange="window.__locusUpdateSlider(this)" style="flex: 1; cursor: pointer;">
                    <span data-role="top-val" style="min-width: 34px; text-align: right;">50%</span>
                  </div>
                `;
                const bothSliderBottom = `
                  <div style="display: flex; align-items: center; gap: 8px; margin-top: 6px; font-size: 11px;">
                    <span style="white-space: nowrap; font-weight: bold; color: #059669;">下側 P₂（A→B）</span>
                    <input type="range" min="0" max="100" value="50" data-locus-slider="bottom" oninput="window.__locusUpdateSlider(this)" onchange="window.__locusUpdateSlider(this)" style="flex: 1; cursor: pointer;">
                    <span data-role="bot-val" style="min-width: 34px; text-align: right;">50%</span>
                  </div>
                `;

                const expSvg = `
                  <div class="locus-both-exp-box" ${bothAttrs} style="margin: 10px 0 8px 0; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; color: #0f172a; color-scheme: light;">
                    ${bothSliderTop}
                    <svg viewBox="0 0 320 420" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                      <path d="${arc1B}" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-dasharray="5,3"/>
                      <path d="${arc2B}" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-dasharray="5,3"/>
                      <line data-role="ap-top" x1="${axB}" y1="${baseYB}" x2="${p1B.x.toFixed(1)}" y2="${p1B.y.toFixed(1)}" stroke="#dc2626" stroke-width="1.7"/>
                      <line data-role="bp-top" x1="${bxB}" y1="${baseYB}" x2="${p1B.x.toFixed(1)}" y2="${p1B.y.toFixed(1)}" stroke="#dc2626" stroke-width="1.7"/>
                      <line data-role="ap-bot" x1="${axB}" y1="${baseYB}" x2="${p2B.x.toFixed(1)}" y2="${p2B.y.toFixed(1)}" stroke="#059669" stroke-width="1.7"/>
                      <line data-role="bp-bot" x1="${bxB}" y1="${baseYB}" x2="${p2B.x.toFixed(1)}" y2="${p2B.y.toFixed(1)}" stroke="#059669" stroke-width="1.7"/>
                      <line x1="${axB}" y1="${baseYB}" x2="${bxB}" y2="${baseYB}" stroke="#0f172a" stroke-width="2.2"/>
                      <circle cx="${o1xB}" cy="${o1yB.toFixed(1)}" r="3.4" fill="#2563eb"/>
                      <circle cx="${o2xB}" cy="${o2yB.toFixed(1)}" r="3.4" fill="#0284c7"/>
                      <text x="${o1xB}" y="${(o1yB - 8).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" fill="#2563eb">O₁</text>
                      <text x="${o2xB}" y="${(o2yB + 16).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" fill="#0284c7">O₂</text>
                      <circle cx="${axB}" cy="${baseYB}" r="3.6" fill="#0f172a"/>
                      <circle cx="${bxB}" cy="${baseYB}" r="3.6" fill="#0f172a"/>
                      <circle data-role="p-top" cx="${p1B.x.toFixed(1)}" cy="${p1B.y.toFixed(1)}" r="4.2" fill="#dc2626"/>
                      <circle data-role="p-bot" cx="${p2B.x.toFixed(1)}" cy="${p2B.y.toFixed(1)}" r="4.2" fill="#059669"/>
                      <text x="${axB - 12}" y="${baseYB + 4}" font-size="12" font-weight="bold" fill="#0f172a">A</text>
                      <text x="${bxB + 8}" y="${baseYB + 4}" font-size="12" font-weight="bold" fill="#0f172a">B</text>
                      <text data-role="p-top-lbl" x="${p1B.x.toFixed(1)}" y="${(p1B.y - 10).toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#dc2626">P₁</text>
                      <text data-role="p-bot-lbl" x="${p2B.x.toFixed(1)}" y="${(p2B.y + 18).toFixed(1)}" font-size="12" font-weight="bold" text-anchor="middle" fill="#059669">P₂</text>
                    </svg>
                    ${bothSliderBottom}
                    <div style="margin-top: 6px; font-size: 11px; font-weight: bold;">上側円 O₁・下側円 O₂ の優弧 AB（合計 ${pickB.totalLen.replace("\\", "")}）</div>
                  </div>
                `;

                const centerDegB = 2 * thetaB;
                return {
                  pattern: 1,
                  problem: `
                    <div>
                      線分 $AB = ${pickB.abLen}$ に対して、$\\angle APB = ${thetaB}^\\circ$ となる点 $P$ の動く軌跡は上下2つの優弧 $AB$（各半径 $${pickB.radius}$）となる。この軌跡の長さの合計を求めなさい。
                    </div>
                    ${problemSvg}
                  `,
                  answer: `<strong>$${pickB.totalLen}$</strong>`,
                  explanation: `
                    <strong>① 1つの優弧の中心角と長さ</strong><br>
                    円周角 $${thetaB}^\\circ$ に対する反対側の中心角は $2 \\times ${thetaB}^\\circ = ${centerDegB}^\\circ$ なので、優弧の中心角は $360^\\circ - ${centerDegB}^\\circ = ${pickB.arcDeg}^\\circ$。<br>
                    1つ分の長さは $2\\pi \\times ${pickB.radius} \\times \\dfrac{${pickB.arcDeg}}{360} = ${pickB.singleLen}$。<br><br>
                    <strong>② 上下2つの合計</strong><br>
                    $${pickB.singleLen} \\times 2 = ${pickB.totalLen}$。
                    ${expSvg}
                  `
                };
              }

              // pattern === 2: 半径 R・中心角 90°のおうぎ形 OAB（合同と円周角で中学生が解ける版・解説図を(1)(2)に分割）
              const radO = [2, 4, 6, 8][randInt(0, 3)];
              const alphaDeg = 90;

              const qArcLen = radO === 2 ? "\\pi" : `${radO / 2}\\pi`;
              const qArcText = radO === 2 ? "π" : `${radO / 2}π`;
              const iArcLen = radO === 2 ? "\\frac{\\sqrt{2}}{2}\\pi" : `${radO / 2 === 1 ? "" : radO / 2}\\sqrt{2}\\pi`;
              const iArcText = radO === 2 ? "(√2/2)π" : `${radO / 2}√2π`;

              const oxQ = 78;
              const oyQ = 190;
              const scaleQ = radO === 2 ? 64 : radO === 4 ? 32 : radO === 6 ? 21 : 16;
              const initPct = 55;
              const initThetaDeg = Math.round(alphaDeg * (initPct / 100));
              const initTheta = (initThetaDeg * Math.PI) / 180;

              const axQ = oxQ + radO * scaleQ;
              const ayQ = oyQ;
              const bxQ = oxQ;
              const byQ = oyQ - radO * scaleQ;

              const pxQ = oxQ + radO * scaleQ * Math.cos(initTheta);
              const pyQ = oyQ - radO * scaleQ * Math.sin(initTheta);
              const hxQ = pxQ;
              const hyQ = oyQ;

              const phLen = radO * Math.sin(initTheta);
              const qxQ = oxQ + phLen * scaleQ * Math.cos(initTheta);
              const qyQ = oyQ - phLen * scaleQ * Math.sin(initTheta);

              const sideOH = radO * Math.cos(initTheta);
              const sidePH = radO * Math.sin(initTheta);
              const sideOP = radO;
              const peri = sideOH + sidePH + sideOP;
              const ixQ = peri > 0 ? (sidePH * oxQ + sideOP * hxQ + sideOH * pxQ) / peri : oxQ;
              const iyQ = peri > 0 ? (sidePH * oyQ + sideOP * hyQ + sideOH * pyQ) / peri : oyQ;
              const rInInit = Math.max(0, ((sideOH + sidePH - sideOP) * scaleQ) / 2);

              const arcABPath = `M ${axQ.toFixed(1)} ${ayQ.toFixed(1)} A ${(radO * scaleQ).toFixed(1)} ${(radO * scaleQ).toFixed(1)} 0 0 0 ${bxQ.toFixed(1)} ${byQ.toFixed(1)}`;
              const qLocusR = (radO * scaleQ) / 2;
              const qLocusPath = `M ${oxQ.toFixed(1)} ${oyQ.toFixed(1)} A ${qLocusR.toFixed(1)} ${qLocusR.toFixed(1)} 0 0 0 ${bxQ.toFixed(1)} ${byQ.toFixed(1)}`;

              const chordOA = axQ - oxQ;
              const rCircleI = chordOA / Math.SQRT2;
              const centerIX = (oxQ + axQ) / 2;
              const centerIY = oyQ + chordOA / 2;
              const iArcPath = `M ${oxQ.toFixed(1)} ${oyQ.toFixed(1)} A ${rCircleI.toFixed(1)} ${rCircleI.toFixed(1)} 0 0 1 ${axQ.toFixed(1)} ${ayQ.toFixed(1)}`;

              const problemSvg = svgBox(`
                <svg viewBox="0 0 320 230" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                  <path d="${arcABPath}" fill="none" stroke="#0f172a" stroke-width="2.2"/>
                  <line x1="${oxQ}" y1="${oyQ}" x2="${axQ.toFixed(1)}" y2="${ayQ.toFixed(1)}" stroke="#0f172a" stroke-width="2.0"/>
                  <line x1="${oxQ}" y1="${oyQ}" x2="${bxQ.toFixed(1)}" y2="${byQ.toFixed(1)}" stroke="#0f172a" stroke-width="2.0"/>
                  <line x1="${oxQ}" y1="${oyQ}" x2="${pxQ.toFixed(1)}" y2="${pyQ.toFixed(1)}" stroke="#475569" stroke-width="1.5" stroke-dasharray="4,3"/>
                  <line x1="${pxQ.toFixed(1)}" y1="${pyQ.toFixed(1)}" x2="${hxQ.toFixed(1)}" y2="${hyQ.toFixed(1)}" stroke="#2563eb" stroke-width="1.6"/>
                  <line x1="${bxQ.toFixed(1)}" y1="${byQ.toFixed(1)}" x2="${qxQ.toFixed(1)}" y2="${qyQ.toFixed(1)}" stroke="#dc2626" stroke-width="1.5"/>
                  <circle cx="${oxQ}" cy="${oyQ}" r="3.4" fill="#0f172a"/>
                  <circle cx="${axQ.toFixed(1)}" cy="${ayQ.toFixed(1)}" r="3.4" fill="#0f172a"/>
                  <circle cx="${bxQ.toFixed(1)}" cy="${byQ.toFixed(1)}" r="3.4" fill="#0f172a"/>
                  <circle cx="${pxQ.toFixed(1)}" cy="${pyQ.toFixed(1)}" r="3.6" fill="#0f172a"/>
                  <circle cx="${hxQ.toFixed(1)}" cy="${hyQ.toFixed(1)}" r="3.2" fill="#2563eb"/>
                  <circle cx="${qxQ.toFixed(1)}" cy="${qyQ.toFixed(1)}" r="3.6" fill="#dc2626"/>
                  <circle cx="${ixQ.toFixed(1)}" cy="${iyQ.toFixed(1)}" r="3.6" fill="#059669"/>
                  <text x="${oxQ - 14}" y="${oyQ + 14}" font-size="12" font-weight="bold" fill="#0f172a">O</text>
                  <text x="${axQ + 8}" y="${ayQ + 4}" font-size="12" font-weight="bold" fill="#0f172a">A</text>
                  <text x="${bxQ - 14}" y="${byQ + 2}" font-size="12" font-weight="bold" fill="#0f172a">B</text>
                  <text x="${pxQ + 8}" y="${pyQ - 6}" font-size="12" font-weight="bold" fill="#0f172a">P</text>
                  <text x="${hxQ}" y="${hyQ + 15}" font-size="11" font-weight="bold" text-anchor="middle" fill="#2563eb">H</text>
                  <text x="${qxQ - 12}" y="${qyQ - 6}" font-size="11" font-weight="bold" fill="#dc2626">Q</text>
                  <text x="${ixQ + 8}" y="${iyQ + 4}" font-size="11" font-weight="bold" fill="#059669">I</text>
                </svg>
              `, `半径 ${radO} / 中心角 90°`);

              const sliderQ = `
                <div style="display: flex; align-items: center; gap: 8px; margin-top: 6px; font-size: 11px;">
                  <span style="white-space: nowrap; font-weight: bold;">(1) 点Pの移動（A→B）</span>
                  <input type="range" min="0" max="100" value="${initPct}" data-locus-exp-slider="1" oninput="window.__locusUpdateSlider(this)" onchange="window.__locusUpdateSlider(this)" style="flex: 1; cursor: pointer;">
                  <span data-role="exp-val" style="min-width: 44px; text-align: right;">${initThetaDeg}°</span>
                </div>
              `;
              const attrsQ = `id="${uid}_q" data-mode="p2_q" data-alpha-deg="${alphaDeg}" data-rad-o="${radO}" data-ox="${oxQ}" data-oy="${oyQ}" data-scale="${scaleQ}"`;

              const expSvgQ = svgBox(`
                <svg viewBox="0 0 320 230" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                  <path d="${arcABPath}" fill="none" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="4,3"/>
                  <path d="${qLocusPath}" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5,3"/>
                  <line x1="${oxQ}" y1="${oyQ}" x2="${axQ.toFixed(1)}" y2="${ayQ.toFixed(1)}" stroke="#0f172a" stroke-width="2.0"/>
                  <line x1="${oxQ}" y1="${oyQ}" x2="${bxQ.toFixed(1)}" y2="${byQ.toFixed(1)}" stroke="#0f172a" stroke-width="2.0"/>
                  <line data-role="op" x1="${oxQ}" y1="${oyQ}" x2="${pxQ.toFixed(1)}" y2="${pyQ.toFixed(1)}" stroke="#475569" stroke-width="1.6"/>
                  <line data-role="ph" x1="${pxQ.toFixed(1)}" y1="${pyQ.toFixed(1)}" x2="${hxQ.toFixed(1)}" y2="${hyQ.toFixed(1)}" stroke="#2563eb" stroke-width="1.7"/>
                  <line data-role="bq" x1="${bxQ.toFixed(1)}" y1="${byQ.toFixed(1)}" x2="${qxQ.toFixed(1)}" y2="${qyQ.toFixed(1)}" stroke="#dc2626" stroke-width="1.8"/>
                  <circle cx="${oxQ}" cy="${oyQ}" r="3.4" fill="#0f172a"/>
                  <circle cx="${axQ.toFixed(1)}" cy="${ayQ.toFixed(1)}" r="3.4" fill="#0f172a"/>
                  <circle cx="${bxQ.toFixed(1)}" cy="${byQ.toFixed(1)}" r="3.4" fill="#0f172a"/>
                  <circle data-role="p" cx="${pxQ.toFixed(1)}" cy="${pyQ.toFixed(1)}" r="3.8" fill="#0f172a"/>
                  <circle data-role="h" cx="${hxQ.toFixed(1)}" cy="${hyQ.toFixed(1)}" r="3.4" fill="#2563eb"/>
                  <circle data-role="q" cx="${qxQ.toFixed(1)}" cy="${qyQ.toFixed(1)}" r="4.0" fill="#dc2626"/>
                  <text x="${oxQ - 14}" y="${oyQ + 14}" font-size="12" font-weight="bold" fill="#0f172a">O</text>
                  <text x="${axQ + 8}" y="${ayQ + 4}" font-size="12" font-weight="bold" fill="#0f172a">A</text>
                  <text x="${bxQ - 14}" y="${byQ + 2}" font-size="12" font-weight="bold" fill="#0f172a">B</text>
                  <text data-role="p-lbl" x="${(pxQ + 8).toFixed(1)}" y="${(pyQ - 6).toFixed(1)}" font-size="12" font-weight="bold" fill="#0f172a">P</text>
                  <text data-role="h-lbl" x="${hxQ.toFixed(1)}" y="${(hyQ + 15).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" fill="#2563eb">H</text>
                  <text data-role="q-lbl" x="${(qxQ - 12).toFixed(1)}" y="${(qyQ - 6).toFixed(1)}" font-size="11" font-weight="bold" fill="#dc2626">Q</text>
                </svg>
              `, `(1) Qの軌跡：OBを直径とする半円（∠OQB = 90° / 長さ ${qArcText}）`, sliderQ, attrsQ);

              const sliderI = `
                <div style="display: flex; align-items: center; gap: 8px; margin-top: 6px; font-size: 11px;">
                  <span style="white-space: nowrap; font-weight: bold;">(2) 点Pの移動（A→B）</span>
                  <input type="range" min="0" max="100" value="${initPct}" data-locus-exp-slider="1" oninput="window.__locusUpdateSlider(this)" onchange="window.__locusUpdateSlider(this)" style="flex: 1; cursor: pointer;">
                  <span data-role="exp-val" style="min-width: 44px; text-align: right;">${initThetaDeg}°</span>
                </div>
              `;
              const attrsI = `id="${uid}_i" data-mode="p2_i" data-alpha-deg="${alphaDeg}" data-rad-o="${radO}" data-ox="${oxQ}" data-oy="${oyQ}" data-scale="${scaleQ}"`;

              const expSvgI = svgBox(`
                <svg viewBox="0 0 320 330" style="width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; color-scheme: light; background: #ffffff;">
                  <circle cx="${centerIX.toFixed(1)}" cy="${centerIY.toFixed(1)}" r="${rCircleI.toFixed(1)}" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3"/>
                  <path d="${iArcPath}" fill="none" stroke="#059669" stroke-width="2.6"/>
                  <line x1="${centerIX.toFixed(1)}" y1="${centerIY.toFixed(1)}" x2="${oxQ}" y2="${oyQ}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
                  <line x1="${centerIX.toFixed(1)}" y1="${centerIY.toFixed(1)}" x2="${axQ.toFixed(1)}" y2="${ayQ.toFixed(1)}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
                  <path d="${arcABPath}" fill="none" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="4,3"/>
                  <line x1="${oxQ}" y1="${oyQ}" x2="${axQ.toFixed(1)}" y2="${ayQ.toFixed(1)}" stroke="#0f172a" stroke-width="2.0"/>
                  <line x1="${oxQ}" y1="${oyQ}" x2="${bxQ.toFixed(1)}" y2="${byQ.toFixed(1)}" stroke="#0f172a" stroke-width="2.0"/>
                  <line data-role="op" x1="${oxQ}" y1="${oyQ}" x2="${pxQ.toFixed(1)}" y2="${pyQ.toFixed(1)}" stroke="#475569" stroke-width="1.6"/>
                  <line data-role="ph" x1="${pxQ.toFixed(1)}" y1="${pyQ.toFixed(1)}" x2="${hxQ.toFixed(1)}" y2="${hyQ.toFixed(1)}" stroke="#2563eb" stroke-width="1.7"/>
                  <line data-role="oi" x1="${oxQ}" y1="${oyQ}" x2="${ixQ.toFixed(1)}" y2="${iyQ.toFixed(1)}" stroke="#059669" stroke-width="1.8"/>
                  <line data-role="pi" x1="${pxQ.toFixed(1)}" y1="${pyQ.toFixed(1)}" x2="${ixQ.toFixed(1)}" y2="${iyQ.toFixed(1)}" stroke="#059669" stroke-width="1.8"/>
                  <circle data-role="incircle" cx="${ixQ.toFixed(1)}" cy="${iyQ.toFixed(1)}" r="${rInInit.toFixed(1)}" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2.5"/>
                  <circle cx="${centerIX.toFixed(1)}" cy="${centerIY.toFixed(1)}" r="3.4" fill="#475569"/>
                  <circle cx="${oxQ}" cy="${oyQ}" r="3.4" fill="#0f172a"/>
                  <circle cx="${axQ.toFixed(1)}" cy="${ayQ.toFixed(1)}" r="3.4" fill="#0f172a"/>
                  <circle cx="${bxQ.toFixed(1)}" cy="${byQ.toFixed(1)}" r="3.4" fill="#0f172a"/>
                  <circle data-role="p" cx="${pxQ.toFixed(1)}" cy="${pyQ.toFixed(1)}" r="3.8" fill="#0f172a"/>
                  <circle data-role="h" cx="${hxQ.toFixed(1)}" cy="${hyQ.toFixed(1)}" r="3.4" fill="#2563eb"/>
                  <circle data-role="i" cx="${ixQ.toFixed(1)}" cy="${iyQ.toFixed(1)}" r="4.0" fill="#059669"/>
                  <text x="${centerIX.toFixed(1)}" y="${(centerIY + 16).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" fill="#475569">O'</text>
                  <text x="${oxQ - 14}" y="${oyQ + 14}" font-size="12" font-weight="bold" fill="#0f172a">O</text>
                  <text x="${axQ + 8}" y="${ayQ + 4}" font-size="12" font-weight="bold" fill="#0f172a">A</text>
                  <text x="${bxQ - 14}" y="${byQ + 2}" font-size="12" font-weight="bold" fill="#0f172a">B</text>
                  <text data-role="p-lbl" x="${(pxQ + 8).toFixed(1)}" y="${(pyQ - 6).toFixed(1)}" font-size="12" font-weight="bold" fill="#0f172a">P</text>
                  <text data-role="h-lbl" x="${hxQ.toFixed(1)}" y="${(hyQ + 15).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle" fill="#2563eb">H</text>
                  <text data-role="i-lbl" x="${(ixQ + 8).toFixed(1)}" y="${(iyQ + 4).toFixed(1)}" font-size="11" font-weight="bold" fill="#059669">I</text>
                </svg>
              `, `(2) 内心Iの位置と角：∠OIP = 135°（赤破線：△OPHの内接円 / 長さ ${iArcText}）`, sliderI, attrsI);

              return {
                pattern: 2,
                problem: `
                  <div>
                    半径 $${radO}$、中心角 $90^\\circ$ のおうぎ形 $OAB$ の弧 $AB$ 上を動く点 $P$ がある。点 $P$ から半径 $OA$ 上に垂線を引き、$OA$ との交点を $H$ とする。また、$OP$ 上に $PH = OQ$ となる点 $Q$ をとる。このとき、次の問いに答えよ。<br>
                    (1) $\\angle OQB$ の大きさ、および点 $P$ が弧 $AB$ 上を $A$ から $B$ まで動くとき、点 $Q$ が描く線の長さを求めよ。<br>
                    (2) $\\triangle OPH$ の内心を $I$ とするとき、$\\angle OIA$ の大きさ、および点 $P$ が弧 $AB$ 上を $A$ から $B$ まで動くとき、内心 $I$ の描く線の長さを求めよ。
                  </div>
                  ${problemSvg}
                `,
                answer: `<strong>(1) $\\angle OQB = 90^\\circ$、長さ $${qArcLen}$ ／ (2) $\\angle OIA = 135^\\circ$（一定）、長さ $${iArcLen}$</strong>`,
                explanation: `
                  <strong>(1) 三角形の合同と直径に対する円周角</strong><br>
                  $\\triangle OPH$ と $\\triangle BQO$ で、$OP = OB$（半径）、$PH = OQ$（仮定）。<br>
                  また $\\angle AOB = 90^\\circ$ なので、$\\angle QOB = 90^\\circ - \\angle POH = \\angle OPH$。<br>
                  2組の辺とその間の角がそれぞれ等しいので <strong>$\\triangle OPH \\equiv \\triangle BQO$</strong>。<br>
                  よって <strong>$\\angle OQB = \\angle OHP = 90^\\circ$</strong>（一定）。<br>
                  直径に対する円周角は $90^\\circ$ なので、点 $Q$ は <strong>$OB$ を直径（半径 $${radO / 2}$）とする半円</strong>を描く。<br>
                  長さは $2\\pi \\times ${radO / 2} \\times \\dfrac{1}{2} = ${qArcLen}$。
                  ${expSvgQ}
                  <strong>(2) 内心 $I$ の角と軌跡</strong><br>
                  $\\triangle OPH$ は $\\angle OHP = 90^\\circ$ の直角三角形。内心 $I$ は各角の二等分線の交点なので、$\\triangle OIP$ において $\\angle IOP + \\angle IPO = \\dfrac{\\angle HOP + \\angle HPO}{2} = \\dfrac{90^\\circ}{2} = 45^\\circ$。<br>
                  よって <strong>$\\angle OIP = 180^\\circ - 45^\\circ = 135^\\circ$</strong>（同様に $\\angle OIA = 135^\\circ$）。<br>
                  これより点 $I$ の描く軌跡の長さは $${iArcLen}$。
                  ${expSvgI}
                `
              };
            }
          },

          
    };
})();
