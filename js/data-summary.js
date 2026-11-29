/* 講義資料 超わかりやすい要点まとめデータ（S1〜S6） */
window.SUMMARY_DATA = [
  {
    id: "sum-s1",
    code: "S1",
    title: "確率・条件付き確率・独立",
    oneliner: "条件付き確率 $P(A|B)$ ＝「全体が $B$ だけに絞られた世界での $A$ の割合」",
    sUrl: "s1-6.html#s1",
    mUrl: "m1-6.html#M1",
    points: [
      "<strong>基本の式はこれ1本</strong>：$P(A|B) = \\dfrac{P(A \\cap B)}{P(B)}$。両辺に $P(B)$ を掛けると乗法定理 $P(A \\cap B) = P(B)P(A|B)$ になる。",
      "<strong>特殊な3パターン（M1 問1）</strong>：かぶりなし（$A \\cap B = \\emptyset$）なら $0$、$B$ が全部 $A$ の中（$B \\subset A$）なら $1$、$A \\subset B$ なら $P(A)/P(B)$。",
      "<strong>独立かどうかを見分ける方法</strong>：$P(A) \\times P(B) = P(A \\cap B)$ なら独立（○）。または $P(A|B) = P(A)$ でも独立（○）。",
      "<strong>戻さない取り出し（非復元抽出）</strong>：1回引いたら残り個数が1つ減る（例：10個中5個 → 次は9個中4個）。"
    ],
    trap: "「$P(A|B)$」と「$P(B|A)$」は分母が逆！縦棒の<strong>右側にある事象が分母</strong>に来る（$P(A|B)$ なら分母は $P(B)$）。",
    examRef: "R5 問1（トランプ）、R7 問1（玉の非復元抽出）・問2（独立の判定）"
  },
  {
    id: "sum-s2",
    code: "S2",
    title: "情報量とエントロピー",
    oneliner: "情報量＝「レア度」、エントロピー＝「平均の予想しにくさ（ドキドキ度）」",
    sUrl: "s1-6.html#s2",
    mUrl: "m1-6.html#M2",
    points: [
      "<strong>情報量 $I(E) = -\\log_2 P(E)$</strong>：めったに起きない（確率が小さい）ほど値が大きい。独立な2事象なら足し算になる。",
      "<strong>エントロピー $H(E) = -\\sum P(e_i)\\log_2 P(e_i)$</strong>：各事象の「確率 × 情報量」の平均値。$0\\log_2 0 = 0$ として計算する。",
      "<strong>最大と最小</strong>：全員同じ確率（$1/N$）のとき最も予想がつかず<strong>最大値 $\\log_2 N$</strong>。1つが100%確定のとき不確かさゼロで<strong>最小値 $0$</strong>。",
      "<strong>手計算の最強テク</strong>：分数は $\\log_2 \\dfrac{a}{b} = \\log_2 a - \\log_2 b$ でバラしてから対数表を代入！$\\log_2 1=0,\\ \\log_2 2=1,\\ \\log_2 4=2,\\ \\log_2 8=3$ は暗記必須。"
    ],
    trap: "マイナス符号を忘れがち！確率 $p$ は $1$ 以下なので $\\log_2 p$ は必ずマイナスになる。前のマイナスと打ち消し合って、<strong>エントロピーの答えは必ず $0$ 以上のプラス</strong>になる！",
    examRef: "R5 問2（降雪予報）、R7 問3（天気予報）"
  },
  {
    id: "sum-s3",
    code: "S3",
    title: "結合エントロピーと条件付きエントロピー",
    oneliner: "ヒント（条件）をもらうと、不確かさは必ず減る（増えることはない）！",
    sUrl: "s1-6.html#s3",
    mUrl: "m1-6.html#M3",
    points: [
      "<strong>結合エントロピー $H(A,B)$</strong>：ペア $(a_i, b_j)$ の確率を全部まとめて普通に $-\\sum p\\log_2 p$ するだけ。",
      "<strong>連鎖律（超重要）</strong>：$H(A, B) = H(A) + H(B|A) = H(B) + H(A|B)$。引き算すれば $H(A|B) = H(A,B) - H(B)$ で一発検算できる！",
      "<strong>テストに出る3つの不等号</strong>：① $H(A, B) \\le H(A) + H(B)$、② $H(A|B) \\le H(A)$、③ $H(A|B) \\le H(A, B)$。（①②の等号は独立のとき）",
      "<strong>条件付き確率の作り方（R7 問4）</strong>：$H(G|\\text{雪})$ を求めるときは、$A=\\text{雪}$ の列（行）だけを取り出し、<strong>その合計で割って確率の和を1に直す</strong>（例：6/10 と 1/10 → 6/7 と 1/7）。"
    ],
    trap: "$H(G|\\text{雪})$ で、同時確率 $6/10,\\ 1/10$ をそのまま使って計算してしまうミスが多発！必ず条件側の合計（$7/10$）で割ってから計算すること。",
    examRef: "R5 問3（連鎖律・不等号）、R7 問4（結合＆条件付きエントロピー）"
  },
  {
    id: "sum-s4",
    code: "S4",
    title: "情報源・状態遷移図・状態分布",
    oneliner: "直前と無関係なら「無記憶」、直前に影響されるなら「マルコフ情報源」",
    sUrl: "s1-6.html#s4",
    mUrl: "m1-6.html#M4",
    points: [
      "<strong>無記憶 vs マルコフ</strong>：サイコロ・コインは毎回独立なので<strong>無記憶（×）</strong>。天気・英文・感染症は直前の状態に依存するので<strong>マルコフ（○）</strong>。",
      "<strong>状態遷移図のルール</strong>：各状態から<strong>出る矢印の確率の和は必ず $1$</strong>。問題文に片方しか書いてなければ $1 - p$ で補う。",
      "<strong>遷移確率行列 $\\mathbf{P}$ のルール</strong>：<strong>「行（横）＝今の状態」「列（縦）＝次の状態」</strong>。したがって<strong>各行（横）の和が必ず $1$</strong> になる。",
      "<strong>$k$ ステップ後の分布</strong>：$\\boldsymbol{\\pi}(1) = \\boldsymbol{\\pi}(0)\\mathbf{P}$、$\\boldsymbol{\\pi}(2) = \\boldsymbol{\\pi}(1)\\mathbf{P}$。必ず左から行ベクトルを掛ける（計算後の和も必ず $1$）。"
    ],
    trap: "R5 問5のように、<strong>図では左に「1」・右に「0」が描かれているのに、行列の解答欄は「0, 1」の順</strong>というひっかけがある！図の数字をそのまま左右で写さないこと。",
    examRef: "R5 問4（マルコフ判定）・問5①、R7 問5(上)①"
  },
  {
    id: "sum-s5",
    code: "S5",
    title: "定常分布・$P^2$・随伴情報源",
    oneliner: "定常分布＝「十分時間が経って落ち着いた割合」、随伴情報源＝「記憶を無視した版」",
    sUrl: "s1-6.html#s5",
    mUrl: "m1-6.html#M5",
    points: [
      "<strong>定常分布の求め方</strong>：$\\boldsymbol{\\pi}\\mathbf{P} = \\boldsymbol{\\pi}$ の1本目と、$\\pi_0 + \\pi_1 = 1$ を連立して解くだけ。",
      "<strong>2状態の検算裏ワザ</strong>：$\\begin{bmatrix} 1-a & a \\\\ b & 1-b \\end{bmatrix}$ の定常分布は必ず <strong>$\\pi_0 : \\pi_1 = b : a$</strong>（互いに移る確率の逆比）になる！",
      "<strong>$H(S)$ と $H(\\bar{S})$ のちがい</strong>：<br>・<strong>マルコフ情報源 $H(S)$</strong>＝行列の「各行」のエントロピーを $\\pi_i$ で重み付け平均。<br>・<strong>随伴情報源 $H(\\bar{S})$</strong>＝定常分布 $\\pi_i$ だけを使って普通にエントロピー計算。<br>・記憶があるほうが予測しやすいので、必ず <strong>$H(S) \\le H(\\bar{S})$</strong> になる！",
      "<strong>2ステップ遷移確率 $P_{ij}(2)$</strong>：行列の掛け算 $\\mathbf{P}^2 = \\mathbf{P} \\times \\mathbf{P}$ を計算する。<strong>各行の和が $1.000$</strong> になれば計算ミスなし！"
    ],
    trap: "「マルコフ情報源のエントロピー $H(S)$」と「随伴情報源のエントロピー $H(\\bar{S})$」を逆に答えないように！随伴（ずいはん）のほうが式がシンプル（$\\pi_i$ だけ使う）。",
    examRef: "R5 問5②③（定常分布・随伴）、R7 問5(上)②・問5(下)（3状態の $P^2$）"
  },
  {
    id: "sum-s6",
    code: "S6",
    title: "情報符号化・復号可能性・クラフトの不等式",
    oneliner: "スペースなしの0/1列を「迷わず（瞬時）・1通りに（一意）・短く」送るルール",
    sUrl: "s1-6.html#s6",
    mUrl: "m1-6.html#M6",
    points: [
      "<strong>「瞬時復号可能」の本当の意味</strong>：1文字目でわかることではなく、<strong>「ある符号語が完成した瞬間に、次の文字を先読みせず即決できる」</strong>こと。",
      "<strong>瞬時復号の最強判定法</strong>：短い符号語を丸ごとコピーして、長い符号語の先頭（左から切った塊＝プレフィックス）にピッタリ重なるペアが<strong>1組もなければ ○、1組でもあれば ×</strong>！（例：<code>00</code> と <code>01</code> は ○、<code>1</code> と <code>10</code> は ×）",
      "<strong>一意復号の判定手順</strong>：① 瞬時 ○ なら<strong>一意も自動的に ○</strong>！ ② 瞬時 × のときだけ「2通りに読める例があるか」または「クラフト和 $> 1$ か」を確認する。",
      "<strong>クラフトの不等式</strong>：$\\sum 2^{-l_i} \\le 1$（2元符号のとき）。等号 $= 1$ なら無駄のない<strong>完全符号</strong>。",
      "<strong>平均符号長 $L = \\sum P(s_i) l_i$</strong>：「100回送ったときの1回あたり平均文字数」。よく出る記号を短くすると $L$ が小さくなる（$H(S) \\le L < H(S)+1$）。"
    ],
    trap: "① 配布プリント S6.pdf の p.2・p.3 は「可能／不可能」の説明文が逆転する誤植あり！<br>② クラフトの不等式を満たしても<strong>瞬時復号可能とは限らない</strong>（例：R5 問6の $C^2 = \\{\\texttt{0},\\texttt{01},\\texttt{011},\\texttt{111}\\}$ はクラフト和 $= 1$ で一意 ○ だが、瞬時は ×！）。",
    examRef: "R5 問6（一意・瞬時・クラフト和）、R7 問6（一意・瞬時・クラフト・平均符号長）"
  }
];
