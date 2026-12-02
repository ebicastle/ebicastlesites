// 日本語と英語は [日本語, English] の順。出典は sources のキーで指定する。
const archive = {
  sections: {
    history:["歴史年表","Timeline","西暦と和暦で江美城の歩みをたどります。","Explore key events in Gregorian and Japanese era dates."],
    lords:["歴代城主・系図","Lords & genealogy","蜂塚氏四代の継承を、人物ごとに確認できます。","Select a figure to explore the four generations of Hachitsuka succession."],
    excavation:["発掘調査","Excavations","遺構と出土品から、城の変遷を読み解きます。","Explore what the remains and finds reveal about the site's development."],
    tiles:["金箔瓦","Gold-leaf tiles","出土品から確認された事実と、その年代・意味をめぐる説。","Compare recorded findings with interpretations of their date and significance."],
    exhibit:["展示解説","Exhibition guide","常設展示向けQ&Aと、出典をたどれる研究詳細を切り替えられます。","Switch between a permanent-exhibition Q&A and detailed research notes."],
    visit:["来館案内","Visit","江美城跡と、金箔瓦を展示する資料館へ。","Visit the castle site and the museum displaying the gold-leaf tiles."],
    sources:["出典・参考文献","Sources","本文の番号から、出典の書誌情報や閲覧先を確認できます。","Numbered references lead to source records and access links."]
  },
  sources: {
    town:["江府町「江美城跡」","Kofu Town, Ebi Castle Site","https://www.town-kofu.jp/2/1/11/5/1/ebicastle/"],
    pref:["鳥取県埋蔵文化財センター「江美城跡」","Tottori Archaeological Center, Ebi Castle Site","https://db.pref.tottori.jp/ruins.nsf/map-859/index.html"],
    tiles:["江府町「金箔瓦出土の意義について」","Kofu Town, Significance of the Gold-leaf Tile Finds","https://www.town-kofu.jp/2/1/11/5/1/v941/"],
    report:["江府町教育委員会『江美城跡』第10集（2024年）。CiNii Booksの書誌・所蔵館","Kofu Town Board of Education, Ebi Castle Site, vol. 10 (2024). CiNii Books catalogue and holdings","https://ci.nii.ac.jp/ncid/BD07295575"],
    brief:["江府町教育委員会『江美城址調査概報』（1982年）。全国文化財総覧の書誌","Kofu Town Board of Education, Preliminary Report on Ebi Castle (1982). National catalogue record","https://sitereports.nabunken.go.jp/75660"],
    genealogy:["城郭放浪記「伯耆 江美城」","Jōkaku Hōrōki, Ebi Castle in Hōki","https://www.hb.pei.jp/shiro/houki/ebi-jyo/"],
    museum:["江府町「江府町歴史民俗資料館」","Kofu Town Museum of History and Folklore","https://www.town-kofu.jp/2/1/11/5/1/kofumuseum/"],
    hours:["江府町歴史民俗資料館 開館日のお知らせ","Museum opening-day notices from Kofu Town","https://www.town-kofu.jp/2/1/11/5/m753/z160/"],
    townbook:["『江府町史』国立国会図書館サーチ","History of Kofu Town, National Diet Library catalogue","https://ndlsearch.ndl.go.jp/books/R100000002-I000001224209"]
  },
  entries:{
    origin:{title:["蜂塚氏による築城伝承","The Hachitsuka founding tradition"],text:["蜂塚安房守が文明年間に築城したと伝わります。築城年や、当初の城がどこにあったかには諸説があります。","Tradition credits Hachitsuka Awa no Kami with founding Ebi Castle in the Bunmei era. Its precise founding date and original location remain debated."],status:"tradition",refs:["town","pref"]},
    amago:{title:["尼子氏の伯耆侵攻","Amago expansion into Hōki"],text:["江府町の解説では、尼子氏の伯耆侵攻に伴い、蜂塚氏がその支配下に入ったとされます。","Kofu Town's account places the Hachitsuka clan under Amago control following the Amago advance into Hōki."],refs:["town"]},
    fall:{title:["蜂塚氏の落城伝承","The fall of the Hachitsuka stronghold"],text:["毛利方の杉原盛重に攻められ落城したと伝わります。江府町は1564年と1565年の両説を示し、鳥取県遺跡MAPは1565年を記載しています。","The stronghold is said to have fallen to Sugihara Morishige of the Mōri side. Kofu Town gives both 1564 and 1565, while the prefectural site record lists 1565."],status:"tradition",refs:["town","pref"]},
    kichikawa:{title:["吉川氏期の築城・改修説","Construction or rebuilding under the Kikkawa"],text:["銀杏段丸を戦国期の城とし、現在知られる城跡の築城を1591年頃とみる説があります。江府町は、吉川広家のもとで近世城郭へ改造されたという見方も紹介しています。","One proposal identifies Ichōdanmaru as the earlier stronghold and dates the present castle site to around 1591. Kofu Town also describes the interpretation that Ebi Castle was rebuilt as an early modern castle under Kikkawa Hiroie."],status:"theory",refs:["town","pref"]},
    closure:{title:["一国一城令と城の存続","The one-castle edict and the site's survival"],text:["江府町は1615年の一国一城令まで城が存続した可能性を示しています。廃城の時期は推定です。","Kofu Town suggests that Ebi Castle may have remained in use until the 1615 one-castle-per-province edict. The date of abandonment is uncertain."],status:"theory",refs:["town","pref"]},
    west:{title:["西ノ丸の調査","Investigation of the western enclosure"],text:["西ノ丸の調査については、江府町教育委員会の『江美城址調査概報』が参照できます。","The Kofu Town Board of Education's preliminary report provides a starting point for the investigation of the western enclosure."],refs:["brief"]},
    gold:{title:["本丸で金箔瓦が出土","Gold-leaf tiles found in the main enclosure"],text:["1997年の調査で出土した瓦に金箔が確認されました。江府町は、山陰地方で初めて金箔装飾瓦が出土した城郭として江美城を紹介しています。","Tiles recovered in 1997 were found to retain gold leaf. Kofu Town identifies Ebi Castle as the first castle site in the San'in region to yield gold-decorated tiles."],status:"fact",refs:["town","tiles"]},
    walls:{title:["石垣と石段の検出","Stone walls and steps"],text:["主郭の一部などで石垣・石段が確認されています。鳥取県遺跡MAPでは、主郭の規模を東西約72m、南北約68mとしています。","Excavation revealed stone walls and steps in and around the main enclosure. Tottori's site record gives the enclosure as about 72 m east to west and 68 m north to south."],status:"fact",refs:["pref","report"]},
    report:{title:["発掘調査報告書の刊行","Excavation report published"],text:["江府町教育委員会が公園緑化事業に伴う発掘調査報告書を刊行しました。CiNii Booksの所蔵館一覧から閲覧先を確認できます。","The Kofu Town Board of Education published the excavation report for the castle park landscaping project. CiNii Books lists libraries holding the volume."],refs:["report"]},
    traces:{title:["鯱瓦と鬼瓦に残る痕跡","Traces on shachi and oni tiles"],text:["本丸出土の金箔瓦は鯱瓦と鬼瓦です。鯱瓦では歯に金箔が残り、鼻から口、顎ひげ、胸ひれにかけて漆の痕跡が確認されています。","The finds include shachi (mythical fish ornaments) and oni (decorative end tiles). On the shachi tile, gold leaf survives on the teeth and traces of lacquer extend across parts of the face, whiskers and pectoral fin."],status:"fact",refs:["tiles"]},
    coverage:{title:["金箔が貼られていた範囲","Original extent of the gilding"],text:["漆の痕跡や他城の事例から、歯以外の部分にも金箔が貼られていた可能性があります。","Lacquer traces and comparisons with other castles suggest that the gilding may originally have extended beyond the teeth."],status:"theory",refs:["tiles"]},
    dating:{title:["吉川広家の統治期とする見方","Attribution to the Kikkawa Hiroie period"],text:["江府町は、瓦の文様や豊臣政権下での金箔瓦の広がりを根拠に、吉川広家の統治期に導入された可能性を示しています。支城で採用された理由は研究上の論点です。","Kofu Town suggests that the tiles may date to Kikkawa Hiroie's rule, drawing on their motifs and the spread of gilded tiles under the Toyotomi regime. Why this subsidiary castle used them remains a research question."],status:"theory",refs:["tiles","town"]},
    guide:{title:["江府町歴史民俗資料館","Kofu Town Museum of History and Folklore"],text:["八幡丸跡に建つ資料館で金箔瓦を展示しています。開館日は江府町のお知らせで確認できます。","The museum on the former Hachimanmaru enclosure displays the gold-leaf tiles. Check the town's notices for opening days."],refs:["museum","hours"]},
    site:{title:["江美城跡","Ebi Castle Site"],text:["鳥取県日野郡江府町江尾。日野川東岸の台地にあり、本丸跡・八幡丸跡などから城の構成をたどれます。","The site is in Eo, Kofu Town, Hino District, Tottori Prefecture, on a plateau east of the Hino River. Explore the former main and Hachimanmaru enclosures."],refs:["town","pref"]}
  },
  timeline:[
    {date:"1469–1487",era:["文明年間","Bunmei era"],group:"history",id:"origin"},
    {date:"1524",era:["大永4年","Daiei 4"],group:"history",id:"amago"},
    {date:"1564 / 1565",era:["永禄7年 / 8年","Eiroku 7 / 8"],group:"history",id:"fall"},
    {date:"1591",era:["天正19年頃","Around Tenshō 19"],group:"history",id:"kichikawa"},
    {date:"1615",era:["慶長20年","Keichō 20"],group:"history",id:"closure"},
    {date:"1982",era:["昭和57年","Shōwa 57"],group:"excavation",id:"west"},
    {date:"1997",era:["平成9年","Heisei 9"],group:"excavation",id:"gold"},
    {date:"2024",era:["令和6年","Reiwa 6"],group:"excavation",id:"report"}
  ],
  lords:[
    {title:["蜂塚安房守","Hachitsuka Awa no Kami"],text:["初代と伝わり、文明年間の築城伝承に登場します。","Regarded as the first lord and associated with the Bunmei-era founding tradition."],refs:["town","genealogy"]},
    {title:["蜂塚三河守","Hachitsuka Mikawa no Kami"],text:["二代城主と伝わります。在城期間は不詳です。","Traditionally named as the second lord. His tenure is unknown."],refs:["genealogy"]},
    {title:["蜂塚丹波守","Hachitsuka Tanba no Kami"],text:["三代城主と伝わります。在城期間は不詳です。","Traditionally named as the third lord. His tenure is unknown."],refs:["genealogy"]},
    {title:["蜂塚右衛門尉","Hachitsuka Uemon no Jō"],text:["四代。毛利方の攻撃による落城伝承に登場します。","The fourth lord, associated with the account of the fall to Mōri forces."],refs:["town","genealogy"]}
  ],
  later:{title:["蜂塚氏以後の支配・城番","Control and castellans after the Hachitsuka"],text:["江府町は毛利氏の支配と吉川広家の時期の改造説を紹介しています。関ヶ原の戦い後には、矢野正倫が城番に置かれたとする資料もあります。","Kofu Town describes Mōri control and a proposed rebuilding under Kikkawa Hiroie. A secondary account names Yano Masamichi as castellan after the Battle of Sekigahara."],refs:["town","genealogy"]},
  questions:[
    {q:["江美城ってどんな城？","What was Ebi Castle?"],a:["日野川を見下ろす台地に築かれた城です。地元の有力者、蜂塚氏が四代にわたり居城としたと伝わります。","Ebi Castle stood on a plateau overlooking the Hino River. Local tradition identifies it as the seat of four generations of the Hachitsuka clan."],details:["site","origin","fall"]},
    {q:["発掘調査で何が見つかったの？","What did excavations uncover?"],a:["石垣や石段、本丸では金箔の付いた瓦が見つかりました。","Excavations uncovered stone walls and steps, along with tiles bearing gold leaf in the main enclosure."],details:["walls","gold","report"]},
    {q:["江美城の金箔瓦は、なぜ珍しいの？","Why are the gold-leaf tiles unusual?"],a:["江府町によると、山陰地方の城跡で金箔瓦が見つかった最初の例です。この支城で金箔瓦が使われた理由は、今も研究の対象です。","Kofu Town identifies Ebi Castle as the first castle site in San'in to yield gold-leaf tiles. Why a subsidiary castle used them remains a subject of research."],details:["gold","traces","coverage","dating"]},
    {q:["金箔瓦はどこで見られる？","Where can I see the tiles?"],a:["八幡丸跡に建つ江府町歴史民俗資料館で見ることができます。","The tiles are on display at the Kofu Town Museum of History and Folklore, on the former Hachimanmaru enclosure."],details:["guide"]}
  ]
};
