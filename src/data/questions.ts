import type { Question } from "@/lib/types";

// 医書.jp All Access URL形式: https://store.isho.jp/search/detail/productId/[ID]
// チャプターへのディープリンクは非対応のため、書籍ページへのリンク＋chapter名テキストで案内

export const questions: Question[] = [
  // ──────────────── HOSPITALIST ────────────────
  {
    id: "h001",
    category: "hospitalist",
    type: "single",
    difficulty: "medium",
    text: "65歳男性。発熱・咳嗽・膿性痰で救急受診。SpO₂ 93%（室内気）、右下肺野に浸潤影。PSI class IV と判定された。市中肺炎（CAP）として最も適切な初期抗菌薬治療はどれか。",
    options: [
      { id: "a", text: "アモキシシリン経口" },
      { id: "b", text: "スルタミシリン経口" },
      { id: "c", text: "セフトリアキソン＋アジスロマイシン 静注" },
      { id: "d", text: "メロペネム単独 静注" },
    ],
    correctIds: ["c"],
    explanation:
      "PSI class IV（高リスク）の CAP に対しては、βラクタム系＋マクロライド系または呼吸器系フルオロキノロン単剤が推奨される（ATS/IDSA ガイドライン、日本呼吸器学会 CAP ガイドライン）。セフトリアキソン＋アジスロマイシンは非定型菌をカバーできる標準的レジメンである。メロペネムは耐性菌リスクや HAP/VAP 向けであり、CAP 初期治療での over-treatment となる。",
    keyPoints: [
      "PSI class III–V は入院適応。Class IV–V は ICU 入室も考慮",
      "非定型菌（Mycoplasma, Legionella, Chlamydophila）カバーが必須",
      "レジオネラ尿中抗原・肺炎球菌尿中抗原を採取してから投与",
    ],
    references: [
      {
        title: "成人肺炎診療ガイドライン2024",
        author: "日本呼吸器学会",
        url: "https://store.isho.jp/search/detail/productId/2506879500",
        chapter: "市中肺炎の抗菌薬選択・PSI スコア",
      },
      {
        title: "レジデントのための感染症診療マニュアル 第4版",
        author: "青木眞",
        url: "https://store.isho.jp/search/detail/productId/2005445540",
        chapter: "肺炎の治療戦略",
      },
    ],
    distribution: { a: 8, b: 5, c: 62, d: 25 },
    addedDate: "2026-08-27",
  },
  {
    id: "h002",
    category: "hospitalist",
    type: "multiple",
    difficulty: "medium",
    text: "急性非代償性心不全（ADHF）で入院した患者への初期管理として、現在のガイドラインで推奨されている対応を【すべて】選べ。",
    options: [
      { id: "a", text: "フロセミド静注による利尿" },
      { id: "b", text: "ルーチンの酸素投与（SpO₂ 正常でも）" },
      { id: "c", text: "入院後早期の経口 ACE 阻害薬の継続または開始" },
      { id: "d", text: "体重・尿量の毎日モニタリング" },
      { id: "e", text: "ルーチンの Swan-Ganz カテーテル挿入" },
    ],
    correctIds: ["a", "c", "d"],
    explanation:
      "ADHF では①ループ利尿薬静注（うっ血解除）②体重・尿量モニタリング③レニン-アンジオテンシン系薬の継続/早期導入が推奨される。SpO₂正常例へのルーチン酸素投与は有害（AVOID-HF 試験）。Swan-Ganz カテーテルはルーチン挿入では予後改善なし（ESCAPE 試験）。",
    keyPoints: [
      "ADHF の目標: うっ血解除（dry & warm）",
      "低酸素がなければ酸素は投与しない",
      "Swan-Ganz はルーチン不要、難治例・ショックに限定",
    ],
    references: [
      {
        title: "循環器疾患 診療指針 2024-'25",
        author: "日本循環器学会",
        url: "https://store.isho.jp/search/detail/productId/2406711690",
        chapter: "急性心不全の初期管理",
      },
      {
        title: "ハリソン内科学 第5版",
        url: "https://store.isho.jp/search/detail/productId/1804794860",
        chapter: "心不全（Chapter 252相当）",
      },
    ],
    distribution: { a: 85, b: 42, c: 55, d: 78, e: 28 },
    addedDate: "2026-08-27",
  },
  {
    id: "h003",
    category: "hospitalist",
    type: "single",
    difficulty: "easy",
    text: "大腸がん根治手術（待機的）後に低分子ヘパリンで DVT 予防投与を行う場合、開始タイミングとして最も適切なのはどれか。",
    options: [
      { id: "a", text: "術前12時間前から" },
      { id: "b", text: "術後12〜24時間後から" },
      { id: "c", text: "術後48時間後から" },
      { id: "d", text: "術後72時間後から" },
    ],
    correctIds: ["b"],
    explanation:
      "がん手術後の VTE 予防として、低分子ヘパリンは術後12〜24時間後からの開始が推奨される（ACCP ガイドライン グレード1B）。術前開始は出血リスクを高める。術後早期開始（12〜24h）は VTE 予防効果と出血リスクのバランスが最も良い。",
    keyPoints: [
      "大腸がん手術は VTE 高リスク",
      "低分子ヘパリン＋弾性ストッキング/間欠的空気圧迫法の併用が有効",
      "術後4週間の延長予防投与を考慮（がん手術）",
    ],
    references: [
      {
        title: "救急・集中治療 最新ガイドライン 2024-'25",
        url: "https://store.isho.jp/search/detail/productId/2406590530",
        chapter: "静脈血栓塞栓症の予防（周術期 VTE）",
      },
    ],
    distribution: { a: 15, b: 58, c: 18, d: 9 },
    addedDate: "2026-08-27",
  },
  {
    id: "h004",
    category: "hospitalist",
    type: "single",
    difficulty: "medium",
    text: "2型糖尿病患者が外科手術のため入院した。インスリン強化療法中（4回注射法）。周術期血糖管理の目標として最も推奨される範囲はどれか。",
    options: [
      { id: "a", text: "80〜110 mg/dL（厳格管理）" },
      { id: "b", text: "140〜180 mg/dL" },
      { id: "c", text: "180〜250 mg/dL" },
      { id: "d", text: "200 mg/dL 未満であれば許容" },
    ],
    correctIds: ["b"],
    explanation:
      "NICE-SUGAR 試験により、ICU・周術期の厳格血糖管理（80〜110）は低血糖による死亡率増加を招くことが示された。現在の推奨は140〜180 mg/dL。ICU 以外の一般病棟では140〜200 mg/dL も許容されるが、140〜180が最も安全なターゲット。",
    keyPoints: [
      "NICE-SUGAR 試験：厳格管理群で死亡率有意に上昇",
      "低血糖（<70 mg/dL）は積極的に回避",
      "食事摂取量に合わせてインスリン量を調整",
    ],
    references: [
      {
        title: "糖尿病診療ガイドライン2024",
        author: "日本糖尿病学会",
        url: "https://store.isho.jp/search/detail/productId/2406522870",
        chapter: "周術期・入院時血糖管理",
      },
      {
        title: "ICUブック 第5版",
        url: "https://store.isho.jp/search/detail/productId/2607205580",
        chapter: "集中治療における血糖管理",
      },
    ],
    distribution: { a: 22, b: 61, c: 10, d: 7 },
    addedDate: "2026-08-27",
  },
  {
    id: "h005",
    category: "hospitalist",
    type: "multiple",
    difficulty: "hard",
    text: "非弁膜症性心房細動で脳梗塞既往（3ヶ月前）のある75歳男性。CHA₂DS₂-VAScスコアを計算し、抗凝固療法の選択として正しいものを【すべて】選べ。",
    options: [
      { id: "a", text: "CHA₂DS₂-VAScスコアは少なくとも4点以上である" },
      { id: "b", text: "ワルファリンより DOAC が推奨される" },
      { id: "c", text: "脳梗塞後2週間以内の抗凝固開始は絶対禁忌" },
      { id: "d", text: "HAS-BLED スコアで出血リスクも評価すべきである" },
      { id: "e", text: "アスピリン単剤は代替として推奨される" },
    ],
    correctIds: ["a", "b", "d"],
    explanation:
      "CHA₂DS₂-VAScスコア：脳梗塞/TIA=2点、75歳以上=2点 → 最低4点。スコア≥2でDOACによる抗凝固が推奨。DOAC はワルファリンに比べ頭蓋内出血が少なく有効性も同等以上。脳梗塞後の抗凝固開始時期は梗塞巣の大きさに依存（小梗塞は早期可）、絶対禁忌ではない。アスピリン単剤は非弁膜症性 AF への有効性が低く推奨されない。",
    keyPoints: [
      "CHA₂DS₂-VASc：C(心不全)1, H(高血圧)1, A₂(75歳↑)2, D(糖尿病)1, S₂(脳梗塞/TIA)2, V(血管疾患)1, A(65-74)1, Sc(女性)1",
      "非弁膜症性 AF での第1選択は DOAC",
      "脳梗塞後抗凝固開始は「1-3-6-12 rule」を参考に",
    ],
    references: [
      {
        title: "循環器疾患 診療指針 2024-'25",
        author: "日本循環器学会",
        url: "https://store.isho.jp/search/detail/productId/2406711690",
        chapter: "心房細動の抗凝固療法・CHA₂DS₂-VASc",
      },
      {
        title: "脳卒中治療ガイドライン2021〔改訂2023〕",
        author: "日本脳卒中学会",
        url: "https://store.isho.jp/search/detail/productId/2306330220",
        chapter: "心原性脳塞栓症の再発予防",
      },
    ],
    distribution: { a: 72, b: 81, c: 35, d: 68, e: 12 },
    addedDate: "2026-08-27",
  },
  {
    id: "h006",
    category: "hospitalist",
    type: "single",
    difficulty: "medium",
    text: "70歳女性、関節リウマチでメトトレキサート（MTX）内服中。肺炎で入院し、抗菌薬投与を開始した。この患者の退院時薬剤調整で最も重要な確認事項はどれか。",
    options: [
      { id: "a", text: "MTX とアモキシシリンの相互作用確認" },
      { id: "b", text: "MTX とトリメトプリムの相互作用確認" },
      { id: "c", text: "MTX と NSAIDs の相互作用確認" },
      { id: "d", text: "MTX と PPI の相互作用確認" },
    ],
    correctIds: ["b"],
    explanation:
      "トリメトプリム（ST合剤に含まれる）はジヒドロ葉酸還元酵素阻害作用を持ち、MTX の毒性（骨髄抑制、口内炎）を著しく増強する。この組み合わせは原則禁忌。肺炎球菌性肺炎の治療で ST 合剤を使用することは稀だが、ニューモシスチス肺炎（PCP）予防・治療として使用される場合に注意が必要。薬剤師との連携が重要。",
    keyPoints: [
      "MTX と ST 合剤の組み合わせは原則禁忌（葉酸拮抗作用の相加）",
      "MTX 投与中はフォリン酸やフォラシン（葉酸）補充も確認",
      "退院時薬剤調整（Medication Reconciliation）は多職種で実施",
    ],
    references: [
      {
        title: "感染症プラチナマニュアル Ver.9 2025-2026",
        author: "岡秀昭",
        url: "https://store.isho.jp/search/detail/productId/2506780720",
        chapter: "ST合剤（ST複合薬）の注意事項・相互作用",
      },
    ],
    distribution: { a: 18, b: 52, c: 24, d: 6 },
    addedDate: "2026-08-27",
  },

  // ──────────────── INTENSIVIST ────────────────
  {
    id: "i001",
    category: "intensivist",
    type: "single",
    difficulty: "medium",
    text: "30歳男性、ARDS（P/F比 120）で挿管管理中。肺保護換気戦略として最も適切な設定はどれか。",
    options: [
      { id: "a", text: "一回換気量 10 mL/kg（理想体重）、PEEP 5 cmH₂O" },
      { id: "b", text: "一回換気量 6 mL/kg（理想体重）、PEEP を適切に設定し、プラトー圧 ≤30 cmH₂O" },
      { id: "c", text: "一回換気量 8 mL/kg（理想体重）、PEEP 3 cmH₂O" },
      { id: "d", text: "一回換気量 4 mL/kg（理想体重）、PEEP 20 cmH₂O" },
    ],
    correctIds: ["b"],
    explanation:
      "ARDSnet 試験で確立された肺保護換気戦略は：一回換気量 6 mL/kg（理想体重）、プラトー圧 ≤30 cmH₂O、適切な PEEP 設定。この戦略により死亡率が約22%低下した。一回換気量 4 mL/kg は過度で CO₂ 蓄積・pH 低下のリスク。PEEP は酸素化と肺リクルートメントに合わせて滴定する。",
    keyPoints: [
      "ARDS: P/F < 300（Berlin 定義）、軽症<300、中等症<200、重症<100",
      "肺保護換気：TV 6 mL/kg IBW、Pplat ≤30、driving pressure ≤15 が目標",
      "重症（P/F<150）では腹臥位（プロナポジション）16時間/日を推奨",
    ],
    references: [
      {
        title: "ICUブック 第5版",
        url: "https://store.isho.jp/search/detail/productId/2607205580",
        chapter: "ARDS の管理・肺保護換気",
      },
      {
        title: "日本集中治療医学会 専門医テキスト 第4版",
        url: "https://store.isho.jp/search/detail/productId/2506833150",
        chapter: "人工呼吸管理・ARDS",
      },
    ],
    distribution: { a: 12, b: 71, c: 11, d: 6 },
    addedDate: "2026-08-27",
  },
  {
    id: "i002",
    category: "intensivist",
    type: "single",
    difficulty: "medium",
    text: "敗血症性ショックの患者。初期輸液負荷（30 mL/kg 晶質液）後も平均動脈圧（MAP）が 60 mmHg を下回っている。第一選択の昇圧薬はどれか。",
    options: [
      { id: "a", text: "アドレナリン" },
      { id: "b", text: "ノルアドレナリン" },
      { id: "c", text: "ドーパミン" },
      { id: "d", text: "バソプレシン" },
    ],
    correctIds: ["b"],
    explanation:
      "Surviving Sepsis Campaign（SSC）ガイドラインでは、敗血症性ショックの第一選択昇圧薬はノルアドレナリン（Grade 1B）。ドーパミンは心房細動リスクが高く、死亡率もノルアドレナリンより高い傾向（De Backer試験）。バソプレシンはノルアドレナリン節約剤として追加使用（0.03 U/min）。アドレナリンは心拍数増加・乳酸上昇のリスクがある。",
    keyPoints: [
      "MAP 目標：65 mmHg（慢性高血圧患者は 80 mmHg まで許容）",
      "バソプレシン：ノルアドレナリン 0.25〜0.5 μg/kg/min で追加",
      "輸液反応性評価：受動的下肢挙上テスト（PLR）が簡便",
    ],
    references: [
      {
        title: "救急・集中治療 最新ガイドライン 2024-'25",
        url: "https://store.isho.jp/search/detail/productId/2406590530",
        chapter: "敗血症性ショックの初期治療・昇圧薬選択",
      },
      {
        title: "日本集中治療医学会 専門医テキスト 第4版",
        url: "https://store.isho.jp/search/detail/productId/2506833150",
        chapter: "敗血症・敗血症性ショック管理",
      },
    ],
    distribution: { a: 8, b: 76, c: 13, d: 3 },
    addedDate: "2026-08-27",
  },
  {
    id: "i003",
    category: "intensivist",
    type: "multiple",
    difficulty: "hard",
    text: "ICU における ABCDEF バンドルの構成要素を【すべて】選べ。",
    options: [
      { id: "a", text: "A: 疼痛・鎮静のアセスメントと管理" },
      { id: "b", text: "B: 毎日の自発呼吸試験（SBT）" },
      { id: "c", text: "C: 鎮静薬の適切な選択（Careful use of analgesia/sedation）" },
      { id: "d", text: "D: せん妄のモニタリングと管理" },
      { id: "e", text: "E: 早期離床・リハビリテーション" },
      { id: "f", text: "F: 家族の関与（Family engagement）" },
    ],
    correctIds: ["a", "b", "c", "d", "e", "f"],
    explanation:
      "ABCDEF バンドル（ICU Liberation Bundle）：A=Assess, prevent, and manage Pain, B=Both Spontaneous Awakening Trials (SAT) and SBT, C=Choice of analgesia/sedation, D=Delirium: assess, prevent, manage, E=Early mobility, F=Family engagement. すべての要素が正解。このバンドルの実施により ICU 在室期間・死亡率・PICS（ICU後症候群）が改善する。",
    keyPoints: [
      "SAT（覚醒試験）と SBT（自発呼吸試験）を毎日組み合わせる",
      "せん妄評価には CAM-ICU または ICDSC を使用",
      "鎮静深度評価には RASS（Richmond Agitation-Sedation Scale）",
    ],
    references: [
      {
        title: "日本集中治療医学会 専門医テキスト 第4版",
        url: "https://store.isho.jp/search/detail/productId/2506833150",
        chapter: "PADIS ガイドライン・ABCDEF バンドル",
      },
      {
        title: "ICUブック 第5版",
        url: "https://store.isho.jp/search/detail/productId/2607205580",
        chapter: "鎮痛・鎮静・せん妄管理",
      },
    ],
    distribution: { a: 91, b: 88, c: 74, d: 89, e: 82, f: 61 },
    addedDate: "2026-08-27",
  },
  {
    id: "i004",
    category: "intensivist",
    type: "multiple",
    difficulty: "hard",
    text: "持続的腎代替療法（CRRT）の絶対的または相対的適応として正しいものを【すべて】選べ。",
    options: [
      { id: "a", text: "生命に危険な高カリウム血症（K > 6.5 mEq/L）" },
      { id: "b", text: "利尿薬抵抗性のうっ血性心不全による肺水腫" },
      { id: "c", text: "BUN 100 mg/dL、無症状" },
      { id: "d", text: "重篤な代謝性アシドーシス（pH < 7.15）で保存療法無効" },
      { id: "e", text: "尿毒症性心膜炎" },
    ],
    correctIds: ["a", "b", "d", "e"],
    explanation:
      "腎代替療法の適応（AEIOU）：A=Acidosis（代謝性アシドーシスpH<7.15）、E=Electrolytes（高K血症K>6.5）、I=Intoxication（毒物除去）、O=Overload（輸液過剰/肺水腫）、U=Uremia（尿毒症性心膜炎・脳症・出血）。BUN 単独の数値は適応の絶対基準にならない（症状・トレンドが重要）。",
    keyPoints: [
      "AEIOU で適応を覚える",
      "ICU での CRRT 開始タイミングは早すぎても遅すぎても予後不良",
      "CRRT vs 間欠的血液透析：血行動態が不安定な場合は CRRT を選択",
    ],
    references: [
      {
        title: "日本集中治療医学会 専門医テキスト 第4版",
        url: "https://store.isho.jp/search/detail/productId/2506833150",
        chapter: "急性腎障害と腎代替療法",
      },
    ],
    distribution: { a: 88, b: 72, c: 41, d: 79, e: 83 },
    addedDate: "2026-08-27",
  },
  {
    id: "i005",
    category: "intensivist",
    type: "single",
    difficulty: "medium",
    text: "重症 ARDS（P/F 比 <150）の患者で、腹臥位（プロナポジション）療法の適切な実施方法はどれか。",
    options: [
      { id: "a", text: "4〜8時間/日、3日間継続" },
      { id: "b", text: "16時間以上/日を継続（酸素化改善まで）" },
      { id: "c", text: "30分ごとに体位変換を繰り返す" },
      { id: "d", text: "MAP > 60 mmHg が保てる場合のみ適応" },
    ],
    correctIds: ["b"],
    explanation:
      "PROSEVA 試験（Guérin et al., NEJM 2013）により、重症 ARDS（P/F < 150）における腹臥位療法は16時間以上/日の実施で28日死亡率を著明に低下させることが示された（32.8% vs 16.0%）。禁忌：顔面外傷、不安定な脊椎骨折、腹部開放創など。",
    keyPoints: [
      "PROSEVA 試験：腹臥位 16h/日 → 28日死亡率 32.8% → 16.0%",
      "腹臥位の適応：P/F < 150、PEEP ≥5、FiO₂ ≥0.6",
      "チームトレーニングと手順書の整備が安全実施に必須",
    ],
    references: [
      {
        title: "日本集中治療医学会 専門医テキスト 第4版",
        url: "https://store.isho.jp/search/detail/productId/2506833150",
        chapter: "腹臥位療法",
      },
      {
        title: "救急・集中治療 最新ガイドライン 2024-'25",
        url: "https://store.isho.jp/search/detail/productId/2406590530",
        chapter: "ARDS 管理・腹臥位",
      },
    ],
    distribution: { a: 18, b: 65, c: 5, d: 12 },
    addedDate: "2026-08-27",
  },
  {
    id: "i006",
    category: "intensivist",
    type: "single",
    difficulty: "medium",
    text: "ICU で機械換気中の患者の鎮静目標として最も推奨される RASS スコアはどれか（特別な理由がない場合）。",
    options: [
      { id: "a", text: "RASS -4〜-5（深鎮静）" },
      { id: "b", text: "RASS -2〜0（浅鎮静〜覚醒）" },
      { id: "c", text: "RASS 0〜+1（覚醒〜軽度興奮）" },
      { id: "d", text: "RASS -1 に固定する" },
    ],
    correctIds: ["b"],
    explanation:
      "PAD/PADIS ガイドライン（2013/2018）では、深鎮静を避け「浅鎮静（light sedation）」が推奨される（RASS -2〜0）。深鎮静は ICU 在室期間延長・人工呼吸器関連肺炎・PICS のリスクを高める。ABCDEF バンドルの一環として、毎日の覚醒試験（SAT）が重要。",
    keyPoints: [
      "RASS：-5（覚醒不能）→ 0（覚醒・穏やか）→ +4（激しい興奮）",
      "鎮痛優先（Analgesia-first）アプローチを採用",
      "ベンゾジアゼピン系よりプロポフォール・デクスメデトミジンを優先",
    ],
    references: [
      {
        title: "日本集中治療医学会 専門医テキスト 第4版",
        url: "https://store.isho.jp/search/detail/productId/2506833150",
        chapter: "鎮痛・鎮静・せん妄管理（PADIS）",
      },
    ],
    distribution: { a: 9, b: 73, c: 14, d: 4 },
    addedDate: "2026-08-27",
  },

  // ──────────────── INFECTIOUS DISEASE ────────────────
  {
    id: "inf001",
    category: "infectious",
    type: "single",
    difficulty: "medium",
    text: "MRSA 菌血症（バクテリエミア）の治療として第一選択薬はどれか。",
    options: [
      { id: "a", text: "リネゾリド" },
      { id: "b", text: "バンコマイシン" },
      { id: "c", text: "ダプトマイシン（肺炎合併なし）" },
      { id: "d", text: "テイコプラニン" },
    ],
    correctIds: ["b"],
    explanation:
      "MRSA 菌血症の標準治療はバンコマイシン（AUC/MIC ≥400 を目標にモニタリング）。ダプトマイシンは肺サーファクタントに不活化されるため肺炎合併時は禁忌だが、菌血症・心内膜炎には有効な代替薬。リネゾリドは菌血症への殺菌作用が弱く第一選択ではない。最低6週間の治療が心内膜炎では必要。",
    keyPoints: [
      "バンコマイシン：AUC/MIC 400〜600 を目標（トラフ値での管理から AUC ベースへ移行）",
      "MRSA 菌血症では経食道心エコー（TEE）で心内膜炎除外が重要",
      "MIC ≥2 のバンコマイシン耐性 MRSA にはダプトマイシンや新規薬剤を考慮",
    ],
    references: [
      {
        title: "日本語版 サンフォード感染症治療ガイド2025（第55版）",
        url: "https://store.isho.jp/search/detail/productId/2506974350",
        chapter: "MRSA・グラム陽性菌感染症",
      },
      {
        title: "感染症プラチナマニュアル Ver.9 2025-2026",
        author: "岡秀昭",
        url: "https://store.isho.jp/search/detail/productId/2506780720",
        chapter: "MRSA 感染症",
      },
    ],
    distribution: { a: 12, b: 58, c: 25, d: 5 },
    addedDate: "2026-08-27",
  },
  {
    id: "inf002",
    category: "infectious",
    type: "single",
    difficulty: "medium",
    text: "好中球減少性発熱（FN）と診断した場合、抗菌薬投与開始のタイミングとして最も適切なのはどれか。",
    options: [
      { id: "a", text: "血液培養結果が出てから（1〜2日後）" },
      { id: "b", text: "感染巣を確定してから" },
      { id: "c", text: "FN 確認後 1 時間以内" },
      { id: "d", text: "CRP が上昇してから" },
    ],
    correctIds: ["c"],
    explanation:
      "FN（好中球数 < 500/μL、または < 1000/μL で48時間以内に500未満に低下予測、かつ体温 ≥38.3℃）は医学的緊急事態。血液培養2セット採取後、1時間以内に広域抗菌薬（セフェピム、タゾバクタム/ピペラシリン、カルバペネムなど）を開始する。初期経験的治療の遅延は死亡率上昇と直結する。",
    keyPoints: [
      "FN：ANC < 500（または< 1000で下降中）、体温 ≥38.3℃（または 38.0℃ 1時間以上）",
      "血液培養2セット採取→1時間以内に抗菌薬開始",
      "高リスク（MASCC スコア < 21）は入院必須",
    ],
    references: [
      {
        title: "感染症レジデントマニュアル 第3版",
        url: "https://store.isho.jp/search/detail/productId/2607139780",
        chapter: "発熱性好中球減少症（FN）",
      },
      {
        title: "感染症プラチナマニュアル Ver.9 2025-2026",
        author: "岡秀昭",
        url: "https://store.isho.jp/search/detail/productId/2506780720",
        chapter: "好中球減少性発熱",
      },
    ],
    distribution: { a: 8, b: 14, c: 71, d: 7 },
    addedDate: "2026-08-27",
  },
  {
    id: "inf003",
    category: "infectious",
    type: "single",
    difficulty: "easy",
    text: "感染性心内膜炎が疑われる患者で、血液培養を採取する際の正しい方法はどれか。",
    options: [
      { id: "a", text: "発熱時のみ、1セット採取" },
      { id: "b", text: "抗菌薬投与後に少なくとも2セット採取" },
      { id: "c", text: "抗菌薬投与前に、異なる部位から少なくとも3セット採取" },
      { id: "d", text: "中心静脈カテーテルから1セット採取" },
    ],
    correctIds: ["c"],
    explanation:
      "感染性心内膜炎疑いの血液培養：①抗菌薬投与前②異なる部位（両腕など）から③少なくとも3セット（理想は3セット）を採取する。菌血症は持続的・間欠的であり発熱に依存しない。中心静脈カテーテルからの採取はカテーテル関連血流感染との鑑別が困難なため、末梢静脈から採取する。",
    keyPoints: [
      "IE の菌血症は持続性 → 発熱タイミングに関わらず採取可",
      "3セット採取で感菌率 > 95%（2セットでも > 90%）",
      "培養陰性 IE：HACEK 群、Coxiella、Bartonella を考慮",
    ],
    references: [
      {
        title: "循環器疾患 診療指針 2024-'25",
        author: "日本循環器学会",
        url: "https://store.isho.jp/search/detail/productId/2406711690",
        chapter: "感染性心内膜炎の診断・血液培養",
      },
    ],
    distribution: { a: 5, b: 22, c: 68, d: 5 },
    addedDate: "2026-08-27",
  },
  {
    id: "inf004",
    category: "infectious",
    type: "multiple",
    difficulty: "hard",
    text: "Modified Duke 基準における感染性心内膜炎の「大基準」を【すべて】選べ。",
    options: [
      { id: "a", text: "典型的微生物（S. viridans など）の血液培養陽性（2セット以上）" },
      { id: "b", text: "心エコーでの疣贅・弁穿孔・膿瘍所見" },
      { id: "c", text: "血管現象（塞栓症、化膿性動脈瘤）" },
      { id: "d", text: "新規の弁逆流" },
      { id: "e", text: "発熱（体温 ≥38℃）" },
    ],
    correctIds: ["a", "b", "d"],
    explanation:
      "Modified Duke 基準の大基準：①典型的微生物（S. viridans, S. gallolyticus, HACEK, S. aureus, Enterococcus）の血液培養陽性（2セット以上または12時間以上間隔で陽性）②心エコー所見（疣贅・弁穿孔・膿瘍・人工弁裂開）③新規の弁逆流（変化または悪化のみ）。血管現象・発熱は小基準。確定診断：大基準2つ、または大基準1＋小基準3つ、または小基準5つ。",
    keyPoints: [
      "大基準×2 → 確定診断",
      "「大」の語呂：血（液培養）・エコー・逆流",
      "FDG-PET/CT が培養陰性・エコー所見不明瞭時に有用（人工弁 IE）",
    ],
    references: [
      {
        title: "循環器疾患 診療指針 2024-'25",
        author: "日本循環器学会",
        url: "https://store.isho.jp/search/detail/productId/2406711690",
        chapter: "Modified Duke 基準・感染性心内膜炎の診断",
      },
    ],
    distribution: { a: 82, b: 79, c: 56, d: 71, e: 31 },
    addedDate: "2026-08-27",
  },
  {
    id: "inf005",
    category: "infectious",
    type: "single",
    difficulty: "hard",
    text: "プロカルシトニン（PCT）の解釈として最も適切なのはどれか。",
    options: [
      { id: "a", text: "PCT > 0.5 ng/mL であればウイルス感染は否定できる" },
      { id: "b", text: "PCT は細菌性感染症では上昇し、ウイルス感染・非感染性炎症では通常低値である" },
      { id: "c", text: "PCT 正常値（< 0.1）は細菌感染症を確実に除外できる" },
      { id: "d", text: "PCT は腎機能に左右されない" },
    ],
    correctIds: ["b"],
    explanation:
      "PCT は細菌感染・敗血症で著明に上昇し、ウイルス感染・非感染性炎症では通常低値を示す。ただし絶対的ではない：外傷・熱傷・術後・非感染性 SIRS でも上昇しうる。PCT < 0.1 は局所感染除外には不十分（感度不十分）。また PCT は腎機能の影響を受けにくい（ただし血液透析患者では解釈に注意）。抗菌薬中止の判断指標として有用（PCT guided therapy）。",
    keyPoints: [
      "PCT > 0.5: 細菌感染/敗血症を示唆",
      "PCT < 0.25: 抗菌薬中止を支持する（PRORATA 試験）",
      "CRP より早期に上昇し、治療反応性の評価に有用",
    ],
    references: [
      {
        title: "感染症プラチナマニュアル Ver.9 2025-2026",
        author: "岡秀昭",
        url: "https://store.isho.jp/search/detail/productId/2506780720",
        chapter: "バイオマーカー（PCT・CRP）の活用",
      },
    ],
    distribution: { a: 19, b: 58, c: 14, d: 9 },
    addedDate: "2026-08-27",
  },
  {
    id: "inf006",
    category: "infectious",
    type: "multiple",
    difficulty: "hard",
    text: "カルバペネム耐性腸内細菌目細菌（CRE）感染症への対応として正しいものを【すべて】選べ。",
    options: [
      { id: "a", text: "コリスチン＋メロペネム併用療法が選択肢の一つ" },
      { id: "b", text: "セフタジジム/アビバクタムは KPC 型 CRE に有効" },
      { id: "c", text: "感染経路は主に飛沫感染のため、サージカルマスクが最重要" },
      { id: "d", text: "患者を個室管理またはコホーティングし、接触予防策を実施" },
      { id: "e", text: "院内アウトブレイク時は感染管理チームへの即時報告が必要" },
    ],
    correctIds: ["a", "b", "d", "e"],
    explanation:
      "CRE は接触感染（手指・環境汚染）で伝播するため、接触予防策（手袋・ガウン）と個室管理が基本（飛沫ではない）。治療：KPC 型 CRE にはセフタジジム/アビバクタム（Avycaz）が有効。コリスチン＋メロペネム高用量も選択肢。アウトブレイク時は感染管理チームと疫学調査が必須。",
    keyPoints: [
      "CRE = カルバペネマーゼ産生（KPC/MBL/OXA型）または透過性低下・排出ポンプ亢進",
      "接触予防策（PPE）＋環境消毒が伝播防止の要",
      "治療薬選択には耐性機序の確認（カルバペネマーゼ型の同定）が重要",
    ],
    references: [
      {
        title: "感染症レジデントマニュアル 第3版",
        url: "https://store.isho.jp/search/detail/productId/2607139780",
        chapter: "多剤耐性グラム陰性菌・CRE",
      },
      {
        title: "日本語版 サンフォード感染症治療ガイド2025（第55版）",
        url: "https://store.isho.jp/search/detail/productId/2506974350",
        chapter: "カルバペネム耐性腸内細菌",
      },
    ],
    distribution: { a: 62, b: 71, c: 34, d: 85, e: 88 },
    addedDate: "2026-08-27",
  },

  // ──────────────── CLINICAL LAB ────────────────
  {
    id: "lab001",
    category: "lab",
    type: "single",
    difficulty: "medium",
    text: "動脈血ガス分析（ABG）の結果：pH 7.28、PaCO₂ 50 mmHg、HCO₃⁻ 23 mEq/L。最も考えられる病態はどれか。",
    options: [
      { id: "a", text: "代謝性アシドーシス（呼吸性代償あり）" },
      { id: "b", text: "呼吸性アシドーシス（急性）" },
      { id: "c", text: "呼吸性アシドーシス（慢性・代謝性代償あり）" },
      { id: "d", text: "混合性アシドーシス" },
    ],
    correctIds: ["b"],
    explanation:
      "pH 7.28（酸性）、PaCO₂ 50（上昇）→ 呼吸性アシドーシス。HCO₃⁻ 23は予測代償値の確認が必要。急性呼吸性アシドーシスでの HCO₃⁻ 代償：ΔHCCo₃⁻ = 0.1 × ΔPaCO₂ = 0.1 × 10 = 1 mEq/L → 期待値 24 + 1 = 25。実測 23 < 25 → 代償はやや不足しているが急性として整合性あり。慢性なら HCO₃⁻ はより高値（3.5 × ΔPaCO₂/10）になる。",
    keyPoints: [
      "ABG 解釈の手順：①pH②原発障害（CO₂ or HCO₃⁻）③代償の適切性④AG 計算",
      "急性 vs 慢性呼吸性アシドーシス：HCO₃⁻ 代償が異なる（急性 1、慢性 3.5 mEq/L per 10mmHg）",
      "代償が期待値外 → 混合性障害を疑う",
    ],
    references: [
      {
        title: "レジデントのための これだけ検査値",
        url: "https://store.isho.jp/search/detail/productId/2105621210",
        chapter: "酸塩基平衡・血液ガス解釈",
      },
    ],
    distribution: { a: 21, b: 54, c: 19, d: 6 },
    addedDate: "2026-08-27",
  },
  {
    id: "lab002",
    category: "lab",
    type: "single",
    difficulty: "medium",
    text: "PT（プロトロンビン時間）は延長しているが、APTT（活性化部分トロンボプラスチン時間）は正常の場合、最も疑うべき病態はどれか。",
    options: [
      { id: "a", text: "血友病 A（第Ⅷ因子欠乏）" },
      { id: "b", text: "ヘパリン投与" },
      { id: "c", text: "第Ⅶ因子欠乏（初期肝障害・ワルファリン早期）" },
      { id: "d", text: "von Willebrand 病" },
    ],
    correctIds: ["c"],
    explanation:
      "PT は外因系（Ⅶ→Ⅹ→Ⅴ→Ⅱ→Ⅰ）を反映。APTT は内因系（Ⅻ→Ⅺ→Ⅸ→Ⅷ→Ⅹ→Ⅴ→Ⅱ→Ⅰ）を反映。第Ⅶ因子は外因系のみ。PT↑・APTT 正常 → 外因系のみの異常 → 第Ⅶ因子欠乏（肝障害早期・ワルファリン初期）が典型。血友病A（Ⅷ欠乏）・ヘパリン・vWD は APTT も延長する。",
    keyPoints: [
      "PT のみ延長：第Ⅶ因子欠乏（肝障害初期、ワルファリン）",
      "APTT のみ延長：内因系因子欠乏（Ⅷ:血友病A、Ⅸ:血友病B）、ヘパリン、LA",
      "両方延長：DIC、重篤な肝障害、Ⅹ・Ⅴ・Ⅱ・Ⅰ欠乏",
    ],
    references: [
      {
        title: "レジデントのための これだけ検査値",
        url: "https://store.isho.jp/search/detail/productId/2105621210",
        chapter: "止血・凝固検査（PT/APTT の読み方）",
      },
    ],
    distribution: { a: 24, b: 18, c: 47, d: 11 },
    addedDate: "2026-08-27",
  },
  {
    id: "lab003",
    category: "lab",
    type: "multiple",
    difficulty: "medium",
    text: "LDH（乳酸脱水素酵素）が著明に上昇する疾患を【すべて】選べ。",
    options: [
      { id: "a", text: "悪性リンパ腫（特に aggressive 型）" },
      { id: "b", text: "溶血性貧血" },
      { id: "c", text: "肺塞栓症（大量）" },
      { id: "d", text: "心筋梗塞" },
      { id: "e", text: "ニューモシスチス肺炎（PCP）" },
    ],
    correctIds: ["a", "b", "c", "d", "e"],
    explanation:
      "LDH は細胞障害・崩壊で広範に上昇するため、多くの疾患で上昇する。特に著明な上昇を示すのは：①悪性リンパ腫（腫瘍量の指標）②溶血性貧血（赤血球内 LDH 放出）③心筋梗塞（ただし CK-MB/トロポニンが特異的）④大量肺塞栓⑤PCP（LDH > 500 は PCP の診断補助）。これらすべてが正解。",
    keyPoints: [
      "LDH は組織障害の非特異的マーカー",
      "PCP：LDH 著明上昇（> 500）、β-D グルカン↑が診断の手掛かり",
      "リンパ腫：LDH は病期・予後因子（IPI スコアの構成要素）",
    ],
    references: [
      {
        title: "今日の臨床検査2025-2026",
        url: "https://store.isho.jp/search/detail/productId/2506815560",
        chapter: "酵素検査（LDH・CK・ALT）",
      },
    ],
    distribution: { a: 82, b: 91, c: 58, d: 76, e: 69 },
    addedDate: "2026-08-27",
  },
  {
    id: "lab004",
    category: "lab",
    type: "single",
    difficulty: "hard",
    text: "敗血症患者の CBC で、「左方移動（left shift）」を示す所見として正しいのはどれか。",
    options: [
      { id: "a", text: "好中球の成熟型（分葉核球）の増加" },
      { id: "b", text: "桿状核球・前骨髄球など未熟好中球の増加" },
      { id: "c", text: "好酸球の増加" },
      { id: "d", text: "単球の増加" },
    ],
    correctIds: ["b"],
    explanation:
      "「左方移動」は骨髄が緊急動員された結果、分化途中の未熟好中球（桿状核球 > 10%、前骨髄球、骨髄球）が末梢血に出現すること。分葉核球（成熟型）の増加は「右方移動」（巨赤芽球性貧血・葉酸/B12欠乏で見られる）。敗血症・重症感染症での左方移動は炎症反応の重症度と相関する。",
    keyPoints: [
      "左方移動 = 未熟好中球の末梢血出現（骨髄緊急動員のサイン）",
      "桿状核球 > 10%（または桿状/分葉 > 0.1）で左方移動と判断",
      "好中球の中毒性顆粒・Döhle 小体・空胞形成も感染の指標",
    ],
    references: [
      {
        title: "レジデントのための これだけ検査値",
        url: "https://store.isho.jp/search/detail/productId/2105621210",
        chapter: "血球形態と CBC の読み方",
      },
    ],
    distribution: { a: 19, b: 68, c: 4, d: 9 },
    addedDate: "2026-08-27",
  },
  {
    id: "lab005",
    category: "lab",
    type: "single",
    difficulty: "medium",
    text: "尿沈渣で「赤血球円柱」が認められた場合、最も強く示唆される病態はどれか。",
    options: [
      { id: "a", text: "急性尿細管壊死（ATN）" },
      { id: "b", text: "腎後性急性腎障害（尿路閉塞）" },
      { id: "c", text: "糸球体腎炎（糸球体障害）" },
      { id: "d", text: "腎前性急性腎障害" },
    ],
    correctIds: ["c"],
    explanation:
      "赤血球円柱（RBC キャスト）は糸球体毛細血管からの出血を示す最も特異的な所見で、糸球体腎炎（IgA 腎症・ループス腎炎・急速進行性糸球体腎炎など）を強く示唆する。ATN では顆粒円柱・上皮細胞円柱。腎前性では円柱なし（硝子円柱のみ）。腎後性では赤血球のみ（円柱なし）。",
    keyPoints: [
      "赤血球円柱 → 糸球体腎炎を緊急に疑う",
      "顆粒円柱 → ATN、白血球円柱 → 腎盂腎炎・間質性腎炎",
      "変形赤血球（echinocyte）も糸球体起源出血の指標",
    ],
    references: [
      {
        title: "今日の臨床検査2025-2026",
        url: "https://store.isho.jp/search/detail/productId/2506815560",
        chapter: "尿検査・尿沈渣の読み方",
      },
    ],
    distribution: { a: 18, b: 9, c: 67, d: 6 },
    addedDate: "2026-08-27",
  },
  {
    id: "lab006",
    category: "lab",
    type: "single",
    difficulty: "medium",
    text: "高感度トロポニン（hs-cTnI）について正しいのはどれか。",
    options: [
      { id: "a", text: "症状発症から2時間以内では偽陰性が多い" },
      { id: "b", text: "hs-cTnI 上昇は急性心筋梗塞（AMI）の診断に特異的である" },
      { id: "c", text: "0h/1h アルゴリズムで AMI を99%感度で除外できる" },
      { id: "d", text: "腎機能障害では偽陰性が多い" },
    ],
    correctIds: ["c"],
    explanation:
      "高感度トロポニン（hs-cTn）は0h/1h（または0h/2h）アルゴリズムにより AMI を99%以上の感度で早期除外できる（ESC 推奨）。ただし特異性は低く、腎機能障害・心筋炎・PE・心不全・敗血症など多数の疾患で上昇する。腎機能障害ではクリアランス低下で偽高値（陽性）が増え、偽陰性ではない。",
    keyPoints: [
      "0h/1h アルゴリズム：来院時と1時間後のデルタ値で AMI を迅速 rule-out/rule-in",
      "hs-cTn 上昇は AMI 特異的ではない（Type 2 MI・非虚血性心筋障害も上昇）",
      "腎機能低下 → hs-cTn 基準値が高くなる（腎機能補正値の活用）",
    ],
    references: [
      {
        title: "循環器疾患 診療指針 2024-'25",
        author: "日本循環器学会",
        url: "https://store.isho.jp/search/detail/productId/2406711690",
        chapter: "高感度トロポニンと ACS 診断",
      },
    ],
    distribution: { a: 23, b: 31, c: 35, d: 11 },
    addedDate: "2026-08-27",
  },

  // ──────────────── HOSPITAL MANAGEMENT ────────────────
  {
    id: "mgmt001",
    category: "management",
    type: "single",
    difficulty: "medium",
    text: "DPC（Diagnosis Procedure Combination）制度において、「包括評価部分」に含まれるものはどれか。",
    options: [
      { id: "a", text: "手術料・麻酔料" },
      { id: "b", text: "入院基本料・投薬料・検査料・画像診断料" },
      { id: "c", text: "高額な先進医療技術料" },
      { id: "d", text: "400点以上の処置料" },
    ],
    correctIds: ["b"],
    explanation:
      "DPC の包括評価部分：入院基本料・検査料・画像診断料・投薬料・注射料・1000点未満の処置料など。出来高評価部分：手術料・麻酔料・高額薬剤料・400点以上の処置料・放射線治療料など。DPC では在院日数短縮・コスト効率化のインセンティブが働く。",
    keyPoints: [
      "DPC = 診断群分類別包括支払い制度（日本版 DRG）",
      "I 期（入院期間Ⅰ）は最も点数が高い → 早期退院のインセンティブ",
      "アウトライヤー（超長期入院）は出来高算定に切り替わる",
    ],
    references: [
      {
        title: "病院経営の教科書 第2版",
        url: "https://store.isho.jp/search/detail/productId/2105600990",
        chapter: "DPC/PDPS の仕組みと活用",
      },
    ],
    distribution: { a: 15, b: 61, c: 9, d: 15 },
    addedDate: "2026-08-27",
  },
  {
    id: "mgmt002",
    category: "management",
    type: "single",
    difficulty: "medium",
    text: "SOFA（Sequential Organ Failure Assessment）スコアの構成臓器として正しいのはどれか。",
    options: [
      { id: "a", text: "肺・肝・腎・心血管・凝固・中枢神経の6臓器" },
      { id: "b", text: "肺・肝・腎・心血管・消化管・中枢神経の6臓器" },
      { id: "c", text: "肺・肝・腎・心血管・消化管・凝固の6臓器" },
      { id: "d", text: "肺・肝・腎・凝固・筋骨格・中枢神経の6臓器" },
    ],
    correctIds: ["a"],
    explanation:
      "SOFA スコアは6臓器を各0〜4点で評価（合計0〜24点）：①呼吸（PaO₂/FiO₂）②凝固（血小板数）③肝（ビリルビン）④心血管（昇圧薬必要量/MAP）⑤中枢神経（GCS）⑥腎（クレアチニン/尿量）。Sepsis-3 では、感染症を疑う患者で SOFA ≥2点の急性増加を敗血症と定義。",
    keyPoints: [
      "Sepsis-3 定義：感染症 + SOFA ≥2点の急増",
      "qSOFA（意識変容・呼吸数≥22・収縮期血圧≤100）はベッドサイドスクリーニング",
      "SOFA スコアは予後予測にも使用（ICU 在室期間・死亡率）",
    ],
    references: [
      {
        title: "日本集中治療医学会 専門医テキスト 第4版",
        url: "https://store.isho.jp/search/detail/productId/2506833150",
        chapter: "敗血症の診断と定義（Sepsis-3）",
      },
      {
        title: "救急・集中治療 最新ガイドライン 2024-'25",
        url: "https://store.isho.jp/search/detail/productId/2406590530",
        chapter: "SOFA スコア・敗血症の定義",
      },
    ],
    distribution: { a: 68, b: 14, c: 11, d: 7 },
    addedDate: "2026-08-27",
  },
  {
    id: "mgmt003",
    category: "management",
    type: "multiple",
    difficulty: "medium",
    text: "病院における抗菌薬適正使用支援（AMS）プログラムの要素として正しいものを【すべて】選べ。",
    options: [
      { id: "a", text: "抗菌薬処方前の感染症科・薬剤師によるレビュー" },
      { id: "b", text: "すべての広域抗菌薬に事前承認（Pre-authorization）制度の導入" },
      { id: "c", text: "De-escalation（狭域化）の積極的推進" },
      { id: "d", text: "抗菌薬使用量・耐性菌データのモニタリングとフィードバック" },
      { id: "e", text: "感染症診断確定前の広域抗菌薬使用禁止" },
    ],
    correctIds: ["a", "b", "c", "d"],
    explanation:
      "AMS の Core Elements（CDC）：①リーダーシップ支援②説明責任③薬局の専門知識④行動変容⑤報告（抗菌薬使用データ）⑥教育。具体的手法：事前承認・プロスペクティブオーディット＋フィードバック（PAF）・De-escalation 推進。感染症が診断確定前であっても、重症・敗血症疑い患者への早期広域抗菌薬投与は推奨されており、選択肢 E は誤り。",
    keyPoints: [
      "AMS の2本柱：Pre-authorization（事前承認）と PAF（後追い監査＋FB）",
      "De-escalation：培養結果確定後に狭域薬への変更",
      "抗菌薬適正使用支援チーム：感染症医・薬剤師・看護師・ICT",
    ],
    references: [
      {
        title: "感染症プラチナマニュアル Ver.9 2025-2026",
        author: "岡秀昭",
        url: "https://store.isho.jp/search/detail/productId/2506780720",
        chapter: "抗菌薬適正使用支援（AMS）",
      },
    ],
    distribution: { a: 76, b: 58, c: 81, d: 72, e: 29 },
    addedDate: "2026-08-27",
  },
  {
    id: "mgmt004",
    category: "management",
    type: "single",
    difficulty: "medium",
    text: "医療安全における「ハインリッヒの法則」が示すピラミッドで、1件の重大事故の背後にある「ヒヤリハット」はいくつとされているか。",
    options: [
      { id: "a", text: "10件" },
      { id: "b", text: "29件" },
      { id: "c", text: "300件" },
      { id: "d", text: "3000件" },
    ],
    correctIds: ["c"],
    explanation:
      "ハインリッヒの法則（1:29:300の法則）：1件の重大事故の背後に29件の軽微な事故、さらにその背後に300件のヒヤリハット（near miss）がある。これは医療安全でも活用され、ヒヤリハット報告の収集・分析が重大医療事故予防につながることを示す。",
    keyPoints: [
      "1:29:300 の法則（1重大:29軽微:300ヒヤリハット）",
      "ヒヤリハット報告文化の醸成が患者安全の基盤",
      "WHO 患者安全カリキュラムでも重要概念",
    ],
    references: [
      {
        title: "病院経営の教科書 第2版",
        url: "https://store.isho.jp/search/detail/productId/2105600990",
        chapter: "医療安全・リスクマネジメント",
      },
    ],
    distribution: { a: 8, b: 22, c: 61, d: 9 },
    addedDate: "2026-08-27",
  },
  {
    id: "mgmt005",
    category: "management",
    type: "multiple",
    difficulty: "hard",
    text: "医療機関の財務指標として、病院経営を評価するための指標を【すべて】選べ。",
    options: [
      { id: "a", text: "医業収益対医業費用比率（損益分岐点分析）" },
      { id: "b", text: "病床利用率" },
      { id: "c", text: "平均在院日数" },
      { id: "d", text: "職員一人当たり医業収益" },
      { id: "e", text: "材料費率（医業収益に対する割合）" },
    ],
    correctIds: ["a", "b", "c", "d", "e"],
    explanation:
      "病院経営分析の主要指標はすべて正解。①損益分岐点分析：収益が費用を上回る点（経営安定性）②病床利用率：入院ベッドの活用効率（目標80%以上が一般的）③平均在院日数：効率性指標（DPC では短縮インセンティブ）④職員一人当たり収益：労働生産性⑤材料費率：コスト管理（薬品・材料費の適正化）。",
    keyPoints: [
      "日本の一般病院の平均在院日数：約14〜16日（欧米は4〜6日）",
      "材料費率の目標：25〜30%（病院種別により異なる）",
      "病院機能評価（JCQHC）や DPC データを用いたベンチマーク分析が重要",
    ],
    references: [
      {
        title: "病院経営の教科書 第2版",
        url: "https://store.isho.jp/search/detail/productId/2105600990",
        chapter: "病院財務分析・経営指標",
      },
    ],
    distribution: { a: 71, b: 88, c: 92, d: 61, e: 74 },
    addedDate: "2026-08-27",
  },
  {
    id: "mgmt006",
    category: "management",
    type: "single",
    difficulty: "medium",
    text: "ICU における主要なアウトカム指標として、「ICU 後症候群（PICS）」に含まれない障害はどれか。",
    options: [
      { id: "a", text: "認知機能障害" },
      { id: "b", text: "精神障害（PTSD・うつ・不安）" },
      { id: "c", text: "身体機能障害（筋力低下・ICU 獲得性筋力障害）" },
      { id: "d", text: "術後認知機能低下（POCD：麻酔による直接影響）" },
    ],
    correctIds: ["d"],
    explanation:
      "PICS（Post-Intensive Care Syndrome）は ICU 退室後に残存する①認知機能障害②精神障害（PTSD/うつ/不安）③身体機能障害（ICU-AW）の三つを指す。POCD（術後認知機能低下）は麻酔・手術に関連した別の概念であり、PICS の定義には含まれない。PICS 予防には ABCDEF バンドルが有効。",
    keyPoints: [
      "PICS：ICU での集中治療後に生じる認知・精神・身体機能の障害",
      "PICS-F：家族の PTSD・うつも問題（Family も対象）",
      "ABCDEF バンドルは PICS 予防にエビデンスあり",
    ],
    references: [
      {
        title: "日本集中治療医学会 専門医テキスト 第4版",
        url: "https://store.isho.jp/search/detail/productId/2506833150",
        chapter: "PICS とリハビリテーション",
      },
    ],
    distribution: { a: 12, b: 8, c: 15, d: 65 },
    addedDate: "2026-08-27",
  },
];
