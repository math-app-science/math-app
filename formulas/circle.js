// Circle.js

(function () {
    window.MathProblems = window.MathProblems || {};

    window.MathProblems["円"] = {
        "円周角の定理": {
            category: "円",
            level: "公立",
            formula: `
                <div style="line-height: 1.65;">
                    <strong>円周角の定理：</strong><br>
                    ①1つの弧に対する円周角の大きさは、その弧に対する<strong>中心角の半分</strong>（中心角は円周角の <strong>2 倍</strong>）である。<br>
                    ②同じ弧に対する円周角はすべて等しい。証明の時の使い方は例えば「弧ABに対する円周角は等しいので」<br>
                    ③半円の弧（直径）に対する円周角は <strong>90°</strong> になる。<br>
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

    };
})();
