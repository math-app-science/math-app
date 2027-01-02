// space.js

(function () {
    window.MathProblems = window.MathProblems || {};

    window.MathProblems["立体図形"] = {
          "球の体積と表面積": {
            category: "空間図形",
            level: "基礎",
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
                  "立体の対角線": {
            category: "立体図形",
            level: "基礎",
            formula: `
              <div style="line-height: 1.75;">
                <strong>直方体・立方体の対角線：</strong><br>
                ・<strong>直方体</strong>（縦 $a$、横 $b$、高さ $c$）：$d = \\sqrt{a^2 + b^2 + c^2}$<br>
                ・<strong>立方体</strong>（1辺 $a$）：$d = \\sqrt{3}a$
                <div style="margin: 10px 0 6px 0; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a; color-scheme: light;">
                  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; max-width: 340px; margin: 0 auto;">
                    <svg viewBox="0 0 150 104" style="width: 100%; height: auto; display: block; background: #ffffff;">
                      <polygon points="30,36 96,36 122,20 56,20" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
                      <polygon points="30,36 96,36 96,82 30,82" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.6"/>
                      <polygon points="96,36 122,20 122,66 96,82" fill="#bfdbfe" fill-opacity="0.65" stroke="#2563eb" stroke-width="1.6"/>
                      <polyline points="30,82 56,66 122,66" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2.5"/>
                      <line x1="56" y1="20" x2="56" y2="66" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2.5"/>
                      <line x1="30" y1="82" x2="122" y2="20" stroke="#dc2626" stroke-width="2"/>
                      <text x="63" y="96" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f172a">直方体（a, b, c）</text>
                    </svg>
                    <svg viewBox="0 0 150 104" style="width: 100%; height: auto; display: block; background: #ffffff;">
                      <polygon points="40,32 92,32 114,18 62,18" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="1.5"/>
                      <polygon points="40,32 92,32 92,84 40,84" fill="#fef3c7" fill-opacity="0.45" stroke="#d97706" stroke-width="1.6"/>
                      <polygon points="92,32 114,18 114,70 92,84" fill="#fde68a" fill-opacity="0.55" stroke="#d97706" stroke-width="1.6"/>
                      <polyline points="40,84 62,70 114,70" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2.5"/>
                      <line x1="62" y1="18" x2="62" y2="70" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2.5"/>
                      <line x1="40" y1="84" x2="114" y2="18" stroke="#dc2626" stroke-width="2"/>
                      <text x="77" y="96" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f172a">立方体（a）</text>
                    </svg>
                  </div>
                </div>
              </div>
            `,
            selfCheck: [
              "底面の対角線（a² + b²）だけでなく、高さの2乗（c²）も足しているか？",
              "立方体の対角線公式（√3 × 1辺）を、面上の対角線（√2 × 1辺）と混同していないか？",
              "逆算するときに、2乗してから引き算する順序を間違えていないか？"
            ],
            _lastPattern: -1,
            generateRandom: function () {
              const candidates = [0, 1, 2, 3].filter((p) => p !== this._lastPattern);
              const pattern = candidates[Math.floor(Math.random() * candidates.length)];
              this._lastPattern = pattern;

              const patternMeta = [
                { shape: "cuboid", metric: "diagonal" },
                { shape: "cube",   metric: "diagonal" },
                { shape: "cuboid", metric: "edge_from_diagonal" },
                { shape: "cube",   metric: "edge_from_diagonal" }
              ][pattern];

              if (typeof window !== "undefined" && typeof window.gtag === "function") {
                window.gtag("event", "diagonal_random_generated", {
                  pattern: pattern,
                  shape: patternMeta.shape,
                  metric: patternMeta.metric
                });
              }

              const formatSqrt = (n) => {
                if (n <= 0) return "0";
                let outside = 1;
                let inside = n;
                for (let d = 2; d * d <= inside; d++) {
                  while (inside % (d * d) === 0) {
                    outside *= d;
                    inside /= d * d;
                  }
                }
                if (inside === 1) return `${outside}`;
                return outside === 1 ? `\\sqrt{${inside}}` : `${outside}\\sqrt{${inside}}`;
              };

              const drawDiagram = (kind, labels) => {
                if (kind === "cube") {
                  return `
                    <div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                      <svg viewBox="0 0 240 132" style="width:100%;max-width:260px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                        <polygon points="64,42 138,42 170,22 96,22" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="1.6"/>
                        <polygon points="64,42 138,42 138,116 64,116" fill="#fef3c7" fill-opacity="0.45" stroke="#d97706" stroke-width="1.8"/>
                        <polygon points="138,42 170,22 170,96 138,116" fill="#fde68a" fill-opacity="0.55" stroke="#d97706" stroke-width="1.8"/>
                        <polyline points="64,116 96,96 170,96" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
                        <line x1="96" y1="22" x2="96" y2="96" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
                        <line x1="64" y1="116" x2="170" y2="22" stroke="#dc2626" stroke-width="2.2"/>
                        <text x="101" y="128" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">${labels.edge}</text>
                        <text x="117" y="64" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#dc2626" stroke="#ffffff" stroke-width="3" paint-order="stroke">${labels.diag}</text>
                      </svg>
                    </div>
                  `;
                }
                return `
                  <div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                    <svg viewBox="0 0 240 132" style="width:100%;max-width:260px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                      <polygon points="48,46 146,46 184,22 86,22" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
                      <polygon points="48,46 146,46 146,112 48,112" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.8"/>
                      <polygon points="146,46 184,22 184,88 146,112" fill="#bfdbfe" fill-opacity="0.65" stroke="#2563eb" stroke-width="1.8"/>
                      <polyline points="48,112 86,88 184,88" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
                      <line x1="86" y1="22" x2="86" y2="88" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
                      <line x1="48" y1="112" x2="184" y2="22" stroke="#dc2626" stroke-width="2.2"/>
                      <text x="97" y="125" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">${labels.a}</text>
                      <text x="172" y="106" font-size="10.5" font-weight="bold" fill="#0f172a">${labels.b}</text>
                      <text x="35" y="82" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">${labels.c}</text>
                      <text x="116" y="62" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#dc2626" stroke="#ffffff" stroke-width="3" paint-order="stroke">${labels.diag}</text>
                    </svg>
                  </div>
                `;
              };

              if (pattern === 0) {
                const triples = [
                  [2, 3, 6],
                  [1, 2, 2],
                  [4, 4, 7],
                  [3, 4, 12],
                  [2, 6, 9]
                ];
                const [a, b, c] = triples[Math.floor(Math.random() * triples.length)];
                const sumSq = a * a + b * b + c * c;
                const ans = formatSqrt(sumSq);
                return {
                  pattern: 0,
                  problem:
                    `<div>縦 $${a}\\text{ cm}$、横 $${b}\\text{ cm}$、高さ $${c}\\text{ cm}$ の直方体の対角線の長さを求めなさい。</div>` +
                    drawDiagram("cuboid", { a: `${a}cm`, b: `${b}cm`, c: `${c}cm`, diag: "x" }),
                  answer: `<strong>$${ans}\\text{ cm}$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 直方体の対角線の公式は $d = \\sqrt{a^2 + b^2 + c^2}$ です。<br>` +
                    `2. $d = \\sqrt{${a}^2 + ${b}^2 + ${c}^2} = \\sqrt{${a * a} + ${b * b} + ${c * c}} = \\sqrt{${sumSq}}$。<br>` +
                    `3. 整理すると <strong>$${ans}\\text{ cm}$</strong> です。`
                };
              }

              if (pattern === 1) {
                const a = Math.floor(Math.random() * 5) + 2;
                const ans = `${a}\\sqrt{3}`;
                return {
                  pattern: 1,
                  problem:
                    `<div>1辺が $${a}\\text{ cm}$ の立方体の対角線の長さを求めなさい。</div>` +
                    drawDiagram("cube", { edge: `${a}cm`, diag: "x" }),
                  answer: `<strong>$${ans}\\text{ cm}$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 立方体の対角線の公式は $d = \\sqrt{3}a$ です。<br>` +
                    `2. $a = ${a}$ を代入すると $d = \\sqrt{3} \\times ${a} =$ <strong>$${ans}\\text{ cm}$</strong> です。`
                };
              }

              if (pattern === 2) {
                const cases = [
                  { a: 3, b: 4, c: 5, dTex: "5\\sqrt{2}", dSvg: "5√2" },
                  { a: 2, b: 3, c: 6, dTex: "7", dSvg: "7" },
                  { a: 4, b: 6, c: 2, dTex: "2\\sqrt{14}", dSvg: "2√14" },
                  { a: 5, b: 5, c: 5, dTex: "5\\sqrt{3}", dSvg: "5√3" }
                ];
                const pick = cases[Math.floor(Math.random() * cases.length)];
                const dSq = pick.a * pick.a + pick.b * pick.b + pick.c * pick.c;
                const rem = dSq - pick.a * pick.a - pick.b * pick.b;
                return {
                  pattern: 2,
                  problem:
                    `<div>縦 $${pick.a}\\text{ cm}$、横 $${pick.b}\\text{ cm}$、対角線の長さが $${pick.dTex}\\text{ cm}$ の直方体の高さを求めなさい。</div>` +
                    drawDiagram("cuboid", { a: `${pick.a}cm`, b: `${pick.b}cm`, c: "h", diag: pick.dSvg }),
                  answer: `<strong>$${pick.c}\\text{ cm}$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. $d^2 = a^2 + b^2 + h^2$ より、$h^2 = d^2 - (a^2 + b^2)$ です。<br>` +
                    `2. $h^2 = (${pick.dTex})^2 - (${pick.a}^2 + ${pick.b}^2) = ${dSq} - ${pick.a * pick.a + pick.b * pick.b} = ${rem}$。<br>` +
                    `3. $h > 0$ なので <strong>$${pick.c}\\text{ cm}$</strong> です。`
                };
              }

              const a = Math.floor(Math.random() * 5) + 2;
              const dTex = `${a}\\sqrt{3}`;
              const dSvg = `${a}√3`;
              return {
                pattern: 3,
                problem:
                  `<div>対角線の長さが $${dTex}\\text{ cm}$ の立方体の1辺の長さを求めなさい。</div>` +
                  drawDiagram("cube", { edge: "a", diag: dSvg }),
                answer: `<strong>$${a}\\text{ cm}$</strong>`,
                explanation:
                  `【解説】<br>` +
                  `1. 立方体の対角線の公式 $d = \\sqrt{3}a$ に代入します。<br>` +
                  `2. $\\sqrt{3}a = ${dTex}$ より、両辺を $\\sqrt{3}$ で割ると <strong>$${a}\\text{ cm}$</strong> です。`
              };
            },
            problem: "縦 $2\\text{ cm}$、横 $3\\text{ cm}$、高さ $6\\text{ cm}$ の直方体の対角線の長さを求めなさい。",
            answer: "<strong>$7\\text{ cm}$</strong>",
            explanation:
              "【解説】<br>" +
              "1. 直方体の対角線の公式は $d = \\sqrt{a^2 + b^2 + c^2}$ です。<br>" +
              "2. $d = \\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49}$。<br>" +
              "3. 計算すると <strong>$7\\text{ cm}$</strong> です。"
          },
                    "円錐": {
            category: "立体図形",
            level: "基礎",
            formula: `
              <div style="line-height: 1.75;">
                <strong>円錐の体積・側面積・表面積（底面半径 $r$、母線 $l$、高さ $h$）：</strong><br>
                ・<strong>体積</strong>：$V = \\dfrac{1}{3}\\pi r^2 h$（$h = \\sqrt{l^2 - r^2}$）<br>
                ・<strong>側面積</strong>：$S_{\\text{側}} = \\pi r l$（展開図のおうぎ形の中心角は $\\dfrac{r}{l} \\times 360^\\circ$）<br>
                ・<strong>表面積</strong>：$S = \\pi r^2 + \\pi r l$
                <div style="margin: 10px 0 6px 0; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a; color-scheme: light;">
                  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; max-width: 340px; margin: 0 auto;">
                    <svg viewBox="0 0 150 106" style="width: 100%; height: auto; display: block; background: #ffffff;">
                      <ellipse cx="75" cy="72" rx="42" ry="12" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.6"/>
                      <path d="M 33,72 L 75,16 L 117,72" fill="#eff6ff" fill-opacity="0.65" stroke="#2563eb" stroke-width="1.7"/>
                      <line x1="75" y1="16" x2="75" y2="72" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2.5"/>
                      <line x1="75" y1="72" x2="117" y2="72" stroke="#dc2626" stroke-width="1.7"/>
                      <text x="101" y="42" font-size="10" font-weight="bold" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">l</text>
                      <text x="66" y="50" font-size="10" font-weight="bold" fill="#64748b" stroke="#ffffff" stroke-width="3" paint-order="stroke">h</text>
                      <text x="96" y="96" font-size="10" font-weight="bold" text-anchor="middle" fill="#dc2626" stroke="#ffffff" stroke-width="3" paint-order="stroke">r</text>
                    </svg>
                    <svg viewBox="0 0 150 106" style="width: 100%; height: auto; display: block; background: #ffffff;">
                      <path d="M 75,10 L 36.8,48.2 A 54,54 0 0,0 113.2,48.2 Z" fill="#fef3c7" fill-opacity="0.82" stroke="#d97706" stroke-width="1.6"/>
                      <circle cx="75" cy="76" r="12" fill="#dbeafe" fill-opacity="0.8" stroke="#2563eb" stroke-width="1.5"/>
                      <text x="75" y="102" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">展開図（r, l）</text>
                    </svg>
                  </div>
                </div>
              </div>
            `,
            selfCheck: [
              "母線 l を高さ h と勘違いせず、三平方の定理（h = √(l² - r²)）で高さを求めているか？",
              "体積で 1/3 を掛け忘れたり、r の2乗を忘れていないか？",
              "表面積を求めるときに、側面積（πrl）だけでなく底面積（πr²）を足しているか？",
              "中心角を求めるときに、母線 l と半径 r の分母・分子を逆にしていないか？"
            ],
            _lastPattern: -1,
            generateRandom: function () {
              const candidates = [0, 1, 2].filter((p) => p !== this._lastPattern);
              const pattern = candidates[Math.floor(Math.random() * candidates.length)];
              this._lastPattern = pattern;

              const patternMeta = [
                { shape: "cone", metric: "volume" },
                { shape: "cone", metric: "surface_area" },
                { shape: "cone", metric: "central_angle" }
              ][pattern];

              if (typeof window !== "undefined" && typeof window.gtag === "function") {
                window.gtag("event", "cone_random_generated", {
                  pattern: pattern,
                  shape: patternMeta.shape,
                  metric: patternMeta.metric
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

              const drawConeDiagram = (labels) => `
                <div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                  <svg viewBox="0 0 240 138" style="width:100%;max-width:260px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                    <ellipse cx="120" cy="92" rx="54" ry="15" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.8"/>
                    <path d="M 66,92 L 120,18 L 174,92" fill="#eff6ff" fill-opacity="0.65" stroke="#2563eb" stroke-width="2"/>
                    <line x1="120" y1="18" x2="120" y2="92" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
                    <line x1="120" y1="92" x2="174" y2="92" stroke="#dc2626" stroke-width="2"/>
                    <text x="157" y="53" font-size="10.5" font-weight="bold" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">${labels.l}</text>
                    <text x="105" y="64" font-size="10.5" font-weight="bold" fill="#475569" stroke="#ffffff" stroke-width="3" paint-order="stroke">${labels.h}</text>
                    <text x="147" y="121" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#dc2626" stroke="#ffffff" stroke-width="3" paint-order="stroke">${labels.r}</text>
                  </svg>
                </div>
              `;

              if (pattern === 0) {
                const triples = [
                  { r: 3, l: 5, h: 4 },
                  { r: 4, l: 5, h: 3 },
                  { r: 6, l: 10, h: 8 },
                  { r: 5, l: 13, h: 12 },
                  { r: 8, l: 10, h: 6 }
                ];
                const { r, l, h } = triples[Math.floor(Math.random() * triples.length)];
                const ans = fracWithPi(r * r * h, 3);
                return {
                  pattern: 0,
                  problem:
                    `<div>底面の半径が $${r}\\text{ cm}$、母線の長さが $${l}\\text{ cm}$ の円錐の体積を求めなさい。</div>` +
                    drawConeDiagram({ r: `r=${r}`, h: "h", l: `l=${l}` }),
                  answer: `<strong>$${ans}\\text{ cm}^3$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 三平方の定理より、高さ $h = \\sqrt{l^2 - r^2} = \\sqrt{${l}^2 - ${r}^2} = \\sqrt{${l * l - r * r}} = ${h}\\text{ cm}$ です。<br>` +
                    `2. 体積の公式 $V = \\dfrac{1}{3}\\pi r^2 h$ に代入すると $V = \\dfrac{1}{3}\\pi \\times ${r}^2 \\times ${h} = \\dfrac{1}{3}\\pi \\times ${r * r * h}$。<br>` +
                    `3. 約分して整理すると <strong>$${ans}\\text{ cm}^3$</strong> です。`
                };
              }

              if (pattern === 1) {
                const pairs = [
                  [3, 6],
                  [3, 9],
                  [4, 8],
                  [5, 10],
                  [6, 9]
                ];
                const [r, l] = pairs[Math.floor(Math.random() * pairs.length)];
                const base = r * r;
                const side = r * l;
                const total = base + side;
                return {
                  pattern: 1,
                  problem:
                    `<div>底面の半径が $${r}\\text{ cm}$、母線の長さが $${l}\\text{ cm}$ の円錐の表面積を求めなさい。</div>` +
                    drawConeDiagram({ r: `r=${r}`, h: "h", l: `l=${l}` }),
                  answer: `<strong>$${total}\\pi\\text{ cm}^2$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 底面積は $\\pi r^2 = \\pi \\times ${r}^2 = ${base}\\pi\\text{ cm}^2$ です。<br>` +
                    `2. 側面積は $\\pi r l = \\pi \\times ${r} \\times ${l} = ${side}\\pi\\text{ cm}^2$ です。<br>` +
                    `3. 2つを足すと $${base}\\pi + ${side}\\pi =$ <strong>$${total}\\pi\\text{ cm}^2$</strong> です。`
                };
              }

              const cases = [
                { r: 3, l: 9, angle: 120 },
                { r: 3, l: 12, angle: 90 },
                { r: 4, l: 12, angle: 120 },
                { r: 5, l: 15, angle: 120 },
                { r: 6, l: 10, angle: 216 }
              ];
              const pick = cases[Math.floor(Math.random() * cases.length)];
              return {
                pattern: 2,
                problem:
                  `<div>底面の半径が $${pick.r}\\text{ cm}$、母線の長さが $${pick.l}\\text{ cm}$ の円錐を展開したとき、側面のおうぎ形の中心角を求めなさい。</div>` +
                  drawConeDiagram({ r: `r=${pick.r}`, h: "h", l: `l=${pick.l}` }),
                answer: `<strong>$${pick.angle}^\\circ$</strong>`,
                explanation:
                  `【解説】<br>` +
                  `1. 展開図のおうぎ形の中心角は $\\dfrac{r}{l} \\times 360^\\circ$ で求められます。<br>` +
                  `2. $\\dfrac{${pick.r}}{${pick.l}} \\times 360^\\circ =$ <strong>$${pick.angle}^\\circ$</strong> です。`
              };
            },
            problem: "底面の半径が $3\\text{ cm}$、母線の長さが $5\\text{ cm}$ の円錐の体積を求めなさい。",
            answer: "<strong>$12\\pi\\text{ cm}^3$</strong>",
            explanation:
              "【解説】<br>" +
              "1. 三平方の定理より、高さ $h = \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4\\text{ cm}$ です。<br>" +
              "2. 体積の公式 $V = \\dfrac{1}{3}\\pi r^2 h$ に代入すると $V = \\dfrac{1}{3}\\pi \\times 3^2 \\times 4 = \\dfrac{1}{3}\\pi \\times 36$。<br>" +
              "3. 計算すると <strong>$12\\pi\\text{ cm}^3$</strong> です。"
          },
          "正四面体": {
            category: "立体図形",
            level: "公立・難関私立",
            formula: `
              <div style="line-height: 1.75;">
                <strong>正四面体の高さ・体積・表面積（1辺 $a$）：</strong><br>
                ・<strong>高さ</strong>：$h = \\dfrac{\\sqrt{6}}{3}a$<br>
                ・<strong>体積</strong>：$V = \\dfrac{\\sqrt{2}}{12}a^3$<br>
                ・<strong>表面積</strong>：$S = \\sqrt{3}a^2$（正三角形4枚分：$4 \\times \\dfrac{\\sqrt{3}}{4}a^2$）

                <div style="margin: 10px 0 8px 0; padding: 6px 10px; border-left: 3px solid #2563eb; font-size: 0.92em;">
                  <strong>＜体積の公式の証明＞</strong><br>
                  底面 $\\triangle\\text{ABC}$ の1辺は $a$、中線 $AM = \\dfrac{\\sqrt{3}}{2}a$。重心 $H$ は $AM$ を $2:1$ に内分するため、$AH = \\dfrac{2}{3} \\times \\dfrac{\\sqrt{3}}{2}a = \\dfrac{\\sqrt{3}}{3}a$。<br>
                  直角三角形 $\\triangle\\text{OAH}$ で三平方の定理より、高さ $h$ は：<br>
                  $h = \\sqrt{a^2 - \\left(\\dfrac{\\sqrt{3}}{3}a\\right)^2} = \\sqrt{\\dfrac{2}{3}a^2} = \\dfrac{\\sqrt{6}}{3}a$<br>
                  底面積 $S_{\\text{底}} = \\dfrac{\\sqrt{3}}{4}a^2$ なので、体積 $V$ は：<br>
                  $V = \\dfrac{1}{3} S_{\\text{底}} h = \\dfrac{1}{3} \\times \\dfrac{\\sqrt{3}}{4}a^2 \\times \\dfrac{\\sqrt{6}}{3}a = \\dfrac{\\sqrt{18}}{36}a^3 = \\dfrac{3\\sqrt{2}}{36}a^3 = \\dfrac{\\sqrt{2}}{12}a^3$
                </div>

                <div style="margin: 10px 0 8px 0; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a; color-scheme: light;">
                  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; max-width: 360px; margin: 0 auto;">
                    <svg viewBox="0 0 160 120" style="width: 100%; height: auto; display: block; background: #ffffff;">
                      <polygon points="78,14 26,68 90,100" fill="#eff6ff" fill-opacity="0.58" stroke="#2563eb" stroke-width="1.6"/>
                      <polygon points="78,14 130,68 90,100" fill="#dbeafe" fill-opacity="0.68" stroke="#2563eb" stroke-width="1.6"/>
                      <line x1="26" y1="68" x2="130" y2="68" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3.5,2.5"/>
                      <polygon points="78,14 26,68 110,84" fill="#10b981" fill-opacity="0.28" stroke="#059669" stroke-width="1.8"/>
                      <line x1="26" y1="68" x2="110" y2="84" stroke="#059669" stroke-width="1.5" stroke-dasharray="3.5,2.5"/>
                      <line x1="78" y1="14" x2="82" y2="78.7" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2.5"/>
                      <circle cx="110" cy="84" r="2.2" fill="#059669"/>
                      <circle cx="82" cy="78.7" r="2.2" fill="#dc2626"/>
                      <text x="78" y="10" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">O</text>
                      <text x="17" y="72" font-size="9.5" font-weight="bold" text-anchor="end" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">A</text>
                      <text x="137" y="72" font-size="9.5" font-weight="bold" text-anchor="start" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">B</text>
                      <text x="90" y="113" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">C</text>
                      <text x="119" y="88" font-size="9" font-weight="bold" text-anchor="start" fill="#059669" stroke="#ffffff" stroke-width="3" paint-order="stroke">M</text>
                      <text x="77" y="90" font-size="9" font-weight="bold" text-anchor="middle" fill="#dc2626" stroke="#ffffff" stroke-width="3" paint-order="stroke">H</text>
                      <text x="71" y="48" font-size="9" font-weight="bold" fill="#dc2626" stroke="#ffffff" stroke-width="3" paint-order="stroke">h</text>
                      <text x="115" y="46" font-size="9" font-weight="bold" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">a</text>
                    </svg>
                    <svg viewBox="0 0 160 120" style="width: 100%; height: auto; display: block; background: #ffffff;">
                      <polygon points="94,16 24,90 132,90" fill="#10b981" fill-opacity="0.18" stroke="#059669" stroke-width="1.8"/>
                      <line x1="94" y1="16" x2="94" y2="90" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2.5"/>
                      <polyline points="88,90 88,84 94,84" fill="none" stroke="#dc2626" stroke-width="1.2"/>
                      <circle cx="94" cy="90" r="2.2" fill="#dc2626"/>
                      <text x="94" y="11" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">O</text>
                      <text x="16" y="94" font-size="9.5" font-weight="bold" text-anchor="end" fill="#0f172a">A</text>
                      <text x="139" y="94" font-size="9.5" font-weight="bold" text-anchor="start" fill="#059669">M</text>
                      <text x="94" y="103" font-size="9" font-weight="bold" text-anchor="middle" fill="#dc2626">H（重心）</text>
                      <text x="53" y="49" font-size="8.5" font-weight="bold" text-anchor="end" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">a</text>
                      <text x="119" y="51" font-size="8" font-weight="bold" text-anchor="start" fill="#059669" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">(√3/2)a</text>
                      <text x="88" y="60" font-size="8.5" font-weight="bold" text-anchor="end" fill="#dc2626" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">h</text>
                      <text x="59" y="85" font-size="8" font-weight="bold" text-anchor="middle" fill="#059669">2</text>
                      <text x="113" y="85" font-size="8" font-weight="bold" text-anchor="middle" fill="#059669">1</text>
                      <text x="78" y="115" font-size="8" font-weight="bold" text-anchor="middle" fill="#475569">AM = (√3/2)a（AH:HM = 2:1）</text>
                    </svg>
                  </div>
                </div>

                <div style="margin: 10px 0 8px 0; padding: 6px 10px; border-left: 3px solid #ca8a04; font-size: 0.92em;">
                  <strong>＜Hが重心である理由＞</strong><br>
                  $OH \\perp \\text{平面ABC}$ より、$\\triangle\\text{OHA} \\equiv \\triangle\\text{OHB} \\equiv \\triangle\\text{OHC}$（直角三角形の斜辺 $OA=OB=OC=a$ と共通の $OH$）。<br>
                  よって $HA = HB = HC$ となり、点 $H$ は $\\triangle\\text{ABC}$ の<strong>外心</strong>です。<br>
                  底面 $\\triangle\\text{ABC}$ は正三角形なので<strong>外心＝重心</strong>となり、点 $H$ は重心（$AH:HM=2:1$）です。<br>
                  また、展開図において $OA$、$OB$、$OC$ は $\\triangle\\text{ABC}$ の中線なので交点 $G$ は重心となります。
                  <div style="margin-top: 8px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a; color-scheme: light;">
                    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; max-width: 360px; margin: 0 auto;">
                      <svg viewBox="0 0 150 116" style="width: 100%; height: auto; display: block; background: #ffffff;">
                        <polygon points="75,14 28,68 86,98" fill="#eff6ff" fill-opacity="0.58" stroke="#2563eb" stroke-width="1.5"/>
                        <polygon points="75,14 124,68 86,98" fill="#dbeafe" fill-opacity="0.68" stroke="#2563eb" stroke-width="1.5"/>
                        <line x1="28" y1="68" x2="124" y2="68" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3.5,2.5"/>
                        <line x1="75" y1="14" x2="79" y2="78" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2.5"/>
                        <line x1="79" y1="78" x2="28" y2="68" stroke="#ca8a04" stroke-width="1.4" stroke-dasharray="3,2"/>
                        <line x1="79" y1="78" x2="124" y2="68" stroke="#ca8a04" stroke-width="1.4" stroke-dasharray="3,2"/>
                        <line x1="79" y1="78" x2="86" y2="98" stroke="#ca8a04" stroke-width="1.4" stroke-dasharray="3,2"/>
                        <circle cx="79" cy="78" r="2.2" fill="#dc2626"/>
                        <text x="75" y="10" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">O</text>
                        <text x="19" y="72" font-size="9.5" font-weight="bold" text-anchor="end" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">A</text>
                        <text x="131" y="72" font-size="9.5" font-weight="bold" text-anchor="start" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">B</text>
                        <text x="88" y="110" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">C</text>
                        <text x="79" y="90" font-size="8.5" font-weight="bold" text-anchor="middle" fill="#dc2626" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">H</text>
                      </svg>
                      <svg viewBox="0 0 150 116" style="width: 100%; height: auto; display: block; background: #ffffff;">
                        <polygon points="75,16 51,56 99,56" fill="#fef3c7" fill-opacity="0.72" stroke="#d97706" stroke-width="1.5"/>
                        <polygon points="51,56 27,96 75,96" fill="#fef3c7" fill-opacity="0.55" stroke="#d97706" stroke-width="1.5"/>
                        <polygon points="51,56 75,96 99,56" fill="#fde68a" fill-opacity="0.65" stroke="#d97706" stroke-width="1.5"/>
                        <polygon points="99,56 75,96 123,96" fill="#fef3c7" fill-opacity="0.55" stroke="#d97706" stroke-width="1.5"/>
                        <line x1="75" y1="16" x2="75" y2="96" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <line x1="27" y1="96" x2="99" y2="56" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <line x1="123" y1="96" x2="51" y2="56" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <circle cx="75" cy="69.3" r="2.4" fill="#dc2626"/>
                        <text x="75" y="12" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">O</text>
                        <text x="18" y="100" font-size="9.5" font-weight="bold" text-anchor="end" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">O</text>
                        <text x="132" y="100" font-size="9.5" font-weight="bold" text-anchor="start" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">O</text>
                        <text x="45" y="55" font-size="9" font-weight="bold" text-anchor="end" fill="#92400e" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">A</text>
                        <text x="105" y="55" font-size="9" font-weight="bold" text-anchor="start" fill="#92400e" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">B</text>
                        <text x="75" y="108" font-size="9" font-weight="bold" text-anchor="middle" fill="#92400e" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">C</text>
                        <text x="83" y="72" font-size="9" font-weight="bold" text-anchor="start" fill="#dc2626" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">G</text>
                      </svg>
                    </div>
                  </div>
                </div>

                <div style="margin: 8px 0 8px 0; padding: 6px 10px; border-left: 3px solid #16a34a; font-size: 0.92em;">
                  <strong>＜内接球・外接球＞</strong>
                  <div style="margin: 6px 0 8px 0; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 8px; text-align: center; color: #0f172a; color-scheme: light;">
                    <svg viewBox="0 0 220 124" style="width: 100%; max-width: 246px; height: auto; display: block; margin: 0 auto; background: #ffffff;">
                      <defs>
                        <radialGradient id="outerSphereGrad" cx="35%" cy="30%" r="70%">
                          <stop offset="0%" stop-color="#f3e8ff" stop-opacity="0.45"/>
                          <stop offset="70%" stop-color="#c084fc" stop-opacity="0.16"/>
                          <stop offset="100%" stop-color="#7e22ce" stop-opacity="0.28"/>
                        </radialGradient>
                        <radialGradient id="innerSphereGrad" cx="32%" cy="28%" r="72%">
                          <stop offset="0%" stop-color="#eff6ff" stop-opacity="0.95"/>
                          <stop offset="55%" stop-color="#3b82f6" stop-opacity="0.55"/>
                          <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.82"/>
                        </radialGradient>
                      </defs>
                      <!-- 外接球（立体感：球体グラデーション＋赤道・子午線楕円） -->
                      <circle cx="110" cy="60" r="46" fill="url(#outerSphereGrad)" stroke="#9333ea" stroke-width="1.5"/>
                      <ellipse cx="110" cy="60" rx="46" ry="13" fill="none" stroke="#9333ea" stroke-width="1" stroke-dasharray="3.5,2.5" opacity="0.7"/>
                      <ellipse cx="110" cy="60" rx="18" ry="46" fill="none" stroke="#9333ea" stroke-width="0.9" stroke-dasharray="2.5,2.5" opacity="0.55"/>
                      <!-- 正四面体（3D面＋奥行き稜線） -->
                      <polygon points="110,16 69,79 151,79" fill="#ef4444" fill-opacity="0.2" stroke="#dc2626" stroke-width="1.5"/>
                      <polygon points="110,16 151,79 124,96" fill="#dc2626" fill-opacity="0.34" stroke="#b91c1c" stroke-width="1.5"/>
                      <polygon points="110,16 69,79 124,96" fill="#f87171" fill-opacity="0.16" stroke="#dc2626" stroke-width="1.3"/>
                      <line x1="69" y1="79" x2="124" y2="96" stroke="#b91c1c" stroke-width="1.5"/>
                      <line x1="110" y1="16" x2="124" y2="96" stroke="#991b1b" stroke-width="1" stroke-dasharray="2.5,2" opacity="0.7"/>
                      <!-- 内接球（立体感：ハイライト＋陰影＋赤道線） -->
                      <circle cx="110" cy="68" r="14.5" fill="url(#innerSphereGrad)" stroke="#1d4ed8" stroke-width="1.2"/>
                      <ellipse cx="110" cy="68" rx="14.5" ry="4.2" fill="none" stroke="#dbeafe" stroke-width="0.9" opacity="0.85"/>
                      <circle cx="105.5" cy="63.5" r="3.2" fill="#ffffff" opacity="0.65"/>
                      <text x="110" y="117" font-size="8.5" font-weight="bold" text-anchor="middle" fill="#0f172a">正四面体（赤）／内接球（青）／外接球（紫）</text>
                    </svg>
                  </div>
                  断面 $\\triangle\\text{OAM}$ は $OA = a$、$OM = AM = \\dfrac{\\sqrt{3}}{2}a$ の二等辺三角形です。<br>
                  点 $H$ は $AM$ を $2:1$ に内分するため、$HM = \\dfrac{1}{3}AM = \\dfrac{1}{3} \\times \\dfrac{\\sqrt{3}}{2}a = \\dfrac{\\sqrt{3}}{6}a$ です。<br>
                  内接球は $OM$ と $AM$ の両方に接するため、線分 $MI$ は $\\angle\\text{OMA}$ の<strong>二等分線</strong>になります。<br>
                  よって、$\\triangle\\text{OHM}$ で<strong>角の二等分線の定理</strong>より：<br>
                  $OI : IH = OM : MH = \\dfrac{\\sqrt{3}}{2}a : \\dfrac{\\sqrt{3}}{6}a = 3 : 1$<br>
                  高さ $OH = h$ を $3:1$ に分けるので、内接球半径は <strong>$r = IH = \\dfrac{1}{4}h$</strong>、外接球半径は <strong>$R = OI = \\dfrac{3}{4}h$</strong>。<br>
                  したがって、<strong>$r : R = \\dfrac{1}{4}h : \\dfrac{3}{4}h = 1 : 3$</strong> が成り立ちます。
                  <div style="margin-top: 8px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a; color-scheme: light;">
                    <svg viewBox="0 0 240 166" style="width: 100%; max-width: 268px; height: auto; display: block; margin: 0 auto; background: #ffffff;">
                      <circle cx="128" cy="89.25" r="74.25" fill="none" stroke="#9333ea" stroke-width="1.3" stroke-dasharray="4,3"/>
                      <polygon points="128,15 58,114 163,114" fill="#10b981" fill-opacity="0.14" stroke="#059669" stroke-width="1.8"/>
                      <circle cx="128" cy="89.25" r="24.75" fill="#dbeafe" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.4"/>
                      <line x1="128" y1="15" x2="128" y2="114" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2.5"/>
                      <line x1="163" y1="114" x2="128" y2="89.25" stroke="#059669" stroke-width="1.5"/>
                      <line x1="128" y1="15" x2="128" y2="89.25" stroke="#9333ea" stroke-width="2"/>
                      <line x1="128" y1="89.25" x2="128" y2="114" stroke="#2563eb" stroke-width="2"/>
                      <circle cx="128" cy="89.25" r="2.6" fill="#0f172a"/>
                      <text x="128" y="10" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">O</text>
                      <text x="50" y="118" font-size="9.5" font-weight="bold" text-anchor="end" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">A</text>
                      <text x="171" y="118" font-size="9.5" font-weight="bold" text-anchor="start" fill="#059669" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">M</text>
                      <text x="126" y="128" font-size="9.5" font-weight="bold" text-anchor="end" fill="#475569" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">H</text>
                      <text x="135" y="92" font-size="9" font-weight="bold" text-anchor="start" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">I</text>

                      <g fill="#9333ea" font-size="8.5" font-weight="bold">
                        <text x="104" y="55" text-anchor="end" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">R =</text>
                        <text x="111" y="48" text-anchor="middle" font-size="7.5" stroke="#ffffff" stroke-width="2" paint-order="stroke">3</text>
                        <line x1="106" y1="51" x2="116" y2="51" stroke="#9333ea" stroke-width="1"/>
                        <text x="111" y="60" text-anchor="middle" font-size="7.5" stroke="#ffffff" stroke-width="2" paint-order="stroke">4</text>
                        <text x="118" y="55" text-anchor="start" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">h</text>
                      </g>

                      <g fill="#2563eb" font-size="8.5" font-weight="bold">
                        <text x="104" y="104" text-anchor="end" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">r =</text>
                        <text x="111" y="97" text-anchor="middle" font-size="7.5" stroke="#ffffff" stroke-width="2" paint-order="stroke">1</text>
                        <line x1="106" y1="100" x2="116" y2="100" stroke="#2563eb" stroke-width="1"/>
                        <text x="111" y="109" text-anchor="middle" font-size="7.5" stroke="#ffffff" stroke-width="2" paint-order="stroke">4</text>
                        <text x="118" y="104" text-anchor="start" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">h</text>
                      </g>

                      <g fill="#059669" font-size="8.5" font-weight="bold">
                        <text x="163" y="56" text-anchor="middle" font-size="7.5" stroke="#ffffff" stroke-width="2.2" paint-order="stroke">√3</text>
                        <line x1="156" y1="59" x2="170" y2="59" stroke="#059669" stroke-width="1"/>
                        <text x="163" y="68" text-anchor="middle" font-size="7.5" stroke="#ffffff" stroke-width="2.2" paint-order="stroke">2</text>
                        <text x="172" y="62" text-anchor="start" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">a</text>
                        <text x="180" y="62" text-anchor="start" font-size="9.5" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">③</text>
                      </g>

                      <g fill="#059669" font-size="8.5" font-weight="bold">
                        <text x="145.5" y="125" text-anchor="middle" font-size="7.5" stroke="#ffffff" stroke-width="2.2" paint-order="stroke">√3</text>
                        <line x1="138.5" y1="128" x2="152.5" y2="128" stroke="#059669" stroke-width="1"/>
                        <text x="145.5" y="137" text-anchor="middle" font-size="7.5" stroke="#ffffff" stroke-width="2.2" paint-order="stroke">6</text>
                        <text x="154.5" y="131" text-anchor="start" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">a</text>
                        <text x="145.5" y="149" text-anchor="middle" font-size="9.5" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">①</text>
                      </g>
                    </svg>
                  </div>
                </div>

                <div class="tetra-cube-wrap" style="margin: 8px 0 4px 0; padding: 6px 10px; border-left: 3px solid #9333ea; font-size: 0.92em;">
                  <strong>＜立方体と辺接球＞</strong><br>
                  <div style="margin: 6px 0 8px 0; display: flex; gap: 6px; flex-wrap: wrap;">
                    <button type="button" onclick="const box=this.closest('.tetra-cube-wrap'); box.querySelector('.tc-panel-0').style.display='block'; box.querySelector('.tc-panel-1').style.display='none'; box.querySelector('.tc-panel-2').style.display='none'; const btns=box.querySelectorAll('button'); btns[0].style.background='#dc2626'; btns[0].style.color='#fff'; btns[1].style.background='#f1f5f9'; btns[1].style.color='#0f172a'; btns[2].style.background='#f1f5f9'; btns[2].style.color='#0f172a';" style="padding: 4px 10px; font-size: 0.85em; font-weight: bold; border: 1px solid #dc2626; border-radius: 4px; background: #dc2626; color: #fff; cursor: pointer;">正四面体のみ</button>
                    <button type="button" onclick="const box=this.closest('.tetra-cube-wrap'); box.querySelector('.tc-panel-0').style.display='none'; box.querySelector('.tc-panel-1').style.display='block'; box.querySelector('.tc-panel-2').style.display='none'; const btns=box.querySelectorAll('button'); btns[0].style.background='#f1f5f9'; btns[0].style.color='#0f172a'; btns[1].style.background='#2563eb'; btns[1].style.color='#fff'; btns[2].style.background='#f1f5f9'; btns[2].style.color='#0f172a';" style="padding: 4px 10px; font-size: 0.85em; font-weight: bold; border: 1px solid #2563eb; border-radius: 4px; background: #f1f5f9; color: #0f172a; cursor: pointer;">三角錐4つで立方体</button>
                    <button type="button" onclick="const box=this.closest('.tetra-cube-wrap'); box.querySelector('.tc-panel-0').style.display='none'; box.querySelector('.tc-panel-1').style.display='none'; box.querySelector('.tc-panel-2').style.display='block'; const btns=box.querySelectorAll('button'); btns[0].style.background='#f1f5f9'; btns[0].style.color='#0f172a'; btns[1].style.background='#f1f5f9'; btns[1].style.color='#0f172a'; btns[2].style.background='#16a34a'; btns[2].style.color='#fff';" style="padding: 4px 10px; font-size: 0.85em; font-weight: bold; border: 1px solid #16a34a; border-radius: 4px; background: #f1f5f9; color: #0f172a; cursor: pointer;">辺接球</button>
                  </div>

                  <div class="tc-panel-0" style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a; color-scheme: light;">
                    <svg viewBox="0 0 220 142" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto; background: #ffffff;">
                      <polygon points="55,44 135,44 165,24 85,24" fill="none" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2.5"/>
                      <polygon points="55,44 135,44 135,124 55,124" fill="none" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2.5"/>
                      <polygon points="135,44 165,24 165,104 135,124" fill="none" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2.5"/>
                      <line x1="85" y1="24" x2="85" y2="104" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2.5"/>
                      <line x1="85" y1="104" x2="55" y2="124" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2.5"/>
                      <line x1="85" y1="104" x2="165" y2="104" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2.5"/>
                      <polygon points="55,44 165,24 135,124" fill="#ef4444" fill-opacity="0.22" stroke="#dc2626" stroke-width="1.9"/>
                      <polygon points="55,44 135,124 85,104" fill="#f87171" fill-opacity="0.22" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
                      <line x1="165" y1="24" x2="85" y2="104" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
                      <circle cx="55" cy="44" r="2.3" fill="#dc2626"/>
                      <circle cx="165" cy="24" r="2.3" fill="#dc2626"/>
                      <circle cx="135" cy="124" r="2.3" fill="#dc2626"/>
                      <circle cx="85" cy="104" r="2.3" fill="#dc2626"/>
                      <text x="110" y="138" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#b91c1c">立方体の対角線を結ぶ正四面体</text>
                    </svg>
                  </div>

                  <div class="tc-panel-1" style="display: none; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a; color-scheme: light;">
                    <svg viewBox="0 0 220 142" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto; background: #ffffff;">
                      <polygon points="55,44 135,44 165,24 85,24" fill="#3b82f6" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.2"/>
                      <polygon points="55,44 135,44 135,124 55,124" fill="#3b82f6" fill-opacity="0.14" stroke="#2563eb" stroke-width="1.2"/>
                      <polygon points="135,44 165,24 165,104 135,124" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.2"/>
                      <line x1="85" y1="24" x2="85" y2="104" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,2.5"/>
                      <line x1="85" y1="104" x2="55" y2="124" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,2.5"/>
                      <line x1="85" y1="104" x2="165" y2="104" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,2.5"/>
                      <polygon points="55,44 165,24 135,124" fill="#ef4444" fill-opacity="0.28" stroke="#dc2626" stroke-width="1.9"/>
                      <polygon points="55,44 135,124 85,104" fill="#f87171" fill-opacity="0.22" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
                      <line x1="165" y1="24" x2="85" y2="104" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
                      <circle cx="55" cy="44" r="2.2" fill="#dc2626"/>
                      <circle cx="165" cy="24" r="2.2" fill="#dc2626"/>
                      <circle cx="135" cy="124" r="2.2" fill="#dc2626"/>
                      <circle cx="85" cy="104" r="2.2" fill="#dc2626"/>
                      <text x="110" y="138" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#1e40af">赤：正四面体／青：三角錐4つ</text>
                    </svg>
                    <div style="margin-top: 6px; font-weight: bold; font-size: 0.95em;">正四面体の体積は立方体の $\\dfrac{1}{3}$</div>
                  </div>

                  <div class="tc-panel-2" style="display: none; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a; color-scheme: light;">
                    <svg viewBox="0 0 220 142" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto; background: #ffffff;">
                      <polygon points="55,44 135,44 165,24 85,24" fill="#3b82f6" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,2"/>
                      <polygon points="55,44 135,44 135,124 55,124" fill="#3b82f6" fill-opacity="0.1" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,2"/>
                      <polygon points="135,44 165,24 165,104 135,124" fill="#2563eb" fill-opacity="0.14" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,2"/>
                      <line x1="85" y1="24" x2="85" y2="104" stroke="#2563eb" stroke-width="1" stroke-dasharray="3,2.5"/>
                      <line x1="85" y1="104" x2="55" y2="124" stroke="#2563eb" stroke-width="1" stroke-dasharray="3,2.5"/>
                      <line x1="85" y1="104" x2="165" y2="104" stroke="#2563eb" stroke-width="1" stroke-dasharray="3,2.5"/>
                      <circle cx="110" cy="74" r="40" fill="#22c55e" fill-opacity="0.18" stroke="#16a34a" stroke-width="1.8"/>
                      <polygon points="55,44 165,24 135,124" fill="#ef4444" fill-opacity="0.16" stroke="#dc2626" stroke-width="1.8"/>
                      <polygon points="55,44 135,124 85,104" fill="#f87171" fill-opacity="0.16" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                      <line x1="165" y1="24" x2="85" y2="104" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                      <circle cx="110" cy="34" r="2.6" fill="#15803d"/>
                      <circle cx="110" cy="114" r="2.6" fill="#15803d"/>
                      <line x1="110" y1="34" x2="110" y2="114" stroke="#15803d" stroke-width="1.6" stroke-dasharray="3,2"/>
                      <text x="118" y="77" font-size="9" font-weight="bold" fill="#15803d" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">直径</text>
                      <text x="110" y="138" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#15803d">赤：正四面体／青：三角錐／緑：辺接球</text>
                    </svg>
                    <div style="margin-top: 6px; font-weight: bold; font-size: 0.95em;">直径は立方体の1辺</div>
                  </div>
                </div>
              </div>
            `,
            selfCheck: [
              "高さ（√6/3・a）、体積（√2/12・a³）、表面積（√3・a²）の係数と指数を混同していないか？",
              "内接球半径（1/4・h）と外接球半径（3/4・h）の比（1:3）を逆にしていないか？",
              "立方体の体積（a³）、正四面体の体積（立方体の1/3）、辺接球の体積（直径=a → 4/3・π(a/2)³）を混同していないか？"
            ],
            _lastPattern: -1,
            generateRandom: function () {
              const candidates = [0, 1, 2, 3, 4, 5, 6, 7].filter((p) => p !== this._lastPattern);
              const pattern = candidates[Math.floor(Math.random() * candidates.length)];
              this._lastPattern = pattern;

              const patternMeta = [
                { shape: "tetrahedron", metric: "height" },
                { shape: "tetrahedron", metric: "volume" },
                { shape: "tetrahedron", metric: "surface_area" },
                { shape: "tetrahedron", metric: "edge_from_surface_area" },
                { shape: "tetrahedron", metric: "inradius" },
                { shape: "tetrahedron", metric: "circumradius" },
                { shape: "cube", metric: "cube_volume" },
                { shape: "edge_sphere", metric: "edge_sphere_volume" }
              ][pattern];

              if (typeof window !== "undefined" && typeof window.gtag === "function") {
                window.gtag("event", "tetrahedron_random_generated", {
                  pattern: pattern,
                  shape: patternMeta.shape,
                  metric: patternMeta.metric
                });
              }

              const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
              const formatCoeffSqrt = (num, den, root) => {
                if (num === 0) return "0";
                const g = gcd(num, den);
                const n = num / g;
                const d = den / g;
                const rootTex = root === 1 ? "" : `\\sqrt{${root}}`;
                const coeffTex = n === 1 && root !== 1 ? "" : `${n}`;
                if (d === 1) return `${coeffTex}${rootTex}`;
                return `\\dfrac{${coeffTex}${rootTex}}{${d}}`;
              };

              const drawTetraDiagram = (labels) => `
                <div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                  <svg viewBox="0 0 240 144" style="width:100%;max-width:260px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                    <polygon points="120,20 54,98 186,98" fill="#eff6ff" fill-opacity="0.65" stroke="#2563eb" stroke-width="1.8"/>
                    <polygon points="120,20 186,98 152,118" fill="#dbeafe" fill-opacity="0.72" stroke="#2563eb" stroke-width="1.7"/>
                    <line x1="54" y1="98" x2="152" y2="118" stroke="#2563eb" stroke-width="1.7"/>
                    <line x1="120" y1="20" x2="120" y2="105" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/>
                    <line x1="120" y1="105" x2="152" y2="118" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
                    <text x="120" y="13" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">O</text>
                    <text x="44" y="102" font-size="11" font-weight="bold" text-anchor="end" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">A</text>
                    <text x="196" y="102" font-size="11" font-weight="bold" text-anchor="start" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">B</text>
                    <text x="157" y="131" font-size="11" font-weight="bold" text-anchor="start" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">C</text>
                    <text x="106" y="69" font-size="10.5" font-weight="bold" fill="#dc2626" stroke="#ffffff" stroke-width="3" paint-order="stroke">${labels.h}</text>
                    <text x="169" y="63" font-size="10.5" font-weight="bold" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">${labels.a}</text>
                    <text x="98" y="116" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">${labels.base}</text>
                  </svg>
                </div>
              `;

              const drawInscribedSphereDiagram = (edgeLabel) => `
                <div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                  <svg viewBox="0 0 220 134" style="width:100%;max-width:240px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                    <polygon points="110,16 58,96 162,96" fill="#ef4444" fill-opacity="0.18" stroke="#dc2626" stroke-width="1.7"/>
                    <polygon points="110,16 162,96 136,112" fill="#f87171" fill-opacity="0.22" stroke="#dc2626" stroke-width="1.5"/>
                    <line x1="58" y1="96" x2="136" y2="112" stroke="#dc2626" stroke-width="1.5"/>
                    <circle cx="114" cy="82" r="21" fill="#2563eb" fill-opacity="0.26" stroke="#2563eb" stroke-width="1.6"/>
                    <text x="110" y="128" font-size="9" font-weight="bold" text-anchor="middle" fill="#0f172a">正四面体（赤）と内接球（青）：${edgeLabel}</text>
                  </svg>
                </div>
              `;

              const drawCircumSphereDiagram = (edgeLabel) => `
                <div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                  <svg viewBox="0 0 220 134" style="width:100%;max-width:240px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                    <circle cx="110" cy="66" r="46" fill="#9333ea" fill-opacity="0.1" stroke="#9333ea" stroke-width="1.6" stroke-dasharray="4,3"/>
                    <polygon points="110,20 71,86 149,86" fill="#ef4444" fill-opacity="0.2" stroke="#dc2626" stroke-width="1.7"/>
                    <polygon points="110,20 149,86 128,99" fill="#f87171" fill-opacity="0.24" stroke="#dc2626" stroke-width="1.5"/>
                    <line x1="71" y1="86" x2="128" y2="99" stroke="#dc2626" stroke-width="1.5"/>
                    <text x="110" y="128" font-size="9" font-weight="bold" text-anchor="middle" fill="#0f172a">正四面体（赤）と外接球（紫）：${edgeLabel}</text>
                  </svg>
                </div>
              `;

              const drawCubeTetraDiagram = (edgeLabel) => `
                <div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                  <svg viewBox="0 0 220 142" style="width:100%;max-width:240px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                    <polygon points="55,44 135,44 165,24 85,24" fill="none" stroke="#64748b" stroke-width="1.2"/>
                    <polygon points="55,44 135,44 135,124 55,124" fill="none" stroke="#64748b" stroke-width="1.2"/>
                    <polygon points="135,44 165,24 165,104 135,124" fill="none" stroke="#64748b" stroke-width="1.2"/>
                    <line x1="85" y1="24" x2="85" y2="104" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2.5"/>
                    <line x1="85" y1="104" x2="55" y2="124" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2.5"/>
                    <line x1="85" y1="104" x2="165" y2="104" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2.5"/>
                    <polygon points="55,44 165,24 135,124" fill="#ef4444" fill-opacity="0.2" stroke="#dc2626" stroke-width="1.8"/>
                    <polygon points="55,44 135,124 85,104" fill="#f87171" fill-opacity="0.2" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <line x1="165" y1="24" x2="85" y2="104" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <text x="95" y="136" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">${edgeLabel}</text>
                  </svg>
                </div>
              `;

              const drawEdgeSphereOnlyDiagram = (edgeLabel) => `
                <div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                  <svg viewBox="0 0 220 142" style="width:100%;max-width:240px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                    <circle cx="110" cy="72" r="40" fill="#22c55e" fill-opacity="0.18" stroke="#16a34a" stroke-width="1.8"/>
                    <polygon points="55,42 165,22 135,122" fill="#ef4444" fill-opacity="0.14" stroke="#dc2626" stroke-width="1.8"/>
                    <polygon points="55,42 135,122 85,102" fill="#f87171" fill-opacity="0.16" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <line x1="165" y1="22" x2="85" y2="102" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <circle cx="110" cy="32" r="2.6" fill="#15803d"/>
                    <circle cx="110" cy="112" r="2.6" fill="#15803d"/>
                    <line x1="110" y1="32" x2="110" y2="112" stroke="#15803d" stroke-width="1.6" stroke-dasharray="3,2"/>
                    <text x="118" y="75" font-size="9" font-weight="bold" fill="#15803d" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">直径 ${edgeLabel}</text>
                  </svg>
                </div>
              `;

              const drawEdgeSphereExplDiagram = (edgeLabel) => `
                <div style="margin:8px 0 4px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                  <svg viewBox="0 0 220 142" style="width:100%;max-width:240px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                    <polygon points="55,44 135,44 165,24 85,24" fill="#3b82f6" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,2"/>
                    <polygon points="55,44 135,44 135,124 55,124" fill="#3b82f6" fill-opacity="0.1" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,2"/>
                    <polygon points="135,44 165,24 165,104 135,124" fill="#2563eb" fill-opacity="0.14" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,2"/>
                    <line x1="85" y1="24" x2="85" y2="104" stroke="#2563eb" stroke-width="1" stroke-dasharray="3,2.5"/>
                    <line x1="85" y1="104" x2="55" y2="124" stroke="#2563eb" stroke-width="1" stroke-dasharray="3,2.5"/>
                    <line x1="85" y1="104" x2="165" y2="104" stroke="#2563eb" stroke-width="1" stroke-dasharray="3,2.5"/>
                    <circle cx="110" cy="74" r="40" fill="#22c55e" fill-opacity="0.18" stroke="#16a34a" stroke-width="1.8"/>
                    <polygon points="55,44 165,24 135,124" fill="#ef4444" fill-opacity="0.18" stroke="#dc2626" stroke-width="1.8"/>
                    <polygon points="55,44 135,124 85,104" fill="#f87171" fill-opacity="0.16" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <line x1="165" y1="24" x2="85" y2="104" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
                    <text x="110" y="138" font-size="8.8" font-weight="bold" text-anchor="middle" fill="#0f172a">赤：正四面体／青：三角錐／緑：辺接球（${edgeLabel}）</text>
                  </svg>
                </div>
              `;

              const a = Math.floor(Math.random() * 5) + 2;

              if (pattern === 0) {
                const ans = formatCoeffSqrt(a, 3, 6);
                return {
                  pattern: 0,
                  problem:
                    `<div>1辺の長さが $${a}\\text{ cm}$ の正四面体 $\\text{OABC}$ の高さを求めなさい。</div>` +
                    drawTetraDiagram({ a: `a=${a}`, h: "h", base: `${a}cm` }),
                  answer: `<strong>$${ans}\\text{ cm}$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 正四面体の高さの公式は $h = \\dfrac{\\sqrt{6}}{3}a$ です。<br>` +
                    `2. $a = ${a}$ を代入すると $h = \\dfrac{\\sqrt{6}}{3} \\times ${a}$。<br>` +
                    `3. 整理すると <strong>$${ans}\\text{ cm}$</strong> です。`
                };
              }

              if (pattern === 1) {
                const a3 = a * a * a;
                const ans = formatCoeffSqrt(a3, 12, 2);
                return {
                  pattern: 1,
                  problem:
                    `<div>1辺の長さが $${a}\\text{ cm}$ の正四面体 $\\text{OABC}$ の体積を求めなさい。</div>` +
                    drawTetraDiagram({ a: `a=${a}`, h: "h", base: `${a}cm` }),
                  answer: `<strong>$${ans}\\text{ cm}^3$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 正四面体の体積の公式は $V = \\dfrac{\\sqrt{2}}{12}a^3$ です。<br>` +
                    `2. $a = ${a}$ を代入すると $V = \\dfrac{\\sqrt{2}}{12} \\times ${a}^3 = \\dfrac{\\sqrt{2}}{12} \\times ${a3}$。<br>` +
                    `3. 約分して整理すると <strong>$${ans}\\text{ cm}^3$</strong> です。`
                };
              }

              if (pattern === 2) {
                const a2 = a * a;
                return {
                  pattern: 2,
                  problem:
                    `<div>1辺の長さが $${a}\\text{ cm}$ の正四面体 $\\text{OABC}$ の表面積を求めなさい。</div>` +
                    drawTetraDiagram({ a: `a=${a}`, h: "h", base: `${a}cm` }),
                  answer: `<strong>$${a2}\\sqrt{3}\\text{ cm}^2$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 正四面体の表面積は正三角形4枚分なので $S = \\sqrt{3}a^2$ です。<br>` +
                    `2. $a = ${a}$ を代入すると $S = \\sqrt{3} \\times ${a}^2 =$ <strong>$${a2}\\sqrt{3}\\text{ cm}^2$</strong> です。`
                };
              }

              if (pattern === 3) {
                const sArea = a * a;
                return {
                  pattern: 3,
                  problem:
                    `<div>表面積が $${sArea}\\sqrt{3}\\text{ cm}^2$ の正四面体 $\\text{OABC}$ の1辺の長さを求めなさい。</div>` +
                    drawTetraDiagram({ a: "a", h: "h", base: "a" }),
                  answer: `<strong>$${a}\\text{ cm}$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 正四面体の表面積の公式 $S = \\sqrt{3}a^2$ に代入します。<br>` +
                    `2. $\\sqrt{3}a^2 = ${sArea}\\sqrt{3}$ より $a^2 = ${sArea}$。<br>` +
                    `3. $a > 0$ なので <strong>$${a}\\text{ cm}$</strong> です。`
                };
              }

              if (pattern === 4) {
                const ans = formatCoeffSqrt(a, 12, 6);
                return {
                  pattern: 4,
                  problem:
                    `<div>1辺の長さが $${a}\\text{ cm}$ の正四面体 $\\text{OABC}$ に内接する球の半径 $r$ を求めなさい。</div>` +
                    drawInscribedSphereDiagram(`a=${a}cm`),
                  answer: `<strong>$${ans}\\text{ cm}$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 高さ $h = \\dfrac{\\sqrt{6}}{3}a$ に対して、内接球半径は $r = \\dfrac{1}{4}h = \\dfrac{\\sqrt{6}}{12}a$ です。<br>` +
                    `2. $a = ${a}$ を代入して整理すると <strong>$${ans}\\text{ cm}$</strong> です。`
                };
              }

              if (pattern === 5) {
                const ans = formatCoeffSqrt(a, 4, 6);
                return {
                  pattern: 5,
                  problem:
                    `<div>1辺の長さが $${a}\\text{ cm}$ の正四面体 $\\text{OABC}$ に外接する球の半径 $R$ を求めなさい。</div>` +
                    drawCircumSphereDiagram(`a=${a}cm`),
                  answer: `<strong>$${ans}\\text{ cm}$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 高さ $h = \\dfrac{\\sqrt{6}}{3}a$ に対して、外接球半径は $R = \\dfrac{3}{4}h = \\dfrac{\\sqrt{6}}{4}a$ です。<br>` +
                    `2. $a = ${a}$ を代入して整理すると <strong>$${ans}\\text{ cm}$</strong> です。`
                };
              }

              if (pattern === 6) {
                const cubeVol = a * a * a;
                return {
                  pattern: 6,
                  problem:
                    `<div>1辺の長さが $${a}\\text{ cm}$ の立方体の対角線を結んでできる正四面体をもとにした<strong>立方体の体積</strong>を求めなさい。</div>` +
                    drawCubeTetraDiagram(`立方体の1辺 = ${a}cm`),
                  answer: `<strong>$${cubeVol}\\text{ cm}^3$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 立方体の1辺が $${a}\\text{ cm}$ なので、立方体の体積は $${a}^3 =$ <strong>$${cubeVol}\\text{ cm}^3$</strong> です。<br>` +
                    `2. （参考：正四面体の体積はその $\\dfrac{1}{3}$ です。）`
                };
              }

              const a3 = a * a * a;
              const num = a3;
              const den = 6;
              const g = gcd(num, den);
              const n = num / g;
              const d = den / g;
              const volTex = d === 1 ? `${n}\\pi` : `\\dfrac{${n}\\pi}{${d}}`;
              return {
                pattern: 7,
                problem:
                  `<div>1辺の長さが $${a}\\text{ cm}$ の立方体の対角線を結んでできる正四面体の<strong>辺接球の体積</strong>を求めなさい。</div>` +
                  drawEdgeSphereOnlyDiagram(`${a}cm`),
                answer: `<strong>$${volTex}\\text{ cm}^3$</strong>`,
                explanation:
                  `【解説】<br>` +
                  `1. 辺接球の直径は立方体の1辺と等しいので、直径 $= ${a}\\text{ cm}$、半径 $r = \\dfrac{${a}}{2}\\text{ cm}$ です。<br>` +
                  `2. 球の体積の公式 $V = \\dfrac{4}{3}\\pi r^3$ に代入すると、$V = \\dfrac{4}{3}\\pi \\left(\\dfrac{${a}}{2}\\right)^3 = \\dfrac{\\pi}{6} \\times ${a3} =$ <strong>$${volTex}\\text{ cm}^3$</strong> です。` +
                  drawEdgeSphereExplDiagram(`a=${a}cm`)
              };
            },
            problem: "1辺の長さが $6\\text{ cm}$ の正四面体 $\\text{OABC}$ の体積を求めなさい。",
            answer: "<strong>$18\\sqrt{2}\\text{ cm}^3$</strong>",
            explanation:
              "【解説】<br>" +
              "1. 正四面体の体積の公式は $V = \\dfrac{\\sqrt{2}}{12}a^3$ です。<br>" +
              "2. $a = 6$ を代入すると $V = \\dfrac{\\sqrt{2}}{12} \\times 6^3 = \\dfrac{\\sqrt{2}}{12} \\times 216$。<br>" +
              "3. 約分して計算すると <strong>$18\\sqrt{2}\\text{ cm}^3$</strong> です。"
          },
                    "全ての長さが等しい正四角錐": {
            category: "立体図形",
            level: "難関私立",
            formula: `
              <div style="line-height: 1.75;">
                <strong>全ての長さが等しい正四角錐（底面・側稜がすべて $a$）：</strong><br>
                ・<strong>高さ</strong>：$h = \\dfrac{\\sqrt{2}}{2}a$<br>
                ・<strong>角度</strong>：$\\angle\\text{AOC} = \\angle\\text{BOD} = 90^\\circ$

                <div style="margin: 10px 0 8px 0; padding: 6px 10px; border-left: 3px solid #2563eb; font-size: 0.92em;">
                  <strong>＜高さの導出＞</strong><br>
                  底面 $\\text{ABCD}$ は1辺 $a$ の正方形なので、対角線 $AC = \\sqrt{2}a$、中心 $\\text{H}$ までの距離は $AH = \\dfrac{\\sqrt{2}}{2}a$。<br>
                  直角三角形 $\\triangle\\text{OAH}$ で三平方の定理より：<br>
                  $h = \\sqrt{OA^2 - AH^2} = \\sqrt{a^2 - \\left(\\dfrac{\\sqrt{2}}{2}a\\right)^2} = \\sqrt{\\dfrac{1}{2}a^2} = \\dfrac{\\sqrt{2}}{2}a$<br>
                  また、$OA = OC = a$、$AC = \\sqrt{2}a$ より $OA^2 + OC^2 = AC^2$ となるため、<strong>$\\triangle\\text{OAC}$ は直角二等辺三角形（$\\angle\\text{AOC} = 90^\\circ$）</strong>です。
                </div>

                <div style="margin: 10px 0 8px 0; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; text-align: center; color: #0f172a; color-scheme: light;">
                  <svg viewBox="0 0 220 136" style="width: 100%; max-width: 248px; height: auto; display: block; margin: 0 auto; background: #ffffff;">
                    <polygon points="56,94 146,94 176,74 86,74" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.3"/>
                    <line x1="86" y1="74" x2="146" y2="94" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2.5"/>
                    <polygon points="116,16 56,94 146,94" fill="#dbeafe" fill-opacity="0.28" stroke="#2563eb" stroke-width="1.4"/>
                    <polygon points="116,16 146,94 176,74" fill="#bfdbfe" fill-opacity="0.28" stroke="#2563eb" stroke-width="1.4"/>
                    <line x1="116" y1="16" x2="86" y2="74" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2.5"/>
                    <polygon points="116,16 56,94 176,74" fill="#10b981" fill-opacity="0.28" stroke="#059669" stroke-width="2"/>
                    <line x1="56" y1="94" x2="176" y2="74" stroke="#059669" stroke-width="1.5" stroke-dasharray="3.5,2.5"/>
                    <line x1="116" y1="16" x2="116" y2="84" stroke="#dc2626" stroke-width="1.7" stroke-dasharray="3.5,2.5"/>
                    <circle cx="116" cy="84" r="2.3" fill="#dc2626"/>
                    <text x="116" y="11" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">O</text>
                    <text x="48" y="98" font-size="9.5" font-weight="bold" text-anchor="end" fill="#0f172a">A</text>
                    <text x="148" y="107" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">B</text>
                    <text x="183" y="77" font-size="9.5" font-weight="bold" text-anchor="start" fill="#0f172a">C</text>
                    <text x="79" y="72" font-size="9.5" font-weight="bold" text-anchor="end" fill="#475569">D</text>
                    <text x="123" y="91" font-size="9" font-weight="bold" fill="#dc2626">H</text>
                    <text x="106" y="54" font-size="9" font-weight="bold" fill="#dc2626">h</text>
                    <text x="156" y="52" font-size="9.5" font-weight="bold" fill="#059669">a</text>
                    <text x="116" y="128" font-size="8.5" font-weight="bold" text-anchor="middle" fill="#059669">強調：△OAC（∠AOC = 90°）</text>
                  </svg>
                </div>
              </div>
            `,
            selfCheck: [
              "高さ（√2/2・a）と ∠AOC＝∠BOD＝90° を即座に導けるか？",
              "内接球半径は AD・BC の中点を通る断面 △OPQ の内接円、外接球半径は △OAC の外接円の半径として求められるか？",
              "平面 AEMF による切断で、△OAC におけるメネラウスの定理から OI:IH を求め、△OEF∽△OBD を利用できているか？"
            ],
            _lastPattern: -1,
            generateRandom: function () {
              const candidates = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((p) => p !== this._lastPattern);
              const pattern = candidates[Math.floor(Math.random() * candidates.length)];
              this._lastPattern = pattern;

              const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
              const formatCoeffSqrt = (num, den, root) => {
                if (num === 0) return "0";
                const g = gcd(num, den);
                const n = num / g;
                const d = den / g;
                const rootTex = root === 1 ? "" : `\\sqrt{${root}}`;
                const coeffTex = n === 1 && root !== 1 ? "" : `${n}`;
                if (d === 1) return `${coeffTex}${rootTex}`;
                return `\\dfrac{${coeffTex}${rootTex}}{${d}}`;
              };
              const formatFractionParts = (num, den, root) => {
                if (num === 0) return { isFrac: false, plain: "0" };
                const g = gcd(num, den);
                const n = num / g;
                const d = den / g;
                const rootStr = root === 1 ? "" : `√${root}`;
                const coeffStr = n === 1 && root !== 1 ? "" : `${n}`;
                const numerator = `${coeffStr}${rootStr}`;
                if (d === 1) return { isFrac: false, plain: numerator };
                return { isFrac: true, numerator, denominator: `${d}` };
              };

              const drawPyramidDiagram = (labels, cutOption = null, sphereOption = null) => {
                let cutSvg = "";
                if (cutOption) {
                  const { mRatio, tRatio } = cutOption;
                  const Mx = 116 + (176 - 116) * mRatio;
                  const My = 16 + (74 - 16) * mRatio;
                  const Ex = 116 + (146 - 116) * tRatio;
                  const Ey = 16 + (94 - 16) * tRatio;
                  const Fx = 116 + (86 - 116) * tRatio;
                  const Fy = 16 + (74 - 16) * tRatio;
                  cutSvg = `
                    <polygon points="56,94 ${Ex.toFixed(1)},${Ey.toFixed(1)} ${Mx.toFixed(1)},${My.toFixed(1)} ${Fx.toFixed(1)},${Fy.toFixed(1)}" fill="#f59e0b" fill-opacity="0.32" stroke="#d97706" stroke-width="1.6"/>
                    <circle cx="${Ex.toFixed(1)}" cy="${Ey.toFixed(1)}" r="2.2" fill="#d97706"/>
                    <circle cx="${Mx.toFixed(1)}" cy="${My.toFixed(1)}" r="2.2" fill="#d97706"/>
                    <circle cx="${Fx.toFixed(1)}" cy="${Fy.toFixed(1)}" r="2.2" fill="#d97706"/>
                    <text x="${(Ex + 6).toFixed(1)}" y="${(Ey + 4).toFixed(1)}" font-size="9" font-weight="bold" fill="#b45309">E</text>
                    <text x="${(Mx + 6).toFixed(1)}" y="${(My + 2).toFixed(1)}" font-size="9" font-weight="bold" fill="#b45309">M</text>
                    <text x="${(Fx - 11).toFixed(1)}" y="${(Fy + 2).toFixed(1)}" font-size="9" font-weight="bold" fill="#b45309">F</text>
                  `;
                }

                if (sphereOption === "out") {
                  return `
                    <div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                      <svg viewBox="0 0 232 162" style="width:100%;max-width:256px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                        <circle cx="116" cy="84" r="68" fill="#9333ea" fill-opacity="0.08" stroke="#9333ea" stroke-width="1.5" stroke-dasharray="4,3"/>
                        <ellipse cx="116" cy="84" rx="68" ry="18" fill="none" stroke="#9333ea" stroke-width="0.9" stroke-dasharray="3,2.5" opacity="0.65"/>
                        <polygon points="48,84 140,100 184,84 92,68" fill="#eff6ff" fill-opacity="0.5" stroke="#2563eb" stroke-width="1.4"/>
                        <line x1="116" y1="16" x2="92" y2="68" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3.5,2.5"/>
                        <polygon points="116,16 48,84 140,100" fill="#dbeafe" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.6"/>
                        <polygon points="116,16 140,100 184,84" fill="#bfdbfe" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.5"/>
                        <line x1="116" y1="16" x2="116" y2="84" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3.5,2.5"/>
                        <circle cx="116" cy="16" r="2.2" fill="#9333ea"/>
                        <circle cx="48" cy="84" r="2.2" fill="#9333ea"/>
                        <circle cx="184" cy="84" r="2.2" fill="#9333ea"/>
                        <text x="116" y="11" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">O</text>
                        <text x="41" y="88" font-size="9.5" font-weight="bold" text-anchor="end" fill="#0f172a">A</text>
                        <text x="142" y="113" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">B</text>
                        <text x="191" y="88" font-size="9.5" font-weight="bold" text-anchor="start" fill="#0f172a">C</text>
                        <text x="86" y="65" font-size="9.5" font-weight="bold" text-anchor="end" fill="#475569">D</text>
                        <text x="103" y="54" font-size="9" font-weight="bold" fill="#dc2626">${labels.h}</text>
                        <text x="159" y="51" font-size="9" font-weight="bold" fill="#0f172a">${labels.a}</text>
                        <text x="96" y="106" font-size="9" font-weight="bold" text-anchor="middle" fill="#0f172a">${labels.base}</text>
                      </svg>
                    </div>
                  `;
                }

                const sphereSvg = sphereOption === "in"
                  ? `
                    <circle cx="116" cy="64" r="20" fill="#2563eb" fill-opacity="0.24" stroke="#2563eb" stroke-width="1.6"/>
                    <ellipse cx="116" cy="64" rx="20" ry="5.5" fill="none" stroke="#1d4ed8" stroke-width="0.9" stroke-dasharray="2.5,2"/>
                    <circle cx="116" cy="84" r="2.2" fill="#1d4ed8"/>
                  `
                  : "";

                return `
                  <div style="margin:10px 0 8px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                    <svg viewBox="0 0 220 136" style="width:100%;max-width:256px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                      <polygon points="56,94 146,94 176,74 86,74" fill="#eff6ff" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.4"/>
                      <line x1="116" y1="16" x2="86" y2="74" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3.5,2.5"/>
                      <polygon points="116,16 56,94 146,94" fill="#dbeafe" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.6"/>
                      <polygon points="116,16 146,94 176,74" fill="#bfdbfe" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.5"/>
                      <line x1="116" y1="16" x2="116" y2="84" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3.5,2.5"/>
                      ${sphereSvg}
                      ${cutSvg}
                      <text x="116" y="11" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">O</text>
                      <text x="48" y="98" font-size="9.5" font-weight="bold" text-anchor="end" fill="#0f172a">A</text>
                      <text x="148" y="107" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">B</text>
                      <text x="183" y="77" font-size="9.5" font-weight="bold" text-anchor="start" fill="#0f172a">C</text>
                      <text x="79" y="72" font-size="9.5" font-weight="bold" text-anchor="end" fill="#475569">D</text>
                      <text x="103" y="54" font-size="9" font-weight="bold" fill="#dc2626">${labels.h}</text>
                      <text x="157" y="52" font-size="9" font-weight="bold" fill="#0f172a">${labels.a}</text>
                      <text x="101" y="108" font-size="9" font-weight="bold" text-anchor="middle" fill="#0f172a">${labels.base}</text>
                    </svg>
                  </div>
                `;
              };

              const drawSectionOACMenelaus = (cr, oeRatio, ebRatio) => {
                const mR = cr.p / (cr.p + cr.q);
                const Mx = 110 + (184 - 110) * mR;
                const My = 18 + (98 - 18) * mR;
                const iR = oeRatio / (oeRatio + ebRatio);
                const Iy = 18 + (98 - 18) * iR;
                return `
                  <div style="margin:8px 0 4px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                    <svg viewBox="0 0 220 124" style="width:100%;max-width:244px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                      <polygon points="110,18 36,98 184,98" fill="#10b981" fill-opacity="0.14" stroke="#059669" stroke-width="1.7"/>
                      <line x1="110" y1="18" x2="110" y2="98" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,2.5"/>
                      <line x1="36" y1="98" x2="${Mx.toFixed(1)}" y2="${My.toFixed(1)}" stroke="#d97706" stroke-width="1.8"/>
                      <circle cx="${Mx.toFixed(1)}" cy="${My.toFixed(1)}" r="2.4" fill="#d97706"/>
                      <circle cx="110" cy="${Iy.toFixed(1)}" r="2.5" fill="#dc2626"/>
                      <text x="110" y="13" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">O</text>
                      <text x="28" y="102" font-size="9.5" font-weight="bold" text-anchor="end" fill="#0f172a">A</text>
                      <text x="192" y="102" font-size="9.5" font-weight="bold" text-anchor="start" fill="#0f172a">C</text>
                      <text x="110" y="111" font-size="9" font-weight="bold" text-anchor="middle" fill="#475569">H</text>
                      <text x="${(Mx + 7).toFixed(1)}" y="${(My + 2).toFixed(1)}" font-size="9" font-weight="bold" fill="#b45309">M</text>
                      <text x="116" y="${(Iy - 3).toFixed(1)}" font-size="9" font-weight="bold" fill="#dc2626">I</text>
                      <text x="110" y="121" font-size="8.2" font-weight="bold" text-anchor="middle" fill="#059669">断面 △OAC（メネラウスの定理で OI:IH = ${oeRatio}:${ebRatio}）</text>
                    </svg>
                  </div>
                `;
              };

              const drawSectionInSphere = (a, hTex, opTex) => `
                <div style="margin:8px 0 4px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                  <svg viewBox="0 0 220 132" style="width:100%;max-width:244px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                    <polygon points="110,16 46,102 174,102" fill="#eff6ff" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.7"/>
                    <line x1="110" y1="16" x2="110" y2="102" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2.5"/>
                    <circle cx="110" cy="69.85" r="32.15" fill="#2563eb" fill-opacity="0.22" stroke="#2563eb" stroke-width="1.6"/>
                    <line x1="110" y1="69.85" x2="110" y2="102" stroke="#dc2626" stroke-width="1.6"/>
                    <line x1="110" y1="69.85" x2="135.79" y2="50.66" stroke="#dc2626" stroke-width="1.6"/>
                    <circle cx="110" cy="69.85" r="2.3" fill="#0f172a"/>
                    <text x="110" y="11" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">O</text>
                    <text x="38" y="106" font-size="9" font-weight="bold" text-anchor="end" fill="#0f172a">P(AD中点)</text>
                    <text x="182" y="106" font-size="9" font-weight="bold" text-anchor="start" fill="#0f172a">Q(BC中点)</text>
                    <text x="110" y="114" font-size="9" font-weight="bold" text-anchor="middle" fill="#475569">H</text>
                    <text x="115" y="90" font-size="8.5" font-weight="bold" fill="#dc2626">r</text>
                    <text x="126" y="66" font-size="8.5" font-weight="bold" fill="#dc2626">r</text>
                    <text x="64" y="56" font-size="8" font-weight="bold" text-anchor="end" fill="#1e40af">${opTex}</text>
                    <text x="110" y="127" font-size="8" font-weight="bold" text-anchor="middle" fill="#475569">断面 △OPQ（PQ = ${a}cm、OH = ${hTex}cm）</text>
                  </svg>
                </div>
              `;

              const drawSectionOutSphere = (a, rParts) => {
                const rSvg = rParts.isFrac
                  ? `
                    <text x="114" y="46" font-size="8.5" font-weight="bold" text-anchor="end" fill="#dc2626">R=</text>
                    <text x="128" y="41" font-size="8" font-weight="bold" text-anchor="middle" fill="#dc2626">${rParts.numerator}</text>
                    <line x1="116" y1="44" x2="140" y2="44" stroke="#dc2626" stroke-width="1.1"/>
                    <text x="128" y="53" font-size="8" font-weight="bold" text-anchor="middle" fill="#dc2626">${rParts.denominator}</text>
                  `
                  : `<text x="115" y="47" font-size="8.5" font-weight="bold" fill="#dc2626">R=${rParts.plain}</text>`;

                return `
                  <div style="margin:8px 0 4px 0;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px;">
                    <svg viewBox="0 0 220 138" style="width:100%;max-width:244px;height:auto;display:block;margin:0 auto;background:#ffffff;">
                      <circle cx="110" cy="70" r="54" fill="#9333ea" fill-opacity="0.1" stroke="#9333ea" stroke-width="1.5" stroke-dasharray="4,3"/>
                      <polygon points="110,16 56,70 164,70" fill="#10b981" fill-opacity="0.18" stroke="#059669" stroke-width="1.8"/>
                      <line x1="110" y1="16" x2="110" y2="70" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2.5"/>
                      <circle cx="110" cy="16" r="2.2" fill="#9333ea"/>
                      <circle cx="56" cy="70" r="2.2" fill="#9333ea"/>
                      <circle cx="164" cy="70" r="2.2" fill="#9333ea"/>
                      <circle cx="110" cy="70" r="2.6" fill="#0f172a"/>
                      <text x="110" y="11" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f172a">O</text>
                      <text x="48" y="74" font-size="9.5" font-weight="bold" text-anchor="end" fill="#0f172a">A</text>
                      <text x="172" y="74" font-size="9.5" font-weight="bold" text-anchor="start" fill="#0f172a">C</text>
                      <text x="110" y="83" font-size="9" font-weight="bold" text-anchor="middle" fill="#0f172a">H（外心）</text>
                      ${rSvg}
                      <text x="77" y="41" font-size="8.5" font-weight="bold" text-anchor="end" fill="#059669">${a}cm</text>
                      <text x="110" y="133" font-size="8" font-weight="bold" text-anchor="middle" fill="#6b21a8">対称断面 △OAC と外接円（∠AOC = 90°）</text>
                    </svg>
                  </div>
                `;
              };

              const a = Math.floor(Math.random() * 5) + 2;
              const cutRatios = [
                { p: 1, q: 1 },
                { p: 1, q: 2 },
                { p: 2, q: 1 }
              ];
              const cr = cutRatios[Math.floor(Math.random() * cutRatios.length)];
              const mNum = cr.p;
              const mDen = cr.p + cr.q;
              const tNum = 2 * mNum;
              const tDen = mNum + mDen;
              const gt = gcd(tNum, tDen);
              const tn = tNum / gt;
              const td = tDen / gt;
              const oeRatio = tn;
              const ebRatio = td - tn;
              const mRatio = mNum / mDen;
              const tRatio = tn / td;

              const omTex = formatCoeffSqrt(a * mNum, mDen, 1);
              const oeTex = formatCoeffSqrt(a * tn, td, 1);
              const ahTex = formatCoeffSqrt(a, 2, 2);

              if (pattern === 0) {
                const ans = formatCoeffSqrt(a, 2, 2);
                return {
                  pattern: 0,
                  problem:
                    `<div>全ての辺の長さが $${a}\\text{ cm}$ の正四角錐 $\\text{O-ABCD}$ の高さを求めなさい。</div>` +
                    drawPyramidDiagram({ a: `a=${a}`, h: "h", base: `${a}cm` }),
                  answer: `<strong>$${ans}\\text{ cm}$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 底面は1辺 $${a}\\text{ cm}$ の正方形なので、対角線 $\\text{AC} = ${a}\\sqrt{2}\\text{ cm}$、その半分は $\\text{AH} = ${ahTex}\\text{ cm}$ です。<br>` +
                    `2. 直角三角形 $\\triangle\\text{OAH}$ で三平方の定理より、$\\text{OH} = \\sqrt{${a}^2 - \\left(${ahTex}\\right)^2} =$ <strong>$${ans}\\text{ cm}$</strong> です。`
                };
              }

              if (pattern === 1) {
                const target = Math.random() < 0.5 ? "\\angle\\text{AOC}" : "\\angle\\text{BOD}";
                return {
                  pattern: 1,
                  problem:
                    `<div>全ての辺の長さが $${a}\\text{ cm}$ の正四角錐 $\\text{O-ABCD}$ において、$${target}$ の大きさを求めなさい。</div>` +
                    drawPyramidDiagram({ a: `a=${a}`, h: "h", base: `${a}cm` }),
                  answer: `<strong>$90^\\circ$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 側稜はすべて $${a}\\text{ cm}$、底面の対角線は $${a}\\sqrt{2}\\text{ cm}$ です。<br>` +
                    `2. 三平方の定理の逆より $${a}^2 + ${a}^2 = (${a}\\sqrt{2})^2$ が成り立つため、<strong>$90^\\circ$</strong> です。`
                };
              }

              if (pattern === 2) {
                const a2 = a * a;
                return {
                  pattern: 2,
                  problem:
                    `<div>全ての辺の長さが $${a}\\text{ cm}$ の正四角錐 $\\text{O-ABCD}$ の表面積を求めなさい。</div>` +
                    drawPyramidDiagram({ a: `a=${a}`, h: "h", base: `${a}cm` }),
                  answer: `<strong>$${a2} + ${a2}\\sqrt{3}\\text{ cm}^2$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 底面は1辺 $${a}\\text{ cm}$ の正方形なので、面積は $${a}^2 = ${a2}\\text{ cm}^2$。<br>` +
                    `2. 側面は1辺 $${a}\\text{ cm}$ の正三角形が4枚なので、$4 \\times \\dfrac{\\sqrt{3}}{4} \\times ${a}^2 = ${a2}\\sqrt{3}\\text{ cm}^2$。<br>` +
                    `3. 合計して展開した形で表すと <strong>$${a2} + ${a2}\\sqrt{3}\\text{ cm}^2$</strong> です。`
                };
              }

              if (pattern === 3) {
                const a2 = a * a;
                const a3 = a * a * a;
                const ans = formatCoeffSqrt(a3, 6, 2);
                return {
                  pattern: 3,
                  problem:
                    `<div>全ての辺の長さが $${a}\\text{ cm}$ の正四角錐 $\\text{O-ABCD}$ の体積を求めなさい。</div>` +
                    drawPyramidDiagram({ a: `a=${a}`, h: "h", base: `${a}cm` }),
                  answer: `<strong>$${ans}\\text{ cm}^3$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 底面積は $${a}^2 = ${a2}\\text{ cm}^2$、高さは $${ahTex}\\text{ cm}$ です。<br>` +
                    `2. 体積 $V = \\dfrac{1}{3} \\times ${a2} \\times ${ahTex} =$ <strong>$${ans}\\text{ cm}^3$</strong> です。`
                };
              }

              if (pattern === 4) {
                const g = gcd(a, 4);
                const n = a / g;
                const d = 4 / g;
                const numTex = n === 1 ? "\\sqrt{6}-\\sqrt{2}" : `${n}(\\sqrt{6}-\\sqrt{2})`;
                const ans = d === 1 ? numTex : `\\dfrac{${numTex}}{${d}}`;
                const opTex = formatCoeffSqrt(a, 2, 3);
                return {
                  pattern: 4,
                  problem:
                    `<div>全ての辺の長さが $${a}\\text{ cm}$ の正四角錐 $\\text{O-ABCD}$ に内接する球の半径 $r$ を求めなさい。</div>` +
                    drawPyramidDiagram({ a: `a=${a}`, h: "h", base: `${a}cm` }, null, "in"),
                  answer: `<strong>$${ans}\\text{ cm}$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 辺 $\\text{AD}, \\text{BC}$ の中点をそれぞれ $\\text{P}, \\text{Q}$ とし、3点 $\\text{O, P, Q}$ を通る断面 $\\triangle\\text{OPQ}$ で切ります。<br>` +
                    `2. 底辺 $\\text{PQ} = ${a}\\text{ cm}$、高さ $\\text{OH} = ${ahTex}\\text{ cm}$、側面（正三角形）の高さより $\\text{OP} = \\text{OQ} = ${opTex}\\text{ cm}$ です。<br>` +
                    `3. $\\triangle\\text{OPQ}$ の面積は $\\dfrac{1}{2} \\times ${a} \\times ${ahTex}$、3辺の和は $${a} + 2 \\times ${opTex} = ${a}(1+\\sqrt{3})\\text{ cm}$。<br>` +
                    `4. 内接円の公式（面積 $= \\dfrac{1}{2}r \\times$ 周の長さ）より $r = \\dfrac{${a} \\times ${ahTex}}{${a}(1+\\sqrt{3})} = \\dfrac{\\sqrt{2}}{2(\\sqrt{3}+1)} \\times ${a}$。<br>` +
                    `5. 有理化すると <strong>$${ans}\\text{ cm}$</strong> です。` +
                    drawSectionInSphere(a, ahTex, opTex)
                };
              }

              if (pattern === 5) {
                const ans = formatCoeffSqrt(a, 2, 2);
                const rParts = formatFractionParts(a, 2, 2);
                return {
                  pattern: 5,
                  problem:
                    `<div>全ての辺の長さが $${a}\\text{ cm}$ の正四角錐 $\\text{O-ABCD}$ に外接する球の半径 $R$ を求めなさい。</div>` +
                    drawPyramidDiagram({ a: `a=${a}`, h: "h", base: `${a}cm` }, null, "out"),
                  answer: `<strong>$${ans}\\text{ cm}$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 3点 $\\text{O, A, C}$ を通る対称断面 $\\triangle\\text{OAC}$ と外接球の切り口（外接円）を考えます。<br>` +
                    `2. $\\angle\\text{AOC} = 90^\\circ$ の直角二等辺三角形なので、斜辺 $\\text{AC} = ${a}\\sqrt{2}\\text{ cm}$ が外接円の直径となります。<br>` +
                    `3. したがって、中心は底面の中心 $\\text{H}$、半径は $R = \\dfrac{\\text{AC}}{2} =$ <strong>$${ans}\\text{ cm}$</strong> です。` +
                    drawSectionOutSphere(a, rParts)
                };
              }

              if (pattern === 6) {
                const sumSq = mDen * mDen + mNum * mNum;
                const ans = formatCoeffSqrt(a, mDen, sumSq);
                return {
                  pattern: 6,
                  problem:
                    `<div>全ての辺の長さが $${a}\\text{ cm}$ の正四角錐 $\\text{O-ABCD}$ において、辺 $\\text{OC}$ 上に $\\text{OM}:\\text{MC} = ${cr.p}:${cr.q}$ となる点 $\\text{M}$ をとる。$\\text{AM}$ の長さを求めなさい。</div>` +
                    drawPyramidDiagram({ a: `a=${a}`, h: "h", base: `${a}cm` }, { mRatio, tRatio }),
                  answer: `<strong>$${ans}\\text{ cm}$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. $\\text{OC} = ${a}\\text{ cm}$ より、$\\text{OM} = ${omTex}\\text{ cm}$ です。<br>` +
                    `2. $\\angle\\text{AOC} = 90^\\circ$ より、$\\triangle\\text{OAM}$ で三平方の定理を使うと、$\\text{AM} = \\sqrt{${a}^2 + \\left(${omTex}\\right)^2} =$ <strong>$${ans}\\text{ cm}$</strong> です。`
                };
              }

              if (pattern === 7) {
                return {
                  pattern: 7,
                  problem:
                    `<div>全ての辺の長さが $${a}\\text{ cm}$ の正四角錐 $\\text{O-ABCD}$ において、辺 $\\text{OC}$ 上に $\\text{OM}:\\text{MC} = ${cr.p}:${cr.q}$ となる点 $\\text{M}$ をとり、$\\text{OE}=\\text{OF}$ となるように平面 $\\text{AEMF}$ で切断した。$\\text{OE}:\\text{EB}$ を求めなさい。</div>` +
                    drawPyramidDiagram({ a: `a=${a}`, h: "h", base: `${a}cm` }, { mRatio, tRatio }),
                  answer: `<strong>$${oeRatio}:${ebRatio}$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 高さ $\\text{OH}$ と平面 $\\text{AEMF}$ の交点を $\\text{I}$ とし、断面 $\\triangle\\text{OHC}$ と直線 $\\text{AIM}$ について<strong>メネラウスの定理</strong>を適用します。<br>` +
                    `2. $\\dfrac{\\text{HA}}{\\text{AC}} \\times \\dfrac{\\text{CM}}{\\text{MO}} \\times \\dfrac{\\text{OI}}{\\text{IH}} = 1$。<br>` +
                    `3. $\\text{HA}:\\text{AC} = 1:2$、$\\text{CM}:\\text{MO} = ${cr.q}:${cr.p}$ より $\\dfrac{1}{2} \\times \\dfrac{${cr.q}}{${cr.p}} \\times \\dfrac{\\text{OI}}{\\text{IH}} = 1$ となるので、$\\text{OI}:\\text{IH} = ${oeRatio}:${ebRatio}$。<br>` +
                    `4. $\\text{OE}=\\text{OF}$ より $\\text{EF} \\parallel \\text{BD}$ なので $\\triangle\\text{OEF} \\sim \\triangle\\text{OBD}$。したがって $\\text{OI}:\\text{IH} = \\text{OE}:\\text{EB} = \\text{OF}:\\text{FD}$ より、$\\text{OE}:\\text{EB} =$ <strong>$${oeRatio}:${ebRatio}$</strong> です。` +
                    drawSectionOACMenelaus(cr, oeRatio, ebRatio)
                };
              }

              if (pattern === 8) {
                const num = a * a * tn;
                const den = 2 * mDen * td;
                const rad = 2 * (mDen * mDen + mNum * mNum);
                let out = 1, rem = rad;
                for (let k = 2; k * k <= rem; k++) {
                  while (rem % (k * k) === 0) { out *= k; rem /= (k * k); }
                }
                const ans = formatCoeffSqrt(num * out, den, rem);
                const amTex = formatCoeffSqrt(a, mDen, mDen * mDen + mNum * mNum);
                const efTex = formatCoeffSqrt(a * tn, td, 2);
                return {
                  pattern: 8,
                  problem:
                    `<div>全ての辺の長さが $${a}\\text{ cm}$ の正四角錐 $\\text{O-ABCD}$ において、辺 $\\text{OC}$ 上に $\\text{OM}:\\text{MC} = ${cr.p}:${cr.q}$ となる点 $\\text{M}$ をとり、$\\text{OE}=\\text{OF}$ となるように平面 $\\text{AEMF}$ で切断した。四角形 $\\text{AEMF}$ の面積を求めなさい。</div>` +
                    drawPyramidDiagram({ a: `a=${a}`, h: "h", base: `${a}cm` }, { mRatio, tRatio }),
                  answer: `<strong>$${ans}\\text{ cm}^2$</strong>`,
                  explanation:
                    `【解説】<br>` +
                    `1. 対称性より $\\text{AM} \\perp \\text{EF}$ なので、面積は $S = \\dfrac{1}{2} \\times \\text{AM} \\times \\text{EF}$。<br>` +
                    `2. $\\text{AM} = ${amTex}\\text{ cm}$、$\\text{OE} = ${oeTex}\\text{ cm}$ なので $\\text{EF} = \\sqrt{2}\\,\\text{OE} = ${efTex}\\text{ cm}$。<br>` +
                    `3. 計算すると $S = \\dfrac{1}{2} \\times ${amTex} \\times ${efTex} =$ <strong>$${ans}\\text{ cm}^2$</strong> です。`
                };
              }

              const pNum = mNum * tn * tn;
              const vDen = mDen * td * td;
              const qNum = vDen - pNum;
              const gp = gcd(pNum, qNum);
              const pr = pNum / gp;
              const qr = qNum / gp;
              return {
                pattern: 9,
                problem:
                  `<div>全ての辺の長さが $${a}\\text{ cm}$ の正四角錐 $\\text{O-ABCD}$ において、辺 $\\text{OC}$ 上に $\\text{OM}:\\text{MC} = ${cr.p}:${cr.q}$ となる点 $\\text{M}$ をとり、$\\text{OE}=\\text{OF}$ となるように平面 $\\text{AEMF}$ で切断した。頂点 $\\text{O}$ を含む立体 $\\text{P}$ と、頂点 $\\text{C}$ を含む立体 $\\text{Q}$ の体積比 $\\text{P}:\\text{Q}$ を求めなさい。</div>` +
                  drawPyramidDiagram({ a: `a=${a}`, h: "h", base: `${a}cm` }, { mRatio, tRatio }),
                answer: `<strong>$${pr}:${qr}$</strong>`,
                explanation:
                  `【解説】<br>` +
                  `1. <strong>全体の正四角錐 $\\text{O-ABCD}$ を2つの三角錐に分ける</strong><br>` +
                  `　対角線 $\\text{AC}$ で底面を2等分すると、$\\text{O-ABCD}$ は合同な2つの三角錐 <strong>$\\text{O-ABC}$</strong> と <strong>$\\text{O-ACD}$</strong> に分かれます。よって、$V_{\\text{O-ABC}} = V_{\\text{O-ACD}} = \\dfrac{1}{2}V_{\\text{全体}}$ です。<br>` +
                  `2. <strong>頂点 $\\text{O}$ を含む立体 $\\text{P}$（四角錐 $\\text{O-AEMF}$）も2つに分ける</strong><br>` +
                  `　平面 $\\text{OAC}$ で切ると、立体 $\\text{P}$ は <strong>$\\text{O-AEM}$</strong> と <strong>$\\text{O-AFM}$</strong> の2つに分かれます。対称性より2つの体積は等しいです。<br>` +
                  `3. <strong>「頂点 $\\text{O}$ を共有する三角錐の体積比＝3辺の比の積」を使う</strong><br>` +
                  `　・$\\text{O-AEM}$ と $\\text{O-ABC}$ の比較：<br>` +
                  `　　$\\dfrac{V_{\\text{O-AEM}}}{V_{\\text{O-ABC}}} = \\dfrac{\\text{OA}}{\\text{OA}} \\times \\dfrac{\\text{OE}}{\\text{OB}} \\times \\dfrac{\\text{OM}}{\\text{OC}} = 1 \\times \\dfrac{${tn}}{${td}} \\times \\dfrac{${mNum}}{${mDen}}$<br>` +
                  `　※ここで、断面の $\\triangle\\text{OAC}$ でメネラウスの定理を使うと $\\text{OI}:\\text{IH} = ${oeRatio}:${ebRatio}$ となり、$\\triangle\\text{OEF}\\sim\\triangle\\text{OBD}$ より $\\text{OE}:\\text{OB} = ${tn}:${td}$ です。<br>` +
                  `4. <strong>立体 $\\text{P}$ 全体の割合を求める</strong><br>` +
                  `　・$V_{\\text{O-AEM}} = \\dfrac{${tn * mNum}}{${td * mDen}} \\times \\dfrac{1}{2}V_{\\text{全体}}$<br>` +
                  `　・$V_{\\text{O-AFM}}$ も同じ大きさなので、2つ合わせて $V_P = 2 \\times \\dfrac{${tn * mNum}}{${td * mDen}} \\times \\dfrac{1}{2}V_{\\text{全体}} = \\dfrac{${pNum}}{${vDen}}V_{\\text{全体}}$ となります。<br>` +
                  `　（分子の計算：$\\text{O-AEM}$ は $\\text{OE}/\\text{OB}$ を1回使い、$\\text{O-AEMF}$ のように $\\text{E, F}$ が両方 $\\text{OB, OD}$ 上で等距離のとき、$\\text{O-AEF}$ と $\\text{O-MEF}$ に分けて $\\left(\\dfrac{\\text{OE}}{\\text{OB}}\\right)^2 \\times \\dfrac{\\text{OM}}{\\text{OC}} = \\left(\\dfrac{${tn}}{${td}}\\right)^2 \\times \\dfrac{${mNum}}{${mDen}} = \\dfrac{${pNum}}{${vDen}}$ としても同じ結果が得られます。）<br>` +
                  `5. <strong>残りの立体 $\\text{Q}$ の割合と比を求める</strong><br>` +
                  `　$V_Q = V_{\\text{全体}} - V_P = \\left(1 - \\dfrac{${pNum}}{${vDen}}\\right)V_{\\text{全体}} = \\dfrac{${qNum}}{${vDen}}V_{\\text{全体}}$。<br>` +
                  `　よって、$V_P : V_Q = ${pNum} : ${qNum}$。最大公約数 ${gp} で約分すると <strong>$${pr}:${qr}$</strong> です。`
              };
            },
            problem: "全ての辺の長さが $6\\text{ cm}$ の正四角錐 $\\text{O-ABCD}$ の高さを求めなさい。",
            answer: "<strong>$3\\sqrt{2}\\text{ cm}$</strong>",
            explanation:
              "【解説】<br>" +
              "1. 底面は1辺 $6\\text{ cm}$ の正方形なので、対角線 $\\text{AC} = 6\\sqrt{2}\\text{ cm}$、その半分は $\\text{AH} = 3\\sqrt{2}\\text{ cm}$ です。<br>" +
              "2. 直角三角形 $\\triangle\\text{OAH}$ で三平方の定理より、$\\text{OH} = \\sqrt{6^2 - (3\\sqrt{2})^2} =$ <strong>$3\\sqrt{2}\\text{ cm}$</strong> です。"
          },
    };
})();
