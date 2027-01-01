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
    };
})();
