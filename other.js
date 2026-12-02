// other.js

(function () {
    window.MathProblems = window.MathProblems || {};

    window.MathProblems["その他"] = {
               "確率の基本": {
            level: "確率",
            formula: "\\(\\text{確率} = \\frac{\\text{ある事象が起こる場合の数}}{\\text{すべての起こりうる場合の数}}\\)",
            generateRandom: function () {
                return {
                    problem: "サイコロを1回投げるとき、 \\(3\\) 以下の目が出る確率を求めなさい。",
                    explanation: "【解説】<br>1. すべての起こりうる場合の数は6通りです。<br>2. \\(3\\) 以下の目が出る場合の数は3通りです。<br>3. したがって、\\(\\frac{3}{6} = \\frac{1}{2} \\) です。"
                };
            },
            problem: "サイコロを1回投げるとき、偶数の目が出る確率を求めなさい。",
            explanation: "【解説】<br>1. すべての起こりうる場合の数は6通りです。<br>" +
                         "2. 偶数の目が出る場合の数は3通りです。<br>" +
                         "3. したがって、\\(\\frac{3}{6} = \\frac{1}{2} \\) です。"
        }

    };
})();
