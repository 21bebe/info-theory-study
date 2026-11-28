/* 過去問データ（R5・R7 後期中間試験） */
window.EXAMS_DATA = [
  {
    yearId: "r5",
    yearLabel: "令和5年度 (R5)",
    title: "令和5年度 情報理論 中間試験",
    meta: "全6問・計100点 ／ 枠内は解答のみ記入",
    logTable: [
      ["3", "1.6"], ["5", "2.3"], ["6", "2.6"], ["7", "2.8"], ["9", "3.2"], ["10", "3.3"]
    ],
    questions: [
      {
        id: "r5-q1",
        title: "問 1：トランプの確率と条件付き確率",
        points: "30点（各5点×6）",
        refLabel: "S1・M1",
        refUrl: "s1-6.html#s1",
        statement: `
          <p>よく切ったトランプ52枚から1枚選んだとき、エースである事象を $A$、ハートである事象を $B$ とする。</p>
          <p>① $P(A)$　② $P(B)$　③ $P(A \\cap B)$　④ $P(A \\cup B)$　⑤ $P(B|A)$　⑥ $P(A|B)$ を求めよ。（結果は全て既約分数表示せよ）</p>
        `,
        answer: `① $\\dfrac{1}{13}$　② $\\dfrac{1}{4}$　③ $\\dfrac{1}{52}$　④ $\\dfrac{4}{13}$　⑤ $\\dfrac{1}{4}$　⑥ $\\dfrac{1}{13}$`,
        solution: `
          <p>52枚中、エースは4枚、ハートは13枚、ハートのエースは1枚。</p>
          <ul class="note-list">
            <li>① $P(A) = \\dfrac{4}{52} = \\dfrac{1}{13}$</li>
            <li>② $P(B) = \\dfrac{13}{52} = \\dfrac{1}{4}$</li>
            <li>③ $P(A \\cap B) = \\dfrac{1}{52}$</li>
            <li>④ $P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = \\dfrac{4 + 13 - 1}{52} = \\dfrac{16}{52} = \\dfrac{4}{13}$</li>
            <li>⑤ $P(B|A) = \\dfrac{P(A \\cap B)}{P(A)} = \\dfrac{1/52}{1/13} = \\dfrac{1}{4}$</li>
            <li>⑥ $P(A|B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{1/52}{1/4} = \\dfrac{1}{13}$</li>
          </ul>
          <p style="color:var(--text-muted);font-size:0.88em">※ $A$ と $B$ は独立なので $P(B|A)=P(B),\\ P(A|B)=P(A)$ になる。</p>
        `
      },
      {
        id: "r5-q2",
        title: "問 2：降雪確率予報のエントロピー",
        points: "10点（各5点×2）",
        refLabel: "S2・M2",
        refUrl: "s1-6.html#s2",
        statement: `
          <p>降雪確率予報</p>
          $$E_{\\text{愛知}} = \\begin{Bmatrix} \\text{降る} & \\text{降らない} \\\\ \\dfrac{1}{4} & \\dfrac{3}{4} \\end{Bmatrix}, \\quad E_{\\text{岐阜}} = \\begin{Bmatrix} \\text{降る} & \\text{降らない} \\\\ \\dfrac{9}{10} & \\dfrac{1}{10} \\end{Bmatrix}$$
          <p>から ① $H(E_{\\text{愛知}})$　② $H(E_{\\text{岐阜}})$ を求めよ。</p>
        `,
        answer: `① $0.8\\text{ bit}$　　② $0.42\\text{ bit}$`,
        solution: `
          <p>与えられた対数表（$\\log_2 3 = 1.6,\\ \\log_2 9 = 3.2,\\ \\log_2 10 = 3.3$）を用いる。</p>
          <ul class="note-list">
            <li>①
              $$H(E_{\\text{愛知}}) = -\\frac{1}{4}\\log_2\\frac{1}{4} - \\frac{3}{4}\\log_2\\frac{3}{4} = 0.5 - 0.75(\\log_2 3 - 2) = 0.5 - 0.75(1.6 - 2) = 0.5 + 0.3 = 0.8\\text{ bit}$$
            </li>
            <li>②
              $$H(E_{\\text{岐阜}}) = -\\frac{9}{10}\\log_2\\frac{9}{10} - \\frac{1}{10}\\log_2\\frac{1}{10} = -0.9(3.2 - 3.3) + 0.1(3.3) = 0.09 + 0.33 = 0.42\\text{ bit}$$
            </li>
          </ul>
        `
      },
      {
        id: "r5-q3",
        title: "問 3：結合・条件付きエントロピーの性質",
        points: "12点（各3点×4）",
        refLabel: "S3・M3",
        refUrl: "s1-6.html#s3",
        statement: `
          <p>$A, B$ を事象系、$H(A, B)$ を $A$ と $B$ の結合事象系のエントロピーとする。</p>
          <p>① $H(A, B) = H(A) + H(X|Y)$ としたとき $X, Y$ を $A, B$ で表せ。</p>
          <p>② $H(B|A)\\ ?\\ H(B)$　③ $H(A) + H(B)\\ ?\\ H(A, B)$　④ $H(A|B)\\ ?\\ H(A, B)$ の $?$ には $\\le, \\ge$ のどちらかが入るか。</p>
        `,
        answer: `① $X = B,\\ Y = A$　　② $\\le$　　③ $\\ge$　　④ $\\le$`,
        solution: `
          <ul class="note-list">
            <li>① 連鎖律 $H(A, B) = H(A) + H(B|A)$ より $X = B,\\ Y = A$。</li>
            <li>② 条件付けによってあいまいさは減る（増えない）：$H(B|A) \\le H(B)$。</li>
            <li>③ 劣加法性：$H(A, B) \\le H(A) + H(B)$ すなわち $H(A) + H(B) \\ge H(A, B)$。</li>
            <li>④ $H(A, B) = H(B) + H(A|B)$ かつ $H(B) \\ge 0$ より $H(A|B) \\le H(A, B)$。</li>
          </ul>
        `
      },
      {
        id: "r5-q4",
        title: "問 4：マルコフ情報源の判定",
        points: "9点（各3点×3）",
        refLabel: "S4",
        refUrl: "s1-6.html#s4",
        statement: `
          <p>以下はマルコフ情報源か否か ○× で答えよ。</p>
          <p>① サイコロの目　　② 天気　　③ 英文</p>
        `,
        answer: `① ×　　② ○　　③ ○`,
        solution: `
          <ul class="note-list">
            <li>① <strong>×</strong>：サイコロの目は各回独立に発生するため「無記憶情報源」。</li>
            <li>② <strong>○</strong>：明日の天気は今日の天気に依存するためマルコフ情報源。</li>
            <li>③ <strong>○</strong>：英語の文字（例：<code>q</code> の次に <code>u</code> が来やすい）は直前の文字に依存するためマルコフ情報源。</li>
          </ul>
        `
      },
      {
        id: "r5-q5",
        title: "問 5：2状態単純マルコフ情報源（定常分布・随伴情報源）",
        points: "15点（各5点×3）",
        refLabel: "S4–S5・M5",
        refUrl: "s1-6.html#s5",
        statement: `
          <p>以下の状態遷移図で表される2状態単純マルコフ情報源がある。</p>
          <div class="diagram-box">
            <svg viewBox="0 0 420 155" width="400" height="148" role="img" aria-label="R5 問5 状態遷移図">
              <defs>
                <marker id="arr-r5q5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" style="color:var(--text-muted)"/>
                </marker>
              </defs>
              <path class="edge-line" d="M 102 64 C 52 18, 52 138, 102 92" marker-end="url(#arr-r5q5)"/>
              <text class="edge-label" x="45" y="78">0.9</text>
              <path class="edge-line" d="M 318 64 C 368 18, 368 138, 318 92" marker-end="url(#arr-r5q5)"/>
              <text class="edge-label" x="375" y="78">0.6</text>
              <path class="edge-line" d="M 148 64 Q 210 26 272 64" marker-end="url(#arr-r5q5)"/>
              <text class="edge-label" x="210" y="38">0.1</text>
              <path class="edge-line" d="M 272 92 Q 210 130 148 92" marker-end="url(#arr-r5q5)"/>
              <text class="edge-label" x="210" y="126">0.4</text>
              <circle class="node-circle" cx="125" cy="78" r="24"/>
              <text class="node-text" x="125" y="78">1</text>
              <circle class="node-circle" cx="295" cy="78" r="24"/>
              <text class="node-text" x="295" y="78">0</text>
            </svg>
            <div class="diagram-caption">※要注意：図では左が「1」、右が「0」に配置されている！</div>
          </div>
          <p>① 遷移確率行列（行・列とも 0, 1 の順）　② 定常分布 $[\\pi_0, \\pi_1]$　③ 随伴情報源のエントロピー を求めよ。（①、②は既約分数表示せよ）</p>
        `,
        answer: `① $\\begin{pmatrix} \\dfrac{3}{5} & \\dfrac{2}{5} \\\\ \\dfrac{1}{10} & \\dfrac{9}{10} \\end{pmatrix}$　　② $\\left[\\dfrac{1}{5},\\ \\dfrac{4}{5}\\right]$　　③ $0.70\\text{ bit}$`,
        solution: `
          <div class="callout warn">
            <div class="callout-title">ひっかけ注意！</div>
            図では左に <code>1</code>、右に <code>0</code> が描かれているが、遷移確率行列の解答欄は行・列とも <code>0</code>, <code>1</code> の順。そのまま左右の数字を写すと行と列が逆転してしまう！
          </div>
          <ul class="note-list">
            <li>① <strong>遷移確率行列</strong>：$0 \\to 0$ が $0.6=\\frac{3}{5}$、$0 \\to 1$ が $0.4=\\frac{2}{5}$、$1 \\to 0$ が $0.1=\\frac{1}{10}$、$1 \\to 1$ が $0.9=\\frac{9}{10}$ より
              $$\\mathbf{P} = \\begin{pmatrix} 0.6 & 0.4 \\\\ 0.1 & 0.9 \\end{pmatrix} = \\begin{pmatrix} \\dfrac{3}{5} & \\dfrac{2}{5} \\\\ \\dfrac{1}{10} & \\dfrac{9}{10} \\end{pmatrix}$$
            </li>
            <li>② <strong>定常分布</strong>：$[\\pi_0,\\ \\pi_1]\\mathbf{P} = [\\pi_0,\\ \\pi_1]$ より
              $$0.6\\pi_0 + 0.1\\pi_1 = \\pi_0 \\implies 0.1\\pi_1 = 0.4\\pi_0 \\implies \\pi_1 = 4\\pi_0$$
              $\\pi_0 + \\pi_1 = 1$ より $5\\pi_0 = 1 \\implies \\pi_0 = \\dfrac{1}{5},\\ \\pi_1 = \\dfrac{4}{5}$。
            </li>
            <li>③ <strong>随伴情報源のエントロピー</strong>（$\\log_2 5 = 2.3$ を使用）：
              $$H(\\bar{S}) = -\\frac{1}{5}\\log_2\\frac{1}{5} - \\frac{4}{5}\\log_2\\frac{4}{5} = 0.2(2.3) - 0.8(2 - 2.3) = 0.46 + 0.24 = 0.70\\text{ bit}$$
            </li>
          </ul>
        `
      },
      {
        id: "r5-q6",
        title: "問 6：2元符号の復号可能性とクラフトの不等式",
        points: "24点（各4点×6）",
        refLabel: "S6・M6",
        refUrl: "s1-6.html#s6",
        statement: `
          <p>以下の2元符号について答えよ。</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>$S$</th><th>$C^1$</th><th>$C^2$</th></tr></thead>
              <tbody>
                <tr><td>$s_1$</td><td><code>0</code></td><td><code>0</code></td></tr>
                <tr><td>$s_2$</td><td><code>10</code></td><td><code>01</code></td></tr>
                <tr><td>$s_3$</td><td><code>110</code></td><td><code>011</code></td></tr>
                <tr><td>$s_4$</td><td><code>1110</code></td><td><code>111</code></td></tr>
              </tbody>
            </table>
          </div>
          <p>① $C^1$　② $C^2$ は一意に復号可能か否か ○× で答えよ。<br>
          ③ $C^1$　④ $C^2$ は瞬時に復号可能か否か ○× で答えよ。<br>
          ⑤ $C^1$　⑥ $C^2$ のクラフトの不等式の左辺の値（1と比較する値）を求めよ。（分数なら既約分数表示）</p>
        `,
        answer: `① ○　② ○　③ ○　④ ×　⑤ $\\dfrac{15}{16}$　⑥ $1$`,
        solution: `
          <ul class="note-list">
            <li><strong>$C^1 = \\{\\texttt{0},\\texttt{10},\\texttt{110},\\texttt{1110}\\}$</strong>：どの符号語も他の語頭にならないため瞬時復号可能（③○）かつ一意復号可能（①○）。
              <br>⑤ クラフト和：$2^{-1}+2^{-2}+2^{-3}+2^{-4} = \\dfrac{1}{2}+\\dfrac{1}{4}+\\dfrac{1}{8}+\\dfrac{1}{16} = \\dfrac{15}{16}$。
            </li>
            <li><strong>$C^2 = \\{\\texttt{0},\\texttt{01},\\texttt{011},\\texttt{111}\\}$</strong>：<code>0</code> が <code>01</code>, <code>011</code> の語頭なので瞬時復号不可能（④×）。
              <br>ただし、<code>0</code> の後に続く <code>1</code> の個数を3で割った余りで <code>0</code> / <code>01</code> / <code>011</code> が一意に決まり、残りは <code>111</code> の繰り返しになるため <strong>一意に復号可能（②○）</strong>！
              <br>⑥ クラフト和：$2^{-1}+2^{-2}+2^{-3}+2^{-3} = \\dfrac{1}{2}+\\dfrac{1}{4}+\\dfrac{1}{8}+\\dfrac{1}{8} = 1$。
            </li>
          </ul>
        `
      }
    ]
  },
  {
    yearId: "r7",
    yearLabel: "令和7年度 (R7)",
    title: "令和7年度 情報理論 中間試験",
    meta: "全7題（問5が2題あり） ／ 枠内は解答のみ記入",
    logTable: [
      ["3", "1.60"], ["5", "2.30"], ["6", "2.60"], ["7", "2.80"], ["9", "3.20"], ["10", "3.30"]
    ],
    questions: [
      {
        id: "r7-q1",
        title: "問 1：非復元抽出と条件付き確率",
        points: "",
        refLabel: "S1・M1",
        refUrl: "s1-6.html#s1",
        statement: `
          <p>白玉と赤玉が5個ずつ入っている箱から1個ずつ玉を取り出す。ただし、取り出した玉は戻さない。「事象 $A$：1個目が白玉、事象 $B$：2個目が白玉」として、① $P(A)$　② $P(B|A)$　③ $P(A \\cap B)$ を求めよ。（結果は既約分数表示せよ）</p>
        `,
        answer: `① $\\dfrac{1}{2}$　　② $\\dfrac{4}{9}$　　③ $\\dfrac{2}{9}$`,
        solution: `
          <ul class="note-list">
            <li>① 全10個中白玉5個なので $P(A) = \\dfrac{5}{10} = \\dfrac{1}{2}$。</li>
            <li>② 1個目に白玉を取った後、残り9個中白玉は4個なので $P(B|A) = \\dfrac{4}{9}$。</li>
            <li>③ 乗法定理より $P(A \\cap B) = P(A)P(B|A) = \\dfrac{1}{2} \\times \\dfrac{4}{9} = \\dfrac{2}{9}$。</li>
          </ul>
        `
      },
      {
        id: "r7-q2",
        title: "問 2：条件付き確率と事象の独立性",
        points: "",
        refLabel: "S1・M1",
        refUrl: "s1-6.html#s1",
        statement: `
          <p>「事象 $A$：身長が170cm以上、事象 $B$：体重が70kg以上」として100人について調べた結果、$P(A)=30/100,\\ P(B)=20/100,\\ P(A \\cap B)=6/100$ となった。</p>
          <p>① $P(A|B)$　② $P(B|A)$ を求めよ。（結果は既約分数表示せよ）<br>
          ③ $A, B$ は独立な事象か否か ○× で示せ。</p>
        `,
        answer: `① $\\dfrac{3}{10}$　　② $\\dfrac{1}{5}$　　③ ○`,
        solution: `
          <ul class="note-list">
            <li>① $P(A|B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{6/100}{20/100} = \\dfrac{6}{20} = \\dfrac{3}{10}$</li>
            <li>② $P(B|A) = \\dfrac{P(A \\cap B)}{P(A)} = \\dfrac{6/100}{30/100} = \\dfrac{6}{30} = \\dfrac{1}{5}$</li>
            <li>③ $P(A)P(B) = \\dfrac{30}{100} \\times \\dfrac{20}{100} = \\dfrac{6}{100} = P(A \\cap B)$（かつ $P(A|B)=P(A)$）なので <strong>独立（○）</strong>。</li>
          </ul>
        `
      },
      {
        id: "r7-q3",
        title: "問 3：天気予報のエントロピー",
        points: "",
        refLabel: "S2・M2",
        refUrl: "s1-6.html#s2",
        statement: `
          <p>岐阜県と愛知県の天気予報をそれぞれ $G, A$ として</p>
          $$G = \\begin{Bmatrix} \\text{雪} & \\text{曇} \\\\ \\dfrac{8}{10} & \\dfrac{2}{10} \\end{Bmatrix}, \\quad A = \\begin{Bmatrix} \\text{雪} & \\text{曇} \\\\ \\dfrac{7}{10} & \\dfrac{3}{10} \\end{Bmatrix}$$
          <p>から ① $H(G)$　② $H(A)$ を求めよ。（小数点以下2桁まで求めよ）</p>
        `,
        answer: `① $0.70\\text{ bit}$　　② $0.86\\text{ bit}$`,
        solution: `
          <ul class="note-list">
            <li>①
              $$H(G) = -0.8(\\log_2 8 - \\log_2 10) - 0.2(\\log_2 2 - \\log_2 10) = -0.8(3 - 3.30) - 0.2(1 - 3.30) = 0.24 + 0.46 = 0.70\\text{ bit}$$
            </li>
            <li>②
              $$H(A) = -0.7(\\log_2 7 - \\log_2 10) - 0.3(\\log_2 3 - \\log_2 10) = -0.7(2.80 - 3.30) - 0.3(1.60 - 3.30) = 0.35 + 0.51 = 0.86\\text{ bit}$$
            </li>
          </ul>
        `
      },
      {
        id: "r7-q4",
        title: "問 4：結合エントロピーと条件付きエントロピー",
        points: "",
        refLabel: "S3・M3",
        refUrl: "s1-6.html#s3",
        statement: `
          <p>問3の結合事象系を $GA$ として</p>
          $$GA = \\begin{Bmatrix} (\\text{雪},\\text{雪}) & (\\text{雪},\\text{曇}) & (\\text{曇},\\text{雪}) & (\\text{曇},\\text{曇}) \\\\ \\dfrac{6}{10} & \\dfrac{2}{10} & \\dfrac{1}{10} & \\dfrac{1}{10} \\end{Bmatrix}$$
          <p>とする。① $H(G, A)$　② $H(G|\\text{雪})$　③ $H(G|\\text{曇})$　④ $H(G|A)$ を求めよ。</p>
        `,
        answer: `① $1.54\\text{ bit}$　　② $\\dfrac{4}{7} \\approx 0.57\\text{ bit}$　　③ $\\dfrac{14}{15} \\approx 0.93\\text{ bit}$　　④ $0.68\\text{ bit}$`,
        solution: `
          <ul class="note-list">
            <li>① <strong>結合エントロピー</strong>：
              $$H(G, A) = -0.6(2.60 - 3.30) - 0.2(1 - 3.30) - 2\\cdot 0.1(-3.30) = 0.42 + 0.46 + 0.66 = 1.54\\text{ bit}$$
            </li>
            <li>② <strong>$H(G|\\text{雪})$</strong>：$P(A=\\text{雪}) = 7/10$ より $P(G=\\text{雪}|A=\\text{雪})=6/7,\\ P(G=\\text{曇}|A=\\text{雪})=1/7$。
              $$H(G|\\text{雪}) = -\\frac{6}{7}(2.60 - 2.80) - \\frac{1}{7}(-2.80) = \\frac{1.20 + 2.80}{7} = \\frac{4}{7} \\approx 0.57\\text{ bit}$$
            </li>
            <li>③ <strong>$H(G|\\text{曇})$</strong>：$P(A=\\text{曇}) = 3/10$ より $P(G=\\text{雪}|A=\\text{曇})=2/3,\\ P(G=\\text{曇}|A=\\text{曇})=1/3$。
              $$H(G|\\text{曇}) = -\\frac{2}{3}(1 - 1.60) - \\frac{1}{3}(-1.60) = \\frac{1.20 + 1.60}{3} = \\frac{2.80}{3} = \\frac{14}{15} \\approx 0.93\\text{ bit}$$
            </li>
            <li>④ <strong>$H(G|A)$</strong>：
              $$H(G|A) = \\frac{7}{10}\\cdot\\frac{4}{7} + \\frac{3}{10}\\cdot\\frac{2.80}{3} = 0.40 + 0.28 = 0.68\\text{ bit}$$
              （検算：連鎖律 $H(G,A) - H(A) = 1.54 - 0.86 = 0.68\\text{ bit}$ で完全一致！）
            </li>
          </ul>
        `
      },
      {
        id: "r7-q5a",
        title: "問 5（上）：2状態マルコフ情報源と定常分布",
        points: "",
        refLabel: "S4–S5・M5",
        refUrl: "s1-6.html#s5",
        statement: `
          <p>図のマルコフ情報源について、① 遷移確率行列　② 定常分布 $[\\pi_0, \\pi_1]$ を求めよ。（②は既約分数表示せよ）</p>
          <div class="diagram-box">
            <svg viewBox="0 0 420 155" width="400" height="148" role="img" aria-label="R7 問5上 状態遷移図">
              <defs>
                <marker id="arr-r7q5a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" style="color:var(--text-muted)"/>
                </marker>
              </defs>
              <path class="edge-line" d="M 102 64 C 52 18, 52 138, 102 92" marker-end="url(#arr-r7q5a)"/>
              <text class="edge-label" x="45" y="78">0.7</text>
              <path class="edge-line" d="M 318 64 C 368 18, 368 138, 318 92" marker-end="url(#arr-r7q5a)"/>
              <text class="edge-label" x="375" y="78">0.9</text>
              <path class="edge-line" d="M 148 64 Q 210 26 272 64" marker-end="url(#arr-r7q5a)"/>
              <text class="edge-label" x="210" y="38">0.3</text>
              <path class="edge-line" d="M 272 92 Q 210 130 148 92" marker-end="url(#arr-r7q5a)"/>
              <text class="edge-label" x="210" y="126">0.1</text>
              <circle class="node-circle" cx="125" cy="78" r="24"/>
              <text class="node-text" x="125" y="78">0</text>
              <circle class="node-circle" cx="295" cy="78" r="24"/>
              <text class="node-text" x="295" y="78">1</text>
            </svg>
          </div>
        `,
        answer: `① $\\begin{pmatrix} 0.7 & 0.3 \\\\ 0.1 & 0.9 \\end{pmatrix}$　　② $\\left[\\dfrac{1}{4},\\ \\dfrac{3}{4}\\right]$`,
        solution: `
          <ul class="note-list">
            <li>① 状態 $0, 1$ の順に遷移確率を並べて $\\mathbf{P} = \\begin{pmatrix} 0.7 & 0.3 \\\\ 0.1 & 0.9 \\end{pmatrix}$。</li>
            <li>② 平衡方程式 $0.7\\pi_0 + 0.1\\pi_1 = \\pi_0 \\implies 0.1\\pi_1 = 0.3\\pi_0 \\implies \\pi_1 = 3\\pi_0$。
              <br>$\\pi_0 + \\pi_1 = 1$ より $\\pi_0 = \\dfrac{1}{4},\\ \\pi_1 = \\dfrac{3}{4}$。（M5 問題1と同じ数値！）
            </li>
          </ul>
        `
      },
      {
        id: "r7-q5b",
        title: "問 5（下）：3状態マルコフ情報源の2ステップ遷移確率行列",
        points: "",
        refLabel: "S5",
        refUrl: "s1-6.html#s5",
        statement: `
          <p>図の3状態マルコフ情報源について、① $P_{ij}(2)$　② $k=0$ で状態 0 から始めて $k=2$ で状態 2 にいる確率 を求めよ。</p>
          <div class="diagram-box">
            <svg viewBox="0 0 420 220" width="400" height="210" role="img" aria-label="R7 問5下 3状態遷移図">
              <defs>
                <marker id="arr-r7q5b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" style="color:var(--text-muted)"/>
                </marker>
              </defs>
              <!-- Self loops -->
              <path class="edge-line" d="M 98 46 C 45 12, 45 96, 98 70" marker-end="url(#arr-r7q5b)"/>
              <text class="edge-label" x="45" y="58">0.9</text>
              <path class="edge-line" d="M 322 46 C 375 12, 375 96, 322 70" marker-end="url(#arr-r7q5b)"/>
              <text class="edge-label" x="375" y="58">0.5</text>
              <path class="edge-line" d="M 232 182 C 285 215, 135 215, 188 182" marker-end="url(#arr-r7q5b)"/>
              <text class="edge-label" x="210" y="212">0.3</text>
              <!-- 0 <-> 1 -->
              <path class="edge-line" d="M 142 46 Q 210 18 278 46" marker-end="url(#arr-r7q5b)"/>
              <text class="edge-label" x="210" y="26">0.01</text>
              <path class="edge-line" d="M 278 70 Q 210 96 142 70" marker-end="url(#arr-r7q5b)"/>
              <text class="edge-label" x="210" y="94">0.5</text>
              <!-- 0 <-> 2 -->
              <path class="edge-line" d="M 116 80 Q 126 145 186 168" marker-end="url(#arr-r7q5b)"/>
              <text class="edge-label" x="122" y="145">0.09</text>
              <path class="edge-line" d="M 196 148 Q 178 106 138 74" marker-end="url(#arr-r7q5b)"/>
              <text class="edge-label" x="182" y="114">0.7</text>
              <!-- Nodes -->
              <circle class="node-circle" cx="120" cy="58" r="22"/>
              <text class="node-text" x="120" y="58">0</text>
              <circle class="node-circle" cx="300" cy="58" r="22"/>
              <text class="node-text" x="300" y="58">1</text>
              <circle class="node-circle" cx="210" cy="170" r="22"/>
              <text class="node-text" x="210" y="170">2</text>
            </svg>
          </div>
        `,
        answer: `① $P_{ij}(2) = \\begin{pmatrix} 0.878 & 0.014 & 0.108 \\\\ 0.7 & 0.255 & 0.045 \\\\ 0.84 & 0.007 & 0.153 \\end{pmatrix}$　　② $0.108$`,
        solution: `
          <p>まず1ステップ遷移確率行列 $\\mathbf{P}$ を書き出す（辺がない箇所は $0$）：</p>
          $$\\mathbf{P} = \\begin{pmatrix} 0.9 & 0.01 & 0.09 \\\\ 0.5 & 0.5 & 0 \\\\ 0.7 & 0 & 0.3 \\end{pmatrix}$$
          <ul class="note-list">
            <li>① $P_{ij}(2) = \\mathbf{P}^2$ の各行を計算する（検算：各行の和が $1.000$ になることを確認！）：
              <ul>
                <li>0行目：$0.81+0.005+0.063 = 0.878$、$0.009+0.005+0 = 0.014$、$0.081+0+0.027 = 0.108$</li>
                <li>1行目：$0.45+0.25+0 = 0.7$、$0.005+0.25+0 = 0.255$、$0.045+0+0 = 0.045$</li>
                <li>2行目：$0.63+0+0.21 = 0.84$、$0.007+0+0 = 0.007$、$0.063+0+0.09 = 0.153$</li>
              </ul>
            </li>
            <li>② 状態 $0$ から 2 ステップ後に状態 $2$ にいる確率は $(0, 2)$ 成分 $P_{02}(2) = 0.108$。</li>
          </ul>
        `
      },
      {
        id: "r7-q6",
        title: "問 6：2元符号の復号可能性・クラフトの不等式・平均符号長",
        points: "",
        refLabel: "S6・M6",
        refUrl: "s1-6.html#s6",
        statement: `
          <p>以下の2元符号について答えよ。</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>$S$</th><th>$p(s_i)$</th><th>$C$</th></tr></thead>
              <tbody>
                <tr><td>$s_1$</td><td>$2/16$</td><td><code>110</code></td></tr>
                <tr><td>$s_2$</td><td>$3/16$</td><td><code>101</code></td></tr>
                <tr><td>$s_3$</td><td>$6/16$</td><td><code>00</code></td></tr>
                <tr><td>$s_4$</td><td>$1/16$</td><td><code>1111</code></td></tr>
                <tr><td>$s_5$</td><td>$4/16$</td><td><code>01</code></td></tr>
              </tbody>
            </table>
          </div>
          <p>① 一意に復号可能か否か　② 瞬時に復号可能か否か　③ クラフトの不等式を満たすか否か を ○× で答えよ。<br>
          ④ 平均符号長を求めよ。（既約分数表示せよ）</p>
        `,
        answer: `① ○　　② ○　　③ ○　　④ $\\dfrac{39}{16}$`,
        solution: `
          <ul class="note-list">
            <li>①・② どの符号語も他の符号語の語頭（prefix）になっていないため、<strong>瞬時復号可能（②○）</strong> かつ <strong>一意復号可能（①○）</strong>。</li>
            <li>③ 符号語長 $(3, 3, 2, 4, 2)$ よりクラフト和は
              $$\\frac{1}{8}+\\frac{1}{8}+\\frac{1}{4}+\\frac{1}{16}+\\frac{1}{4} = \\frac{13}{16} \\le 1$$
              よってクラフトの不等式を満たす（<strong>③○</strong>）。
            </li>
            <li>④ 平均符号長 $L$：
              $$L = \\frac{2}{16}(3) + \\frac{3}{16}(3) + \\frac{6}{16}(2) + \\frac{1}{16}(4) + \\frac{4}{16}(2) = \\frac{6+9+12+4+8}{16} = \\frac{39}{16}$$
            </li>
          </ul>
        `
      }
    ]
  }
];
