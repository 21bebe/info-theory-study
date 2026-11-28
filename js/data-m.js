/* M1〜M6 演習問題データ */
window.M_DATA = [
  {
    unit: "M1",
    title: "演習１：確率・条件付き確率",
    subtitle: "対応講義：S1（確率の基本事項の復習）",
    lectureUrl: "s1-6.html#s1",
    problems: [
      {
        id: "m1-1",
        title: "問題 1：特殊な集合関係における条件付き確率",
        statement: `
          <p>以下の条件での $P(A|B)$ を求めよ．（結果は $P(A), P(B)$，もしくは数値で表せ）</p>
          <p>① $A \\cap B = \\emptyset$　　② $A \\subset B$　　③ $B \\subset A$</p>
        `,
        answer: `① $0$　　② $\\dfrac{P(A)}{P(B)}$　　③ $1$`,
        solution: `
          <p>条件付き確率の定義 $P(A|B) = \\dfrac{P(A \\cap B)}{P(B)}$（$P(B) > 0$）を用いる。</p>
          <ul class="note-list">
            <li>① $A \\cap B = \\emptyset$ より $P(A \\cap B) = 0$。よって $P(A|B) = \\dfrac{0}{P(B)} = 0$。</li>
            <li>② $A \\subset B$ より $A \\cap B = A$ なので $P(A \\cap B) = P(A)$。よって $P(A|B) = \\dfrac{P(A)}{P(B)}$。</li>
            <li>③ $B \\subset A$ より $A \\cap B = B$ なので $P(A \\cap B) = P(B)$。よって $P(A|B) = \\dfrac{P(B)}{P(B)} = 1$。</li>
          </ul>
        `
      },
      {
        id: "m1-2",
        title: "問題 2：条件付き確率の大小関係（正の相関の対称性）",
        statement: `
          <p>$P(A|B) > P(A)$ のとき，$P(B|A) > P(B)$ か $P(B|A) < P(B)$ か．</p>
        `,
        answer: `$P(B|A) > P(B)$`,
        solution: `
          <p>$P(A) > 0,\\ P(B) > 0$ とする。条件付き確率の定義より</p>
          $$P(A|B) = \\frac{P(A \\cap B)}{P(B)} > P(A)$$
          <p>両辺に $P(B) > 0$ を掛けると $P(A \\cap B) > P(A)P(B)$。さらに両辺を $P(A) > 0$ で割ると</p>
          $$\\frac{P(A \\cap B)}{P(A)} > P(B) \\iff P(B|A) > P(B)$$
          <p>直観的にも「$B$ が起きると $A$ が起きやすくなる」ことと「$A$ が起きると $B$ が起きやすくなる」ことは同値である。</p>
        `
      },
      {
        id: "m1-3",
        title: "問題 3：条件付き確率の計算（既約分数）",
        statement: `
          <p>$P(A) = \\dfrac{30}{100},\\ P(B) = \\dfrac{20}{100},\\ P(A \\cap B) = \\dfrac{15}{100}$ としたとき、① $P(A|B)$　② $P(B|A)$ を求めよ．（結果は既約分数表示せよ）</p>
        `,
        answer: `① $\\dfrac{3}{4}$　　② $\\dfrac{1}{2}$`,
        solution: `
          <ul class="note-list">
            <li>① $P(A|B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{15/100}{20/100} = \\dfrac{15}{20} = \\dfrac{3}{4}$</li>
            <li>② $P(B|A) = \\dfrac{P(A \\cap B)}{P(A)} = \\dfrac{15/100}{30/100} = \\dfrac{15}{30} = \\dfrac{1}{2}$</li>
          </ul>
        `
      }
    ]
  },
  {
    unit: "M2",
    title: "演習２：エントロピーの計算",
    subtitle: "対応講義：S2（情報量とエントロピー）",
    lectureUrl: "s1-6.html#s2",
    problems: [
      {
        id: "m2-1",
        title: "問題 1：天気予報のエントロピー",
        statement: `
          <p>以下は2日間の天気予報の結果である．</p>
          $$E_1 = \\begin{Bmatrix} \\text{晴れ} & \\text{曇り} & \\text{雨} \\\\ 10\\% & 20\\% & 70\\% \\end{Bmatrix}, \\quad E_2 = \\begin{Bmatrix} \\text{晴れ} & \\text{曇り} & \\text{雨} \\\\ 100\\% & 0\\% & 0\\% \\end{Bmatrix}$$
          <p>① $E_1$　② $E_2$ のエントロピーを求めよ．</p>
        `,
        answer: `① $H(E_1) \\approx 1.157\\text{ bit}$（厳密値 $1.1568\\text{ bit}$）　　② $H(E_2) = 0\\text{ bit}$`,
        solution: `
          <p>エントロピーの定義 $H(E) = -\\sum_i p_i \\log_2 p_i$（ただし $0 \\log_2 0 = 0$）を用いる。</p>
          <ul class="note-list">
            <li>① $E_1$ の確率分布 $(0.1,\\ 0.2,\\ 0.7)$ より：
              $$H(E_1) = -0.1\\log_2 0.1 - 0.2\\log_2 0.2 - 0.7\\log_2 0.7$$
              各項は $-0.1\\log_2 0.1 \\approx 0.33219$、$-0.2\\log_2 0.2 \\approx 0.46439$、$-0.7\\log_2 0.7 \\approx 0.36020$。
              合計 $H(E_1) \\approx 1.1568\\text{ bit}$（小数第3位丸めで $1.157\\text{ bit}$）。
              <br><span style="color:var(--text-muted);font-size:0.85em">※試験の近似表（$\\log_2 7=2.8,\\ \\log_2 10=3.3$）を使うと $0.1(3.3)+0.2(2.3)+0.7(0.5) = 0.33+0.46+0.35 = 1.14\\text{ bit}$。</span>
            </li>
            <li>② $E_2$ の確率分布 $(1,\\ 0,\\ 0)$ より：
              $$H(E_2) = -1\\log_2 1 - 0\\log_2 0 - 0\\log_2 0 = 0\\text{ bit}$$
              （結果が「晴れ」と確定しているため不確かさは $0$。）
            </li>
          </ul>
        `
      },
      {
        id: "m2-2",
        title: "問題 2：26元完全系の最大エントロピー",
        statement: `
          <p>26元完全系</p>
          $$E = \\begin{Bmatrix} e_1 & \\cdots & e_{26} \\\\ \\dfrac{1}{26} & \\cdots & \\dfrac{1}{26} \\end{Bmatrix}$$
          <p>の最大エントロピーを求めよ．</p>
        `,
        answer: `$\\log_2 26 \\approx 4.700\\text{ bit}$（$4.7004\\text{ bit}$）`,
        solution: `
          <p>$n$ 元完全系のエントロピーは全ての事象が等確率 $p_i = \\dfrac{1}{n}$ のときに最大となり、最大値は $H_{\\max} = \\log_2 n$ である。</p>
          $$H(E) = -\\sum_{i=1}^{26} \\frac{1}{26}\\log_2\\frac{1}{26} = -26 \\cdot \\frac{1}{26}(-\\log_2 26) = \\log_2 26 \\approx 4.70044\\text{ bit}$$
        `
      },
      {
        id: "m2-3",
        title: "問題 3：2元エントロピー関数 H(1/3)",
        statement: `
          <p>エントロピー関数について，$H(1/3)$ を求めよ．</p>
        `,
        answer: `$\\log_2 3 - \\dfrac{2}{3} \\approx 0.918\\text{ bit}$（$0.9183\\text{ bit}$）`,
        solution: `
          <p>2元エントロピー関数 $H(p) = -p\\log_2 p - (1-p)\\log_2(1-p)$ に $p = \\dfrac{1}{3}$ を代入する。</p>
          $$\\begin{aligned}
          H\\left(\\frac{1}{3}\\right) &= -\\frac{1}{3}\\log_2\\frac{1}{3} - \\frac{2}{3}\\log_2\\frac{2}{3} \\\\
          &= \\frac{1}{3}\\log_2 3 - \\frac{2}{3}(\\log_2 2 - \\log_2 3) \\\\
          &= \\log_2 3 - \\frac{2}{3} \\approx 1.58496 - 0.66667 = 0.9183\\text{ bit}
          \\end{aligned}$$
        `
      }
    ]
  },
  {
    unit: "M3",
    title: "演習３：結合エントロピーと条件付きエントロピー",
    subtitle: "対応講義：S3（結合エントロピーと条件付エントロピー）",
    lectureUrl: "s1-6.html#s3",
    problems: [
      {
        id: "m3-1",
        title: "問題 1：結合事象系の各種エントロピー",
        statement: `
          <p>結合事象系</p>
          $$E\\mathcal{E} = \\begin{Bmatrix} (e_1, \\varepsilon_1) & (e_2, \\varepsilon_1) & (e_3, \\varepsilon_1) & (e_4, \\varepsilon_1) & (e_1, \\varepsilon_2) & (e_2, \\varepsilon_2) & (e_3, \\varepsilon_2) & (e_4, \\varepsilon_2) \\\\ 0 & \\dfrac{1}{8} & \\dfrac{2}{8} & \\dfrac{1}{8} & \\dfrac{1}{8} & \\dfrac{2}{8} & \\dfrac{1}{8} & 0 \\end{Bmatrix}$$
          <p>がある．① $H(E, \\mathcal{E})$　② $H(\\mathcal{E})$　③ $H(E|\\mathcal{E})$ を求めよ．</p>
        `,
        answer: `① $H(E, \\mathcal{E}) = 2.5\\text{ bit}$　　② $H(\\mathcal{E}) = 1\\text{ bit}$　　③ $H(E|\\mathcal{E}) = 1.5\\text{ bit}$`,
        solution: `
          <p>同時確率分布を表に整理すると以下の通り（和 $= 1$）。</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>$E \\backslash \\mathcal{E}$</th><th>$\\varepsilon_1$</th><th>$\\varepsilon_2$</th><th>周辺 $P(e_i)$</th></tr>
              </thead>
              <tbody>
                <tr><th>$e_1$</th><td>$0$</td><td>$1/8$</td><td>$1/8$</td></tr>
                <tr><th>$e_2$</th><td>$1/8$</td><td>$2/8$</td><td>$3/8$</td></tr>
                <tr><th>$e_3$</th><td>$2/8$</td><td>$1/8$</td><td>$3/8$</td></tr>
                <tr><th>$e_4$</th><td>$1/8$</td><td>$0$</td><td>$1/8$</td></tr>
                <tr><th>周辺 $P(\\varepsilon_j)$</th><td><strong>$1/2$</strong></td><td><strong>$1/2$</strong></td><td><strong>$1$</strong></td></tr>
              </tbody>
            </table>
          </div>
          <ul class="note-list">
            <li>① <strong>結合エントロピー</strong>：確率 $0$ が2個、$1/8$ が4個、$2/8=1/4$ が2個なので
              $$H(E,\\mathcal{E}) = -4\\cdot\\frac{1}{8}\\log_2\\frac{1}{8} - 2\\cdot\\frac{1}{4}\\log_2\\frac{1}{4} = \\frac{3}{2} + 1 = 2.5\\text{ bit}$$
            </li>
            <li>② <strong>周辺エントロピー</strong>：$P(\\varepsilon_1) = 1/2,\\ P(\\varepsilon_2) = 1/2$ より
              $$H(\\mathcal{E}) = -\\frac{1}{2}\\log_2\\frac{1}{2} - \\frac{1}{2}\\log_2\\frac{1}{2} = 1\\text{ bit}$$
            </li>
            <li>③ <strong>条件付きエントロピー</strong>：連鎖律 $H(E,\\mathcal{E}) = H(\\mathcal{E}) + H(E|\\mathcal{E})$ より
              $$H(E|\\mathcal{E}) = H(E,\\mathcal{E}) - H(\\mathcal{E}) = 2.5 - 1 = 1.5\\text{ bit}$$
            </li>
          </ul>
        `
      }
    ]
  },
  {
    unit: "M4",
    title: "演習４：単純マルコフ情報源と状態分布",
    subtitle: "対応講義：S4（情報源・状態遷移・状態分布）",
    lectureUrl: "s1-6.html#s4",
    problems: [
      {
        id: "m4-1",
        title: "問題 1：感染症の流行モデル（状態遷移図・行列・状態分布）",
        statement: `
          <p>$X$ ウィルス性感染症は流行した翌年は確率 $0.70$ で再流行し，流行しなかった翌年は確率 $0.20$ で流行しない．</p>
          <p>(1) 状態を $(\\text{Spreading}：S,\\ \\text{Not spreading}：N)$ で表した単純マルコフ情報源として、① 状態遷移図　② 遷移確率行列 を示せ．</p>
          <p>(2) 初期状態分布を $\\boldsymbol{\\pi}(0) = [P(S)=0 \\quad P(N)=1]$ として、③ $\\boldsymbol{\\pi}(1)$　④ $\\boldsymbol{\\pi}(2)$ を求めよ．</p>
        `,
        answer: `
          ② $\\mathbf{P} = \\begin{bmatrix} 0.70 & 0.30 \\\\ 0.80 & 0.20 \\end{bmatrix}$　　③ $\\boldsymbol{\\pi}(1) = [0.80 \\quad 0.20]$　　④ $\\boldsymbol{\\pi}(2) = [0.72 \\quad 0.28]$
        `,
        solution: `
          <p><strong>① 状態遷移図：</strong></p>
          <div class="diagram-box">
            <svg viewBox="0 0 420 155" width="400" height="148" role="img" aria-label="M4 状態遷移図 SとN">
              <defs>
                <marker id="arr-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" style="color:var(--text-muted)"/>
                </marker>
              </defs>
              <!-- Self loop S -->
              <path class="edge-line" d="M 102 64 C 52 18, 52 138, 102 92" marker-end="url(#arr-m4)"/>
              <text class="edge-label" x="45" y="78">0.70</text>
              <!-- Self loop N -->
              <path class="edge-line" d="M 318 64 C 368 18, 368 138, 318 92" marker-end="url(#arr-m4)"/>
              <text class="edge-label" x="375" y="78">0.20</text>
              <!-- S -> N -->
              <path class="edge-line" d="M 148 64 Q 210 26 272 64" marker-end="url(#arr-m4)"/>
              <text class="edge-label" x="210" y="38">0.30</text>
              <!-- N -> S -->
              <path class="edge-line" d="M 272 92 Q 210 130 148 92" marker-end="url(#arr-m4)"/>
              <text class="edge-label" x="210" y="126">0.80</text>
              <!-- Nodes -->
              <circle class="node-circle" cx="125" cy="78" r="24"/>
              <text class="node-text" x="125" y="78">S</text>
              <circle class="node-circle" cx="295" cy="78" r="24"/>
              <text class="node-text" x="295" y="78">N</text>
            </svg>
          </div>
          <p><strong>② 遷移確率行列：</strong> $P(S|S)=0.70 \\Rightarrow P(N|S)=0.30$、$P(N|N)=0.20 \\Rightarrow P(S|N)=0.80$ より</p>
          $$\\mathbf{P} = \\begin{array}{c|cc} & S & N \\\\ \\hline S & 0.70 & 0.30 \\\\ N & 0.80 & 0.20 \\end{array} = \\begin{bmatrix} 0.70 & 0.30 \\\\ 0.80 & 0.20 \\end{bmatrix}$$
          <p><strong>③・④ 状態分布の更新 $\\boldsymbol{\\pi}(k) = \\boldsymbol{\\pi}(k-1)\\mathbf{P}$：</strong></p>
          $$\\boldsymbol{\\pi}(1) = \\begin{bmatrix} 0 & 1 \\end{bmatrix} \\begin{bmatrix} 0.70 & 0.30 \\\\ 0.80 & 0.20 \\end{bmatrix} = \\begin{bmatrix} 0.80 & 0.20 \\end{bmatrix}$$
          $$\\boldsymbol{\\pi}(2) = \\begin{bmatrix} 0.80 & 0.20 \\end{bmatrix} \\begin{bmatrix} 0.70 & 0.30 \\\\ 0.80 & 0.20 \\end{bmatrix} = \\begin{bmatrix} 0.56+0.16 & 0.24+0.04 \\end{bmatrix} = \\begin{bmatrix} 0.72 & 0.28 \\end{bmatrix}$$
        `
      }
    ]
  },
  {
    unit: "M5",
    title: "演習５：定常分布・マルコフ情報源と随伴情報源のエントロピー",
    subtitle: "対応講義：S5（マルコフ情報源・定常分布・随伴情報源）",
    lectureUrl: "s1-6.html#s5",
    problems: [
      {
        id: "m5-1",
        title: "問題 1：2状態マルコフ情報源の定常分布とエントロピー",
        statement: `
          <p>遷移確率行列が</p>
          $$\\mathbf{P} = \\begin{array}{c|cc} & 0 & 1 \\\\ \\hline 0 & 0.7 & 0.3 \\\\ 1 & 0.1 & 0.9 \\end{array} = \\begin{bmatrix} 0.7 & 0.3 \\\\ 0.1 & 0.9 \\end{bmatrix}$$
          <p>で与えられたときの、① 定常分布　② 定常分布（マルコフ情報源）のエントロピー　③ 随伴情報源のエントロピー を求めよ．</p>
        `,
        answer: `① $[\\pi_0 \\quad \\pi_1] = [0.25 \\quad 0.75] = \\left[\\dfrac{1}{4} \\quad \\dfrac{3}{4}\\right]$　　② $H(S) \\approx 0.572\\text{ bit}$　　③ $H(\\bar{S}) \\approx 0.811\\text{ bit}$`,
        solution: `
          <ul class="note-list">
            <li>① <strong>定常分布</strong>：平衡方程式 $\\boldsymbol{\\pi}\\mathbf{P} = \\boldsymbol{\\pi}$ より
              $$0.7\\pi_0 + 0.1\\pi_1 = \\pi_0 \\implies 0.3\\pi_0 = 0.1\\pi_1 \\implies \\pi_1 = 3\\pi_0$$
              $\\pi_0 + \\pi_1 = 1$ に代入して $4\\pi_0 = 1$、よって $\\pi_0 = 0.25\\ (1/4),\\ \\pi_1 = 0.75\\ (3/4)$。
              <br><span style="color:var(--text-muted);font-size:0.85em">※R7 過去問 問5(上) と全く同じ遷移確率行列！</span>
            </li>
            <li>② <strong>マルコフ情報源のエントロピー $H(S)$</strong>：
              $$H(S|0) = -0.7\\log_2 0.7 - 0.3\\log_2 0.3 \\approx 0.8813\\text{ bit}$$
              $$H(S|1) = -0.1\\log_2 0.1 - 0.9\\log_2 0.9 \\approx 0.4690\\text{ bit}$$
              $$H(S) = 0.25 \\times 0.8813 + 0.75 \\times 0.4690 \\approx 0.5721\\text{ bit}$$
            </li>
            <li>③ <strong>随伴情報源のエントロピー $H(\\bar{S})$</strong>：
              $$H(\\bar{S}) = -\\frac{1}{4}\\log_2\\frac{1}{4} - \\frac{3}{4}\\log_2\\frac{3}{4} = 2 - \\frac{3}{4}\\log_2 3 \\approx 0.8113\\text{ bit}$$
              （確認：$H(S) = 0.5721 < H(\\bar{S}) = 0.8113$ が成立。）
            </li>
          </ul>
        `
      }
    ]
  },
  {
    unit: "M6",
    title: "演習６：情報符号化（一意・瞬時復号可能性と平均符号長）",
    subtitle: "対応講義：S6（情報符号化・クラフトの不等式・平均符号長）",
    lectureUrl: "s1-6.html#s6",
    problems: [
      {
        id: "m6-1",
        title: "問題 1：3種類の2元符号の復号可能性と平均符号長",
        statement: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>$S$</th><th>$P(s_i)$</th><th>$C^1$</th><th>$C^2$</th><th>$C^3$</th></tr>
              </thead>
              <tbody>
                <tr><td>$s_1$</td><td>$0.60$</td><td><code>00</code></td><td><code>0</code></td><td><code>0</code></td></tr>
                <tr><td>$s_2$</td><td>$0.25$</td><td><code>01</code></td><td><code>10</code></td><td><code>1</code></td></tr>
                <tr><td>$s_3$</td><td>$0.10$</td><td><code>10</code></td><td><code>110</code></td><td><code>10</code></td></tr>
                <tr><td>$s_4$</td><td>$0.05$</td><td><code>11</code></td><td><code>111</code></td><td><code>11</code></td></tr>
              </tbody>
            </table>
          </div>
          <ul class="note-list">
            <li>① $C^1$　② $C^2$　③ $C^3$ は一意に復号可能か否か ○× で答えよ．</li>
            <li>④ $C^1$　⑤ $C^2$　⑥ $C^3$ は瞬時に復号可能か否か ○× で答えよ．</li>
            <li>⑦ $C^1$　⑧ $C^2$　⑨ $C^3$ の平均符号長を求めよ．</li>
          </ul>
        `,
        answer: `① ○　② ○　③ ×　／　④ ○　⑤ ○　⑥ ×　／　⑦ $2.00\\text{ bit}$　⑧ $1.55\\text{ bit}$　⑨ $1.15\\text{ bit}$`,
        solution: `
          <ul class="note-list">
            <li><strong>$C^1 = \\{\\texttt{00},\\texttt{01},\\texttt{10},\\texttt{11}\\}$</strong>：全て長さ2の等長符号で重複なし $\\Rightarrow$ 語頭条件を満たすので <strong>瞬時復号可能（④○）</strong> かつ <strong>一意復号可能（①○）</strong>。
              <br>平均符号長：$L(C^1) = (0.60+0.25+0.10+0.05)\\times 2 = 2.00\\text{ bit}$（⑦）。
            </li>
            <li><strong>$C^2 = \\{\\texttt{0},\\texttt{10},\\texttt{110},\\texttt{111}\\}$</strong>：どの符号語も他の符号語の語頭になっていない $\\Rightarrow$ <strong>瞬時復号可能（⑤○）</strong> かつ <strong>一意復号可能（②○）</strong>。クラフト和 $\\frac{1}{2}+\\frac{1}{4}+\\frac{1}{8}+\\frac{1}{8}=1$（完全符号）。
              <br>平均符号長：$L(C^2) = 0.60(1)+0.25(2)+0.10(3)+0.05(3) = 1.55\\text{ bit}$（⑧）。
            </li>
            <li><strong>$C^3 = \\{\\texttt{0},\\texttt{1},\\texttt{10},\\texttt{11}\\}$</strong>：<code>1</code> が <code>10</code>, <code>11</code> の語頭なので <strong>瞬時復号不可能（⑥×）</strong>。さらに受信列 <code>10</code> は $s_3$ とも $s_2 s_1$ とも復号できるため <strong>一意復号不可能（③×）</strong>（クラフト和 $1.5 > 1$）。
              <br>平均符号長：$L(C^3) = 0.60(1)+0.25(1)+0.10(2)+0.05(2) = 1.15\\text{ bit}$（⑨）。
            </li>
          </ul>
        `
      }
    ]
  }
];
