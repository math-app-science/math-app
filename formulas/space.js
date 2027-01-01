// space.js

(function () {
    window.MathProblems = window.MathProblems || {};

    window.MathProblems["立体図形"] = {
          "球の体積と表面積": {
            category: "空間図形",
            level: "公立",
            formula: `
              <div style="line-height: 1.75;">
                <strong>球・半球・四分球の体積と表面積（半径 $r$）：</strong><br>
                ・<strong>球</strong>：体積 $V = \\dfrac{4}{3}r^3$、表面積 $S = 4r^2$<br>
                ・<strong>半球</strong>：体積 $V = \\dfrac{2}{3}r^3$、表面積 $S = 2r^2 + r^2 = 3r^2$<br>
                ・<strong>四分球</strong>：体積 $V = \\dfrac{1}{3}r^3$、表面積 $S = r^2 + r^2 = 2r^2$
                <div style="margin: 10px 0 6px 0; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a; color-scheme: light;">
                  <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px;">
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
                    <svg viewBox="0 0 110 96" style="width: 100%; height: auto; display: block; background: #ffffff;">
                      <defs>
                        <pattern id="quarterDotsFormula" width="4" height="4" patternUnits="userSpaceOnUse">
                          <circle cx="1.5" cy="1.5" r="0.85" fill="#334155"/>
                        </pattern>
                      </defs>
                      <circle cx="52" cy="47" r="29" fill="none" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,2.5"/>
                      <ellipse cx="52" cy="47" rx="29" ry="8.5" fill="none" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,2.5"/>
                      <path d="M 52,18 A 29,29 0 0,1 81,47 L 66,55 A 19,27 0 0,0 52,18 Z" fill="url(#quarterDotsFormula)" stroke="#0f172a" stroke-width="1.3"/>
                      <path d="M 52,18 L 52,47 L 66,55 A 19,27 0 0,0 52,18 Z" fill="#fef3c7" fill-opacity="0.55" stroke="#0f172a" stroke-width="1.3"/>
                      <path d="M 52,47 L 81,47 A 29,8.5 0 0,1 66,55 Z" fill="#dbeafe" fill-opacity="0.65" stroke="#0f172a" stroke-width="1.2"/>
                      <line x1="52" y1="47" x2="66" y2="55" stroke="#0f172a" stroke-width="1.4"/>
                      <line x1="52" y1="47" x2="81" y2="47" stroke="#dc2626" stroke-width="1.5"/>
                      <text x="45" y="51" font-size="9" font-weight="bold" fill="#0f172a">O</text>
                      <text x="55" y="90" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">四分球（r）</text>
                    </svg>
                  </div>
                </div>
              </div>
            `,
            selfCheck: [
              "球・半球・四分球の体積倍率（1, 1/2, 1/4）を正しく掛けているか？",
              "半球の表面積に底面の円（r²）、四分球の表面積に切断面2枚分（r²）を足し忘れていないか？",
              "直径ではなく半径 r を代入しているか？"
            ],
            _lastPattern: -1,
            generateRandom: function () {
              const r = Math.floor(Math.random() * 4) + 2;
              const candidates = [0, 1, 2, 3, 4, 5].filter((p) => p !== this._lastPattern);
              const pattern = candidates[Math.floor(Math.random() * candidates.length)];
              this._lastPattern = pattern;

              const patternMeta = [
                { shape: "sphere",  metric: "volume" },
                { shape: "sphere",  metric: "surface_area" },
                { shape: "hemi",    metric: "volume" },
                { shape: "hemi",    metric: "surface_area" },
                { shape: "quarter", metric: "volume" },
                { shape: "quarter", metric: "surface_area" }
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
              const fracNoPi = (num, den) => {
                if (num === 0) return "0";
                const g = gcd(num, den);
                const n = num / g;
                const d = den / g;
                return d === 1 ? `${n}` : `\\dfrac{${n}}{${d}}`;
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
                // 参考画像風の四分球（球の破線輪郭＋網掛けの1/4領域＋切断面）
                const ox = 114, oy = 68, R = 44;
                const rxEq = 44, ryEq = 13;
                const frontX = ox + 22, frontY = oy + 12;
                const rightX = ox + R, rightY = oy;
                const topX = ox, topY = oy - R;
                return `
                  <svg viewBox="0 0 240 146" style="width:100%;max-width:260px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                    <defs>
                      <pattern id="quarterDotsProb" width="5" height="5" patternUnits="userSpaceOnUse">
                        <circle cx="1.8" cy="1.8" r="1" fill="#334155"/>
                      </pattern>
                    </defs>
                    <circle cx="${ox}" cy="${oy}" r="${R}" fill="none" stroke="#475569" stroke-width="1.4" stroke-dasharray="4,3.5"/>
                    <ellipse cx="${ox}" cy="${oy}" rx="${rxEq}" ry="${ryEq}" fill="none" stroke="#475569" stroke-width="1.3" stroke-dasharray="4,3.5"/>
                    <line x1="${ox}" y1="${oy}" x2="${ox + 26}" y2="${oy - 7}" stroke="#475569" stroke-width="1.3" stroke-dasharray="3.5,3"/>
                    <path d="M ${topX},${topY} A ${R},${R} 0 0,1 ${rightX},${rightY} L ${frontX},${frontY} A 28,40 0 0,0 ${topX},${topY} Z" fill="url(#quarterDotsProb)" stroke="#0f172a" stroke-width="1.5"/>
                    <path d="M ${topX},${topY} L ${ox},${oy} L ${frontX},${frontY} A 28,40 0 0,0 ${topX},${topY} Z" fill="#fef3c7" fill-opacity="0.52" stroke="#0f172a" stroke-width="1.5"/>
                    <path d="M ${ox},${oy} L ${rightX},${rightY} A ${rxEq},${ryEq} 0 0,1 ${frontX},${frontY} Z" fill="#dbeafe" fill-opacity="0.65" stroke="#0f172a" stroke-width="1.4"/>
                    <line x1="${ox}" y1="${oy}" x2="${frontX}" y2="${frontY}" stroke="#0f172a" stroke-width="1.7"/>
                    <line x1="${ox}" y1="${oy}" x2="${rightX}" y2="${rightY}" stroke="#dc2626" stroke-width="2"/>
                    <circle cx="${ox}" cy="${oy}" r="2.5" fill="#0f172a"/>
                    <text x="${ox - 13}" y="${oy + 4}" font-size="11" font-weight="bold" fill="#0f172a">O</text>
                    <text x="${ox + 25}" y="${oy - 6}" font-size="10.5" font-weight="bold" fill="#dc2626">r=${r}</text>
                    <text x="120" y="133" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">四分球（半径 ${r} cm）</text>
                  </svg>
                `;
              };

              const wrapProblem = (text, kind) =>
                `<div>${text}</div><div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">${drawShapeSvg(kind)}</div>`;

              const r2 = r * r;
              const r3 = r2 * r;

              if (pattern === 0) {
                const ans = fracNoPi(4 * r3, 3);
                return {
                  pattern: 0,
                  problem: wrapProblem(`半径が $${r}\\text{ cm}$ の球の体積を求めなさい。`, "sphere"),
                  answer: `<strong>$${ans}\\text{ cm}^3$</strong>`,
                  explanation: `【解説】<br>球の体積は $V = \\dfrac{4}{3}r^3$。<br>$V = \\dfrac{4}{3} \\times ${r}^3 =$ <strong>$${ans}\\text{ cm}^3$</strong> です。`
                };
              }

              if (pattern === 1) {
                const sNum = 4 * r2;
                return {
                  pattern: 1,
                  problem: wrapProblem(`半径が $${r}\\text{ cm}$ の球の表面積を求めなさい。`, "sphere"),
                  answer: `<strong>$${sNum}\\text{ cm}^2$</strong>`,
                  explanation: `【解説】<br>球の表面積は $S = 4r^2$。<br>$S = 4 \\times ${r}^2 =$ <strong>$${sNum}\\text{ cm}^2$</strong> です。`
                };
              }

              if (pattern === 2) {
                const ans = fracNoPi(2 * r3, 3);
                return {
                  pattern: 2,
                  problem: wrapProblem(`半径が $${r}\\text{ cm}$ の半球の体積を求めなさい。`, "hemi"),
                  answer: `<strong>$${ans}\\text{ cm}^3$</strong>`,
                  explanation: `【解説】<br>半球の体積は球の $\\dfrac{1}{2}$ なので $V = \\dfrac{2}{3}r^3$。<br>$V = \\dfrac{2}{3} \\times ${r}^3 =$ <strong>$${ans}\\text{ cm}^3$</strong> です。`
                };
              }

              if (pattern === 3) {
                const curved = 2 * r2;
                const flat = r2;
                const total = curved + flat;
                return {
                  pattern: 3,
                  problem: wrapProblem(`半径が $${r}\\text{ cm}$ の半球の表面積を求めなさい。`, "hemi"),
                  answer: `<strong>$${total}\\text{ cm}^2$</strong>`,
                  explanation: `【解説】<br>曲面部分 $\\dfrac{1}{2}\\times 4r^2 = ${curved}\\text{ cm}^2$ に、底面の円 $r^2 = ${flat}\\text{ cm}^2$ を足します。<br>${curved} + ${flat} =$ <strong>$${total}\\text{ cm}^2$</strong> です。`
                };
              }

              if (pattern === 4) {
                const ans = fracNoPi(r3, 3);
                return {
                  pattern: 4,
                  problem: wrapProblem(`半径が $${r}\\text{ cm}$ の四分球の体積を求めなさい。`, "quarter"),
                  answer: `<strong>$${ans}\\text{ cm}^3$</strong>`,
                  explanation: `【解説】<br>四分球の体積は球の $\\dfrac{1}{4}$ なので $V = \\dfrac{1}{3}r^3$。<br>$V = \\dfrac{1}{3} \\times ${r}^3 =$ <strong>$${ans}\\text{ cm}^3$</strong> です。`
                };
              }

              const curved = r2;
              const flat = r2;
              const total = curved + flat;
              return {
                pattern: 5,
                problem: wrapProblem(`半径が $${r}\\text{ cm}$ の四分球の表面積を求めなさい。`, "quarter"),
                answer: `<strong>$${total}\\text{ cm}^2$</strong>`,
                explanation: `【解説】<br>曲面部分 $\\dfrac{1}{4}\\times 4r^2 = ${curved}\\text{ cm}^2$ に、2つの切断面（合わせて円1個分 $r^2 = ${flat}\\text{ cm}^2$）を足します。<br>${curved} + ${flat} =$ <strong>$${total}\\text{ cm}^2$</strong> です。`
              };
            },
            problem: "半径が $3\\text{ cm}$ の球の体積を求めなさい。",
            answer: "<strong>$36\\text{ cm}^3$</strong>",
            explanation:
              "【解説】<br>1. 公式 $V = \\dfrac{4}{3}r^3$ に代入します。<br>" +
              "2. 計算します。<br>" +
              "　$V = \\dfrac{4}{3} \\times 3^3 = 36\\text{ cm}^3$ です。"
          },
        
    };
})();
