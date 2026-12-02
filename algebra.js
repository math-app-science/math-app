window.FORMULAS = window.FORMULAS || {};

Object.assign(window.FORMULAS, {
    "因数分解": {
        category: "数式",
        level: "基礎",
        formula: "【因数分解の手順と方針】<br>" +
                 "① まずは共通因数でくくる。<br>" +
                 "② 4乗の式は 2乗の差の公式 \\(a^2 - b^2 = (a+b)(a-b)\\) を複数回利用する。<br>" +
                 "③ 複二次式（\\(x^4, x^2\\) のみ）は \\(x^2 = A\\) と置いて2次式として処理する。<br>" +
                 "④ 項を並び替えたり一部分をカタマリと見なしたりして（置き換え・平方完成など）因数分解を継続する。<br>" +
                 "⑤ 最低次の文字について降べきの順に整理する。",
        generateRandom: function() {
            const patterns = [
                function() {
                    const a = Math.floor(Math.random() * 4) + 1;
                    const b = Math.floor(Math.random() * 4) + 1;
                    return {
                        problem: `次の式を因数分解しなさい：<br>\\( x^2 + ${a + b}x + ${a * b} \\)`,
                        explanation: `【解説】<br>かけて \\(${a * b}\\)、足して \\(${a + b}\\) になる2つの数 \\(${a}\\) と \\(${b}\\) を見つけます。<br>\\(= (x + ${a})(x + ${b})\\)`
                    };
                },
                function() {
                    const a = Math.random() < 0.5 ? 2 : 3, a2 = a * a, a4 = a2 * a2;
                    return {
                        problem: `次の式を因数分解しなさい：<br>\\( x^4 - ${a4} \\)`,
                        explanation: `【解説】<br>\\(a^2 - b^2 = (a+b)(a-b)\\) の公式を2回適用します。<br>\\(= (x^2 + ${a2})(x^2 - ${a2}) = (x^2 + ${a2})(x + ${a})(x - ${a})\\)`
                    };
                },
                function() {
                    return {
                        problem: "次の式を因数分解しなさい：<br>\\( x^4 - 5x^2 + 4 \\)",
                        explanation: "【解説】<br>\\( x^2 = A \\) と置くと、\\( A^2 - 5A + 4 = (A - 1)(A - 4) \\) となります。<br>\\( A = x^2 \\) を戻して、さらに因数分解します。<br>\\(= (x^2 - 1)(x^2 - 4) = (x + 1)(x - 1)(x + 2)(x - 2)\\)"
                    };
                },
                function() {
                    return {
                        problem: "次の式を因数分解しなさい：<br>\\( x^2 - y^2 - x - y \\)",
                        explanation: "【解説】<br>前半の \\( x^2 - y^2 \\) を因数分解し、共通因数を見出します。<br>\\(= (x + y)(x - y) - (x + y)\\)<br>共通因数 \\( (x + y) \\) でくくります。<br>\\(= (x + y)(x - y - 1)\\)"
                    };
                },
                function() {
                    return {
                        problem: "次の式を因数分解しなさい：<br>\\( a^2 - b^2 + 2b - 1 \\)",
                        explanation: "【解説】<br>後ろの \\( -b^2 + 2b - 1 \\) を \\( -(b^2 - 2b + 1) = -(b - 1)^2 \\) と変形します。<br>\\(= a^2 - (b - 1)^2\\)<br>2乗の差の公式 \\( X^2 - Y^2 = (X + Y)(X - Y) \\) を使います。<br>\\(= (a + (b - 1))(a - (b - 1)) = (a + b - 1)(a - b + 1)\\)"
                    };
                }
            ];
            return patterns[Math.floor(Math.random() * patterns.length)]();
        },
        problem: "次の式を因数分解しなさい：<br>\\( x^2 - xy - 2xz - yz - 3z^2 \\)",
        explanation: "【解説】<br>次数が最も低い文字 \\( y \\) について整理します。<br>" +
                     "\\(= x^2 - 2xz - 3z^2 - xy - yz \\)<br>" +
                     "\\(= (x - 3z)(x + z) - y(x + z) \\)<br>" +
                     "\\(= (x + z)(x - 3z - y) \\)"
    },
    "展開の公式（特殊）": {
        category: "数式",
        level: "難関私立",
        formula: "【知っておくと速い展開の公式】<br>" +
                 "① \\( (a+b)^2 + (a-b)^2 = 2a^2 + 2b^2 \\)<br>" +
                 "② \\( (a+b)^2 - (a-b)^2 = 4ab \\)<br>" +
                 "③ \\( (a-b)^2 - (a+b)^2 = -4ab \\)",
        generateRandom: function() {
            const a = Math.floor(Math.random() * 5) + 2;
            const b = Math.floor(Math.random() * 4) + 1;
            return {
                problem: `次の計算をしなさい：<br>\\( \\left(\\sqrt{${a}} + \\sqrt{${b}}\\right)^2 + \\left(\\sqrt{${a}} - \\sqrt{${b}}\\right)^2 \\)`,
                explanation: `【解説】<br>1. 公式 \\( (a+b)^2 + (a-b)^2 = 2a^2 + 2b^2 \\) を適用します。<br>2. \\(= 2(\\sqrt{${a}})^2 + 2(\\sqrt{${b}})^2\\)<br>3. \\(= 2(${a}) + 2(${b})\\)<br>4. \\(= ${2*a} + ${2*b} = ${2*a + 2*b}\\)`
            };
        },
        problem: "次の計算をしなさい：<br>\\( \\left(\\sqrt{6} + \\sqrt{5}\\right)^2 + \\left(\\sqrt{6} - \\sqrt{5}\\right)^2 \\)",
        explanation: "【解説】<br>1. 公式 \\( (a+b)^2 + (a-b)^2 = 2a^2 + 2b^2 \\) を適用します。<br>" +
                     "2. \\(= 2(\\sqrt{6})^2 + 2(\\sqrt{5})^2\\)<br>" +
                     "3. \\(= 2(6) + 2(5) = 12 + 10 = 22 \\)"
    },
    "平方根の計算規則": {
        category: "数式",
        level: "基礎",
        formula: "【平方根の基本】<br>" +
                 "・ \\( a \\) の平方根：2乗すると \\( a \\) になる数<br>" +
                 "・ 大小比較：ルートがあるものとないものは、すべて2乗して比較する。<br>" +
                 "・ 整数部分と小数部分：数 \\( a \\) が \\( n < a < n+1 \\) のとき、整数部分は \\( n \\)、小数部分は \\( a - n \\)。<br><br>" +
                 "【平方根の計算規則】<br>" +
                 "① \\(\\sqrt{a} \\times \\sqrt{b} = \\sqrt{ab} \\)<br>" +
                 "② \\(\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}} \\)<br>" +
                 "③ 分母の有理化：\\(\\frac{a}{\\sqrt{b}} = \\frac{a\\sqrt{b}}{b} \\)<br>" +
                 "④ 加減は同類項として係数をまとめる。",
        generateRandom: function() {
            const list = [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 21, 22, 23, 24];
            const n = list[Math.floor(Math.random() * list.length)];
            let lowerInt = 1;
            while ((lowerInt + 1) * (lowerInt + 1) <= n) lowerInt++;
            const upperInt = lowerInt + 1;
            return {
                problem: `次の \\(\\sqrt{${n}} \\) の整数部分と小数部分を求めなさい。`,
                explanation: `【解説】<br>1. \\( ${lowerInt}^2 = ${lowerInt*lowerInt} \\)、\\( ${upperInt}^2 = ${upperInt*upperInt} \\) です。<br>2. したがって、\\( ${lowerInt} < \\sqrt{${n}} < ${upperInt} \\) が成り立ちます。<br>3. よって、整数部分は \\( ${lowerInt} \\)、小数部分は \\( \\sqrt{${n}} - ${lowerInt} \\) となります。`
            };
        },
        problem: "次の \\(\\sqrt{15} \\) の整数部分と小数部分を求めなさい。",
        explanation: "【解説】<br>1. \\( 3^2 = 9 \\)、\\( 4^2 = 16 \\) です。<br>" +
                     "2. したがって、\\( 3 < \\sqrt{15} < 4 \\) が成り立ちます。<br>" +
                     "3. よって、整数部分は \\( 3 \\)、小数部分は \\( \\sqrt{15} - 3 \\) となります。"
    },
    "平方根の有理化": {
        category: "数式",
        level: "★★ 難関私立",
        formula: "【分母が2項・3項式の場合の有理化】<br>" +
                 "・ 2項式：和と差の積の公式 \\( (a+b)(a-b) = a^2 - b^2 \\) を利用する。<br>" +
                 "・ 3項式：まず1つのカタマリとみなし、公式を2回利用して順番に有理化する。",
        generateRandom: function() {
            const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
            const isThreeTerms = Math.random() < 0.3;

            if (isThreeTerms) {
                const threeTermPatterns = [
                    {
                        problem: "\\frac{1}{1 + \\sqrt{2} + \\sqrt{3}}",
                        explanation: "【解説】<br>1. 分母の \\(1 + \\sqrt{2}\\) をひとつのカタマリとみなします。<br>" +
                                     "2. 分子・分母に \\((1 + \\sqrt{2}) - \\sqrt{3}\\) を掛けます。<br>" +
                                     "　\\(= \\frac{(1 + \\sqrt{2}) - \\sqrt{3}}{((1 + \\sqrt{2}) + \\sqrt{3})((1 + \\sqrt{2}) - \\sqrt{3})}\\)<br>" +
                                     "3. 分母を計算します。<br>" +
                                     "　\\(= \\frac{1 + \\sqrt{2} - \\sqrt{3}}{(1 + \\sqrt{2})^2 - 3} = \\frac{1 + \\sqrt{2} - \\sqrt{3}}{1 + 2\\sqrt{2} + 2 - 3} = \\frac{1 + \\sqrt{2} - \\sqrt{3}}{2\\sqrt{2}}\\)<br>" +
                                     "4. さらに分母・分子に \\(\\sqrt{2}\\) を掛けて有理化します。<br>" +
                                     "　\\(= \\frac{\\sqrt{2}(1 + \\sqrt{2} - \\sqrt{3})}{2 \\times 2} = \\frac{\\sqrt{2} + 2 - \\sqrt{6}}{4} = \\frac{2 + \\sqrt{2} - \\sqrt{6}}{4}\\)"
                    },
                    {
                        problem: "\\frac{2}{1 + \\sqrt{2} + \\sqrt{3}}",
                        explanation: "【解説】<br>1. 分母の \\(1 + \\sqrt{2}\\) をひとつのカタマリとみなします。<br>" +
                                     "2. 分子・分母に \\((1 + \\sqrt{2}) - \\sqrt{3}\\) を掛けます。<br>" +
                                     "　\\(= \\frac{2((1 + \\sqrt{2}) - \\sqrt{3})}{((1 + \\sqrt{2}) + \\sqrt{3})((1 + \\sqrt{2}) - \\sqrt{3})} = \\frac{2(1 + \\sqrt{2} - \\sqrt{3})}{2\\sqrt{2}} = \\frac{1 + \\sqrt{2} - \\sqrt{3}}{\\sqrt{2}}\\)<br>" +
                                     "3. 分母・分子に \\(\\sqrt{2}\\) を掛けて有理化します。<br>" +
                                     "　\\(= \\frac{\\sqrt{2}(1 + \\sqrt{2} - \\sqrt{3})}{2} = \\frac{\\sqrt{2} + 2 - \\sqrt{6}}{2} = \\frac{2 + \\sqrt{2} - \\sqrt{6}}{2}\\)"
                    },
                    {
                        problem: "\\frac{1}{\\sqrt{2} + \\sqrt{3} + \\sqrt{5}}",
                        explanation: "【解説】<br>1. 分母の \\(\\sqrt{2} + \\sqrt{3}\\) をひとつのカタマリとみなします。<br>" +
                                     "2. 分子・分母に \\((\\sqrt{2} + \\sqrt{3}) - \\sqrt{5}\\) を掛けます。<br>" +
                                     "　\\(= \\frac{(\\sqrt{2} + \\sqrt{3}) - \\sqrt{5}}{(\\sqrt{2} + \\sqrt{3})^2 - 5} = \\frac{\\sqrt{2} + \\sqrt{3} - \\sqrt{5}}{2 + 2\\sqrt{6} + 3 - 5} = \\frac{\\sqrt{2} + \\sqrt{3} - \\sqrt{5}}{2\\sqrt{6}}\\)<br>" +
                                     "3. さらに分母・分子に \\(\\sqrt{6}\\) を掛けて有理化します。<br>" +
                                     "　\\(= \\frac{\\sqrt{6}(\\sqrt{2} + \\sqrt{3} - \\sqrt{5})}{12} = \\frac{2\\sqrt{3} + 3\\sqrt{2} - \\sqrt{30}}{12}\\)"
                    },
                    {
                        problem: "\\frac{\\sqrt{6}}{\\sqrt{2} + \\sqrt{3} + \\sqrt{5}}",
                        explanation: "【解説】<br>1. 分母の \\(\\sqrt{2} + \\sqrt{3}\\) をひとつのカタマリとみなします。<br>" +
                                     "2. 分子・分母に \\((\\sqrt{2} + \\sqrt{3}) - \\sqrt{5}\\) を掛けます。<br>" +
                                     "　\\(= \\frac{\\sqrt{6}((\\sqrt{2} + \\sqrt{3}) - \\sqrt{5})}{2\\sqrt{6}} = \\frac{\\sqrt{2} + \\sqrt{3} - \\sqrt{5}}{2}\\)"
                    },
                    {
                        problem: "\\frac{1}{1 - \\sqrt{2} + \\sqrt{3}}",
                        explanation: "【解説】<br>1. 分母の \\(1 - \\sqrt{2}\\) をひとつのカタマリとみなします。<br>" +
                                     "2. 分子・分母に \\((1 - \\sqrt{2}) - \\sqrt{3}\\) を掛けます。<br>" +
                                     "　\\(= \\frac{(1 - \\sqrt{2}) - \\sqrt{3}}{(1 - \\sqrt{2})^2 - 3} = \\frac{1 - \\sqrt{2} - \\sqrt{3}}{-2\\sqrt{2}}\\)<br>" +
                                     "3. 分母・分子に \\(\\sqrt{2}\\) を掛けてマイナスを整理します。<br>" +
                                     "　\\(= \\frac{\\sqrt{2}(\\sqrt{2} - 1 + \\sqrt{3})}{4} = \\frac{2 - \\sqrt{2} + \\sqrt{6}}{4}\\)"
                    },
                    {
                        problem: "\\frac{1}{1 + \\sqrt{2} - \\sqrt{3}}",
                        explanation: "【解説】<br>1. 分母の \\(1 + \\sqrt{2}\\) をひとつのカタマリとみなします。<br>" +
                                     "2. 分子・分母に \\((1 + \\sqrt{2}) + \\sqrt{3}\\) を掛けます。<br>" +
                                     "　\\(= \\frac{(1 + \\sqrt{2}) + \\sqrt{3}}{(1 + \\sqrt{2})^2 - 3} = \\frac{1 + \\sqrt{2} + \\sqrt{3}}{2\\sqrt{2}}\\)<br>" +
                                     "3. さらに分母・分子に \\(\\sqrt{2}\\) を掛けて有理化します。<br>" +
                                     "　\\(= \\frac{\\sqrt{2}(1 + \\sqrt{2} + \\sqrt{3})}{4} = \\frac{2 + \\sqrt{2} + \\sqrt{6}}{4}\\)"
                    },
                    {
                        problem: "\\frac{2}{1 + \\sqrt{2} - \\sqrt{3}}",
                        explanation: "【解説】<br>1. 分母の \\(1 + \\sqrt{2}\\) をひとつのカタマリとみなします。<br>" +
                                     "2. 分子・分母に \\((1 + \\sqrt{2}) + \\sqrt{3}\\) を掛けます。<br>" +
                                     "　\\(= \\frac{2((1 + \\sqrt{2}) + \\sqrt{3})}{2\\sqrt{2}} = \\frac{1 + \\sqrt{2} + \\sqrt{3}}{\\sqrt{2}}\\)<br>" +
                                     "3. さらに分母・分子に \\(\\sqrt{2}\\) を掛けて有理化します。<br>" +
                                     "　\\(= \\frac{\\sqrt{2}(1 + \\sqrt{2} + \\sqrt{3})}{2} = \\frac{2 + \\sqrt{2} + \\sqrt{6}}{2}\\)"
                    },
                    {
                        problem: "\\frac{1}{\\sqrt{3} + \\sqrt{5} - \\sqrt{2}}",
                        explanation: "【解説】<br>1. 分母の \\(\\sqrt{3} + \\sqrt{5}\\) をひとつのカタマリとみなします。<br>" +
                                     "2. 分子・分母に \\((\\sqrt{3} + \\sqrt{5}) + \\sqrt{2}\\) を掛けます。<br>" +
                                     "　\\(= \\frac{(\\sqrt{3} + \\sqrt{5}) + \\sqrt{2}}{(\\sqrt{3} + \\sqrt{5})^2 - 2} = \\frac{\\sqrt{2} + \\sqrt{3} + \\sqrt{5}}{6 + 2\\sqrt{15}}\\)<br>" +
                                     "3. さらに分母・分子に \\(6 - 2\\sqrt{15}\\) を掛けて有理化します。<br>" +
                                     "　\\(= \\frac{-3\\sqrt{2} + 2\\sqrt{3} + \\sqrt{30}}{12}\\)"
                    },
                    {
                        problem: "\\frac{1}{2 + \\sqrt{2} + \\sqrt{6}}",
                        explanation: "【解説】<br>1. 分母の \\(2 + \\sqrt{2}\\) をひとつのカタマリとみなします。<br>" +
                                     "2. 分子・分母に \\((2 + \\sqrt{2}) - \\sqrt{6}\\) を掛けます。<br>" +
                                     "　\\(= \\frac{2 + \\sqrt{2} - \\sqrt{6}}{(2 + \\sqrt{2})^2 - 6} = \\frac{2 + \\sqrt{2} - \\sqrt{6}}{4\\sqrt{2}}\\)<br>" +
                                     "3. 分母・分子に \\(\\sqrt{2}\\) を掛けて有理化します。<br>" +
                                     "　\\(= \\frac{1 + \\sqrt{2} - \\sqrt{3}}{4}\\)"
                    },
                    {
                        problem: "\\frac{4}{2 + \\sqrt{2} + \\sqrt{6}}",
                        explanation: "【解説】<br>1. 分母の \\(2 + \\sqrt{2}\\) をひとつのカタマリとみなします。<br>" +
                                     "2. 分子・分母に \\((2 + \\sqrt{2}) - \\sqrt{6}\\) を掛けます。<br>" +
                                     "　\\(= \\frac{4((2 + \\sqrt{2}) - \\sqrt{6})}{4\\sqrt{2}} = \\frac{2 + \\sqrt{2} - \\sqrt{6}}{\\sqrt{2}}\\)<br>" +
                                     "3. 分母・分子に \\(\\sqrt{2}\\) を掛けて有理化します。<br>" +
                                     "　\\(= 1 + \\sqrt{2} - \\sqrt{3}\\)"
                    }
                ];
                const selectedPattern = threeTermPatterns[Math.floor(Math.random() * threeTermPatterns.length)];
                return {
                    level: "難関私立",
                    problem: `次の分数の分母を有理化しなさい：<br>\\( ${selectedPattern.problem} \\)`,
                    explanation: selectedPattern.explanation
                };
            } else {
                const nonSquares = [
                    { val: 2, base: 2, simplified: "\\sqrt{2}", canSimplify: false },
                    { val: 3, base: 3, simplified: "\\sqrt{3}", canSimplify: false },
                    { val: 5, base: 5, simplified: "\\sqrt{5}", canSimplify: false },
                    { val: 6, base: 6, simplified: "\\sqrt{6}", canSimplify: false },
                    { val: 7, base: 7, simplified: "\\sqrt{7}", canSimplify: false },
                    { val: 8, base: 2, orig: "\\sqrt{8}", simplified: "2\\sqrt{2}", canSimplify: true },
                    { val: 12, base: 3, orig: "\\sqrt{12}", simplified: "2\\sqrt{3}", canSimplify: true }
                ];

                let itemA, itemB;
                do {
                    itemA = nonSquares[Math.floor(Math.random() * nonSquares.length)];
                    itemB = nonSquares[Math.floor(Math.random() * nonSquares.length)];
                } while (itemA.val === itemB.val || itemA.base === itemB.base || itemA.val <= itemB.val);

                const sign = Math.random() < 0.5 ? "+" : "-";
                const opSign = sign === "+" ? "-" : "+";
                const k = Math.floor(Math.random() * 3) + 1;
                const denom = itemA.val - itemB.val;

                let probAStr = itemA.canSimplify ? itemA.orig : itemA.simplified;
                let probBStr = itemB.canSimplify ? itemB.orig : itemB.simplified;

                let explanationText = "【解説】<br>";
                let stepNum = 1;
                if (itemA.canSimplify || itemB.canSimplify) {
                    let simplifyParts = [];
                    if (itemA.canSimplify) simplifyParts.push(`\\(${itemA.orig} = ${itemA.simplified}\\)`);
                    if (itemB.canSimplify) simplifyParts.push(`\\(${itemB.orig} = ${itemB.simplified}\\)`);
                    explanationText += `${stepNum}. まず、根号を簡単にします（${simplifyParts.join("、")}）。<br>　\\(\\frac{${k}}{${itemA.simplified} ${sign} ${itemB.simplified}}\\)<br>`;
                    stepNum++;
                }

                let step1 = k === 1 ? `\\frac{${itemA.simplified} ${opSign} ${itemB.simplified}}{(${itemA.simplified} ${sign} ${itemB.simplified})(${itemA.simplified} ${opSign} ${itemB.simplified})}` : `\\frac{${k}(${itemA.simplified} ${opSign} ${itemB.simplified})}{(${itemA.simplified} ${sign} ${itemB.simplified})(${itemA.simplified} ${opSign} ${itemB.simplified})}`;
                let step2 = k === 1 ? `\\frac{${itemA.simplified} ${opSign} ${itemB.simplified}}{${denom}}` : `\\frac{${k}(${itemA.simplified} ${opSign} ${itemB.simplified})}{${denom}}`;

                explanationText += `${stepNum}. 分母・分子に \\( ${itemA.simplified} ${opSign} ${itemB.simplified} \\) をかけます。<br>　\\(= ${step1} \\)<br>`;
                stepNum++;
                explanationText += `${stepNum}. 分母の公式 \\((a+b)(a-b) = a^2 - b^2\\) を計算します。<br>　\\(= ${step2} \\)`;

                const parseTerm = (item, kVal) => ({
                    coeff: item.canSimplify ? 2 * kVal : kVal,
                    radical: item.canSimplify ? item.simplified.replace("2", "") : item.simplified
                });

                let termAInfo = parseTerm(itemA, k);
                let termBInfo = parseTerm(itemB, k);
                let strA = `${termAInfo.coeff === 1 ? "" : termAInfo.coeff}${termAInfo.radical}`;
                let strB = `${termBInfo.coeff === 1 ? "" : termBInfo.coeff}${termBInfo.radical}`;
                let expandedNumerator = `${strA} ${opSign} ${strB}`;

                if (k > 1) {
                    stepNum++;
                    explanationText += `<br>${stepNum}. 分子に分配法則を適用して括弧を外します。<br>　\\(= \\frac{${expandedNumerator}}{${denom}}\\)`;
                }

                let common = gcd(gcd(termAInfo.coeff, termBInfo.coeff), denom);
                let redCoeffA = termAInfo.coeff / common, redCoeffB = termBInfo.coeff / common, redDenom = denom / common;
                let redStrA = `${redCoeffA === 1 ? "" : redCoeffA}${termAInfo.radical}`;
                let redStrB = `${redCoeffB === 1 ? "" : redCoeffB}${termBInfo.radical}`;
                let finalNumeratorStr = `${redStrA} ${opSign} ${redStrB}`;
                let finalExpr = redDenom === 1 ? finalNumeratorStr : `\\frac{${finalNumeratorStr}}{${redDenom}}`;

                if (common > 1) {
                    stepNum++;
                    explanationText += `<br>${stepNum}. 分母と分子を \\(${common}\\) で約分します。<br>　\\(= ${finalExpr} \\)`;
                } else if (redDenom === 1) {
                    stepNum++;
                    explanationText += `<br>${stepNum}. 分母が \\(1\\) になるため、整理します。<br>　\\(= ${finalExpr} \\)`;
                }

                return {
                    level: "難関私立",
                    problem: `次の分数の分母を有理化しなさい：<br>\\( \\frac{${k}}{${probAStr} ${sign} ${probBStr}} \\)`,
                    explanation: explanationText
                };
            }
        },
        problem: "次の分数の分母を有理化しなさい：<br>\\(\\frac{2}{\\sqrt{7} + \\sqrt{3}} \\)",
        explanation: "【解説】<br>1. 分母・分子に \\(\\sqrt{7} - \\sqrt{3} \\) をかけます。<br>" +
                     "2. 分母の \\((\\sqrt{7} + \\sqrt{3})(\\sqrt{7} - \\sqrt{3})\\) を計算します（\\(7 - 3 = 4\\)）。<br>" +
                     "3. \\(= \\frac{2(\\sqrt{7} - \\sqrt{3})}{4} \\)<br>" +
                     "4. 分母と分子を \\(2\\) で約分します。<br>" +
                     "5. \\(= \\frac{\\sqrt{7} - \\sqrt{3}}{2} \\)"
    },
    "平方根を含む連立方程式": {
        category: "数式",
        level: "難関私立",
        formula: "【平方根を含む連立方程式の基本方針】<br>" +
                 "・ \\(x\\) と \\(y\\) の両方に \\(\\sqrt{}\\) が含まれる連立方程式は、**適切な倍数をかけて係数をそろえ、加減法を2回行う**のが基本。<br>" +
                 "・ \\(x\\) を消去する手順と \\(y\\) を消去する手順をそれぞれ行えるように、共通の \\(\\sqrt{}\\) を作り出す工夫をする。",
        generateRandom: function() {
            const roots = [2, 3, 5, 6, 7];
            let idx1 = Math.floor(Math.random() * roots.length), idx2;
            do { idx2 = Math.floor(Math.random() * roots.length); } while (idx2 === idx1);

            const r1 = roots[idx1], r2 = roots[idx2];
            const product = r1 * r2, sum = r1 + r2;

            return {
                problem: `次の連立方程式を解きなさい：<br>\\( \\begin{cases} \\sqrt{${r1}}x + \\sqrt{${r2}}y = 2\\sqrt{${product}} \\\\ \\sqrt{${r2}}x + \\sqrt{${r1}}y = ${sum} \\end{cases} \\)`,
                explanation: "【解説】<br>" +
                             "<strong>① \\(x\\) を消去する場合：</strong><br>" +
                             `1. 上の式に \\(\\sqrt{${r2}}\\) 、下の式に \\(\\sqrt{${r1}}\\) をそれぞれかけます。<br>` +
                             `2. 引き算を行って \\(x\\) を消去すると、\\(y = \\sqrt{${r1}}\\) が求まります。<br>` +
                             "<strong>② \\(y\\) を消去する場合：</strong><br>" +
                             `3. 上の式に \\(\\sqrt{${r1}}\\) 、下の式に \\(\\sqrt{${r2}}\\) をそれぞれかけます。<br>` +
                             `4. 引き算を行って \\(y\\) を消去すると、\\(x = \\sqrt{${r2}}\\) が求まります。<br>` +
                             `5. したがって、解は \\( \\mathbf{x = \\sqrt{${r2}}, y = \\sqrt{${r1}}} \\) です。`
            };
        },
        problem: "次の連立方程式を解きなさい：<br>\\(\\begin{cases} \\sqrt{2}x + \\sqrt{3}y = 5 \\\\ \\sqrt{3}x + \\sqrt{2}y = 2\\sqrt{6} \\end{cases} \\)",
        explanation: "【解説】<br>" +
                     "1. 上の式に \\(\\sqrt{3}\\)、下の式に \\(\\sqrt{2}\\) をかけて \\(x\\) の係数をそろえます。<br>" +
                     "　\\(\\sqrt{6}x + 3y = 5\\sqrt{3}\\) … ①<br>" +
                     "　\\(\\sqrt{6}x + 2y = 4\\sqrt{3}\\) … ②<br>" +
                     "2. ① - ② より、\\(y = \\sqrt{3} \\) と求まります。<br>" +
                     "3. これを元の式に代入して \\(x\\) を求めます。<br>" +
                     "　\\(\\sqrt{2}x + 3 = 5 \\implies \\sqrt{2}x = 2 \\implies x = \\sqrt{2}\\)<br>" +
                     "4. したがって、解は \\(\\mathbf{x = \\sqrt{2}, y = \\sqrt{3}} \\) です。"
    },
    "分母に文字を含む連立方程式": {
        category: "数式",
        level: "★★ 難関私立",
        formula: "【分母に文字を含む連立方程式の方針】<br>" +
                 "分母に文字の入った連立方程式などは、分数をまるごと \\(A\\) や \\(B\\) で置き換える。<br>" +
                 "1. \\(\\frac{1}{x+y} = A\\)、\\(\\frac{1}{x-y} = B\\) とおく。<br>" +
                 "2. \\(A, B\\) についての連立方程式を解き、それぞれの値を求める。<br>" +
                 "3. 求まった値から \\(x+y\\)、\\(x-y\\) の値を導き、さらに \\(x, y\\) の連立方程式として解く。",
        generateRandom: function() {
            const patterns = [
                {
                    eq1: "\\frac{1}{x+y} + \\frac{1}{x-y} = \\frac{4}{3}",
                    eq2: "\\frac{2}{x+y} - \\frac{1}{x-y} = -\\frac{1}{3}",
                    expl: "1. \\(\\frac{1}{x+y} = A\\)、\\(\\frac{1}{x-y} = B\\) と置きます。<br>　\\(\\begin{cases} A + B = \\frac{4}{3} \\\\ 2A - B = -\\frac{1}{3} \\end{cases}\\)<br>2. 両者を足し合わせると \\(3A = 1 \\implies A = \\frac{1}{3}\\) となり、代入して \\(B = 1\\) を得ます。<br>3. \\(\\frac{1}{x+y} = \\frac{1}{3}\\)、\\(\\frac{1}{x-y} = 1\\) より、<br>　\\(\\begin{cases} x+y = 3 \\\\ x-y = 1 \\end{cases}\\)<br>4. これを解いて、\\(\\mathbf{x = 2, y = 1}\\) と求まります。"
                },
                {
                    eq1: "\\frac{2}{x+y} + \\frac{1}{x-y} = \\frac{7}{6}",
                    eq2: "\\frac{1}{x+y} + \\frac{3}{x-y} = \\frac{11}{6}",
                    expl: "1. \\(\\frac{1}{x+y} = A\\)、\\(\\frac{1}{x-y} = B\\) と置きます。<br>　\\(\\begin{cases} 2A + B = \\frac{7}{6} \\\\ A + 3B = \\frac{11}{6} \\end{cases}\\)<br>2. 連立方程式を解いて \\(A = \\frac{1}{4}\\)、\\(B = \\frac{1}{2}\\) を得ます。<br>3. \\(\\frac{1}{x+y} = \\frac{1}{4}\\)、\\(\\frac{1}{x-y} = \\frac{1}{2}\\) より、<br>　\\(\\begin{cases} x+y = 4 \\\\ x-y = 2 \\end{cases}\\)<br>4. これを解いて、\\(\\mathbf{x = 3, y = 1}\\) と求まります。"
                },
                {
                    eq1: "\\frac{3}{x+y} + \\frac{2}{x-y} = 2",
                    eq2: "\\frac{1}{x+y} - \\frac{1}{x-y} = -\\frac{1}{2}",
                    expl: "1. \\(\\frac{1}{x+y} = A\\)、\\(\\frac{1}{x-y} = B\\) と置きます。<br>　\\(\\begin{cases} 3A + 2B = 2 \\\\ A - B = -\\frac{1}{2} \\end{cases}\\)<br>2. 連立方程式を解いて \\(A = \\frac{1}{5}\\)、\\(B = \\frac{1}{2}\\) を得ます。<br>3. \\(\\frac{1}{x+y} = \\frac{1}{5}\\)、\\(\\frac{1}{x-y} = \\frac{1}{2}\\) より、<br>　\\(\\begin{cases} x+y = 5 \\\\ x-y = 2 \\end{cases}\\)<br>4. これを解いて、\\(\\mathbf{x = \\frac{7}{2}, y = \\frac{3}{2}}\\) と求まります。"
                }
            ];
            const selected = patterns[Math.floor(Math.random() * patterns.length)];
            return {
                problem: `次の連立方程式を解きなさい：<br>\\( \\begin{cases} ${selected.eq1} \\\\ ${selected.eq2} \\end{cases} \\)`,
                explanation: `【解説】<br>${selected.expl}`
            };
        },
        problem: "次の連立方程式を解きなさい：<br>\\(\\begin{cases} \\frac{1}{x+y} + \\frac{1}{x-y} = \\frac{4}{3} \\\\ \\frac{2}{x+y} - \\frac{1}{x-y} = -\\frac{1}{3} \\end{cases} \\)",
        explanation: "【解説】<br>1. \\(\\frac{1}{x+y} = A\\)、\\(\\frac{1}{x-y} = B\\) と置きます。<br>" +
                     "　\\(\\begin{cases} A + B = \\frac{4}{3} \\\\ 2A - B = -\\frac{1}{3} \\end{cases}\\)<br>" +
                     "2. 両者を足すと \\(3A = 1 \\implies A = \\frac{1}{3}\\)。これを代入して \\(B = 1\\) を得ます。<br>" +
                     "3. \\(\\frac{1}{x+y} = \\frac{1}{3}\\)、\\(\\frac{1}{x-y} = 1\\) より、<br>" +
                     "　\\(\\begin{cases} x+y = 3 \\\\ x-y = 1 \\end{cases}\\)<br>" +
                     "4. これを解いて、\\(\\mathbf{x = 2, y = 1}\\) と求まります。"
    },
    "対称式": {
        category: "数式",
        level: "公立",
        formula: "【対称式と基本対称式】<br>" +
                 "・ \\( x, y \\) を入れ替えても同じになる式を対称式という。<br>" +
                 "・ すべての対称式は、基本対称式（ \\( x+y \\) と \\( xy \\) ）の組み合わせで表せる。<br>" +
                 "・ 求値問題は、変形してから代入するのが原則。<br>" +
                 "　(1) \\( x^2 + y^2 = (x+y)^2 - 2xy \\)<br>" +
                 "　(2) \\( x^2 - xy + y^2 = (x+y)^2 - 3xy \\)<br>" +
                 "　(3) \\(x^3 + y^3 = (x+y)^3 - 3xy(x+y) \\)<br>" +
                 "　(4) \\(x^2y + xy^2 = xy(x+y) \\)",
        generateRandom: function() {
            const patterns = [
                {
                    problem: " \\(x = \\frac{\\sqrt{7}-\\sqrt{3}}{2}, y = \\frac{\\sqrt{7}+\\sqrt{3}}{2} \\) のとき、\\( x^2 - xy + y^2 \\) の値を求めなさい。",
                    explanation: "【解説】<br>1. まず基本対称式を求めます。<br>　\\(x + y = \\sqrt{7} \\)、\\( xy = 1 \\)<br>2. 式を変形します。<br>　\\( x^2 - xy + y^2 = (x+y)^2 - 3xy \\)<br>3. 代入して計算します。<br>　\\(= (\\sqrt{7})^2 - 3(1) = 7 - 3 = 4 \\)"
                },
                {
                    problem: " \\(x = \\sqrt{3} + \\sqrt{2}, y = \\sqrt{3} - \\sqrt{2} \\) のとき、\\( x^2 + y^2 \\) の値を求めなさい。",
                    explanation: "【解説】<br>1. まず基本対称式を求めます。<br>　\\(x + y = 2\\sqrt{3} \\)、\\( xy = 1 \\)<br>2. 式を変形します。<br>　\\( x^2 + y^2 = (x+y)^2 - 2xy \\)<br>3. 代入して計算します。<br>　\\(= (2\\sqrt{3})^2 - 2(1) = 12 - 2 = 10 \\)"
                },
                {
                    problem: " \\(x = \\frac{\\sqrt{5}-1}{2}, y = \\frac{\\sqrt{5}+1}{2} \\) のとき、\\( x^2 + y^2 \\) の値を求めなさい。",
                    explanation: "【解説】<br>1. まず基本対称式を求めます。<br>　\\(x + y = \\sqrt{5} \\)、\\( xy = 1 \\)<br>2. 式を変形します。<br>　\\( x^2 + y^2 = (x+y)^2 - 2xy \\)<br>3. 代入して計算します。<br>　\\(= (\\sqrt{5})^2 - 2(1) = 5 - 2 = 3 \\)"
                },
                {
                    problem: " \\(x = \\sqrt{3} + \\sqrt{2}, y = \\sqrt{3} - \\sqrt{2} \\) のとき、\\( x^3 + y^3 \\) の値を求めなさい。",
                    explanation: "【解説】<br>1. まず基本対称式を求めます。<br>　\\(x + y = 2\\sqrt{3} \\)、\\( xy = 1 \\)<br>2. 式を変形します。<br>　\\(x^3 + y^3 = (x+y)^3 - 3xy(x+y) \\)<br>3. 代入して計算します。<br>　\\(= (2\\sqrt{3})^3 - 3(1)(2\\sqrt{3}) = 24\\sqrt{3} - 6\\sqrt{3} = 18\\sqrt{3} \\)"
                },
                {
                    problem: " \\(x = 2 + \\sqrt{3}, y = 2 - \\sqrt{3} \\) のとき、\\( x^2y + xy^2 \\) の値を求めなさい。",
                    explanation: "【解説】<br>1. まず基本対称式を求めます。<br>　\\( x + y = 4 \\)、\\( xy = 1 \\)<br>2. 共通因数でくくって変形します。<br>　\\(x^2y + xy^2 = xy(x+y) \\)<br>3. 代入して計算します。<br>　\\(= 1 \\times 4 = 4 \\)"
                }
            ];
            return patterns[Math.floor(Math.random() * patterns.length)];
        },
        problem: " \\(x = \\frac{\\sqrt{7}-\\sqrt{3}}{2}, y = \\frac{\\sqrt{7}+\\sqrt{3}}{2} \\) のとき、\\( x^2 - xy + y^2 \\) の値を求めなさい。",
        explanation: "【解説】<br>1. まず基本対称式を求めます。<br>" +
                     "　\\(x + y = \\sqrt{7} \\)、\\( xy = 1 \\)<br>" +
                     "2. 式を変形します。<br>" +
                     "　\\( x^2 - xy + y^2 = (x+y)^2 - 3xy \\)<br>" +
                     "3. 代入して計算します。<br>" +
                     "　\\(= (\\sqrt{7})^2 - 3(1) = 7 - 3 = 4 \\)"
    },
    "２次方程式の計算法": {
        category: "数式",
        level: "基礎",
        formula: "【2次方程式の解き方4選】<br>" +
                 "① \\( (文字式)^2 = (数字) \\) の形に持ち込む<br>" +
                 "② 平方完成を利用する<br>" +
                 "③ 解の公式を使う：\\(x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} \\)<br>" +
                 "④ 因数分解を利用する",
        generateRandom: function() {
            const a = Math.floor(Math.random() * 3) + 1;
            const b = Math.floor(Math.random() * 6) + 1;
            const c = -(Math.floor(Math.random() * 4) + 1);
            const D = b*b - 4*a*c;
            const aStr = a === 1 ? "" : a;
            return {
                problem: `2次方程式 \\( ${aStr}x^2 + ${b}x ${c < 0 ? "- " + Math.abs(c) : "+ " + c} = 0 \\) を解きなさい。`,
                explanation: `【解説】<br>1. \\( a=${a}, b=${b}, c=${c} \\) を確認します。<br>2. 解の公式に代入します。<br>　\\(x = \\frac{-${b} \\pm \\sqrt{${b}^2 - 4 \\times ${a} \\times (${c})}}{2 \\times ${a}}\\)<br>3. 計算して整理します。<br>　\\(= \\frac{-${b} \\pm \\sqrt{${D}}}{${2*a}} \\)`
            };
        },
        problem: "2次方程式 \\( 4x^2 + 5x - 3 = 0 \\) を解きなさい。",
        explanation: "【解説】<br>1. \\( a=4, b=5, c=-3 \\) を確認します。<br>" +
                     "2. 解の公式に代入します。<br>" +
                     "　\\(x = \\frac{-5 \\pm \\sqrt{5^2 - 4 \\times 4 \\times (-3)}}{2 \\times 4}\\)<br>" +
                     "3. 中を計算します。<br>" +
                     "　\\(= \\frac{-5 \\pm \\sqrt{25 + 48}}{8} = \\frac{-5 \\pm \\sqrt{73}}{8} \\)"
    },
    "２次方程式の解と係数の関係": {
        category: "数式",
        level: "難関私立",
        formula: "【解と係数の関係】<br>" +
                 "2次方程式 \\( ax^2 + bx + c = 0 \\) の2つの解を \\(\\alpha, \\beta \\) とするとき、<br>" +
                 "・ \\(\\alpha + \\beta = -\\frac{b}{a} \\)<br>" +
                 "・ \\(\\alpha\\beta = \\frac{c}{a} \\)",
        generateRandom: function() {
            const sum = -(Math.floor(Math.random() * 4) + 1);
            const prod = Math.floor(Math.random() * 5) - 2;
            return {
                problem: `2次方程式 \\( x^2 ${sum >= 0 ? "+ " + sum : "- " + Math.abs(sum)}x ${prod >= 0 ? "+ " + prod : "- " + Math.abs(prod)} = 0 \\) の２つの解を \\(\\alpha, \\beta \\) とするとき、\\( \\alpha^2 + \\beta^2 \\) の値を求めなさい。`,
                explanation: `【解説】<br>1. 解と係数の関係より、\\( \\alpha + \\beta = ${-sum} \\)、\\(\\alpha\\beta = ${prod} \\) です。<br>2. 式を変形します。<br>　\\( \\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta \\)<br>3. 代入して計算します。<br>　\\(= (${-sum})^2 - 2(${prod}) = ${(-sum)*(-sum) - 2*prod} \\)`
            };
        },
        problem: "2次方程式 \\( 2x^2 + 2x - 3 = 0 \\) の2つの解を \\(\\alpha, \\beta \\) とするとき、\\( \\alpha^2 + \\beta^2 \\) の値を求めなさい。",
        explanation: "【解説】<br>1. 解と係数の関係より、\\( \\alpha + \\beta = -1 \\)、\\(\\alpha\\beta = -\\frac{3}{2} \\) です。<br>" +
                     "2. 式を変形します。<br>" +
                     "　\\(\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta \\)<br>" +
                     "3. 代入して計算します。<br>" +
                     "　\\(= (-1)^2 - 2\\left(-\\frac{3}{2}\\right) = 1 + 3 = 4 \\)"
    },
    "次数下げ": {
        category: "数式",
        level: "難関私立",
        formula: "【次数下げの手法】<br>" +
                 "平方根の求値や高次方程式の解の代入において、高次の式に \\(x^2 = \\dots\\) を順次代入して次数を下げながら計算する手法。<br>" +
                 "1. 条件式から \\(\\sqrt{ } \\) を片方に移行して両辺を2乗し、2次式 \\(x^2 = ax + b\\) を作る。<br>" +
                 "2. 高次の式に対して順次代入を行い、1次式まで次数を落とす。<br>" +
                 "3. 最後に元の \\(x\\) の値を代入して数値を求める。",
        generateRandom: function() {
            const a = Math.floor(Math.random() * 3) + 1;
            const roots = [2, 3, 5, 6, 7];
            const b = roots[Math.floor(Math.random() * roots.length)];
            const isPlus = Math.random() < 0.5;
            const signStr = isPlus ? "+" : "-";

            const c2 = 2 * a, c3 = b - a * a;
            const k = Math.floor(Math.random() * 3) - 1;
            const m = Math.floor(Math.random() * 5) - 2;
            const n = Math.floor(Math.random() * 10) - 5;

            const A2 = k - c2;
            const A1 = -(c2 * k + c3) + m;
            const A0 = -c3 * k + n;

            let terms = ["x^3"];
            if (A2 !== 0) {
                let t2 = Math.abs(A2) === 1 ? "" : Math.abs(A2);
                terms.push(`${A2 > 0 ? "+ " + t2 : "- " + t2}x^2`);
            }
            if (A1 !== 0) {
                let t1 = Math.abs(A1) === 1 ? "" : Math.abs(A1);
                terms.push(`${A1 > 0 ? "+ " + t1 : "- " + t1}x`);
            }
            if (A0 !== 0) {
                terms.push(`${A0 > 0 ? "+ " + A0 : "- " + Math.abs(A0)}`);
            }
            const polyStr = terms.join(" ");

            const c2_str = c2 === 1 ? "x" : `${c2}x`;
            const x2_sub_str = `${c2_str} ${c3 === 0 ? "" : (c3 > 0 ? "+ " + c3 : "- " + Math.abs(c3))}`.trim();

            let baseVal = m * a + n, rootCoeff = m * (isPlus ? 1 : -1);

            let explanationText = "【解説】<br>" +
                `1. \\( x - ${a} = ${signStr}\\sqrt{${b}} \\) と変形し、両辺を2乗します。<br>` +
                `　\\( (x - ${a})^2 = (${signStr}\\sqrt{${b}})^2 \\)<br>` +
                `　\\( x^2 ${-2*a >= 0 ? "+ " + (-2*a) : "- " + Math.abs(-2*a)}x ${a*a - b >= 0 ? "+ " + (a*a - b) : "- " + Math.abs(a*a - b)} = 0 \\implies x^2 = ${x2_sub_str} \\)<br>` +
                "2. 与式に \\( x^2 \\) を代入して次数を下げます。<br>" +
                `　\\( ${polyStr} \\)<br>` +
                `　\\(= x(x^2) + (${A2})x^2 + (${A1})x + (${A0}) \\)<br>` +
                `　\\(= x(${x2_sub_str}) + (${A2})(${x2_sub_str}) + (${A1})x + (${A0}) \\)<br>`;

            let m_part = m === 0 ? "" : `${m === 1 ? "" : (m === -1 ? "-" : m)}x`;
            let n_part = n === 0 ? (m === 0 ? "0" : "") : `${n > 0 ? "+ " + n : "- " + Math.abs(n)}`;
            let remainder_str = `${m_part} ${n_part}`.trim();
            if (remainder_str.startsWith("+")) remainder_str = remainder_str.substring(1).trim();
            if (remainder_str === "") remainder_str = "0";

            let ansStr = "";
            if (rootCoeff === 0) {
                ansStr = `${baseVal}`;
            } else {
                let rc = Math.abs(rootCoeff), rcStr = rc === 1 ? "" : rc;
                let signOp = rootCoeff > 0 ? "+" : "-";
                ansStr = baseVal === 0 ? `${rootCoeff < 0 ? "-" : ""}${rcStr}\\sqrt{${b}}` : `${baseVal} ${signOp} ${rcStr}\\sqrt{${b}}`;
            }

            explanationText += `　次数を下げて整理すると、余りは \\( ${remainder_str} \\) になります。<br>` +
                               `3. 最後に \\( x = ${a} ${signStr} \\sqrt{${b}} \\) を代入して計算します。<br>` +
                               `　\\(= ${ansStr} \\)`;

            return {
                problem: `\\( x = ${a} ${signStr} \\sqrt{${b}} \\) のとき、 \\( ${polyStr} \\) の値を求めなさい。`,
                explanation: explanationText
            };
        },
        problem: "\\(x = -3 + \\sqrt{6} \\) のとき、 \\( x^4 + 7x^3 + 9x^2 + 2x - 2 \\) の値を求めなさい。",
        explanation: "【解説】<br>1. \\(x + 3 = \\sqrt{6} \\) と変形し、両辺を2乗します。<br>" +
                     "　\\( x^2 + 6x + 3 = 0 \\implies x^2 = -6x - 3 \\)<br>" +
                     "2. 与式に順次 \\( x^2 = -6x - 3 \\) を代入して次数を下げていきます。<br>" +
                     "　\\( x^2(-6x-3) + 7x(-6x-3) + 9(-6x-3) + 2x - 2 \\)<br>" +
                     "　\\(= -6x^3 - 33x^2 - 11x - 29 \\)<br>" +
                     "3. 再び代入を繰り返します。<br>" +
                     "　\\(= -11x - 38 \\)<br>" +
                     "4. 最後に \\(x = -3 + \\sqrt{6} \\) を代入します。<br>" +
                     "　\\(= -5 - 11\\sqrt{6} \\)"
    },
    "比例式の応用": {
        category: "数式",
        level: "難関私立",
        formula: "【比例式の基本方針】<br>" +
                 "① \\(\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c}\\) のとき、\\(x : y : z = a : b : c\\)<br>" +
                 "② \\(\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c} = k\\) とおくことで、\\(x = ak,\\ y = bk,\\ z = ck\\) と表し代入に持ち込むことができる。",
        generateRandom: function() {
            const patterns = [
                function() {
                    const a = 5, b = 6, c = 7, sumAbc = a + b + c;
                    return {
                        problem: `\\(x, y, z\\) はいずれも \\(0\\) ではない。\\(\\frac{x+y}{${a}} = \\frac{y+z}{${b}} = \\frac{z+x}{${c}}\\) のとき、\\(\\frac{x^2 + y^2 + z^2}{xy + yz + zx}\\) の値を求めなさい。`,
                        explanation: `【解説】<br>` +
                                     `1. \\(\\frac{x+y}{${a}} = \\frac{y+z}{${b}} = \\frac{z+x}{${c}} = k\\) とすると、<br>` +
                                     `　\\(x+y = ${a}k\\)、\\(y+z = ${b}k\\)、\\(z+x = ${c}k\\) と変形できます。<br>` +
                                     `2. これらの両辺をすべて足し合わせると、<br>` +
                                     `　\\(2x + 2y + 2z = ${sumAbc}k \\implies x + y + z = ${sumAbc / 2}k\\) となります。<br>` +
                                     `3. それぞれの文字を \\(k\\) で表すと、<br>` +
                                     `　\\(z = (${sumAbc / 2} - ${a})k = 4k\\)<br>` +
                                     `　\\(x = (${sumAbc / 2} - ${b})k = 3k\\)<br>` +
                                     `　\\(y = (${sumAbc / 2} - ${c})k = 2k\\) となります。<br>` +
                                     `4. よって与式に代入すると、<br>` +
                                     `　\\(\\frac{(3k)^2 + (2k)^2 + (4k)^2}{(3k)(2k) + (2k)(4k) + (4k)(3k)} = \\frac{9k^2 + 4k^2 + 16k^2}{6k^2 + 8k^2 + 12k^2} = \\frac{29k^2}{26k^2} = \\frac{29}{26}\\)`
                    };
                },
                function() {
                    const p = Math.floor(Math.random() * 2) + 2;
                    const q = Math.floor(Math.random() * 2) + 3;
                    return {
                        problem: `\\(x, y, z\\) が \\(\\frac{x}{${p}} = \\frac{y}{${q}} = \\frac{z}{${p+q}}\\) を満たすとき、\\(\\frac{x^2 + y^2}{z^2}\\) の値を求めなさい。`,
                        explanation: `【解説】<br>` +
                                     `1. \\(\\frac{x}{${p}} = \\frac{y}{${q}} = \\frac{z}{${p+q}} = k\\) とおきます。<br>` +
                                     `2. \\(x = ${p}k\\)、\\(y = ${q}k\\)、\\(z = ${p+q}k\\) と表せます。<br>` +
                                     `3. 与式に代入して計算します。<br>` +
                                     `　\\(\\frac{(${p}k)^2 + (${q}k)^2}{(${p+q}k)^2} = \\frac{(${p*p} + ${q*q})k^2}{${(p+q)*(p+q)}k^2} = \\frac{${p*p + q*q}}{${(p+q)*(p+q)}}\\)`
                    };
                },
                function() {
                    const p = 2, q = 3, r = 4;
                    return {
                        problem: `\\(x, y, z\\) はいずれも \\(0\\) ではない。\\(\\frac{x}{${p}} = \\frac{y}{${q}} = \\frac{z}{${r}}\\) のとき、\\(\\frac{2x + y - z}{x + y + z}\\) の値を求めなさい。`,
                        explanation: `【解説】<br>` +
                                     `1. \\(\\frac{x}{${p}} = \\frac{y}{${q}} = \\frac{z}{${r}} = k\\) とおくと、\\(x = ${p}k\\)、\\(y = ${q}k\\)、\\(z = ${r}k\\) と表せます。<br>` +
                                     `2. 与式に代入して計算します。<br>` +
                                     `　\\(\\frac{2(${p}k) + ${q}k - ${r}k}{${p}k + ${q}k + ${r}k} = \\frac{${2*p + q - r}k}{${p + q + r}k} = \\frac{${2*p + q - r}}{${p + q + r}} = \\frac{5}{9}\\)`
                    };
                },
                function() {
                    return {
                        problem: `\\(x, y, z\\) は \\(0\\) でなく、\\(x + y + z \\neq 0\\) とする。\\(\\frac{y+z}{2} = \\frac{z+x}{3} = \\frac{x+y}{4}\\) のとき、\\(\\frac{x}{y}\\) の値を求めなさい。`,
                        explanation: `【解説】<br>` +
                                     `1. \\(\\frac{y+z}{2} = \\frac{z+x}{3} = \\frac{x+y}{4} = k\\) とおくと、<br>` +
                                     `　\\(y+z = 2k\\)、\\(z+x = 3k\\)、\\(x+y = 4k\\)<br>` +
                                     `2. すべて足し合わせると \\(2(x+y+z) = 9k \\implies x+y+z = \\frac{9}{2}k\\)<br>` +
                                     `3. それぞれの文字を \\(k\\) で表すと、<br>` +
                                     `　\\(x = \\frac{9}{2}k - 2k = \\frac{5}{2}k\\)<br>` +
                                     `　\\(y = \\frac{9}{2}k - 3k = \\frac{3}{2}k\\)<br>` +
                                     `　\\(z = \\frac{9}{2}k - 4k = \\frac{1}{2}k\\)<br>` +
                                     `4. よって \\(\\frac{x}{y} = \\frac{\\frac{5}{2}k}{\\frac{3}{2}k} = \\frac{5}{3}\\)`
                    };
                }
            ];
            return patterns[Math.floor(Math.random() * patterns.length)]();
        },
        problem: "\\(x, y, z\\) はいずれも \\(0\\) ではない。\\(\\frac{x+y}{5} = \\frac{y+z}{6} = \\frac{z+x}{7}\\) のとき、\\(\\frac{x^2 + y^2 + z^2}{xy + yz + zx}\\) の値を求めなさい。",
        explanation: "【解説】<br>1. \\(\\frac{x+y}{5} = \\frac{y+z}{6} = \\frac{z+x}{7} = k\\) とすると、\\(x+y=5k\\)、\\(y+z=6k\\)、\\(z+x=7k\\) と変形できます。<br>" +
                     "2. 両辺をすべて足し合わせると \\(2x+2y+2z=18k \\implies x+y+z=9k\\) となります。<br>" +
                     "3. それぞれの値を求めると、\\(z=4k\\)、\\(x=3k\\)、\\(y=2k\\) となります。<br>" +
                     "4. よって与式に代入すると、<br>" +
                     "　\\(\\frac{x^2 + y^2 + z^2}{xy + yz + zx} = \\frac{(3k)^2 + (2k)^2 + (4k)^2}{(3k)(2k) + (2k)(4k) + (4k)(3k)} = \\frac{29k^2}{26k^2} = \\frac{29}{26}\\)"
    },
    "部分分数分解": {
        category: "数式",
        level: "難関私立",
        formula: "【部分分数分解の公式】<br>" +
                 "① \\(\\frac{1}{A \\times B} = \\frac{1}{B - A} \\left( \\frac{1}{A} - \\frac{1}{B} \\right) \\)<br>" +
                 "② \\(\\frac{1}{A \\times B \\times C} = \\frac{1}{C - A} \\left( \\frac{1}{A \\times B} - \\frac{1}{B \\times C} \\right) \\)",
        generateRandom: function() {
            return {
                problem: "次の計算をしなさい：<br>\\(\\frac{1}{1 \\times 3} + \\frac{1}{3 \\times 5} + \\dots + \\frac{1}{7 \\times 9} \\)",
                explanation: "【解説】<br>1. 部分分数分解公式を用います。<br>　\\(= \\frac{1}{2}\\left(1 - \\frac{1}{3}\\right) + \\frac{1}{2}\\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\dots + \\frac{1}{2}\\left(\\frac{1}{7} - \\frac{1}{9}\\right)\\)<br>2. 途中が相殺されることを利用して計算します。<br>　\\(= \\frac{1}{2} \\left( 1 - \\frac{1}{9} \\right) = \\frac{4}{9} \\)"
            };
        },
        problem: "次の計算をしなさい：<br>\\(\\frac{1}{1 \\times 3} + \\frac{1}{3 \\times 5} + \\frac{1}{5 \\times 7} + \\dots + \\frac{1}{97 \\times 99} \\)",
        explanation: "【解説】<br>1. 部分分数分解公式を用いて各項を変形します。<br>" +
                     "　\\(= \\frac{1}{2} \\left( 1 - \\frac{1}{93} \\right) \\dots \\)"
    }
});
