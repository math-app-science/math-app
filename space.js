// space.js

(function () {
    window.MathProblems = window.MathProblems || {};

    window.MathProblems["立体図形"] = {
        "球の体積と表面積": {
            level: "公立",
            formula: "体積：\\( V = \\frac{4}{3}\\pi r^3 \\)<br>表面積：\\( S = 4\\pi r^2 \\)",
            generateRandom: function () {
                const r = Math.floor(Math.random() * 4) + 1;
                const vNum = 4 * r * r * r;
                return {
                    problem: `半径が \\(${r}\\text{cm} \\) の球の体積を求めなさい。`,
                    explanation: `【解説】<br>1. 公式 \\( V = \\frac{4}{3}\\pi r^3 \\) に代入します。<br>2. 計算します。<br>　\\( V = \\frac{4}{3} \\pi \\times ${r}^3 = ${vNum % 3 === 0 ? vNum / 3 + "\\pi" : "\\frac{" + vNum + "}{3}\\pi"}\\text{cm}^3 \\) です。`
                };
            },
            problem: "半径が \\(3\\text{cm} \\) の球の体積を求めなさい。",
            explanation: "【解説】<br>1. 公式 \\( V = \\frac{4}{3}\\pi r^3 \\) に代入します。<br>" +
                         "2. 計算します。<br>" +
                         "　\\( V = \\frac{4}{3} \\pi \\times 3^3 = 36\\pi\\text{cm}^3 \\) です。"
        }
    };
})();
