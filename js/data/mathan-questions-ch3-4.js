// 第 3–4 章题库（8 关 × 4 题 = 32 题）：微分中值定理与导数应用 · 不定积分
window.MATHAN_QUESTIONS = window.MATHAN_QUESTIONS || {};
Object.assign(window.MATHAN_QUESTIONS, {
  '3-1': [
    {
      id: '3-1-1',
      type: 'choice',
      tag: '罗尔定理条件',
      prompt: '下列函数中，在区间 [-1, 1] 上满足罗尔定理全部条件的是（ ）。',
      options: [
        'f(x) = |x|',
        'f(x) = frac(1, x^{2})',
        'f(x) = x^{2}',
        'f(x) = x^{3} + x'
      ],
      answer: 2,
      hint: '罗尔定理需要三个条件：闭区间上连续、开区间内可导、两端点函数值相等。',
      explanation: 'f(x) = |x| 在 x = 0 处不可导；f(x) = frac(1, x^{2}) 在 x = 0 处无定义；f(x) = x^{3} + x 的两端函数值为 -2 与 2，不相等；只有 f(x) = x^{2} 满足全部三个条件，且 f′(0) = 0。'
    },
    {
      id: '3-1-2',
      type: 'numeric',
      tag: '拉格朗日中值',
      prompt: '对函数 f(x) = x^{2} 在区间 [1, 3] 上应用拉格朗日中值定理，求满足 f(3) - f(1) = f′(ξ)(3 - 1) 的中值点 ξ。',
      placeholder: '输入数字',
      answer: '2',
      hint: '先算平均变化率 frac(f(3) - f(1), 3 - 1)，再令 f′(ξ) = 2ξ 等于它。',
      explanation: '平均变化率 frac(f(3) - f(1), 3 - 1) = frac(9 - 1, 2) = 4。由 f′(ξ) = 2ξ = 4 得 ξ = 2，且 2 ∈ (1, 3)。'
    },
    {
      id: '3-1-3',
      type: 'truefalse',
      tag: '中值点唯一性',
      prompt: '判断：若函数 f 在 [a, b] 上连续、在 (a, b) 内可导，则拉格朗日中值定理中的中值点 ξ 一定唯一。',
      answer: false,
      hint: '定理只保证中值点“存在”；试找一个导函数在区间内两次取到平均变化率的函数。',
      explanation: '错误！取 f(x) = x^{3} - x，区间 [-1, 1]，平均变化率 frac(f(1) - f(-1), 2) = 0；而 f′(x) = 3x^{2} - 1 在 ξ = ±frac(1, sqrt(3)) 处都等于 0，两点都在 (-1, 1) 内，中值点不唯一。'
    },
    {
      id: '3-1-4',
      type: 'matrix_fill',
      tag: '拉格朗日表格',
      prompt: '对 f(x) = x^{2} 在三组区间上分别应用拉格朗日中值定理。下表第 1、2 行依次为区间左、右端点 a 与 b，第 3 行为平均变化率 frac(f(b) - f(a), b - a)，第 4 行为中值点 ξ。请补全表中空格。',
      rows: 4,
      cols: 3,
      template: [[0, 1, -2], [2, 3, 0], [2, null, null], [null, null, null]],
      answer: [[0, 1, -2], [2, 3, 0], [2, 4, -2], [1, 2, -1]],
      hint: '对 f(x) = x^{2}，平均变化率 frac(b^{2} - a^{2}, b - a) = a + b，再由 2ξ = a + b 得 ξ = frac(a + b, 2)。',
      explanation: '平均变化率 frac(b^{2} - a^{2}, b - a) = a + b，中值点 ξ = frac(a + b, 2)。三组区间 [0, 2]、[1, 3]、[-2, 0] 的平均变化率依次为 2、4、-2，中值点依次为 1、2、-1。'
    }
  ],

  '3-2': [
    {
      id: '3-2-1',
      type: 'choice',
      tag: '洛必达法则',
      prompt: '求极限 bigop(lim, x→0) frac(e^{x} - 1 - x, x^{2}) =（ ）。',
      options: ['0', 'frac(1, 2)', '1', '2'],
      answer: 1,
      hint: '这是 frac(0, 0) 型未定式，可连续使用两次洛必达法则，也可把 e^{x} 展开到 x^{2} 项。',
      explanation: '由 e^{x} = 1 + x + frac(x^{2}, 2) + o(x^{2})，分子 = frac(x^{2}, 2) + o(x^{2})，故极限为 frac(1, 2)。也可两次洛必达：frac(e^{x} - 1, 2x) → frac(e^{x}, 2) → frac(1, 2)。'
    },
    {
      id: '3-2-2',
      type: 'choice',
      tag: '泰勒公式',
      prompt: '求极限 bigop(lim, x→0) frac(sin x - x, x^{3}) =（ ）。',
      options: ['frac(1, 6)', '-frac(1, 6)', 'frac(1, 2)', '-frac(1, 2)'],
      answer: 1,
      hint: '把 sin x 的麦克劳林展开写到 x^{3} 项：sin x = x - frac(x^{3}, 6) + o(x^{3})。',
      explanation: '由 sin x = x - frac(x^{3}, 6) + o(x^{3})，得 sin x - x = -frac(x^{3}, 6) + o(x^{3})，除以 x^{3} 后取极限为 -frac(1, 6)。'
    },
    {
      id: '3-2-3',
      type: 'numeric',
      tag: '泰勒系数',
      prompt: '函数 f(x) = x^{2} e^{x} 的麦克劳林展开式中，x^{4} 项的系数是多少？',
      placeholder: '输入分数或小数',
      answer: '1/2',
      hint: '先写出 e^{x} 的展开式，再整体乘以 x^{2}，看 e^{x} 中哪一项乘出 x^{4}。',
      explanation: 'e^{x} = 1 + x + frac(x^{2}, 2) + frac(x^{3}, 6) + ⋯，乘以 x^{2} 得 x^{2} + x^{3} + frac(x^{4}, 2) + ⋯，故 x^{4} 项系数为 frac(1, 2)。'
    },
    {
      id: '3-2-4',
      type: 'truefalse',
      tag: '洛必达失效',
      prompt: '判断：若 bigop(lim, x→+∞) frac(f′(x), g′(x)) 不存在（也不为 ∞），则 bigop(lim, x→+∞) frac(f(x), g(x)) 也一定不存在。',
      answer: false,
      hint: '洛必达法则是“导数之比极限存在 ⇒ 原极限存在且相等”，反过来不一定成立；可让分子带一个振荡项 sin x。',
      explanation: '错误！取 f(x) = x + sin x，g(x) = x。当 x→+∞ 时 frac(f(x), g(x)) = 1 + frac(sin x, x) → 1，极限存在；但 frac(f′(x), g′(x)) = 1 + cos x 在 0 与 2 之间振荡，极限不存在。可见导数之比的极限不存在时，原极限仍可能存在。'
    }
  ],

  '3-3': [
    {
      id: '3-3-1',
      type: 'choice',
      tag: '单调区间',
      prompt: '函数 f(x) = x^{3} - 3x 的单调递减区间是（ ）。',
      options: ['(-∞, -1) 与 (1, +∞)', '(-1, 1)', '(-∞, -1)', '(1, +∞)'],
      answer: 1,
      hint: '求导得 f′(x) = 3x^{2} - 3，解不等式 f′(x) < 0。',
      explanation: 'f′(x) = 3x^{2} - 3 = 3(x - 1)(x + 1)，当 -1 < x < 1 时 f′(x) < 0，故单调递减区间为 (-1, 1)；在 (-∞, -1) 与 (1, +∞) 上 f′(x) > 0，函数单调递增。'
    },
    {
      id: '3-3-2',
      type: 'choice',
      tag: '极值判定',
      prompt: '设 f(x) = x^{4} - 2x^{2}，则下列结论正确的是（ ）。',
      options: [
        'x = 0 是极小值点，x = ±1 是极大值点',
        'x = 0 是极大值点，x = ±1 是极小值点',
        '只有 x = ±1 是极值点',
        'x = 0 与 x = ±1 都是极小值点'
      ],
      answer: 1,
      hint: '求导得 f′(x) = 4x(x - 1)(x + 1)，得到三个驻点，再用二阶导数判断。',
      explanation: 'f′(x) = 4x^{3} - 4x = 4x(x - 1)(x + 1)，驻点为 x = -1, 0, 1；f″(x) = 12x^{2} - 4，f″(0) = -4 < 0，故 x = 0 为极大值点（f(0) = 0）；f″(±1) = 8 > 0，故 x = ±1 为极小值点（f(±1) = -1）。'
    },
    {
      id: '3-3-3',
      type: 'matrix_fill',
      tag: '闭区间最值',
      prompt: '求下列三个函数在给定闭区间上的最大值 M 与最小值 m，填入下表（第 1 列为 M，第 2 列为 m）：第 1 行 f(x) = x^{2} - 4x + 3，x ∈ [0, 3]；第 2 行 f(x) = x^{3} - 3x，x ∈ [-2, 2]；第 3 行 f(x) = x + frac(4, x)，x ∈ [1, 4]。',
      rows: 3,
      cols: 2,
      template: [[3, null], [null, -2], [null, null]],
      answer: [[3, -1], [2, -2], [5, 4]],
      hint: '闭区间上连续函数的最值只可能在驻点或端点处取得，把各候选点的函数值算出来比较即可。',
      explanation: '第 1 行：f′(x) = 2x - 4，驻点 x = 2，比较 f(0) = 3、f(2) = -1、f(3) = 0，得 M = 3，m = -1。第 2 行：驻点 x = ±1，比较 f(±1) = ∓2 与端点值 f(±2) = ±2，得 M = 2，m = -2。第 3 行：f′(x) = 1 - frac(4, x^{2})，驻点 x = 2，比较 f(1) = f(4) = 5 与 f(2) = 4，得 M = 5，m = 4。'
    },
    {
      id: '3-3-4',
      type: 'pair_match',
      tag: '单调与极值',
      prompt: '将左侧导函数的符号特征与右侧函数 f(x) 的结论配对：',
      pairs: [
        { left: 'f′(x) > 0 的区间', right: 'f(x) 单调递增的区间' },
        { left: 'f′(x) 由正变负的驻点', right: '极大值点' },
        { left: 'f′(x) 由负变正的驻点', right: '极小值点' },
        { left: 'f′(x) = 0 但两侧不变号的驻点', right: '不是极值点（如 y = x^{3} 的 x = 0）' }
      ],
      hint: '第一导数判别法：先看驻点两侧 f′(x) 是否变号，再看怎样变号。',
      explanation: 'f′(x) > 0 时函数单调递增；驻点处 f′(x) 由正变负对应极大值点，由负变正对应极小值点；若 f′(x) 在驻点两侧不变号（如 y = x^{3} 在 x = 0），则不是极值点。'
    }
  ],

  '3-4': [
    {
      id: '3-4-1',
      type: 'numeric',
      tag: '试炼·洛必达',
      prompt: '求极限 bigop(lim, x→0) frac(x - sin x, x^{3})。',
      placeholder: '输入分数',
      answer: '1/6',
      hint: '这是 frac(0, 0) 型未定式，可连续使用三次洛必达法则，也可把 sin x 展开到 x^{3} 项。',
      explanation: '由 sin x = x - frac(x^{3}, 6) + o(x^{3}) 得 x - sin x = frac(x^{3}, 6) + o(x^{3})，故极限为 frac(1, 6)。用洛必达法则验证：frac(1 - cos x, 3x^{2}) → frac(sin x, 6x) → frac(cos x, 6) → frac(1, 6)。'
    },
    {
      id: '3-4-2',
      type: 'numeric',
      tag: '试炼·中值定理',
      prompt: '对函数 f(x) = sqrt(x) 在区间 [0, 4] 上应用拉格朗日中值定理，求满足 f(4) - f(0) = f′(ξ)(4 - 0) 的中值点 ξ。',
      placeholder: '输入数字',
      answer: '1',
      hint: '平均变化率为 frac(2 - 0, 4 - 0) = frac(1, 2)，再令 f′(ξ) = frac(1, 2sqrt(ξ)) 等于它。',
      explanation: '平均变化率 frac(f(4) - f(0), 4 - 0) = frac(2 - 0, 4) = frac(1, 2)。由 f′(ξ) = frac(1, 2sqrt(ξ)) = frac(1, 2) 得 sqrt(ξ) = 1，即 ξ = 1 ∈ (0, 4)。'
    },
    {
      id: '3-4-3',
      type: 'choice',
      tag: '试炼·柯西中值',
      prompt: '设 f(x) = x^{2}，g(x) = x^{3}，在区间 [1, 2] 上应用柯西中值定理，则中值点 ξ =（ ）。',
      options: ['frac(14, 9)', 'frac(9, 14)', 'frac(7, 6)', 'frac(6, 7)'],
      answer: 0,
      hint: '柯西中值定理：frac(f(b) - f(a), g(b) - g(a)) = frac(f′(ξ), g′(ξ))，先算两端增量之比。',
      explanation: 'frac(f(2) - f(1), g(2) - g(1)) = frac(4 - 1, 8 - 1) = frac(3, 7)，而 frac(f′(ξ), g′(ξ)) = frac(2ξ, 3ξ^{2}) = frac(2, 3ξ)。令 frac(2, 3ξ) = frac(3, 7) 得 ξ = frac(14, 9)，且 1 < frac(14, 9) < 2。'
    },
    {
      id: '3-4-4',
      type: 'truefalse',
      tag: '试炼·不等式',
      prompt: '判断：当 x > 0 时，不等式 ln(1 + x) > frac(x, 1 + x) 恒成立。',
      answer: true,
      hint: '构造函数 h(x) = ln(1 + x) - frac(x, 1 + x)，利用 h(0) = 0 与 h′(x) 的符号判断。',
      explanation: '正确！令 h(x) = ln(1 + x) - frac(x, 1 + x)，则 h(0) = 0，且 h′(x) = frac(1, 1 + x) - frac(1, (1 + x)^{2}) = frac(x, (1 + x)^{2}) > 0（x > 0）。故 h(x) 在 [0, +∞) 上严格单调递增，当 x > 0 时 h(x) > h(0) = 0，即 ln(1 + x) > frac(x, 1 + x)。'
    }
  ],

  '4-1': [
    {
      id: '4-1-1',
      type: 'choice',
      tag: '原函数概念',
      prompt: '设 F(x) 是 f(x) 的一个原函数，则下列各式正确的是（ ）。',
      options: [
        'f(x) 的全体原函数为 F(x) + C（C 为任意常数）',
        'F(x) 是 f(x) 的唯一原函数',
        '∫ f(x) d x = F(x)',
        'F′(x) = f′(x)'
      ],
      answer: 0,
      hint: '原函数若存在就有无穷多个，彼此相差常数；不定积分必须写出任意常数 C。',
      explanation: '由原函数定义 F′(x) = f(x)，故 f(x) 的全体原函数为 F(x) + C（C 为任意常数），不定积分 ∫ f(x) d x = F(x) + C。选项 A 正确；B 漏掉任意常数；C 漏写 + C；D 应为 F′(x) = f(x) 而非 f′(x)。'
    },
    {
      id: '4-1-2',
      type: 'truefalse',
      tag: '第一类换元',
      prompt: '判断：∫ f(g(x)) g′(x) d x = F(g(x)) + C，其中 F′(u) = f(u)，且 F 与 g 均可导。',
      answer: true,
      hint: '对右端用复合函数求导法则验证：F(g(x)) 的导数是什么？',
      explanation: '正确！这就是第一类换元法（凑微分法）：令 u = g(x)，则 d u = g′(x) d x，积分化为 ∫ f(u) d u = F(u) + C = F(g(x)) + C。验证：[F(g(x))]′ = F′(g(x))·g′(x) = f(g(x))g′(x)。'
    },
    {
      id: '4-1-3',
      type: 'numeric',
      tag: '凑微分系数',
      prompt: '已知 ∫ x e^{x^{2}} d x = a e^{x^{2}} + C（C 为任意常数），求常数 a 的值。',
      placeholder: '输入分数或小数',
      answer: '1/2',
      hint: '令 u = x^{2}，则 d u = 2x d x，把 x d x 凑成 frac(1, 2) d u。',
      explanation: '令 u = x^{2}，则 x d x = frac(1, 2) d u，∫ x e^{x^{2}} d x = frac(1, 2) ∫ e^{u} d u = frac(1, 2) e^{x^{2}} + C，故 a = frac(1, 2)。'
    },
    {
      id: '4-1-4',
      type: 'matrix_fill',
      tag: '换元系数表',
      prompt: '对形如 ∫ f(ax + b) d x 的积分，令 u = ax + b 后可化为 frac(1, a) ∫ f(u) d u，其中系数 k = frac(1, a)。下表第 1 行给出三个积分中的常数 a，请在第 2 行填入对应的系数 k。',
      rows: 2,
      cols: 3,
      template: [[2, -4, 3], [null, null, null]],
      answer: [[2, -4, 3], [1 / 2, -1 / 4, 1 / 3]],
      hint: '由 d u = a d x 得 d x = frac(1, a) d u，注意 a 为负数时系数的负号要保留。',
      explanation: '令 u = ax + b，则 d u = a d x，d x = frac(1, a) d u。a = 2、-4、3 对应的系数依次为 frac(1, 2)、-frac(1, 4)、frac(1, 3)。'
    }
  ],

  '4-2': [
    {
      id: '4-2-1',
      type: 'choice',
      tag: '三角代换',
      prompt: '计算不定积分 ∫ sqrt(a^{2} - x^{2}) d x（a > 0）时，通常作三角代换 x =（ ）。',
      options: ['a sin t', 'a tan t', 'a sec t', 'sin t'],
      answer: 0,
      hint: '被积式含 sqrt(a^{2} - x^{2})，利用 1 - sin^{2}t = cos^{2}t 消去根号。',
      explanation: '令 x = a sin t（-frac(π, 2) < t < frac(π, 2)），则 sqrt(a^{2} - x^{2}) = a cos t，d x = a cos t d t，根号被消去。一般地，含 sqrt(a^{2} + x^{2}) 令 x = a tan t，含 sqrt(x^{2} - a^{2}) 令 x = a sec t。'
    },
    {
      id: '4-2-2',
      type: 'choice',
      tag: '根式代换',
      prompt: '计算不定积分 ∫ frac(1, 1 + sqrt(x)) d x 时，最合适的换元是（ ）。',
      options: ['t = sqrt(x)', 'x = sin t', 'x = tan t', 't = frac(1, x)'],
      answer: 0,
      hint: '被积函数只含 sqrt(x) 的无理式，令 t = sqrt(x) 可把它化为有理函数的积分。',
      explanation: '令 t = sqrt(x)，则 x = t^{2}，d x = 2t d t，原积分 = ∫ frac(2t, 1 + t) d t = ∫ (2 - frac(2, 1 + t)) d t = 2t - 2 ln(1 + t) + C = 2sqrt(x) - 2 ln(1 + sqrt(x)) + C。'
    },
    {
      id: '4-2-3',
      type: 'numeric',
      tag: '第二类换元',
      prompt: '对不定积分 ∫ frac(x^{2}, sqrt(1 + x)) d x 作代换 t = sqrt(1 + x)，可化为 ∫ (2t^{4} - 4t^{2} + 2) d t。求积分结果中 t^{5} 项的系数（化为最简分数）。',
      placeholder: '输入最简分数',
      answer: '2/5',
      hint: '由 x = t^{2} - 1 与 d x = 2t d t 化简被积式，再逐项积分。',
      explanation: '令 t = sqrt(1 + x)，则 x = t^{2} - 1，d x = 2t d t，frac(x^{2}, sqrt(1 + x)) d x = frac((t^{2} - 1)^{2}, t)·2t d t = 2(t^{4} - 2t^{2} + 1) d t。积分得 frac(2, 5)t^{5} - frac(4, 3)t^{3} + 2t + C，故 t^{5} 项系数为 frac(2, 5)。'
    },
    {
      id: '4-2-4',
      type: 'pair_match',
      tag: '代换方法配对',
      prompt: '将左侧的被积式特征与右侧常用的第二类换元配对：',
      pairs: [
        { left: '含 sqrt(a^{2} - x^{2})', right: '令 x = a sin t' },
        { left: '含 sqrt(a^{2} + x^{2})', right: '令 x = a tan t' },
        { left: '含 sqrt(x^{2} - a^{2})', right: '令 x = a sec t' },
        { left: '含 sqrt(ax + b)', right: '令 t = sqrt(ax + b)' }
      ],
      hint: '利用 1 - sin^{2}t = cos^{2}t、1 + tan^{2}t = sec^{2}t、sec^{2}t - 1 = tan^{2}t 消去根号。',
      explanation: '含 sqrt(a^{2} - x^{2}) 用正弦代换；含 sqrt(a^{2} + x^{2}) 用正切代换；含 sqrt(x^{2} - a^{2}) 用正割代换；含 sqrt(ax + b) 直接令 t = sqrt(ax + b)，把无理函数化为有理函数。'
    }
  ],

  '4-3': [
    {
      id: '4-3-1',
      type: 'choice',
      tag: '分部积分公式',
      prompt: '分部积分公式 ∫ u d v =（ ）。',
      options: ['u v - ∫ v d u', 'u v + ∫ v d u', 'u′v - ∫ u v′ d x', '∫ u d v + ∫ v d u'],
      answer: 0,
      hint: '由乘积求导法则 (uv)′ = u′v + uv′ 两边积分并移项。',
      explanation: '由 (uv)′ = u′v + uv′ 得 ∫ u v′ d x = uv - ∫ u′v d x，即 ∫ u d v = uv - ∫ v d u。'
    },
    {
      id: '4-3-2',
      type: 'choice',
      tag: '分部积分计算',
      prompt: '计算不定积分 ∫ x cos x d x =（ ）。',
      options: [
        'x sin x - cos x + C',
        'x sin x + cos x + C',
        'x cos x + sin x + C',
        '-x cos x + sin x + C'
      ],
      answer: 1,
      hint: '取 u = x，d v = cos x d x，则 v = sin x，代入 ∫ u d v = uv - ∫ v d u。',
      explanation: '令 u = x，d v = cos x d x，则 d u = d x，v = sin x，故 ∫ x cos x d x = x sin x - ∫ sin x d x = x sin x + cos x + C。验证：(x sin x + cos x)′ = sin x + x cos x - sin x = x cos x。'
    },
    {
      id: '4-3-3',
      type: 'numeric',
      tag: '待定系数',
      prompt: '已知 ∫ x e^{x} d x = (a x + b) e^{x} + C（C 为任意常数），求 a + b 的值。',
      placeholder: '输入整数',
      answer: '0',
      hint: '取 u = x，d v = e^{x} d x 做一次分部积分，再与 (a x + b)e^{x} 比较系数。',
      explanation: '∫ x e^{x} d x = x e^{x} - ∫ e^{x} d x = (x - 1)e^{x} + C，故 a = 1，b = -1，a + b = 0。'
    },
    {
      id: '4-3-4',
      type: 'matrix_fill',
      tag: '降幂递推表',
      prompt: '记 I_{n} = ∫ x^{n} e^{x} d x，用分部积分可得递推 I_{n} = x^{n} e^{x} - n I_{n-1}。下表第 1 至 3 行依次对应 n = 1, 2, 3，第 1 列为 I_{n} 结果中 x^{n-1} 项的系数，第 2 列为常数项系数，请补全表格。',
      rows: 3,
      cols: 2,
      template: [[-1, -1], [null, null], [null, null]],
      answer: [[-1, -1], [-2, 2], [-3, -6]],
      hint: '从 I_{0} = e^{x} + C 出发，依次用递推式算出 I_{1}、I_{2}、I_{3}，再读出相应系数。',
      explanation: 'I_{1} = (x - 1)e^{x} + C；I_{2} = x^{2}e^{x} - 2I_{1} = (x^{2} - 2x + 2)e^{x} + C；I_{3} = x^{3}e^{x} - 3I_{2} = (x^{3} - 3x^{2} + 6x - 6)e^{x} + C。故三行对应的系数依次为 (-1, -1)、(-2, 2)、(-3, -6)。'
    }
  ],

  '4-4': [
    {
      id: '4-4-1',
      type: 'choice',
      tag: '试炼·凑微分',
      prompt: '计算不定积分 ∫ frac(x, 1 + x^{2}) d x =（ ）。',
      options: [
        'frac(1, 2) ln(1 + x^{2}) + C',
        'ln(1 + x^{2}) + C',
        '2 ln(1 + x^{2}) + C',
        'arctan x + C'
      ],
      answer: 0,
      hint: '令 u = 1 + x^{2}，则 d u = 2x d x，分子 x d x 要凑成 frac(1, 2) d u。',
      explanation: '令 u = 1 + x^{2}，则 x d x = frac(1, 2) d u，原积分 = frac(1, 2) ∫ frac(1, u) d u = frac(1, 2) ln(1 + x^{2}) + C。验证：右端求导得 frac(1, 2)·frac(2x, 1 + x^{2}) = frac(x, 1 + x^{2})。'
    },
    {
      id: '4-4-2',
      type: 'choice',
      tag: '试炼·分部积分',
      prompt: '计算不定积分 ∫ ln x d x =（ ）。',
      options: ['x ln x - x + C', 'x ln x + x + C', 'frac(1, x) + C', 'frac(1, 2) (ln x)^{2} + C'],
      answer: 0,
      hint: '取 u = ln x，d v = d x（即 v = x），做一次分部积分。',
      explanation: '令 u = ln x，d v = d x，则 d u = frac(1, x) d x，v = x，故 ∫ ln x d x = x ln x - ∫ x·frac(1, x) d x = x ln x - x + C。'
    },
    {
      id: '4-4-3',
      type: 'truefalse',
      tag: '试炼·原函数',
      prompt: '判断：若函数 f(x) 在区间 I 上不连续，则 f(x) 在 I 上一定不存在原函数。',
      answer: false,
      hint: '连续只是存在原函数的充分条件，并非必要条件；导函数可以有振荡型间断点。',
      explanation: '错误！连续函数一定有原函数，但不连续函数也可能有原函数。例如 F(x) = cases(x^{2} sin frac(1, x) ¦ x ≠ 0; 0 ¦ x = 0) 在 ℝ 上处处可导，F′(0) = 0，而当 x ≠ 0 时 F′(x) = 2x sin frac(1, x) - cos frac(1, x)；F′(x) 在 x = 0 处极限不存在（cos frac(1, x) 振荡），所以 F′ 在 x = 0 处不连续，但它仍以 F 为原函数。'
    },
    {
      id: '4-4-4',
      type: 'pair_match',
      tag: '试炼·方法配对',
      prompt: '将左侧的不定积分与右侧最合适的主要方法配对：',
      pairs: [
        { left: '∫ x e^{x^{2}} d x', right: '第一类换元：令 u = x^{2}' },
        { left: '∫ sqrt(a^{2} - x^{2}) d x', right: '第二类换元：令 x = a sin t' },
        { left: '∫ x ln x d x', right: '分部积分：取 u = ln x' },
        { left: '∫ frac(1, 1 + sqrt(x)) d x', right: '根式代换：令 t = sqrt(x)' }
      ],
      hint: '先看被积式结构：复合函数带内层导数因子就凑微分；含平方差根号就三角代换；两类函数相乘就分部积分。',
      explanation: '∫ x e^{x^{2}} d x 中 x 是 x^{2} 导数的一半，凑微分令 u = x^{2}；∫ sqrt(a^{2} - x^{2}) d x 用三角代换 x = a sin t；∫ x ln x d x 是幂函数乘对数，取 u = ln x 分部积分；∫ frac(1, 1 + sqrt(x)) d x 令 t = sqrt(x) 化为有理函数积分。'
    }
  ]
});
