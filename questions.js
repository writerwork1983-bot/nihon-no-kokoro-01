const AXIS_META = {
  "gratitude": {
    "name": "感謝",
    "short": "感謝―不満",
    "description": "周囲の支えや当たり前ではない恵みに気づき、恩を次の行動へつなげる力"
  },
  "contribution": {
    "name": "貢献",
    "short": "貢献―自己利益",
    "description": "自分の役割を超えて、仲間・お客様・社会に役立つ行動を選ぶ力"
  },
  "harmony": {
    "name": "調和",
    "short": "調和―対立",
    "description": "違いを尊重し、目的に立ち返って双方が生きる着地点をつくる力"
  },
  "community": {
    "name": "共同体",
    "short": "共同体―個人",
    "description": "自分をつながりの一員と捉え、組織や地域の長期的な繁栄を考える力"
  },
  "responsibility": {
    "name": "責任",
    "short": "責任―権利要求",
    "description": "問題を自分事として捉え、結果を引き受け、改善へ動く力"
  },
  "sincerity": {
    "name": "真心・誠実",
    "short": "真心―観念",
    "description": "見られていなくても正直に行動し、言葉だけでなく相手の幸せを考える力"
  },
  "mission": {
    "name": "使命・創造",
    "short": "使命―自己実現",
    "description": "仕事を社会的役割として捉え、長期的な価値を新しく生み出す力"
  },
  "mutualAid": {
    "name": "相互扶助",
    "short": "相互扶助―競争",
    "description": "助け合い、知恵を共有し、互いを高めながら全体の成果をつくる力"
  },
  "tradition": {
    "name": "伝統継承",
    "short": "伝統継承―秩序からの解放",
    "description": "先人の知恵や歴史を尊重し、意味を理解したうえで次代へ発展させる力"
  },
  "natureIntuition": {
    "name": "自然・直感",
    "short": "自然・直感―理性・制度",
    "description": "自然や現場感覚、経験知を尊重しながら、論理や制度とも統合する力"
  }
};

const QUESTION_BANK = [
  {
    "id": "Q001",
    "axis": "gratitude",
    "mode": "core",
    "text": "仕事が順調に進んだとき、自分の努力だけでなく、周囲の支えを具体的に思い浮かべる。",
    "reverse": false
  },
  {
    "id": "Q002",
    "axis": "gratitude",
    "mode": "core",
    "text": "誰かに助けてもらったら、別の機会に自分も誰かを支えようと思う。",
    "reverse": false
  },
  {
    "id": "Q003",
    "axis": "gratitude",
    "mode": "core",
    "text": "日常の設備や仕組みが使えることを、当然ではなくありがたいことだと感じる。",
    "reverse": false
  },
  {
    "id": "Q004",
    "axis": "gratitude",
    "mode": "core",
    "text": "成果が出たときは、関係者へ言葉で感謝を伝えるようにしている。",
    "reverse": false
  },
  {
    "id": "Q005",
    "axis": "gratitude",
    "mode": "core",
    "text": "忙しいと、周囲への感謝より「自分ばかり大変だ」という気持ちが先に立つ。",
    "reverse": true
  },
  {
    "id": "Q006",
    "axis": "gratitude",
    "mode": "core",
    "text": "教えてもらったことは、成長の機会をもらったと受け止める。",
    "reverse": false
  },
  {
    "id": "Q007",
    "axis": "gratitude",
    "mode": "core",
    "text": "待遇や環境の足りない点ばかりが気になり、恵まれている点は見落としやすい。",
    "reverse": true
  },
  {
    "id": "Q008",
    "axis": "gratitude",
    "mode": "core",
    "text": "過去に受けた恩を、仕事や地域への貢献で返したいと考える。",
    "reverse": false
  },
  {
    "id": "Q009",
    "axis": "gratitude",
    "mode": "core",
    "text": "誰かが役割としてしてくれたことには、特に感謝する必要はないと思う。",
    "reverse": true
  },
  {
    "id": "Q010",
    "axis": "gratitude",
    "mode": "core",
    "text": "一日の終わりに、支えてくれた人や出来事を振り返ることがある。",
    "reverse": false
  },
  {
    "id": "Q011",
    "axis": "gratitude",
    "mode": "balance",
    "text": "感謝している相手にも、問題があれば敬意を保ちながら率直に伝えられる。",
    "reverse": false
  },
  {
    "id": "Q012",
    "axis": "gratitude",
    "mode": "balance",
    "text": "恩を感じても、無理な要求まで引き受ける必要はないと判断できる。",
    "reverse": false
  },
  {
    "id": "Q013",
    "axis": "gratitude",
    "mode": "balance",
    "text": "「ありがたいから断れない」と考え、自分を消耗させることが多い。",
    "reverse": true
  },
  {
    "id": "Q014",
    "axis": "gratitude",
    "mode": "balance",
    "text": "感謝と、契約や役割を明確にすることは両立できると思う。",
    "reverse": false
  },
  {
    "id": "Q015",
    "axis": "gratitude",
    "mode": "balance",
    "text": "助けてもらった負い目から、相手の誤りを指摘できなくなることがある。",
    "reverse": true
  },
  {
    "id": "Q016",
    "axis": "gratitude",
    "mode": "balance",
    "text": "感謝を示すとき、相手に見返りを強制しない。",
    "reverse": false
  },
  {
    "id": "Q017",
    "axis": "gratitude",
    "mode": "balance",
    "text": "感謝は、問題を我慢したり隠したりする理由にはならないと思う。",
    "reverse": false
  },
  {
    "id": "Q018",
    "axis": "gratitude",
    "mode": "balance",
    "text": "「恩返し」のためなら、自分や家族の健康を犠牲にしても仕方がないと思う。",
    "reverse": true
  },
  {
    "id": "Q019",
    "axis": "gratitude",
    "mode": "balance",
    "text": "相手の支えに感謝しつつ、自分の意思や境界線も大切にできる。",
    "reverse": false
  },
  {
    "id": "Q020",
    "axis": "gratitude",
    "mode": "balance",
    "text": "感謝の言葉よりも、必要な改善を伝える行動を選べる場面がある。",
    "reverse": false
  },
  {
    "id": "Q021",
    "axis": "contribution",
    "mode": "core",
    "text": "自分の仕事が早く終わったら、忙しい仲間にできることがないか声をかける。",
    "reverse": false
  },
  {
    "id": "Q022",
    "axis": "contribution",
    "mode": "core",
    "text": "評価や報酬に直接つながらなくても、必要な仕事なら引き受けることがある。",
    "reverse": false
  },
  {
    "id": "Q023",
    "axis": "contribution",
    "mode": "core",
    "text": "目の前の相手が本当に困っているとき、担当外でも解決への道筋を一緒に考える。",
    "reverse": false
  },
  {
    "id": "Q024",
    "axis": "contribution",
    "mode": "core",
    "text": "自分の成果だけでなく、チーム全体の成果が上がる方法を考える。",
    "reverse": false
  },
  {
    "id": "Q025",
    "axis": "contribution",
    "mode": "core",
    "text": "仕事は、報酬に見合う範囲だけ行えば十分だと思う。",
    "reverse": true
  },
  {
    "id": "Q026",
    "axis": "contribution",
    "mode": "core",
    "text": "誰かの役に立てた実感が、仕事の大きな喜びになる。",
    "reverse": false
  },
  {
    "id": "Q027",
    "axis": "contribution",
    "mode": "core",
    "text": "自分に利益がない活動へ時間を使うのは、基本的に無駄だと感じる。",
    "reverse": true
  },
  {
    "id": "Q028",
    "axis": "contribution",
    "mode": "core",
    "text": "困っているお客様には、できない理由だけでなく代替案を示すようにする。",
    "reverse": false
  },
  {
    "id": "Q029",
    "axis": "contribution",
    "mode": "core",
    "text": "共同の課題でも、自分の担当でなければ関わらないことが多い。",
    "reverse": true
  },
  {
    "id": "Q030",
    "axis": "contribution",
    "mode": "core",
    "text": "知識や経験を共有し、周囲が成果を出せる状態をつくりたい。",
    "reverse": false
  },
  {
    "id": "Q031",
    "axis": "contribution",
    "mode": "balance",
    "text": "貢献したい気持ちがあっても、優先順位を確認して無理のない方法を選ぶ。",
    "reverse": false
  },
  {
    "id": "Q032",
    "axis": "contribution",
    "mode": "balance",
    "text": "助ける前に、相手が何を望んでいるか確認する。",
    "reverse": false
  },
  {
    "id": "Q033",
    "axis": "contribution",
    "mode": "balance",
    "text": "頼まれると断れず、自分の本来業務が崩れてしまうことが多い。",
    "reverse": true
  },
  {
    "id": "Q034",
    "axis": "contribution",
    "mode": "balance",
    "text": "継続できない自己犠牲より、仕組みを整えて長く貢献する方を選ぶ。",
    "reverse": false
  },
  {
    "id": "Q035",
    "axis": "contribution",
    "mode": "balance",
    "text": "「皆のため」という言葉があれば、目的を確認せず引き受ける。",
    "reverse": true
  },
  {
    "id": "Q036",
    "axis": "contribution",
    "mode": "balance",
    "text": "貢献の範囲や負担が偏っているときは、建設的に調整を求められる。",
    "reverse": false
  },
  {
    "id": "Q037",
    "axis": "contribution",
    "mode": "balance",
    "text": "人を助けることと、相手の自立を妨げないことの両方を考える。",
    "reverse": false
  },
  {
    "id": "Q038",
    "axis": "contribution",
    "mode": "balance",
    "text": "自分が頑張れば済むと思い、周囲へ協力を求めないことが多い。",
    "reverse": true
  },
  {
    "id": "Q039",
    "axis": "contribution",
    "mode": "balance",
    "text": "貢献を続けるために、自分の休息や成長時間も確保する。",
    "reverse": false
  },
  {
    "id": "Q040",
    "axis": "contribution",
    "mode": "balance",
    "text": "善意の行動でも、相手や組織への影響を検証する。",
    "reverse": false
  },
  {
    "id": "Q041",
    "axis": "harmony",
    "mode": "core",
    "text": "意見が違う相手にも、まず理由や背景を聞くようにしている。",
    "reverse": false
  },
  {
    "id": "Q042",
    "axis": "harmony",
    "mode": "core",
    "text": "対立が起きたとき、誰が勝つかより共通目的を確認する。",
    "reverse": false
  },
  {
    "id": "Q043",
    "axis": "harmony",
    "mode": "core",
    "text": "自分の正しさを証明するためなら、相手との関係が悪くなっても構わないと思う。",
    "reverse": true
  },
  {
    "id": "Q044",
    "axis": "harmony",
    "mode": "core",
    "text": "感情が高ぶった場面では、いったん整理してから話し合う。",
    "reverse": false
  },
  {
    "id": "Q045",
    "axis": "harmony",
    "mode": "core",
    "text": "異なる意見を組み合わせ、より良い案にできないか考える。",
    "reverse": false
  },
  {
    "id": "Q046",
    "axis": "harmony",
    "mode": "core",
    "text": "相手の立場を理解しようとすることは、負けを認めることだと感じる。",
    "reverse": true
  },
  {
    "id": "Q047",
    "axis": "harmony",
    "mode": "core",
    "text": "会議では、発言しにくい人の意見も拾うようにする。",
    "reverse": false
  },
  {
    "id": "Q048",
    "axis": "harmony",
    "mode": "core",
    "text": "関係者が納得して動けるよう、判断の背景を丁寧に共有する。",
    "reverse": false
  },
  {
    "id": "Q049",
    "axis": "harmony",
    "mode": "core",
    "text": "意見が合わない人とは、できるだけ関わらない方がよいと思う。",
    "reverse": true
  },
  {
    "id": "Q050",
    "axis": "harmony",
    "mode": "core",
    "text": "対立を、関係や仕組みを良くする機会として捉えることがある。",
    "reverse": false
  },
  {
    "id": "Q051",
    "axis": "harmony",
    "mode": "balance",
    "text": "調和を守るためでも、重大な問題は曖昧にせず伝える。",
    "reverse": false
  },
  {
    "id": "Q052",
    "axis": "harmony",
    "mode": "balance",
    "text": "全員一致にこだわらず、期限内に決めるべき場面を判断できる。",
    "reverse": false
  },
  {
    "id": "Q053",
    "axis": "harmony",
    "mode": "balance",
    "text": "空気を壊したくないため、必要な反対意見を言えないことが多い。",
    "reverse": true
  },
  {
    "id": "Q054",
    "axis": "harmony",
    "mode": "balance",
    "text": "相手を尊重しながら、自分の意見を明確に述べられる。",
    "reverse": false
  },
  {
    "id": "Q055",
    "axis": "harmony",
    "mode": "balance",
    "text": "対立を避けるために、不公平や不正を見過ごすことがある。",
    "reverse": true
  },
  {
    "id": "Q056",
    "axis": "harmony",
    "mode": "balance",
    "text": "関係維持と問題解決の両方を目標にして話し合う。",
    "reverse": false
  },
  {
    "id": "Q057",
    "axis": "harmony",
    "mode": "balance",
    "text": "多数派の雰囲気より、事実と目的に照らして判断する。",
    "reverse": false
  },
  {
    "id": "Q058",
    "axis": "harmony",
    "mode": "balance",
    "text": "波風を立てないことが、いつでも最善だと思う。",
    "reverse": true
  },
  {
    "id": "Q059",
    "axis": "harmony",
    "mode": "balance",
    "text": "合意できない場合でも、相手を否定せず次の手順を決められる。",
    "reverse": false
  },
  {
    "id": "Q060",
    "axis": "harmony",
    "mode": "balance",
    "text": "必要なら第三者や正式な手続きを使って、公平に調整する。",
    "reverse": false
  },
  {
    "id": "Q061",
    "axis": "community",
    "mode": "core",
    "text": "会社やチームの課題を、「誰かの問題」ではなく自分にも関係する問題として考える。",
    "reverse": false
  },
  {
    "id": "Q062",
    "axis": "community",
    "mode": "core",
    "text": "自分の判断が、仲間やお客様、地域へ与える影響を考える。",
    "reverse": false
  },
  {
    "id": "Q063",
    "axis": "community",
    "mode": "core",
    "text": "組織は、自分が条件や機会を得るための場にすぎないと思う。",
    "reverse": true
  },
  {
    "id": "Q064",
    "axis": "community",
    "mode": "core",
    "text": "共通の目的を実現する一員として、自分の役割を捉えている。",
    "reverse": false
  },
  {
    "id": "Q065",
    "axis": "community",
    "mode": "core",
    "text": "短期的に自分が得をしても、全体の信頼を損なう選択は避ける。",
    "reverse": false
  },
  {
    "id": "Q066",
    "axis": "community",
    "mode": "core",
    "text": "仲間との関係は、利害が一致する間だけ保てばよいと思う。",
    "reverse": true
  },
  {
    "id": "Q067",
    "axis": "community",
    "mode": "core",
    "text": "地域や次の世代に何を残せるかを考えることがある。",
    "reverse": false
  },
  {
    "id": "Q068",
    "axis": "community",
    "mode": "core",
    "text": "組織が苦しいとき、自分にできる支え方を考える。",
    "reverse": false
  },
  {
    "id": "Q069",
    "axis": "community",
    "mode": "core",
    "text": "自分の自由が守られるなら、共同体の将来にはあまり関心がない。",
    "reverse": true
  },
  {
    "id": "Q070",
    "axis": "community",
    "mode": "core",
    "text": "成果を皆で喜び、失敗を皆で学べる組織にしたい。",
    "reverse": false
  },
  {
    "id": "Q071",
    "axis": "community",
    "mode": "balance",
    "text": "共同体の一体感と、一人ひとりの違いや選択を両方尊重したい。",
    "reverse": false
  },
  {
    "id": "Q072",
    "axis": "community",
    "mode": "balance",
    "text": "組織への忠誠よりも、法令や人の尊厳を優先すべき場面があると思う。",
    "reverse": false
  },
  {
    "id": "Q073",
    "axis": "community",
    "mode": "balance",
    "text": "集団から外れないために、本心を隠すことが多い。",
    "reverse": true
  },
  {
    "id": "Q074",
    "axis": "community",
    "mode": "balance",
    "text": "組織を大切にしつつ、必要なら異動や退職を選ぶ自由も認める。",
    "reverse": false
  },
  {
    "id": "Q075",
    "axis": "community",
    "mode": "balance",
    "text": "皆と同じであることを、協調性の最も重要な条件だと思う。",
    "reverse": true
  },
  {
    "id": "Q076",
    "axis": "community",
    "mode": "balance",
    "text": "少数意見や異なる背景の人も、共同体を豊かにする存在だと思う。",
    "reverse": false
  },
  {
    "id": "Q077",
    "axis": "community",
    "mode": "balance",
    "text": "組織の慣習が個人を傷つけるときは、見直しを提案できる。",
    "reverse": false
  },
  {
    "id": "Q078",
    "axis": "community",
    "mode": "balance",
    "text": "会社のためなら、個人の事情は後回しにすべきだと思う。",
    "reverse": true
  },
  {
    "id": "Q079",
    "axis": "community",
    "mode": "balance",
    "text": "所属への誇りと、外部の視点から学ぶ姿勢を両立できる。",
    "reverse": false
  },
  {
    "id": "Q080",
    "axis": "community",
    "mode": "balance",
    "text": "共同体への参加は、強制ではなく納得と責任に基づくべきだと思う。",
    "reverse": false
  },
  {
    "id": "Q081",
    "axis": "responsibility",
    "mode": "core",
    "text": "問題が起きたとき、まず自分にできることを考える。",
    "reverse": false
  },
  {
    "id": "Q082",
    "axis": "responsibility",
    "mode": "core",
    "text": "自分のミスは、早めに認めて報告し、再発防止まで考える。",
    "reverse": false
  },
  {
    "id": "Q083",
    "axis": "responsibility",
    "mode": "core",
    "text": "結果が悪いときは、環境や他人のせいであることが多いと思う。",
    "reverse": true
  },
  {
    "id": "Q084",
    "axis": "responsibility",
    "mode": "core",
    "text": "指示がなくても、必要だと判断したことは確認のうえ動く。",
    "reverse": false
  },
  {
    "id": "Q085",
    "axis": "responsibility",
    "mode": "core",
    "text": "任された仕事は、完了と確認まで責任を持つ。",
    "reverse": false
  },
  {
    "id": "Q086",
    "axis": "responsibility",
    "mode": "core",
    "text": "不都合な結果になりそうなら、自分の関与を曖昧にしたくなる。",
    "reverse": true
  },
  {
    "id": "Q087",
    "axis": "responsibility",
    "mode": "core",
    "text": "約束した期限を守れない場合、事前に共有して代案を示す。",
    "reverse": false
  },
  {
    "id": "Q088",
    "axis": "responsibility",
    "mode": "core",
    "text": "自分の判断が周囲へ与えた影響を振り返る。",
    "reverse": false
  },
  {
    "id": "Q089",
    "axis": "responsibility",
    "mode": "core",
    "text": "ルールや制度が不十分なら、整うまで何もしない方がよいと思う。",
    "reverse": true
  },
  {
    "id": "Q090",
    "axis": "responsibility",
    "mode": "core",
    "text": "失敗を次の改善へつなげることも、責任の一部だと思う。",
    "reverse": false
  },
  {
    "id": "Q091",
    "axis": "responsibility",
    "mode": "balance",
    "text": "自分の責任と、組織や他者が負うべき責任を切り分けて考えられる。",
    "reverse": false
  },
  {
    "id": "Q092",
    "axis": "responsibility",
    "mode": "balance",
    "text": "責任を果たしたうえで、不当な扱いには適切に異議を申し立てる。",
    "reverse": false
  },
  {
    "id": "Q093",
    "axis": "responsibility",
    "mode": "balance",
    "text": "何でも自分の責任だと考え、助けを求められないことが多い。",
    "reverse": true
  },
  {
    "id": "Q094",
    "axis": "responsibility",
    "mode": "balance",
    "text": "権利を伝えるときは、事実と解決案も一緒に示すようにする。",
    "reverse": false
  },
  {
    "id": "Q095",
    "axis": "responsibility",
    "mode": "balance",
    "text": "責任感が強い人ほど、限界まで我慢すべきだと思う。",
    "reverse": true
  },
  {
    "id": "Q096",
    "axis": "responsibility",
    "mode": "balance",
    "text": "問題を個人の根性だけでなく、仕組みや資源の面からも改善する。",
    "reverse": false
  },
  {
    "id": "Q097",
    "axis": "responsibility",
    "mode": "balance",
    "text": "自分の権限を超える判断は、適切な人へ早めに相談する。",
    "reverse": false
  },
  {
    "id": "Q098",
    "axis": "responsibility",
    "mode": "balance",
    "text": "責任を引き受けるとは、他人の失敗まで黙って背負うことだと思う。",
    "reverse": true
  },
  {
    "id": "Q099",
    "axis": "responsibility",
    "mode": "balance",
    "text": "責任と権限が釣り合っていない場合、建設的に調整を求める。",
    "reverse": false
  },
  {
    "id": "Q100",
    "axis": "responsibility",
    "mode": "balance",
    "text": "個人の反省と、制度の改善を同時に進めることができる。",
    "reverse": false
  },
  {
    "id": "Q101",
    "axis": "sincerity",
    "mode": "core",
    "text": "誰も見ていない場面でも、約束やルールを守る。",
    "reverse": false
  },
  {
    "id": "Q102",
    "axis": "sincerity",
    "mode": "core",
    "text": "都合の悪い情報ほど、早めに正確に共有する。",
    "reverse": false
  },
  {
    "id": "Q103",
    "axis": "sincerity",
    "mode": "core",
    "text": "相手に良く見られるなら、実態より少し良く伝えてもよいと思う。",
    "reverse": true
  },
  {
    "id": "Q104",
    "axis": "sincerity",
    "mode": "core",
    "text": "お客様への説明では、不利益になり得る点も隠さず伝える。",
    "reverse": false
  },
  {
    "id": "Q105",
    "axis": "sincerity",
    "mode": "core",
    "text": "謝るときは、言葉だけでなく具体的な改善行動を示す。",
    "reverse": false
  },
  {
    "id": "Q106",
    "axis": "sincerity",
    "mode": "core",
    "text": "問題が表面化しなければ、報告しなくてもよいと考えることがある。",
    "reverse": true
  },
  {
    "id": "Q107",
    "axis": "sincerity",
    "mode": "core",
    "text": "相手の立場を想像し、形式以上に心のこもった対応をしたい。",
    "reverse": false
  },
  {
    "id": "Q108",
    "axis": "sincerity",
    "mode": "core",
    "text": "自分が知らないことは、知ったふりをせず確認する。",
    "reverse": false
  },
  {
    "id": "Q109",
    "axis": "sincerity",
    "mode": "core",
    "text": "理念やきれいな言葉を語っていれば、行動が多少伴わなくてもよいと思う。",
    "reverse": true
  },
  {
    "id": "Q110",
    "axis": "sincerity",
    "mode": "core",
    "text": "小さな約束も、信用をつくる大切な行動だと思う。",
    "reverse": false
  },
  {
    "id": "Q111",
    "axis": "sincerity",
    "mode": "balance",
    "text": "誠実であるために、相手が聞きたくない事実も配慮して伝える。",
    "reverse": false
  },
  {
    "id": "Q112",
    "axis": "sincerity",
    "mode": "balance",
    "text": "正直さと、個人情報や守秘義務を守ることを区別できる。",
    "reverse": false
  },
  {
    "id": "Q113",
    "axis": "sincerity",
    "mode": "balance",
    "text": "真心があれば、手続きや記録は省略してもよいと思う。",
    "reverse": true
  },
  {
    "id": "Q114",
    "axis": "sincerity",
    "mode": "balance",
    "text": "善意だけでなく、結果や再現性も確認する。",
    "reverse": false
  },
  {
    "id": "Q115",
    "axis": "sincerity",
    "mode": "balance",
    "text": "相手を傷つけないためなら、重要な事実も隠すことがある。",
    "reverse": true
  },
  {
    "id": "Q116",
    "axis": "sincerity",
    "mode": "balance",
    "text": "誠実さを、形式的な従順さではなく一貫した行動で示す。",
    "reverse": false
  },
  {
    "id": "Q117",
    "axis": "sincerity",
    "mode": "balance",
    "text": "相手への思いやりと、公平な基準の両方を大切にする。",
    "reverse": false
  },
  {
    "id": "Q118",
    "axis": "sincerity",
    "mode": "balance",
    "text": "「本音で話す」なら、言い方への配慮は不要だと思う。",
    "reverse": true
  },
  {
    "id": "Q119",
    "axis": "sincerity",
    "mode": "balance",
    "text": "自分の善意を過信せず、相手の受け止め方を確認する。",
    "reverse": false
  },
  {
    "id": "Q120",
    "axis": "sincerity",
    "mode": "balance",
    "text": "理念に共感していても、実際の行動との矛盾は検証する。",
    "reverse": false
  },
  {
    "id": "Q121",
    "axis": "mission",
    "mode": "core",
    "text": "自分の仕事が、誰や社会のどのような役に立つかを考える。",
    "reverse": false
  },
  {
    "id": "Q122",
    "axis": "mission",
    "mode": "core",
    "text": "目先の成果だけでなく、将来に残る価値をつくりたい。",
    "reverse": false
  },
  {
    "id": "Q123",
    "axis": "mission",
    "mode": "core",
    "text": "仕事は、収入や肩書きを得るための手段であれば十分だと思う。",
    "reverse": true
  },
  {
    "id": "Q124",
    "axis": "mission",
    "mode": "core",
    "text": "困難な課題でも、より良い方法を生み出す機会として考える。",
    "reverse": false
  },
  {
    "id": "Q125",
    "axis": "mission",
    "mode": "core",
    "text": "自分の能力を、仲間やお客様の幸せのために使いたい。",
    "reverse": false
  },
  {
    "id": "Q126",
    "axis": "mission",
    "mode": "core",
    "text": "評価されない仕事には、意味を感じにくい。",
    "reverse": true
  },
  {
    "id": "Q127",
    "axis": "mission",
    "mode": "core",
    "text": "既存のやり方に疑問があれば、目的に沿う新しい案を考える。",
    "reverse": false
  },
  {
    "id": "Q128",
    "axis": "mission",
    "mode": "core",
    "text": "自分を超えた目的のために、学び続けたい。",
    "reverse": false
  },
  {
    "id": "Q129",
    "axis": "mission",
    "mode": "core",
    "text": "短期的に数字が出れば、長期的な影響はあまり気にしない。",
    "reverse": true
  },
  {
    "id": "Q130",
    "axis": "mission",
    "mode": "core",
    "text": "周囲を巻き込みながら、新しい価値を実現したい。",
    "reverse": false
  },
  {
    "id": "Q131",
    "axis": "mission",
    "mode": "balance",
    "text": "社会への使命と、自分自身の夢や生活を両立させたい。",
    "reverse": false
  },
  {
    "id": "Q132",
    "axis": "mission",
    "mode": "balance",
    "text": "大きな理念も、具体的な期限や成果指標に落とし込む。",
    "reverse": false
  },
  {
    "id": "Q133",
    "axis": "mission",
    "mode": "balance",
    "text": "使命のためなら、健康や家族を犠牲にしても仕方がないと思う。",
    "reverse": true
  },
  {
    "id": "Q134",
    "axis": "mission",
    "mode": "balance",
    "text": "新しい価値を生むとき、現場の負担や実現可能性も確認する。",
    "reverse": false
  },
  {
    "id": "Q135",
    "axis": "mission",
    "mode": "balance",
    "text": "理念に共感できない人は、組織にいるべきではないと思う。",
    "reverse": true
  },
  {
    "id": "Q136",
    "axis": "mission",
    "mode": "balance",
    "text": "自分の成長や適正な報酬も、長く使命を果たすために必要だと思う。",
    "reverse": false
  },
  {
    "id": "Q137",
    "axis": "mission",
    "mode": "balance",
    "text": "情熱だけでなく、データや検証を使って創造を進める。",
    "reverse": false
  },
  {
    "id": "Q138",
    "axis": "mission",
    "mode": "balance",
    "text": "目的が立派なら、手段に多少の無理があってもよいと思う。",
    "reverse": true
  },
  {
    "id": "Q139",
    "axis": "mission",
    "mode": "balance",
    "text": "理念を守るために、古いやり方を変えることも選択できる。",
    "reverse": false
  },
  {
    "id": "Q140",
    "axis": "mission",
    "mode": "balance",
    "text": "自分の価値観を押しつけず、対話を通じて共感を広げる。",
    "reverse": false
  },
  {
    "id": "Q141",
    "axis": "mutualAid",
    "mode": "core",
    "text": "仲間が成果を出したとき、自分のことのように喜べる。",
    "reverse": false
  },
  {
    "id": "Q142",
    "axis": "mutualAid",
    "mode": "core",
    "text": "自分が得たノウハウを、必要な人へ共有する。",
    "reverse": false
  },
  {
    "id": "Q143",
    "axis": "mutualAid",
    "mode": "core",
    "text": "困っている人を見ても、本人から頼まれるまでは関わらない。",
    "reverse": true
  },
  {
    "id": "Q144",
    "axis": "mutualAid",
    "mode": "core",
    "text": "競争は、相手を負かすより互いを高めるために使いたい。",
    "reverse": false
  },
  {
    "id": "Q145",
    "axis": "mutualAid",
    "mode": "core",
    "text": "チーム内で負担が偏っているとき、できる支援を考える。",
    "reverse": false
  },
  {
    "id": "Q146",
    "axis": "mutualAid",
    "mode": "core",
    "text": "自分だけが有利になる情報は、できるだけ囲い込んでおきたい。",
    "reverse": true
  },
  {
    "id": "Q147",
    "axis": "mutualAid",
    "mode": "core",
    "text": "助けてもらった経験を、別の人への支援につなげたい。",
    "reverse": false
  },
  {
    "id": "Q148",
    "axis": "mutualAid",
    "mode": "core",
    "text": "個人の手柄より、再現できるチームの仕組みを残したい。",
    "reverse": false
  },
  {
    "id": "Q149",
    "axis": "mutualAid",
    "mode": "core",
    "text": "同僚の成功は、自分の評価を下げるものだと感じる。",
    "reverse": true
  },
  {
    "id": "Q150",
    "axis": "mutualAid",
    "mode": "core",
    "text": "互いの得意分野を生かして、一人ではできない成果をつくりたい。",
    "reverse": false
  },
  {
    "id": "Q151",
    "axis": "mutualAid",
    "mode": "balance",
    "text": "助ける際は、相手の意思と自立を尊重する。",
    "reverse": false
  },
  {
    "id": "Q152",
    "axis": "mutualAid",
    "mode": "balance",
    "text": "公平な競争と、困ったときの支え合いは両立できると思う。",
    "reverse": false
  },
  {
    "id": "Q153",
    "axis": "mutualAid",
    "mode": "balance",
    "text": "助け合いを理由に、いつも同じ人へ負担を集中させてしまう。",
    "reverse": true
  },
  {
    "id": "Q154",
    "axis": "mutualAid",
    "mode": "balance",
    "text": "支援が必要な理由を確認し、役割や期限を明確にする。",
    "reverse": false
  },
  {
    "id": "Q155",
    "axis": "mutualAid",
    "mode": "balance",
    "text": "仲間なら、能力や努力に関係なく同じ結果にすべきだと思う。",
    "reverse": true
  },
  {
    "id": "Q156",
    "axis": "mutualAid",
    "mode": "balance",
    "text": "競争から得た学びを、組織全体へ還元する。",
    "reverse": false
  },
  {
    "id": "Q157",
    "axis": "mutualAid",
    "mode": "balance",
    "text": "助けを求めることも、チームへの責任ある行動だと思う。",
    "reverse": false
  },
  {
    "id": "Q158",
    "axis": "mutualAid",
    "mode": "balance",
    "text": "相手のためと思えば、本人に確認せず介入してよいと思う。",
    "reverse": true
  },
  {
    "id": "Q159",
    "axis": "mutualAid",
    "mode": "balance",
    "text": "支え合いが依存になっていないか、定期的に見直す。",
    "reverse": false
  },
  {
    "id": "Q160",
    "axis": "mutualAid",
    "mode": "balance",
    "text": "成果への貢献を公正に認めながら、協力関係も育てる。",
    "reverse": false
  },
  {
    "id": "Q161",
    "axis": "tradition",
    "mode": "core",
    "text": "今ある仕組みが、どのような経験や思いから生まれたかを知ろうとする。",
    "reverse": false
  },
  {
    "id": "Q162",
    "axis": "tradition",
    "mode": "core",
    "text": "先人から受け継いだ良い習慣を、次の世代へ伝えたい。",
    "reverse": false
  },
  {
    "id": "Q163",
    "axis": "tradition",
    "mode": "core",
    "text": "古いというだけで、従来の考え方には価値がないと思う。",
    "reverse": true
  },
  {
    "id": "Q164",
    "axis": "tradition",
    "mode": "core",
    "text": "組織の歴史や理念を、日々の判断に生かしたい。",
    "reverse": false
  },
  {
    "id": "Q165",
    "axis": "tradition",
    "mode": "core",
    "text": "長く続いてきたものには、続いた理由があると考える。",
    "reverse": false
  },
  {
    "id": "Q166",
    "axis": "tradition",
    "mode": "core",
    "text": "新しい方法であれば、過去の経験を確認する必要はないと思う。",
    "reverse": true
  },
  {
    "id": "Q167",
    "axis": "tradition",
    "mode": "core",
    "text": "伝統をそのまま守るのではなく、核を残して発展させたい。",
    "reverse": false
  },
  {
    "id": "Q168",
    "axis": "tradition",
    "mode": "core",
    "text": "自分たちが預かったものを、より良い形で未来へ渡したい。",
    "reverse": false
  },
  {
    "id": "Q169",
    "axis": "tradition",
    "mode": "core",
    "text": "過去の失敗や教訓を学ぶことは、変化の妨げになると思う。",
    "reverse": true
  },
  {
    "id": "Q170",
    "axis": "tradition",
    "mode": "core",
    "text": "儀礼や習慣の背景にある意味を考える。",
    "reverse": false
  },
  {
    "id": "Q171",
    "axis": "tradition",
    "mode": "balance",
    "text": "伝統を尊重しながら、時代に合わない部分は見直せる。",
    "reverse": false
  },
  {
    "id": "Q172",
    "axis": "tradition",
    "mode": "balance",
    "text": "「昔からそうだから」だけでは、判断理由として十分ではないと思う。",
    "reverse": false
  },
  {
    "id": "Q173",
    "axis": "tradition",
    "mode": "balance",
    "text": "先輩や創業者の考えに反対することは、恩を忘れる行為だと思う。",
    "reverse": true
  },
  {
    "id": "Q174",
    "axis": "tradition",
    "mode": "balance",
    "text": "伝統の核と、変更可能な運用を分けて考える。",
    "reverse": false
  },
  {
    "id": "Q175",
    "axis": "tradition",
    "mode": "balance",
    "text": "長く続いた慣習なら、誰かを傷つけても守るべきだと思う。",
    "reverse": true
  },
  {
    "id": "Q176",
    "axis": "tradition",
    "mode": "balance",
    "text": "外部の新しい知見を取り入れ、伝統をより良く更新する。",
    "reverse": false
  },
  {
    "id": "Q177",
    "axis": "tradition",
    "mode": "balance",
    "text": "歴史を美化せず、失敗や負の側面も学ぶ。",
    "reverse": false
  },
  {
    "id": "Q178",
    "axis": "tradition",
    "mode": "balance",
    "text": "年長者や権威の意見は、内容を検討せず従うべきだと思う。",
    "reverse": true
  },
  {
    "id": "Q179",
    "axis": "tradition",
    "mode": "balance",
    "text": "次世代が納得できる言葉で、伝統の意味を説明する。",
    "reverse": false
  },
  {
    "id": "Q180",
    "axis": "tradition",
    "mode": "balance",
    "text": "守るべき価値のために、形式を変えることがある。",
    "reverse": false
  },
  {
    "id": "Q181",
    "axis": "natureIntuition",
    "mode": "core",
    "text": "判断するとき、数字だけでなく現場の空気や人の表情も見る。",
    "reverse": false
  },
  {
    "id": "Q182",
    "axis": "natureIntuition",
    "mode": "core",
    "text": "自然や地域との共生を、事業や生活の判断に含めたい。",
    "reverse": false
  },
  {
    "id": "Q183",
    "axis": "natureIntuition",
    "mode": "core",
    "text": "数値で証明できない経験知には、ほとんど価値がないと思う。",
    "reverse": true
  },
  {
    "id": "Q184",
    "axis": "natureIntuition",
    "mode": "core",
    "text": "長期的な環境への影響を考えて選択する。",
    "reverse": false
  },
  {
    "id": "Q185",
    "axis": "natureIntuition",
    "mode": "core",
    "text": "先人や熟練者の直感には、言語化されていない知恵があると思う。",
    "reverse": false
  },
  {
    "id": "Q186",
    "axis": "natureIntuition",
    "mode": "core",
    "text": "制度に書かれていれば、現場の事情を考える必要はないと思う。",
    "reverse": true
  },
  {
    "id": "Q187",
    "axis": "natureIntuition",
    "mode": "core",
    "text": "人も組織も、自然の一部として支え合っていると感じる。",
    "reverse": false
  },
  {
    "id": "Q188",
    "axis": "natureIntuition",
    "mode": "core",
    "text": "違和感を覚えたとき、その理由を丁寧に確かめる。",
    "reverse": false
  },
  {
    "id": "Q189",
    "axis": "natureIntuition",
    "mode": "core",
    "text": "効率が上がるなら、自然や地域への負担は二の次でよいと思う。",
    "reverse": true
  },
  {
    "id": "Q190",
    "axis": "natureIntuition",
    "mode": "core",
    "text": "身体感覚や現場経験を、判断の重要な材料にする。",
    "reverse": false
  },
  {
    "id": "Q191",
    "axis": "natureIntuition",
    "mode": "balance",
    "text": "直感で気づいたことを、事実やデータで確かめる。",
    "reverse": false
  },
  {
    "id": "Q192",
    "axis": "natureIntuition",
    "mode": "balance",
    "text": "人情や事情を考慮しつつ、公平なルールも守る。",
    "reverse": false
  },
  {
    "id": "Q193",
    "axis": "natureIntuition",
    "mode": "balance",
    "text": "経験豊富な人の勘なら、検証せず正しいと考える。",
    "reverse": true
  },
  {
    "id": "Q194",
    "axis": "natureIntuition",
    "mode": "balance",
    "text": "自然との調和と、科学技術による改善を両立させたい。",
    "reverse": false
  },
  {
    "id": "Q195",
    "axis": "natureIntuition",
    "mode": "balance",
    "text": "相手の事情があれば、同じルールを恣意的に変えてよいと思う。",
    "reverse": true
  },
  {
    "id": "Q196",
    "axis": "natureIntuition",
    "mode": "balance",
    "text": "制度が現場に合わないとき、例外の記録と改善提案を行う。",
    "reverse": false
  },
  {
    "id": "Q197",
    "axis": "natureIntuition",
    "mode": "balance",
    "text": "論理だけでは捉えにくい感情も、意思決定の情報として扱う。",
    "reverse": false
  },
  {
    "id": "Q198",
    "axis": "natureIntuition",
    "mode": "balance",
    "text": "「何となくそう思う」だけで、重要な判断を決めることが多い。",
    "reverse": true
  },
  {
    "id": "Q199",
    "axis": "natureIntuition",
    "mode": "balance",
    "text": "伝統的な知恵と科学的な知見を比較し、より良い方法を選ぶ。",
    "reverse": false
  },
  {
    "id": "Q200",
    "axis": "natureIntuition",
    "mode": "balance",
    "text": "一律の効率より、人・地域・自然への長期的影響を含めて考える。",
    "reverse": false
  }
];
