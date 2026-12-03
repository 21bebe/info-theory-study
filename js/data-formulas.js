/* 重要公式チートシート データ（問題が解ける実戦版） */
window.FORMULAS_DATA = [
  {
    id: "f-prob",
    title: "① 確率・条件付き確率・独立",
    ref: "S1 / M1",
    refUrl: "s1-6.html#s1",
    items: [
      {
        name: "条件付き確率（縦棒の「右側」が分母！）",
        math: "$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}, \\qquad P(B|A) = \\frac{P(A \\cap B)}{P(A)}$$",
        note: "例：かぶりなし($\\emptyset$)なら $0$、$B \\subset A$ なら $1$。戻さない取り出しは分母を1減らす（10個→9個）。"
      },
      {
        name: "「A または B」の確率（かぶりを1回引く）",
        math: "$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$",
        note: "R5 問1（エースまたはハート）で使用。"
      },
      {
        name: "独立かどうかの判定（掛け算して一致すれば ○）",
        math: "$$P(A) \\times P(B) = P(A \\cap B) \\quad \\text{なら独立（○）}$$",
        note: "または $P(A|B) = P(A)$ でも独立（○）。R7 問2 で出題。"
      }
    ]
  },
  {
    id: "f-entropy",
    title: "② エントロピーの計算（テスト必出！）",
    ref: "S2 / M2",
    refUrl: "s1-6.html#s2",
    items: [
      {
        name: "基本のやり方：「− 確率 × log₂(確率)」を全部足す",
        math: "$$H = -p_1\\log_2 p_1 - p_2\\log_2 p_2 - \\cdots \\quad (\\text{答えは必ず } 0 \\text{ 以上！})$$",
        note: "確率 $0$ の項は $0$ として無視する。100%確定 $(1, 0)$ なら $H = 0$。"
      },
      {
        name: "手計算の最強テク：分数は「引き算」にバラす！",
        math: "$$\\log_2 \\frac{a}{b} = \\log_2 a - \\log_2 b, \\qquad \\log_2 \\frac{1}{b} = -\\log_2 b$$",
        note: "例：$-\\frac{7}{10}\\log_2\\frac{7}{10} = -0.7(\\log_2 7 - \\log_2 10) = -0.7(2.8 - 3.3) = +0.35$。"
      },
      {
        name: "最大エントロピー（全員同じ確率のとき）",
        math: "$$N\\text{ 通りが全部等確率 }\\frac{1}{N} \\implies H_{\\max} = \\log_2 N$$",
        note: "例：サイコロなら $\\log_2 6$、26文字なら $\\log_2 26$、コインなら $\\log_2 2 = 1$。"
      }
    ]
  },
  {
    id: "f-joint",
    title: "③ 結合・条件付きエントロピー（表のどこを見るか）",
    ref: "S3 / M3",
    refUrl: "s1-6.html#s3",
    items: [
      {
        name: "表の「どこ」を使って計算するか（4パターン）",
        html: `
          <ul class="note-list" style="font-size:0.86rem;margin:4px 0;">
            <li><strong>$H(G, A)$</strong>（カンマあり）＝ 表の<strong>中にある全マス</strong>をそのまま使う</li>
            <li><strong>$H(A)$</strong>（1文字だけ）＝ 表の<strong>端っこの合計</strong>だけを使う</li>
            <li><strong>$H(G|\\text{雪})$</strong>（右が具体的）＝ <strong>その1列だけ</strong>を取り出し、<strong>列の合計で割って和を1にしてから</strong>計算！</li>
            <li><strong>$H(G|A)$</strong>（右が大文字）＝ 下の<strong>引き算</strong>で一発！</li>
          </ul>
        `,
        note: "R7 問4：「雪」列が 6/10 と 1/10（計 7/10）→ 合計で割って 6/7 と 1/7 で計算！"
      },
      {
        name: "連鎖律（引き算で一発計算＆検算！）",
        math: "$$H(A, B) = H(A) + H(B|A) \\iff H(B|A) = H(A, B) - H(A)$$",
        note: "先に出た文字（$A$）が、後ろの縦棒の右側にも来る！"
      },
      {
        name: "テストに出る3つの不等号（2つの重なる円で判断）",
        math: "$$H(B|A) \\le H(B), \\quad H(A) + H(B) \\ge H(A, B), \\quad H(A|B) \\le H(A, B)$$",
        note: "重なりゼロ（独立）のときだけイコール。R5 問3 でそのまま出題！"
      }
    ]
  },
  {
    id: "f-markov",
    title: "④ マルコフ情報源・定常分布・随伴情報源",
    ref: "S4–S5 / M4–M5",
    refUrl: "s1-6.html#s5",
    items: [
      {
        name: "行列の作り方と k ステップ後（横の和は必ず 1！）",
        math: "$$\\boldsymbol{\\pi}(1) = \\boldsymbol{\\pi}(0)\\mathbf{P}, \\quad \\boldsymbol{\\pi}(2) = \\boldsymbol{\\pi}(1)\\mathbf{P}, \\quad P_{ij}(2) = (\\mathbf{P}^2)_{ij}$$",
        note: "行＝出発元、列＝行き先。矢印がない場所は $0$。計算後は必ず「各行の和 $= 1$」で検算！"
      },
      {
        name: "定常分布の求め方 ＋ 2状態の逆比裏ワザ",
        math: "$$\\begin{bmatrix}\\pi_0 & \\pi_1\\end{bmatrix}\\mathbf{P} = \\begin{bmatrix}\\pi_0 & \\pi_1\\end{bmatrix} \\text{ の1本目と } \\pi_0 + \\pi_1 = 1 \\text{ を連立}$$",
        note: "裏ワザ検算：$\\begin{pmatrix}1-a & a\\\\ b & 1-b\\end{pmatrix}$ なら必ず $\\pi_0 : \\pi_1 = b : a$（互いに移る確率の逆比）！"
      },
      {
        name: "随伴 vs マルコフのエントロピー（使い分け！）",
        html: `
          <ul class="note-list" style="font-size:0.86rem;margin:4px 0;">
            <li><strong>随伴 $H(\\bar{S})$</strong>（R5 問5③）：<strong>定常分布 $[\\pi_0, \\pi_1]$ だけ</strong>で1回エントロピー計算！（行列は使わない）</li>
            <li><strong>マルコフ $H(S)$</strong>（M5 ②）：<strong>行列の0行目の $H \\times \\pi_0$ ＋ 1行目の $H \\times \\pi_1$</strong></li>
          </ul>
        `,
        note: "検算：矢印のヒントがある分、必ず $H(S) \\le H(\\bar{S})$ になる！"
      }
    ]
  },
  {
    id: "f-coding",
    title: "⑤ 符号化・クラフトの不等式・平均符号長",
    ref: "S6 / M6",
    refUrl: "s1-6.html#s6",
    items: [
      {
        name: "復号の判定手順（必ず「瞬時 → 一意」の順で！）",
        html: `
          <ul class="note-list" style="font-size:0.86rem;margin:4px 0;">
            <li><strong>① 瞬時復号</strong>：短い符号語が丸ごと別の符号語の「頭」に入っているペアが<strong>1組もなければ ○、あれば ×</strong></li>
            <li><strong>② 一意復号</strong>：瞬時 ○ なら<strong>自動で ○</strong>！ 瞬時 × なら「2通りに読める例」か「クラフト和 $> 1$」なら ×</li>
          </ul>
        `,
        note: "ひっかけ注意：<code>{0, 01, 011, 111}</code> のように先頭の <code>0</code> が目印の符号は「瞬時 ×・一意 ○」！"
      },
      {
        name: "クラフトの不等式（2元符号のとき）",
        math: "$$2^{-l_1} + 2^{-l_2} + \\cdots + 2^{-l_N} \\le 1 \\quad (\\text{例：長さ } 1,2,3 \\to \\frac{1}{2}+\\frac{1}{4}+\\frac{1}{8})$$",
        note: "ちょうど $1$ なら完全符号。瞬時 ○ なら必ず $1$ 以下になる。"
      },
      {
        name: "平均符号長（確率 × 桁数の合計）",
        math: "$$L = P(s_1)\\times l_1 + P(s_2)\\times l_2 + \\cdots \\quad (\\text{2元瞬時符号なら } H(S) \\le L < H(S)+1)$$",
        note: "分母がそろっている問題（R7 問6）は、分子だけ「確率の分子 × 桁数」を足せば一発！"
      }
    ]
  },
  {
    id: "f-logtable",
    title: "⑥ 試験で与えられる対数表 ＆ 暗記必須の4つ",
    ref: "R5・R7 過去問",
    refUrl: "past-exams.html",
    items: [
      {
        name: "過去問（R5・R7）の対数表（試験では問題用紙に載る）",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>$x$</th><th>3</th><th>5</th><th>6</th><th>7</th><th>9</th><th>10</th></tr></thead>
              <tbody><tr><th>$\\log_2 x$</th><td>1.60</td><td>2.30</td><td>2.60</td><td>2.80</td><td>3.20</td><td>3.30</td></tr></tbody>
            </table>
          </div>
        `,
        note: ""
      },
      {
        name: "表に載らない！絶対に暗記する4つ",
        math: "$$\\log_2 1 = 0, \\quad \\log_2 2 = 1, \\quad \\log_2 4 = 2, \\quad \\log_2 8 = 3$$",
        note: "おまけ：$\\log_2 16 = 4$。2を何乗したらその数になるか！"
      }
    ]
  }
];
