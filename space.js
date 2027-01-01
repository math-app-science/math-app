// space.js

(function () {
    window.MathProblems = window.MathProblems || {};

    window.MathProblems["立体図形"] = {
          "球の体積と表面積": {
            category: "空間図形",
            level: "公立",
            formula: `
              <div style="line-height: 1.75;">
                <strong>球・半球の体積と表面積（半径 $r$）：</strong><br>
                ・<strong>球</strong>：体積 $V = \\dfrac{4}{3}\\pi r^3$、表面積 $S = 4\\pi r^2$<br>
                ・<strong>半球</strong>：体積 $V = \\dfrac{2}{3}\\pi r^3$、表面積 $S = 2\\pi r^2 + \\pi r^2 = 3\\pi r^2$
                <div style="margin: 10px 0 6px 0; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a; color-scheme: light;">
                  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; max-width: 320px; margin: 0 auto;">
                    <svg viewBox="0 0 110 96" style="width: 100%; height: auto; display: block; background: #ffffff;">
                      <circle cx="55" cy="48" r="32" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
                      <ellipse cx="55" cy="48" rx="32" ry="10" fill="none" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/>
                      <line x1="55" y1="48" x2="87" y2="48" stroke="#dc2626" stroke-width="1.6"/>
                      <text x="55" y="90" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">球（r）</text>
                    </svg>
                    <svg viewBox="0 0 110 96" style="width: 100%; height: auto; display: block; background: #ffffff;">
                      <path d="M 23,54 A 32,32 0 0,1 87,54 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
                      <ellipse cx="55" cy="54" rx="32" ry="10" fill="#dbeafe" stroke="#059669" stroke-width="1.6"/>
                      <line x1="55" y1="54" x2="87" y2="54" stroke="#dc2626" stroke-width="1.6"/>
                      <text x="55" y="90" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">半球（r）</text>
                    </svg>
                  </div>
                </div>
              </div>
            `,
            selfCheck: [
              "球・半球・八分球の体積倍率（1, 1/2, 1/8）を正しく掛けているか？",
              "半球の表面積に底面の円（πr²）、八分球の表面積に四分円3枚分の切断面（合わせて円の3/4個分＝(3/4)πr²）を足し忘れていないか？",
              "直径ではなく半径 r を代入しているか？"
            ],
            _lastPattern: -1,
            generateRandom: function () {
              const r = Math.floor(Math.random() * 4) + 2;
              const candidates = [0, 1, 2, 3, 4, 5].filter((p) => p !== this._lastPattern);
              const pattern = candidates[Math.floor(Math.random() * candidates.length)];
              this._lastPattern = pattern;

              const patternMeta = [
                { shape: "sphere", metric: "volume" },
                { shape: "sphere", metric: "surface_area" },
                { shape: "hemi",   metric: "volume" },
                { shape: "hemi",   metric: "surface_area" },
                { shape: "eighth", metric: "volume" },
                { shape: "eighth", metric: "surface_area" }
              ][pattern];

              if (typeof window !== "undefined" && typeof window.gtag === "function") {
                window.gtag("event", "sphere_random_generated", {
                  pattern: pattern,
                  shape: patternMeta.shape,
                  metric: patternMeta.metric,
                  radius: r
                });
              }

              const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
              const fracWithPi = (num, den) => {
                if (num === 0) return "0";
                const g = gcd(num, den);
                const n = num / g;
                const d = den / g;
                const coeff = n === 1 ? "" : `${n}`;
                return d === 1 ? `${coeff}\\pi` : `\\dfrac{${coeff}\\pi}{${d}}`;
              };

              const drawShapeSvg = (kind) => {
                if (kind === "sphere") {
                  return `
                    <svg viewBox="0 0 240 132" style="width:100%;max-width:260px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                      <circle cx="120" cy="66" r="44" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
                      <ellipse cx="120" cy="66" rx="44" ry="14" fill="none" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="4,3"/>
                      <line x1="120" y1="66" x2="164" y2="66" stroke="#dc2626" stroke-width="2"/>
                      <circle cx="120" cy="66" r="2.6" fill="#0f172a"/>
                      <text x="113" y="61" font-size="10.5" font-weight="bold" fill="#0f172a">O</text>
                      <text x="140" y="60" font-size="10.5" font-weight="bold" fill="#dc2626">r=${r}</text>
                    </svg>
                  `;
                }
                if (kind === "hemi") {
                  return `
                    <svg viewBox="0 0 240 136" style="width:100%;max-width:260px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                      <path d="M 76,76 A 44,44 0 0,1 164,76 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
                      <ellipse cx="120" cy="76" rx="44" ry="14" fill="#dbeafe" fill-opacity="0.85" stroke="#059669" stroke-width="1.8"/>
                      <line x1="120" y1="76" x2="164" y2="76" stroke="#dc2626" stroke-width="2"/>
                      <circle cx="120" cy="76" r="2.6" fill="#0f172a"/>
                      <text x="113" y="71" font-size="10.5" font-weight="bold" fill="#0f172a">O</text>
                      <text x="139" y="70" font-size="10.5" font-weight="bold" fill="#dc2626">r=${r}</text>
                      <text x="120" y="120" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">半球（半径 ${r} cm）</text>
                    </svg>
                  `;
                }
                const ox = 114, oy = 68, R = 44;
                const rxEq = 44, ryEq = 13;
                const frontX = ox + 22, frontY = oy + 12;
                const rightX = ox + R, rightY = oy;
                const topX = ox, topY = oy - R;
                return `
                  <svg viewBox="0 0 240 146" style="width:100%;max-width:260px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                    <defs>
                      <pattern id="eighthDotsProb" width="5" height="5" patternUnits="userSpaceOnUse">
                        <circle cx="1.8" cy="1.8" r="1" fill="#334155"/>
                      </pattern>
                    </defs>
                    <circle cx="${ox}" cy="${oy}" r="${R}" fill="none" stroke="#475569" stroke-width="1.4" stroke-dasharray="4,3.5"/>
                    <ellipse cx="${ox}" cy="${oy}" rx="${rxEq}" ry="${ryEq}" fill="none" stroke="#475569" stroke-width="1.3" stroke-dasharray="4,3.5"/>
                    <line x1="${ox}" y1="${oy}" x2="${ox + 26}" y2="${oy - 7}" stroke="#475569" stroke-width="1.3" stroke-dasharray="3.5,3"/>
                    <path d="M ${topX},${topY} A ${R},${R} 0 0,1 ${rightX},${rightY} L ${frontX},${frontY} A 28,40 0 0,0 ${topX},${topY} Z" fill="url(#eighthDotsProb)" stroke="#0f172a" stroke-width="1.5"/>
                    <path d="M ${topX},${topY} L ${ox},${oy} L ${frontX},${frontY} A 28,40 0 0,0 ${topX},${topY} Z" fill="#fef3c7" fill-opacity="0.52" stroke="#0f172a" stroke-width="1.5"/>
                    <path d="M ${ox},${oy} L ${rightX},${rightY} A ${rxEq},${ryEq} 0 0,1 ${frontX},${frontY} Z" fill="#dbeafe" fill-opacity="0.65" stroke="#0f172a" stroke-width="1.4"/>
                    <line x1="${ox}" y1="${oy}" x2="${frontX}" y2="${frontY}" stroke="#0f172a" stroke-width="1.7"/>
                    <line x1="${ox}" y1="${oy}" x2="${rightX}" y2="${rightY}" stroke="#dc2626" stroke-width="2"/>
                    <circle cx="${ox}" cy="${oy}" r="2.5" fill="#0f172a"/>
                    <text x="${ox - 13}" y="${oy + 4}" font-size="11" font-weight="bold" fill="#0f172a">O</text>
                    <text x="${ox + 25}" y="${oy - 6}" font-size="10.5" font-weight="bold" fill="#dc2626">r=${r}</text>
                    <text x="120" y="133" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">八分球（半径 ${r} cm）</text>
                  </svg>
                `;
              };

              const wrapProblem = (text, kind) =>
                `<div>${text}</div><div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">${drawShapeSvg(kind)}</div>`;

              const r2 = r * r;
              const r3 = r2 * r;

              if (pattern === 0) {
                const ans = fracWithPi(4 * r3, 3);
                return {
                  pattern: 0,
                  problem: wrapProblem(`半径が $${r}\\text{ cm}$ の球の体積を求めなさい。`, "sphere"),
                  answer: `<strong>$${ans}\\text{ cm}^3$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 球の体積の公式は $V = \\dfrac{4}{3}\\pi r^3$ です。<br>` +
                    `2. $r = ${r}$ を代入すると $V = \\dfrac{4}{3}\\pi \\times ${r}^3 = \\dfrac{4}{3}\\pi \\times ${r3}$。<br>` +
                    `3. 約分して整理すると <strong>$${ans}\\text{ cm}^3$</strong> です。`
                };
              }

              if (pattern === 1) {
                const sNum = 4 * r2;
                return {
                  pattern: 1,
                  problem: wrapProblem(`半径が $${r}\\text{ cm}$ の球の表面積を求めなさい。`, "sphere"),
                  answer: `<strong>$${sNum}\\pi\\text{ cm}^2$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 球の表面積の公式は $S = 4\\pi r^2$ です。<br>` +
                    `2. $r = ${r}$ を代入すると $S = 4\\pi \\times ${r}^2 = 4\\pi \\times ${r2}$。<br>` +
                    `3. 計算すると <strong>$${sNum}\\pi\\text{ cm}^2$</strong> です。`
                };
              }

              if (pattern === 2) {
                const ans = fracWithPi(2 * r3, 3);
                return {
                  pattern: 2,
                  problem: wrapProblem(`半径が $${r}\\text{ cm}$ の半球の体積を求めなさい。`, "hemi"),
                  answer: `<strong>$${ans}\\text{ cm}^3$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 半球の体積は球の $\\dfrac{1}{2}$ なので、公式は $V = \\dfrac{1}{2} \\times \\dfrac{4}{3}\\pi r^3 = \\dfrac{2}{3}\\pi r^3$ です。<br>` +
                    `2. $r = ${r}$ を代入すると $V = \\dfrac{2}{3}\\pi \\times ${r}^3 = \\dfrac{2}{3}\\pi \\times ${r3}$。<br>` +
                    `3. 約分して整理すると <strong>$${ans}\\text{ cm}^3$</strong> です。`
                };
              }

              if (pattern === 3) {
                const curved = 2 * r2;
                const flat = r2;
                const total = curved + flat;
                return {
                  pattern: 3,
                  problem: wrapProblem(`半径が $${r}\\text{ cm}$ の半球の表面積を求めなさい。`, "hemi"),
                  answer: `<strong>$${total}\\pi\\text{ cm}^2$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 曲面部分は球の $\\dfrac{1}{2}$ なので $\\dfrac{1}{2} \\times 4\\pi r^2 = 2\\pi r^2 = ${curved}\\pi\\text{ cm}^2$。<br>` +
                    `2. 底面は半径 $${r}\\text{ cm}$ の円なので $\\pi r^2 = ${flat}\\pi\\text{ cm}^2$。<br>` +
                    `3. 2つを足すと $${curved}\\pi + ${flat}\\pi =$ <strong>$${total}\\pi\\text{ cm}^2$</strong> です。`
                };
              }

              if (pattern === 4) {
                const ans = fracWithPi(r3, 6);
                return {
                  pattern: 4,
                  problem: wrapProblem(`半径が $${r}\\text{ cm}$ の球を8等分した立体（八分球）の体積を求めなさい。`, "eighth"),
                  answer: `<strong>$${ans}\\text{ cm}^3$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 八分球の体積は球の $\\dfrac{1}{8}$ なので、$V = \\dfrac{1}{8} \\times \\dfrac{4}{3}\\pi r^3 = \\dfrac{1}{6}\\pi r^3$ です。<br>` +
                    `2. $r = ${r}$ を代入すると $V = \\dfrac{1}{6}\\pi \\times ${r}^3 = \\dfrac{1}{6}\\pi \\times ${r3}$。<br>` +
                    `3. 約分して整理すると <strong>$${ans}\\text{ cm}^3$</strong> です。`
                };
              }

              const curvedStr = fracWithPi(r2, 2);
              const flatStr = fracWithPi(3 * r2, 4);
              const ans = fracWithPi(5 * r2, 4);
              return {
                pattern: 5,
                problem: wrapProblem(`半径が $${r}\\text{ cm}$ の球を8等分した立体（八分球）の表面積を求めなさい。`, "eighth"),
                answer: `<strong>$${ans}\\text{ cm}^2$</strong>`,
                explanation:
                  `【解説】<br>` +
                  `1. 曲面部分は球の $\\dfrac{1}{8}$ なので $\\dfrac{1}{8} \\times 4\\pi r^2 = \\dfrac{1}{2}\\pi r^2 = ${curvedStr}\\text{ cm}^2$。<br>` +
                  `2. 切断面は半径 $${r}\\text{ cm}$ の四分円が3枚分（合わせて円の $\\dfrac{3}{4}$ 個分）なので $\\dfrac{3}{4}\\pi r^2 = ${flatStr}\\text{ cm}^2$。<br>` +
                  `3. 曲面と切断面を足すと $${curvedStr} + ${flatStr} =$ <strong>$${ans}\\text{ cm}^2$</strong> です。`
              };
            },
            problem: "半径が $3\\text{ cm}$ の球の体積を求めなさい。",
            answer: "<strong>$36\\pi\\text{ cm}^3$</strong>",
            explanation:
              "【解説】<br>" +
              "1. 球の体積の公式は $V = \\dfrac{4}{3}\\pi r^3$ です。<br>" +
              "2. $r = 3$ を代入すると $V = \\dfrac{4}{3}\\pi \\times 3^3 = \\dfrac{4}{3}\\pi \\times 27$。<br>" +
              "3. 約分して計算すると <strong>$36\\pi\\text{ cm}^3$</strong> です。"
          },
        
    };
})();
