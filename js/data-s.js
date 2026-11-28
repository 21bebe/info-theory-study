/* S1〜S6 講義プリント 穴埋め完全版＆重要ポイント */
window.S_DATA = [
  {
    id: "s1",
    code: "S1",
    title: "第１回 確率の基本事項の復習",
    subtitle: "事象と確率 ／ 条件付き確率・全確率の公式・独立事象",
    exerciseUrl: "m1-6.html#M1",
    topics: [
      {
        id: "s1-1",
        title: "A.1 事象と確率",
        html: `
          <ul class="note-list">
            <li><strong>根元事象（elementary event）</strong>：同じ確からしさ（<strong>等重率</strong>）で、かつ同時に起きることのない（<strong>背反性</strong>）全ての可能な試行結果。
              <br>例：コイン <span class="blank">$\\{\\text{表},\\ \\text{裏}\\}$（2通り）</span>、サイコロ <span class="blank">$\\{1,2,3,4,5,6\\}$（6通り）</span>。</li>
            <li><strong>事象（event）</strong>：根元事象の組み合わせ。</li>
            <li><strong>確率（probability）</strong>：全体集合を $U$、事象 $A$ が起きる場合の数を $|A|$ とすると
              <span class="blank">$P(A) = \\dfrac{\\text{事象}A\\text{が起きる場合の数}}{\\text{全ての場合の数}} = \\dfrac{|A|}{|U|}$</span>。</li>
            <li><strong>$P(A)$ の基本的性質</strong>：
              <ol>
                <li>範囲：<span class="blank">$0 \\le P(A) \\le 1$</span></li>
                <li>確実事象：$A$ が確実に起きるなら $P(A) = $ <span class="blank">$1$</span>（$P(U) = 1$）</li>
                <li>排反事象の加法定理：$A \\cap B = \\emptyset$ のとき $P(A \\cup B) = $ <span class="blank">$P(A) + P(B)$</span></li>
                <li>余事象：$P(\\bar{A}) = $ <span class="blank">$1 - P(A)$</span></li>
              </ol>
            </li>
          </ul>
        `
      },
      {
        id: "s1-2",
        title: "A.2 条件付き確率・全確率の公式・独立事象",
        html: `
          <ul class="note-list">
            <li><strong>同時確率（joint probability）</strong>：事象 $A, B$ がともに起きる確率。記号：<span class="blank">$P(A \\cap B)$ または $P(A, B)$</span>（交換可能：$P(A \\cap B) = P(B \\cap A)$）。</li>
            <li><strong>条件付き確率（conditional probability）</strong>：事象 $B$ が起きたときに事象 $A$ が起きる確率。記号：<span class="blank">$P(A|B)$</span>。
              <br>同時確率との関係（乗法定理）：<span class="blank">$P(A \\cap B) = P(B)P(A|B) = P(A)P(B|A)$</span> より
              $$P(A|B) = \\text{【}\\frac{P(A \\cap B)}{P(B)}\\text{】}, \\qquad P(B|A) = \\text{【}\\frac{P(A \\cap B)}{P(A)}\\text{】}$$
            </li>
            <li><strong>条件付き確率の性質</strong>：
              <ol>
                <li>$0 \\le P(A|B) \\le 1$、$P(A \\cap B) = 0 \\implies$ <span class="blank">$P(A|B) = 0$</span>、$B \\subset A \\implies$ <span class="blank">$P(A|B) = 1$</span></li>
                <li>加法定理：$C = A \\cup B,\\ A \\cap B = \\emptyset \\implies$ <span class="blank">$P(C|D) = P(A|D) + P(B|D)$</span></li>
                <li>余事象：$P(\\bar{A}|B) = 1 - P(A|B)$</li>
                <li><strong>全確率の公式</strong>：$C \\subset A \\cup B,\\ A \\cap B = \\emptyset$ のとき
                  $$P(C) = \\text{【}P(C \\cap A) + P(C \\cap B) = P(A)P(C|A) + P(B)P(C|B)\\text{】}$$
                </li>
              </ol>
            </li>
            <li><strong>独立事象（independent event）</strong>：<span class="blank">$P(A \\cap B) = P(A)P(B)$</span> を満たすとき独立。このとき <span class="blank">$P(A|B) = P(A)$</span> となり、$A$ の起こりやすさは $B$ に無関係。</li>
          </ul>
          <div class="callout tip">
            <div class="callout-title">プリント代表例題の要点</div>
            <ul>
              <li><strong>身長・体重の例</strong>（100人中 $X$:40人, $Y$:50人, $X\\cap Y$:30人）：$P(X\\cap Y)=0.3$、$P(X|Y)=30/50=0.6$、$P(Y|X)=30/40=0.75$。</li>
              <li><strong>コイン3回</strong>（2回表の条件で1回目が表）：$|A|=3,\\ |A\\cap B|=2 \\implies P(B|A) = 2/3$。</li>
              <li><strong>サイコロ2回</strong>（$A$:1回目3、$B$:和が5、$C$:和が7）：$A, B$ は <span class="blank">独立ではない</span>（$1/54 \\neq 1/36$）、$A, C$ は <span class="blank">独立である</span>（$1/36 = 1/36$）。</li>
            </ul>
          </div>
        `
      }
    ]
  },
  {
    id: "s2",
    code: "S2",
    title: "第２回 情報量とエントロピー",
    subtitle: "自己情報量の導出・bit の意味 ／ エントロピー・最大エントロピー・エントロピー関数",
    exerciseUrl: "m1-6.html#M2",
    topics: [
      {
        id: "s2-1",
        title: "2.1 情報量（Information）",
        html: `
          <ul class="note-list">
            <li><strong>情報量が満たすべき2性質</strong>：
              <ol>
                <li>単調減少性：まれな事象は <span class="blank">大きい値</span>、ひんぱんな事象は <span class="blank">小さい値</span>（$P(E_1) < P(E_2) \\implies$ <span class="blank">$I(E_1) > I(E_2)$</span>）。</li>
                <li>加法性：独立な事象 $P(E_1 \\cap E_2) = $ <span class="blank">$P(E_1)P(E_2)$</span> ならば <span class="blank">$I(E_1 \\cap E_2) = I(E_1) + I(E_2)$</span>。</li>
              </ol>
            </li>
            <li><strong>関係式の導出</strong>：$f(xy) = f(x) + f(y)$ を満たす微分可能な関数は対数関数 <span class="blank">$f(x) = C \\log_2 x$</span>。ここで $P(E) = 1/2$ のとき <span class="blank">$I(E) = 1\\text{ bit}$</span> と定めると $C = $ <span class="blank">$-1$</span> となり、
              $$I(E) = \\text{【}-\\log_2 P(E) = \\log_2 \\frac{1}{P(E)}\\text{】} \\text{ [bit]}$$
            </li>
            <li><strong>ビット（bit）の意味</strong>：1 bit の情報があれば、<span class="blank">等確率の2つの選択肢から1つを特定できる</span>。$n$ bit あれば <span class="blank">$2^n$ 個</span> の選択肢から特定できる（例：2分岐路を3箇所通過すると $2^3 = 8$ 通り、必要情報量は $3\\text{ bit}$）。</li>
          </ul>
        `
      },
      {
        id: "s2-2",
        title: "2.2 エントロピー（Entropy）",
        html: `
          <ul class="note-list">
            <li><strong>完全事象系</strong>：事象系 $E = \\begin{Bmatrix} e_1 & \\cdots & e_N \\\\ P(e_1) & \\cdots & P(e_N) \\end{Bmatrix}$ が ① 各事象が背反 <span class="blank">$e_i \\cap e_j = \\emptyset\\ (i \\neq j)$</span>、② 確率の和が1 <span class="blank">$\\sum_{i=1}^N P(e_i) = 1$</span> を満たすもの。</li>
            <li><strong>エントロピー（平均情報量）</strong>：情報量の期待値として定義される。
              $$H(E) = \\text{【}\\sum_{i=1}^N P(e_i)I(e_i) = -\\sum_{i=1}^N P(e_i)\\log_2 P(e_i)\\text{】} \\quad (0\\log_2 0 = 0)$$
            </li>
            <li><strong>最大エントロピー</strong>：全ての事象が等確率 <span class="blank">$P(e_i) = 1/N$</span>（最も予測がつかない状態）のとき最大となり、
              $$H(E)_{\\max} = \\text{【}\\log_2 N\\text{】}$$
              例：サイコロ1回の最大エントロピーは <span class="blank">$\\log_2 6 \\approx 2.585\\text{ bit}$</span>。
            </li>
            <li><strong>2元エントロピー関数</strong>：$H(p) = $ <span class="blank">$-p\\log_2 p - (1-p)\\log_2(1-p)$</span>。
              <ol>
                <li>$\\dfrac{dH}{dp} = 0$ より $p = 0.5$ で <span class="blank">最大値 $1$</span> をとる。</li>
                <li>$p = 0,\\ 1$ で <span class="blank">最小値 $0$</span> をとる。</li>
                <li>$p$ と $1-p$ を入れ替えても <span class="blank">値は変わらない（$p=0.5$ に関して左右対称）</span>。</li>
              </ol>
            </li>
          </ul>
        `
      }
    ]
  },
  {
    id: "s3",
    code: "S3",
    title: "第３回 結合エントロピーと条件付エントロピー",
    subtitle: "結合事象系・シャノンの補助定理・条件付エントロピー・連鎖律と大小関係",
    exerciseUrl: "m1-6.html#M3",
    topics: [
      {
        id: "s3-1",
        title: "2.4 結合エントロピー・シャノンの補助定理・条件付エントロピー",
        html: `
          <ul class="note-list">
            <li><strong>結合事象系 $E\\mathcal{E}$</strong>（直積集合 $E \\times \\mathcal{E}$）：2つの完全事象系 $E, \\mathcal{E}$ からなる $NM$ 個の積事象 $(e_i, \\varepsilon_j)$ の事象系（これも完全事象系となる）。</li>
            <li><strong>結合エントロピー</strong>：
              $$H(E, \\mathcal{E}) = \\text{【}-\\sum_{i=1}^N \\sum_{j=1}^M P(e_i, \\varepsilon_j)\\log_2 P(e_i, \\varepsilon_j)\\text{】}$$
            </li>
            <li><strong>シャノンの補助定理（Shannon's lemma）</strong>：$\\sum u_j = 1,\\ \\sum v_j \\le 1$ に対して $\\ln x \\le x - 1$ を用いると
              $$-\\sum_{j=1}^M u_j \\log_2 u_j \\le -\\sum_{j=1}^M u_j \\log_2 v_j$$
              （等号は全ての $j$ で $u_j = v_j$ のとき）。これから直ちに <span class="blank">$H(E, \\mathcal{E}) \\le H(E) + H(\\mathcal{E})$</span> が導かれる。</li>
            <li><strong>条件付エントロピー</strong>：$\\varepsilon_j$ が起きた条件下での $E$ のエントロピー $H(E|\\varepsilon_j) = $ <span class="blank">$-\\sum_{i=1}^N P(e_i|\\varepsilon_j)\\log_2 P(e_i|\\varepsilon_j)$</span> の期待値：
              $$H(E|\\mathcal{E}) = \\sum_{j=1}^M P(\\varepsilon_j)H(E|\\varepsilon_j) = \\text{【}-\\sum_{i=1}^N \\sum_{j=1}^M P(e_i, \\varepsilon_j)\\log_2 P(e_i|\\varepsilon_j)\\text{】}$$
            </li>
          </ul>
        `
      },
      {
        id: "s3-2",
        title: "2.5 結合エントロピーと条件付エントロピーの関係（連鎖律・大小関係）",
        html: `
          <ul class="note-list">
            <li><strong>連鎖律（関係式）</strong>：$P(e_i, \\varepsilon_j) = P(\\varepsilon_j)P(e_i|\\varepsilon_j)$ と $\\sum_i P(e_i|\\varepsilon_j)=1$ を用いて変形すると
              $$H(E, \\mathcal{E}) = \\text{【}H(\\mathcal{E}) + H(E|\\mathcal{E})\\text{】} = \\text{【}H(E) + H(\\mathcal{E}|E)\\text{】}$$
              意味：「$E$ と $\\mathcal{E}$ の結合のあいまいさ ＝ <span class="blank">$\\mathcal{E}$ のあいまいさ ＋ $\\mathcal{E}$ を知った後の $E$ のあいまいさ</span>」。
            </li>
            <li><strong>重要な大小関係（3つともテスト超頻出！）</strong>：
              <ol>
                <li><span class="blank">$H(E, \\mathcal{E}) \\le H(E) + H(\\mathcal{E})$</span>（劣加法性）</li>
                <li><span class="blank">$H(E|\\mathcal{E}) \\le H(E)$</span>（条件付けであいまいさは減る）</li>
                <li><span class="blank">$H(\\mathcal{E}|E) \\le H(\\mathcal{E})$</span></li>
              </ol>
              いずれの等号も <span class="blank">$E$ と $\\mathcal{E}$ が互いに独立なとき（$P(e_i,\\varepsilon_j) = P(e_i)P(\\varepsilon_j)$）</span> に成り立つ。
            </li>
          </ul>
          <div class="diagram-box">
            <svg viewBox="0 0 420 185" width="400" height="176" role="img" aria-label="エントロピーのベン図（情報図）">
              <circle cx="155" cy="95" r="70" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
              <circle cx="265" cy="95" r="70" fill="var(--success-soft)" stroke="var(--success)" stroke-width="2"/>
              <text class="node-text" x="115" y="95" style="font-size:13px">H(E|ℰ)</text>
              <text class="node-text" x="305" y="95" style="font-size:13px">H(ℰ|E)</text>
              <text class="edge-label" x="210" y="99" style="font-size:12px">I(E;ℰ)</text>
              <text class="edge-label" x="135" y="18">H(E)</text>
              <text class="edge-label" x="285" y="18" style="fill:var(--success)">H(ℰ)</text>
              <text class="node-text" x="210" y="176" style="font-size:12px;fill:var(--text-muted)">全体の和集合 ＝ 結合エントロピー H(E, ℰ)</text>
            </svg>
            <div class="diagram-caption">図的理解：H(E, ℰ) = H(E) + H(ℰ|E) = H(ℰ) + H(E|ℰ)</div>
          </div>
        `
      }
    ]
  },
  {
    id: "s4",
    code: "S4",
    title: "第４回 情報源",
    subtitle: "情報通信モデル・無記憶情報源・マルコフ情報源・状態遷移図・遷移確率行列",
    exerciseUrl: "m1-6.html#M4",
    topics: [
      {
        id: "s4-1",
        title: "3.1 情報源 ／ 3.2 無記憶情報源",
        html: `
          <div class="diagram-box">
            <svg viewBox="0 0 560 115" width="540" height="110" role="img" aria-label="シャノン・ウィーバーの情報通信モデル">
              <defs>
                <marker id="arr-sw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" style="color:var(--text-muted)"/>
                </marker>
              </defs>
              <rect class="node-rect" x="8" y="20" width="84" height="38"/>
              <text class="node-text" x="50" y="39" style="font-size:12.5px">情報源</text>
              <line class="edge-line" x1="92" y1="39" x2="116" y2="39" marker-end="url(#arr-sw)"/>

              <rect class="node-rect" x="120" y="20" width="88" height="38"/>
              <text class="node-text" x="164" y="39" style="font-size:12.5px">符号化</text>
              <line class="edge-line" x1="208" y1="39" x2="232" y2="39" marker-end="url(#arr-sw)"/>

              <rect class="node-rect" x="236" y="20" width="88" height="38"/>
              <text class="node-text" x="280" y="39" style="font-size:12.5px">通信路</text>
              <line class="edge-line" x1="324" y1="39" x2="348" y2="39" marker-end="url(#arr-sw)"/>

              <rect class="node-rect" x="352" y="20" width="88" height="38"/>
              <text class="node-text" x="396" y="39" style="font-size:12.5px">復号化</text>
              <line class="edge-line" x1="440" y1="39" x2="464" y2="39" marker-end="url(#arr-sw)"/>

              <rect class="node-rect" x="468" y="20" width="84" height="38"/>
              <text class="node-text" x="510" y="39" style="font-size:12.5px">受信者</text>

              <rect class="node-rect" x="236" y="76" width="88" height="30" style="stroke:var(--warning)"/>
              <text class="node-text" x="280" y="91" style="font-size:12px">雑音源</text>
              <line class="edge-line" x1="280" y1="76" x2="280" y2="62" marker-end="url(#arr-sw)"/>
            </svg>
            <div class="diagram-caption">シャノン・ウィーバーの情報通信モデル（S4 p.1 穴埋め完成版）</div>
          </div>
          <ul class="note-list">
            <li><strong>離散的情報源</strong>：<span class="blank">離散的な記号（有限個/可算個のシンボル）を発生する情報源</span>。情報源アルファベット $S = \\{s_1, \\dots, s_N\\}$、情報源記号 $s_i$。</li>
            <li><strong>無記憶情報源（DMS）</strong>：任意の時点の記号が <span class="blank">それ以前の記号と統計的に独立に発生する情報源</span>（例：コイン投げ、サイコロ）。エントロピーは $H(S) = -\\sum P(s_i)\\log_2 P(s_i)$。</li>
            <li><strong>記憶のある情報源</strong>：任意の時点の記号が <span class="blank">それ以前の記号に依存して発生する情報源</span>（例：英文で <code>q</code> の次に <span class="blank"><code>u</code></span> が来やすい、天気）。</li>
            <li><strong>理想的な情報源</strong>：① <span class="blank">離散的</span>、② <span class="blank">無記憶</span>、③ <span class="blank">定常（等確率）</span>。</li>
          </ul>
        `
      },
      {
        id: "s4-2",
        title: "3.3 マルコフ情報源・状態遷移・状態分布",
        html: `
          <ul class="note-list">
            <li><strong>$m$ 重マルコフ情報源</strong>：次に発生する記号の確率が <span class="blank">直前の $m$ 個の記号列のみに依存する</span> 情報源。$m=1$ を <span class="blank">単純マルコフ情報源</span> という。</li>
            <li><strong>状態遷移</strong>：現在の状態 $q_i = (s_{i_1}, \\dots, s_{i_m})$ で記号 $s_j$ が生起すると、次の状態 <span class="blank">$(s_{i_2}, \\dots, s_{i_m}, s_j)$</span> に遷移する。</li>
            <li><strong>状態遷移図（シャノン線図）</strong>：節点＝<span class="blank">状態 $q_i$</span>、有向辺＝<span class="blank">状態遷移</span>、ラベル＝<span class="blank">生起記号 $s_j$ と遷移確率 $P(s_j|q_i)$</span>。各状態から出る遷移確率の和は必ず $1$。</li>
            <li><strong>状態エントロピーとマルコフ情報源のエントロピー</strong>：
              $$H(S|q_i) = -\\sum_{j=1}^N P(s_j|q_i)\\log_2 P(s_j|q_i), \\qquad H(S) = \\text{【}\\sum_i P(q_i) H(S|q_i)\\text{】}$$
            </li>
            <li><strong>遷移確率行列 $\\mathbf{P} = [P_{i,j}]$</strong>：状態 $q_i \\to q_j$ の遷移確率を $(i,j)$ 成分とする行列。
              <ol>
                <li>性質1：<span class="blank">全成分が非負で、各行の和は $1$（$\\sum_j P_{i,j} = 1$）</span>。</li>
                <li>性質2：初期状態分布 $\\boldsymbol{\\pi}(0)$ に対し、$k$ ステップ後の状態分布は <span class="blank">$\\boldsymbol{\\pi}(k) = \\boldsymbol{\\pi}(0)\\mathbf{P}^k$</span>。</li>
              </ol>
            </li>
          </ul>
        `
      }
    ]
  },
  {
    id: "s5",
    code: "S5",
    title: "第５回 マルコフ情報源（定常分布・随伴情報源）",
    subtitle: "状態の分類・既約性・復帰確率・エルゴード性・定常分布・随伴情報源",
    exerciseUrl: "m1-6.html#M5",
    topics: [
      {
        id: "s5-1",
        title: "3.3.3 状態の分類（到達可能性・同値類・既約・復帰確率・周期）",
        html: `
          <ul class="note-list">
            <li><strong>$k$ ステップ遷移確率</strong>：$P_{i,j}(k) = $ <span class="blank">$(\\mathbf{P}^k)_{i,j}$</span>（$\\mathbf{P}^k$ の $(i,j)$ 成分）。</li>
            <li><strong>到達可能 ($q_i \\to q_j$)</strong>：ある有限ステップ $k \\ge 1$ で $P_{i,j}(k) > 0$。両方成り立つとき <strong>相互に到達可能 ($q_i \\leftrightarrow q_j$)</strong>（同値関係）。</li>
            <li><strong>同値類</strong>：相互に到達可能な状態の集合。<strong>既約マルコフ情報源</strong>とは <span class="blank">全ての状態が1つの同値類に属する（どの2状態間も相互に到達可能な）</span> 情報源。</li>
            <li><strong>復帰確率 $f_i(k)$</strong>：状態 $q_i$ から出発して $k$ ステップで<strong>はじめて</strong> $q_i$ に戻る確率。
              $$f_i(1) = P_{i,i}, \\qquad f_i(k) = \\text{【}P_{i,i}(k) - \\sum_{m=1}^{k-1} f_i(m)P_{i,i}(k-m)\\text{】}$$
              最終到達確率 $F_i = \\sum_{k=1}^\\infty f_i(k)$、平均復帰時間 $M_i = \\sum_{k=1}^\\infty k f_i(k)$ による分類：
              <ul>
                <li>$F_i = 1$：<strong>再帰的</strong>（$M_i < \\infty$ なら <strong>正再帰的</strong>、$M_i = \\infty$ なら <strong>零再帰的</strong>）</li>
                <li>$0 < F_i < 1$：<strong>一時的</strong>　／　$F_i = 0$：<strong>非再帰的</strong></li>
              </ul>
            </li>
            <li><strong>周期（period）</strong>：$P_{i,i}(k) > 0$ となるステップ数 $k$ の最大公約数 $d_i$。$d_i = 1$ なら <span class="blank">非周期的（aperiodic）</span>、$d_i > 1$ なら <span class="blank">周期的（periodic）</span>。</li>
          </ul>
        `
      },
      {
        id: "s5-2",
        title: "3.3.4–3.3.7 エルゴード性・定常分布・エントロピー ／ 3.4 随伴情報源",
        html: `
          <ul class="note-list">
            <li><strong>エルゴード性（ergodic）</strong>：<span class="blank">時間平均と空間平均（集合平均）が一致する性質</span>。</li>
            <li><strong>エルゴード的マルコフ情報源</strong>：<span class="blank">既約かつ非周期的（有限状態なら正再帰的）</span> なマルコフ情報源。十分時間が経つと <span class="blank">初期状態 $\\boldsymbol{\\pi}(0)$ によらず一定の定常分布 $\\boldsymbol{\\pi}$ に収束する</span>（$\\lim_{k\\to\\infty}\\boldsymbol{\\pi}(k) = \\boldsymbol{\\pi}$）。</li>
            <li><strong>定常分布 $\\boldsymbol{\\pi}$ の求め方（平衡方程式）</strong>：
              $$\\text{【}\\boldsymbol{\\pi}\\mathbf{P} = \\boldsymbol{\\pi}\\text{】} \\quad \\text{かつ} \\quad \\text{【}\\sum_{i=1}^N \\pi_i = 1\\text{】}$$
              例：$\\mathbf{P} = \\begin{bmatrix} 0 & 1 \\\\ 0.6 & 0.4 \\end{bmatrix}$ なら $0.6\\pi_1 = \\pi_0$ と $\\pi_0+\\pi_1=1$ より <span class="blank">$[\\pi_0,\\ \\pi_1] = [3/8,\\ 5/8] = [0.375,\\ 0.625]$</span>。
            </li>
            <li><strong>定常分布を持つマルコフ情報源のエントロピー</strong>：
              $$H(S) = \\text{【}-\\sum_i \\pi_i \\sum_{j=1}^N P(s_j|q_i)\\log_2 P(s_j|q_i)\\text{】}$$
            </li>
            <li><strong>随伴情報源（adjoint information source）$\\bar{S}$</strong>：マルコフ情報源 $S$ の定常分布 $\\boldsymbol{\\pi}$ をそのまま生起確率に持つ<strong>無記憶情報源</strong>。
              $$H(\\bar{S}) = \\text{【}-\\sum_{i=1}^N \\pi_i \\log_2 \\pi_i\\text{】}$$
              記憶を無視した分だけ予測が難しくなるため、常に <span class="blank">$H(S) \\le H(\\bar{S})$</span> が成り立つ！
            </li>
          </ul>
        `
      }
    ]
  },
  {
    id: "s6",
    code: "S6",
    title: "第６回 情報符号化",
    subtitle: "一意・瞬時復号可能性・語頭条件・符号木・クラフト/マクミランの不等式・平均符号長",
    exerciseUrl: "m1-6.html#M6",
    topics: [
      {
        id: "s6-1",
        title: "4.1 符号 ／ 4.2 瞬時に復号可能であるための条件",
        html: `
          <ul class="note-list">
            <li><strong>2元符号</strong>：符号アルファベット <span class="blank">$X = \\{0, 1\\}$</span> のみを用いる符号。符号化は写像 $\\phi: S \\to C$、復号化は逆写像 $\\phi^{-1}: C \\to S$。</li>
            <li><strong>一意に復号可能な符号</strong>：任意の符号語列が <span class="blank">ただ1つの情報源記号列にのみ復号可能</span> な符号。</li>
            <li><strong>瞬時に復号可能な符号（瞬時符号）</strong>：符号語を受け取った時点で <span class="blank">後続の記号を待たずに直ちに復号可能</span> な符号。
              <br>※ <strong>瞬時復号可能 $\\implies$ 一意復号可能</strong> だが、逆は成り立たない（例：$C^4 = \\{\\texttt{0},\\texttt{01},\\texttt{011},\\texttt{0111}\\}$ は一意復号可能だが瞬時復号不可能）。
            </li>
            <li><strong>プレフィックス（語頭）と瞬時復号可能性の必要十分条件</strong>：以下は同値：
              <ol>
                <li>どの符号語も <span class="blank">他の符号語のプレフィックス（語頭）になっていない（語頭条件）</span>。</li>
                <li>全ての符号語が <span class="blank">符号木の「葉」に割り当てられている</span>。</li>
              </ol>
            </li>
          </ul>
          <div class="callout danger">
            <div class="callout-title">配布プリント S6.pdf の誤植に注意！</div>
            S6.pdf の p.2（一意に復号可能／不可能）および p.3（瞬時に復号可能／不可能）では、見出しの下の説明文が上下逆転して印刷されています。テストでは上記の正しい定義で覚えてください。
          </div>
        `
      },
      {
        id: "s6-2",
        title: "4.3 クラフトの不等式 ／ 4.4 マクミランの不等式 ／ 4.5 平均符号長",
        html: `
          <ul class="note-list">
            <li><strong>クラフトの不等式（Kraft's inequality）</strong>：符号語長 $l_1, \\dots, l_N$ を持つ $r$ 元<strong>瞬時復号可能</strong>符号が<u>存在する</u>ための必要十分条件は
              $$\\text{【}\\sum_{i=1}^N r^{-l_i} \\le 1\\text{】}$$
              <br>証明の骨子：最長長 $H$ の完全 $r$ 分木の葉は $r^H$ 個。長さ $l_i$ で枝刈りされる葉は $r^{H-l_i}$ 個なので $\\sum r^{H-l_i} \\le r^H$、両辺を $r^H$ で割る。
            </li>
            <li><strong>完全符号（complete code）</strong>：クラフトの不等式で <span class="blank">等号 $\\sum r^{-l_i} = 1$ が成り立つ</span> 符号（符号木の全ての葉に無駄なく符号語が割り当てられる）。</li>
            <li><strong>マクミランの不等式（McMillan's inequality）</strong>：同じ不等式 $\\sum_{i=1}^N r^{-l_i} \\le 1$ は、<span class="blank">一意に復号可能な符号が存在するための必要十分条件</span> でもある。</li>
            <li><strong>平均符号長 $L$ とその下限</strong>：
              $$L = \\text{【}\\sum_{i=1}^N P(s_i) l_i\\text{】}$$
              $-\\log_r P(s_i) \\le l_i < -\\log_r P(s_i) + 1$ を満たす整数 $l_i$ を選ぶとクラフトの不等式を満たし、平均符号長は次を満たす：
              $$\\text{【}\\frac{H(S)}{\\log_2 r} \\le L < \\frac{H(S)}{\\log_2 r} + 1\\text{】}$$
              特に2元瞬時符号（$r=2$）では <span class="blank">$H(S) \\le L < H(S) + 1$</span> となる。
            </li>
          </ul>
          <div class="callout warn">
            <div class="callout-title">テスト最頻出のひっかけポイント！</div>
            クラフトの不等式は「瞬時復号可能な符号が<strong>存在する</strong>」ための必要十分条件であり、「不等式を満たす符号が<strong>必ず</strong>瞬時復号可能である」ことまでは保証しません（例：$C^4 = \\{\\texttt{0},\\texttt{01},\\texttt{011},\\texttt{0111}\\}$ は $\\sum 2^{-l_i} = 15/16 \\le 1$ だが瞬時復号不可能）。
          </div>
        `
      }
    ]
  }
];
