/* 重要公式チートシート データ */
window.FORMULAS_DATA = [
  {
    id: "f-prob",
    title: "確率・条件付き確率・独立",
    ref: "S1 / M1",
    refUrl: "s1-6.html#s1",
    items: [
      {
        name: "条件付き確率と乗法定理",
        math: "$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}, \\quad P(A \\cap B) = P(B)P(A|B) = P(A)P(B|A)$$",
        note: "排反 ($A \\cap B = \\emptyset$) なら $0$、$B \\subset A$ なら $1$。"
      },
      {
        name: "全確率の公式",
        math: "$$P(C) = P(A)P(C|A) + P(B)P(C|B) \\quad (A \\cap B = \\emptyset,\\ C \\subset A \\cup B)$$",
        note: "周辺確率を求める際に頻出。"
      },
      {
        name: "事象の独立条件",
        math: "$$P(A \\cap B) = P(A)P(B) \\iff P(A|B) = P(A)$$",
        note: "R7 問2 で出題。"
      }
    ]
  },
  {
    id: "f-entropy",
    title: "情報量とエントロピー",
    ref: "S2 / M2",
    refUrl: "s1-6.html#s2",
    items: [
      {
        name: "自己情報量",
        math: "$$I(E) = -\\log_2 P(E) = \\log_2 \\frac{1}{P(E)} \\text{ [bit]}$$",
        note: "独立な2事象では $I(E_1 \\cap E_2) = I(E_1) + I(E_2)$。"
      },
      {
        name: "エントロピー（平均情報量）",
        math: "$$H(E) = -\\sum_{i=1}^N P(e_i)\\log_2 P(e_i) \\quad (0\\log_2 0 = 0)$$",
        note: "最大値は等確率 $P(e_i)=1/N$ のとき $H_{\\max} = \\log_2 N$。"
      },
      {
        name: "2元エントロピー関数",
        math: "$$H(p) = -p\\log_2 p - (1-p)\\log_2(1-p)$$",
        note: "$p=0.5$ で最大値 $1$、$p=0,1$ で最小値 $0$、左右対称。"
      }
    ]
  },
  {
    id: "f-joint",
    title: "結合・条件付エントロピーと連鎖律",
    ref: "S3 / M3",
    refUrl: "s1-6.html#s3",
    items: [
      {
        name: "結合エントロピー",
        math: "$$H(E, \\mathcal{E}) = -\\sum_{i=1}^N \\sum_{j=1}^M P(e_i, \\varepsilon_j)\\log_2 P(e_i, \\varepsilon_j)$$",
        note: ""
      },
      {
        name: "条件付きエントロピー",
        math: "$$H(E|\\mathcal{E}) = \\sum_{j=1}^M P(\\varepsilon_j) H(E|\\varepsilon_j) = -\\sum_{i,j} P(e_i,\\varepsilon_j)\\log_2 P(e_i|\\varepsilon_j)$$",
        note: ""
      },
      {
        name: "連鎖律（最重要）",
        math: "$$H(E, \\mathcal{E}) = H(\\mathcal{E}) + H(E|\\mathcal{E}) = H(E) + H(\\mathcal{E}|E)$$",
        note: "R5 問3・R7 問4 で出題。"
      },
      {
        name: "大小関係（シャノンの補助定理より）",
        math: "$$H(E, \\mathcal{E}) \\le H(E) + H(\\mathcal{E}), \\quad H(E|\\mathcal{E}) \\le H(E)$$",
        note: "等号成立は $E$ と $\\mathcal{E}$ が独立なとき。"
      }
    ]
  },
  {
    id: "f-markov",
    title: "マルコフ情報源・定常分布・随伴情報源",
    ref: "S4–S5 / M4–M5",
    refUrl: "s1-6.html#s5",
    items: [
      {
        name: "状態分布の更新と k ステップ遷移",
        math: "$$\\boldsymbol{\\pi}(k) = \\boldsymbol{\\pi}(0)\\mathbf{P}^k, \\quad P_{i,j}(k) = (\\mathbf{P}^k)_{i,j}$$",
        note: "各行の和は必ず $1$。R7 問5(下) で $\\mathbf{P}^2$ が出題。"
      },
      {
        name: "定常分布（平衡方程式）",
        math: "$$\\boldsymbol{\\pi}\\mathbf{P} = \\boldsymbol{\\pi}, \\quad \\sum_i \\pi_i = 1$$",
        note: "R5 問5・R7 問5(上) で出題。"
      },
      {
        name: "マルコフ情報源・随伴情報源のエントロピー",
        math: "$$H(S) = -\\sum_i \\pi_i \\sum_j P_{i,j}\\log_2 P_{i,j}, \\quad H(\\bar{S}) = -\\sum_i \\pi_i \\log_2 \\pi_i$$",
        note: "常に $H(S) \\le H(\\bar{S})$ が成り立つ。"
      }
    ]
  },
  {
    id: "f-coding",
    title: "符号化・クラフトの不等式・平均符号長",
    ref: "S6 / M6",
    refUrl: "s1-6.html#s6",
    items: [
      {
        name: "瞬時復号可能性（語頭条件）",
        math: "$$\\text{どの符号語も他の符号語のプレフィックスでない} \\iff \\text{全符号語が符号木の葉}$$",
        note: "瞬時復号可能 $\\implies$ 一意復号可能（逆は成り立たない）。"
      },
      {
        name: "クラフトの不等式 / マクミランの不等式",
        math: "$$\\sum_{i=1}^N r^{-l_i} \\le 1 \\quad (\\text{2元符号なら } \\sum_{i=1}^N 2^{-l_i} \\le 1)$$",
        note: "瞬時（一意）復号可能な符号が「存在する」ための必要十分条件。等号成立で完全符号。"
      },
      {
        name: "平均符号長とその下限（シャノンの第1定理）",
        math: "$$L = \\sum_{i=1}^N P(s_i) l_i, \\quad \\frac{H(S)}{\\log_2 r} \\le L < \\frac{H(S)}{\\log_2 r} + 1$$",
        note: "2元瞬時符号（$r=2$）では $H(S) \\le L < H(S) + 1$。"
      }
    ]
  },
  {
    id: "f-logtable",
    title: "試験頻出の対数近似値と変形テク",
    ref: "R5・R7 過去問",
    refUrl: "past-exams.html",
    items: [
      {
        name: "過去問（R5・R7）で与えられた対数表",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>$x$</th><th>3</th><th>5</th><th>6</th><th>7</th><th>9</th><th>10</th></tr></thead>
              <tbody><tr><th>$\\log_2 x$</th><td>1.60</td><td>2.30</td><td>2.60</td><td>2.80</td><td>3.20</td><td>3.30</td></tr></tbody>
            </table>
          </div>
        `,
        note: "2のべき乗 $\\log_2 1=0,\\ \\log_2 2=1,\\ \\log_2 4=2,\\ \\log_2 8=3$ は暗記必須。"
      },
      {
        name: "分数の対数の分解公式",
        math: "$$\\log_2 \\frac{a}{b} = \\log_2 a - \\log_2 b, \\quad -\\log_2 \\frac{1}{b} = \\log_2 b$$",
        note: "例：$-\\frac{7}{10}\\log_2\\frac{7}{10} = -0.7(\\log_2 7 - \\log_2 10) = -0.7(2.8-3.3) = 0.35$。"
      }
    ]
  }
];
