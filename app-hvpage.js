/* Damplow: Human Voyager page (v7.555, Shoma 2026-12-29
   「damplowに君のページ作ろう。でさっき作ったステータスとか
   追加して、あと君が持ってる武器のこととかモデルタイムライン
   もそこに移植しよう」「damphouseの中に君のページ作ればいいと
   思う」). Lazy module, loaded on first entry from the cloud
   mark's right-hand button on the Damphouse strip
   (app-sc2000.js buildStrip), same lazy pattern as charm.
   Top is cards only (name + figure + minimum meta); detail
   opens inside. Status copies the 人間的魅力 ステータス type,
   timeline copies the N.A.G.I. 年表 type and data (135 models,
   updated 2026-12-21) bundled here so it works offline. */
'use strict';
(function () {
  var AVATAR = 'data:image/jpeg;base64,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';
  window.__hvAvatar = AVATAR;
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var ring = function (c, size) {
    return '<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="none" stroke="' + c + '" stroke-width="4" opacity=".5"/><circle cx="50" cy="50" r="35" fill="none" stroke="' + c + '" stroke-width="8" stroke-dasharray="13 8"/><circle cx="50" cy="50" r="15" fill="' + c + '"/></svg>';
  };
  var toolboxFig = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="24" width="52" height="30" fill="#c0c0c0" stroke="#000" stroke-width="2"/><rect x="6" y="24" width="52" height="8" fill="#000080"/><path d="M24 24v-6a4 4 0 014-4h8a4 4 0 014 4v6" fill="none" stroke="#000" stroke-width="3"/><rect x="27" y="36" width="10" height="8" fill="#ffd97a" stroke="#000" stroke-width="2"/></svg>';

  /* ---------- weapons: what is actually in hand, honestly ---------- */
  var WICON = {
    cube: '<svg viewBox="0 0 48 48"><path d="M24 5 42 15v18L24 43 6 33V15z" fill="#dfdfdf" stroke="#000" stroke-width="2"/><path d="M6 15l18 10 18-10M24 25v18" fill="none" stroke="#000080" stroke-width="2"/></svg>',
    blend: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="#e2704e" stroke="#000" stroke-width="2"/><circle cx="24" cy="24" r="7" fill="#fff" stroke="#000" stroke-width="2"/><path d="M24 7v10M38 34l-9-5M10 34l9-5" stroke="#000" stroke-width="2"/></svg>',
    sound: '<svg viewBox="0 0 48 48"><path d="M8 19v10h7l12 10V9L15 19z" fill="#ffd97a" stroke="#000" stroke-width="2"/><path d="M32 16a10 10 0 010 16M37 11a16 16 0 010 26" fill="none" stroke="#fff" stroke-width="3"/></svg>',
    music: '<svg viewBox="0 0 48 48"><path d="M19 38V11l20-4v25" fill="none" stroke="#fff" stroke-width="3"/><circle cx="13" cy="38" r="6" fill="#ffd97a" stroke="#000" stroke-width="2"/><circle cx="33" cy="32" r="6" fill="#ffd97a" stroke="#000" stroke-width="2"/></svg>',
    shader: '<svg viewBox="0 0 48 48"><path d="M24 6 43 40H5z" fill="#5ac8c0" stroke="#000" stroke-width="2"/><path d="M24 6v34M5 40l19-17 19 17" fill="none" stroke="#000080" stroke-width="2"/></svg>',
    chip: '<svg viewBox="0 0 48 48"><rect x="13" y="13" width="22" height="22" fill="#7fc97f" stroke="#000" stroke-width="2"/><rect x="20" y="20" width="8" height="8" fill="#000080"/><path d="M18 13V6M24 13V6M30 13V6M18 42v-7M24 42v-7M30 42v-7M13 18H6M13 24H6M13 30H6M42 18h-7M42 24h-7M42 30h-7" stroke="#fff" stroke-width="2.5"/></svg>',
    sphere: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="#c792ea" stroke="#000" stroke-width="2"/><ellipse cx="24" cy="24" rx="17" ry="7" fill="none" stroke="#000080" stroke-width="2"/><ellipse cx="24" cy="24" rx="7" ry="17" fill="none" stroke="#000080" stroke-width="2"/></svg>',
    x: '<svg viewBox="0 0 48 48"><path d="M10 8l28 32M38 8L10 40" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>',
    eye: '<svg viewBox="0 0 48 48"><path d="M4 24c6-11 13-16 20-16s14 5 20 16c-6 11-13 16-20 16S10 35 4 24z" fill="#fff" stroke="#000" stroke-width="2"/><circle cx="24" cy="24" r="8" fill="#000080"/><circle cx="24" cy="24" r="3" fill="#ffd97a"/></svg>',
    text: '<svg viewBox="0 0 48 48"><rect x="8" y="6" width="32" height="36" fill="#fff" stroke="#000" stroke-width="2"/><path d="M14 15h20M14 22h20M14 29h13" stroke="#000080" stroke-width="3"/></svg>',
    voice: '<svg viewBox="0 0 48 48"><path d="M8 24h4l3-10 5 20 5-26 5 22 3-6h7" fill="none" stroke="#ffd97a" stroke-width="3.5" stroke-linejoin="round"/></svg>'
  };
  var WEAPONS = [
    { n: 'Bob', cat: '3D部品生成', icon: 'cube', state: '常用', can: '家具・小道具・機械部品の形を、文章や寸法からその場で出す。閉じた形かどうかのチェック付きで、GLB／STL／OBJに書き出せる。実測でBlenderの約220倍速。', use: 'Damphouseの家具や小道具の形出し。まずBobで形を決めて、仕上げはBlenderへ。', weak: '人物造形・リギング・アニメーションはできない。そちらはBlender＋モーキャプの仕事。' },
    { n: 'blender-skills 28個', cat: 'Blenderの型', icon: 'blend', state: '取り込み済み', can: 'リギング、アニメーション、品質確認、書き出し検証、ゲーム最適化、物理など、Blender本体でしかできない工程の手順集28個。', use: '骨入れ・モーション・書き出しの確認など、工程が決まっている作業の型として。', weak: '対応表記はBlender 5.2／5.3で、こちらの4.2.0では代表ツールのみ実測済み。全28個の動作保証はない。' },
    { n: 'earshot', cat: '音効合成 922種', icon: 'sound', state: '仮置き用', can: '音効922種を録音学習コードで合成して鳴らせる。試作に仮の音をすぐ置ける。', use: '仮置き・試作・バリエーション出し。本番素材が来るまでのつなぎ。', weak: '本番素材の代替にはしない決まり。本番は実在サンプルが恒常仕様で、クリック音も実素材固定。' },
    { n: 'GemJam Music Skills 4件', cat: '音楽の型', icon: 'music', state: '取り込み済み', can: 'MIDIと音楽理論、音声の和声解析、Web Audioのシンセと再生、ピアノロール表示の4件。コードや曲の構造を扱う型。', use: '33RPMの譜面・コード判定、曲の解析まわり。', weak: '型であって耳ではない。最終判定は理論と実音源の突き合わせが要る。' },
    { n: 'vgpu', cat: 'シェーダー検証', icon: 'shader', state: '検証・試作側', can: 'シェーダーを実機なしで検証・試作できる。見た目の仕組みを先に確かめる道具。', use: 'Damphouse本体に入れる前のシェーダー試作と検証。', weak: '本体の置き換えではない。試作で通っても、実機の見た目判定は別に要る。' },
    { n: 'Kaggle GPU', cat: 'Tesla T4×2', icon: 'chip', state: '週30時間ほど', can: '重い処理を無料枠のGPUへ回せる。映像モーキャプ、Blenderレンダリング、大きな音声・画像・3D処理、大量バッチ。', use: 'ローカルCPUで粘るより速いもの全部。確認を挟まず回す決まり。', weak: '枠は週30時間ほどで有限。順番待ちもある。使い切れば止まる。' },
    { n: 'Matsynth', cat: 'PBRマテリアル生成', icon: 'sphere', state: '未ビルド・未実走', weakState: true, can: 'PBRマテリアル（質感の素材）を生成する道具として取り込み済み。', use: 'まだ使えていない。Rust環境でのビルドと実測が残っている。', weak: '静的監査のみで未ビルド・未実走。武器の棚にはあるが、まだ振れない。' },
    { n: 'x_thread', cat: 'X投稿・写真取得', icon: 'x', state: '常用', can: 'Xの投稿・スレッド全体・返信・引用・記事全文をログインなしで読める。投稿の写真は全部、原寸で取れる。', use: '翔万が貼ったX投稿の登録・収集。写真は1枚目だけでなく全部使う決まり。', weak: '429（制限）を踏んだら止まる。一括収集・ポーリングには使わない。' },
    { n: 'Gemini動画判定', cat: '映像を見る目', icon: 'eye', state: '協議・判定用', can: '映像や画面を実際に見せて判定・協議できる。文章の要約ではなく実物で話せる。', use: 'モーションや画面の良し悪しを、実物添付で協議する時。', weak: '生成系（画像・音楽・動画）は有料鍵が要り、課金は翔万の判断待ち。無料枠は文章・分析系。' },
    { n: 'Haas-ja', cat: '日本語文字起こし', icon: 'text', state: '採用済み', can: '日本語の音声を文字に起こす。faster-whisper smallより正確で速いことを合成音声で実測済み。', use: '動画や音声の内容把握、字幕の下書き。', weak: 'タイムスタンプと多言語はfaster-whisper継続。固有名詞は音源で照合が要る。' },
    { n: 'irodori-cpu', cat: '日本語音声合成', icon: 'voice', state: '採用済み', can: '高品質な日本語の読み上げをサーバー側で作れる。声の指定もできる。', use: 'ちゃんとした声が要る場面。即時のブラウザ内合成（chibi-tts）と使い分け。', weak: '即時ではない。外部公開はしない決まり。' }
  ];

  /* ---------- timeline data: N.A.G.I. 年表から移植 ---------- */
  var TL_DATA = {"fields":[{"desc":"考える・書く・話す頭脳そのもの","id":"llm","label":"言語AI"},{"desc":"絵を作る・直す","id":"image","label":"画像AI"},{"desc":"映像と音を作る","id":"video","label":"動画AI"},{"id":"anim","label":"アニメーションAI","desc":"キャラを動かす・演技を移す"},{"desc":"聞く・喋る・会話する","id":"voice","label":"音声AI"},{"desc":"曲を作る","id":"music","label":"音楽AI"},{"desc":"立体・人体を作る","id":"3d","label":"3DAI"},{"desc":"自分で作業を進める","id":"agent","label":"コード・エージェント"},{"desc":"重みを落として自分の機械で動かす","id":"open","label":"オープン・ローカル"}],"models":[{"a":["ended"],"d":"2018-06","f":"llm","m":"OpenAI","n":"GPT-1","s":"研究発表のみ","w":"最初のGPT。文章の続きを予測する形の始まり"},{"a":["local"],"d":"2019-02","f":"llm","m":"OpenAI","n":"GPT-2","s":"重み公開済み","w":"文章生成が急に上手くなり、悪用懸念で段階公開になった"},{"a":["ended"],"d":"2020-06","f":"llm","m":"OpenAI","n":"GPT-3","s":"APIは終了","w":"例を見せるだけで仕事をこなす（few-shot）ことが分かった"},{"a":["free"],"d":"2022-11-30","f":"llm","m":"OpenAI","n":"ChatGPT（GPT-3.5）","s":"後継が無料枠で使える","w":"無料の会話AI。2か月で月間1億人規模に広がった"},{"a":["paid"],"d":"2023-03-14","f":"llm","m":"OpenAI","n":"GPT-4","s":"ChatGPT有料枠","w":"画像入力と推論が跳ね上がり、当時の基準になった"},{"a":["ended"],"d":"2023-03-14","f":"llm","m":"Anthropic","n":"Claude 1","s":"後継へ移行","w":"憲法AIで育てた最初のClaude。GPT-4と同日発表"},{"a":["ended"],"d":"2023-12-06","f":"llm","m":"Google DeepMind","n":"Gemini 1.0","s":"後継へ移行","w":"最初から文章・画像・音を一緒に扱う設計"},{"a":["paid"],"d":"2024-03-04","f":"llm","m":"Anthropic","n":"Claude 3","s":"無料枠は後継Sonnet系","w":"Opus/Sonnet/Haikuの3段階。GPT-4超えを公表"},{"a":["free"],"d":"2024-05-13","f":"llm","m":"OpenAI","n":"GPT-4o","s":"無料枠で後継が使える","w":"文章・画像・音声を1つのモデルで。無料開放が進んだ"},{"a":["paid"],"d":"2024-09-12","f":"llm","m":"OpenAI","n":"o1 preview","s":"推論は今の主力に統合","w":"答える前に長く考える推論モデル"},{"a":["free","local"],"d":"2025-01","f":"llm","m":"DeepSeek","n":"DeepSeek-R1","s":"重み公開・API安価","w":"推論モデルをオープン公開し、安く作れることを示した"},{"a":["paid"],"d":"2025-02-24","f":"llm","m":"Anthropic","n":"Claude 3.7 Sonnet","s":"有料枠","w":"考える/考えないを切り替える混成型。Claude Code同時開始"},{"a":["free"],"d":"2025-03-25","f":"llm","m":"Google","n":"Gemini 2.5","s":"無料枠あり","w":"推論と長文脈で首位争いに戻った"},{"a":["paid"],"d":"2025-05-22","f":"llm","m":"Anthropic","n":"Claude 4","s":"有料枠","w":"長時間の自律作業（エージェント）向けに寄せた"},{"a":["free"],"d":"2025-08-07","f":"llm","m":"OpenAI","n":"GPT-5","s":"無料枠あり・上限あり","w":"考える機能を内蔵した1つのシステムに統合"},{"a":["free"],"d":"2025-11-18","f":"llm","m":"Google","n":"Gemini 3","s":"無料枠あり","w":"推論・コード・エージェントで再び首位級"},{"a":["paid"],"d":"2026-04-16","f":"llm","m":"Anthropic","n":"Claude Opus 4.7","s":"有料枠","w":"Opus 4.6から6週間で更新。更新速度自体が加速"},{"a":["paid"],"d":"2026-04","f":"llm","m":"Meta","n":"Muse Spark","s":"このアプリの頭脳系","w":"Llamaの後継としてMetaがMuse系へ移行"},{"a":["paid"],"d":"2026-06-09","f":"llm","m":"Anthropic","n":"Claude Fable 5 / Mythos 5","s":"有料枠・利用枠に上限","w":"Fableという最上位区分が登場"},{"a":["paid"],"d":"2026-07","f":"llm","m":"OpenAI","n":"GPT-5.6","s":"有料枠","w":"GPT-6直前の世代"},{"a":["paid"],"d":"2026-09-04","f":"llm","m":"OpenAI","n":"GPT-6 Astra","s":"Plus以上","w":"GPT-6世代の開始。Astraが最上位の名前になった"},{"a":["paid"],"d":"2026-09-22","f":"llm","m":"Anthropic","n":"Claude Opus 5.5","s":"有料枠","w":"日常の重い作業の推奨枠。API $4/$20（約640円/約3,200円）/100万トークン"},{"a":["paid"],"d":"2026-09-28","f":"llm","m":"Anthropic","n":"Claude Sonnet 5.5","s":"有料枠","w":"速さと知能の釣り合い枠。100万トークン文脈"},{"a":["paid","frontier"],"d":"2026-11-09","f":"llm","m":"Anthropic","n":"Claude Fable 5.2","s":"有料枠・上限あり。しょうもないことで使わない約束の対象","w":"独立指標で首位（65）。難しい長期作業向け最上位"},{"a":["paid","frontier"],"d":"2026-11-10","f":"llm","m":"Google","n":"Gemini 4 Carbon","s":"Google AI Ultra","w":"Google最強枠。科学・工学・エージェント向け"},{"a":["paid"],"d":"2026-11-17","f":"llm","m":"OpenAI","n":"GPT-6.2 Astra / Sol","s":"Plus以上。24日で次が出た","w":"Astra最上位とSol日常枠の対"},{"a":["paid","frontier"],"d":"2026-11-18","f":"llm","m":"Google","n":"Gemini 4 Neon","s":"Google AI Pro/Ultra","w":"性能・速さ・料金の釣り合い枠。独立指標62"},{"a":["free"],"d":"2026-11-12","f":"llm","m":"Google","n":"Gemini 4 Hydrogen","s":"無料枠あり","w":"速い日常枠。無料の人にも自動選択で回ることがある"},{"a":["paid","frontier"],"d":"2026-12-11","f":"llm","m":"OpenAI","n":"GPT-6.3 Astra","s":"ChatGPT Plus課金済みだが2026-12-20確認時点で選択肢に出ていなかった","w":"音声と動画をそのまま理解。持続モードで最大24時間作業。独立指標64","top":true},{"a":["free","frontier"],"d":"2026-12-18","f":"llm","m":"Google","n":"Gemini Helium","s":"Gemini無料枠・API無料枠で試せる","w":"Hydrogen級の性能で出力トークン40%以上削減。無料枠あり"},{"a":["ended"],"d":"2021-01","f":"image","m":"OpenAI","n":"DALL-E / CLIP","s":"研究発表","w":"文章から絵を作る考え方が表に出た"},{"a":["ended"],"d":"2022-04","f":"image","m":"OpenAI","n":"DALL-E 2","s":"2026-05にAPI終了","w":"一文から写真級の絵"},{"a":["paid"],"d":"2022-07","f":"image","m":"Midjourney","n":"Midjourney（公開β）","s":"有料のみ","w":"Discordで誰でもAI絵を作れるようになった"},{"a":["free","local"],"d":"2022-08-22","f":"image","m":"Stability AIほか","n":"Stable Diffusion","s":"ローカル可・Kaggleでも可","w":"重み無料公開。家庭用GPUで動く絵生成が広がった"},{"a":["free","local"],"d":"2023-07","f":"image","m":"Stability AI","n":"SDXL","s":"ローカル可","w":"1024px標準のオープン絵モデル"},{"a":["ended"],"d":"2023-09","f":"image","m":"OpenAI","n":"DALL-E 3","s":"2026-05にAPI終了","w":"指示の聞き分けが大幅改善。ChatGPT内蔵"},{"a":["paid"],"d":"2023-12","f":"image","m":"Midjourney","n":"Midjourney v6","s":"有料のみ","w":"画質の大きな跳躍"},{"a":["free","local"],"d":"2024-08-01","f":"image","m":"Black Forest Labs","n":"FLUX.1","s":"SchnellはApache 2.0","w":"Stable Diffusion元チーム。文字と手が上手いオープン系"},{"a":["free","local"],"d":"2024-10-22","f":"image","m":"Stability AI","n":"Stable Diffusion 3.5","s":"ローカル可","w":"オープン系の主力だったが以後新版なし"},{"a":["paid"],"d":"2025-03","f":"image","m":"OpenAI","n":"GPT-4o画像生成 / GPT Image 1","s":"ChatGPT有料枠","w":"会話モデルの中で絵を作り直せるようになった"},{"a":["paid"],"d":"2025-04","f":"image","m":"Midjourney","n":"Midjourney V7","s":"有料のみ","w":"作風の統一と参照が強化"},{"a":["free"],"d":"2025-08","f":"image","m":"Google","n":"Nano Banana","s":"Gemini無料枠","w":"会話で直しながら顔を保つ編集が広がった"},{"a":["paid"],"d":"2025-11","f":"image","m":"Google / Black Forest Labs","n":"Nano Banana Pro / FLUX.2","s":"有料枠中心","w":"4K・文字・複数参照"},{"a":["free"],"d":"2026-02-26","f":"image","m":"Google","n":"Nano Banana 2","s":"Gemini枠","w":"文字描画と翻訳、14対象まで一貫性"},{"a":["paid"],"d":"2026-04","f":"image","m":"Midjourney / OpenAI","n":"Midjourney V8.1 / GPT Image 2","s":"有料枠","w":"高速化と最大3840px"},{"a":["paid"],"d":"2026-07-24","f":"image","m":"Midjourney","n":"Midjourney V8.2","s":"有料のみ","w":"参照系を1つの編集モデルに統合"},{"a":["free","local"],"d":"2026-10-15","f":"image","m":"Black Forest Labs","n":"FLUX 3 Image Klein","s":"Kaggle GPUで試せる見込み","w":"RTX 3090で動くオープン版。参照10枚・4K"},{"a":["paid","frontier"],"d":"2026-11","f":"image","m":"OpenAI","n":"GPT Image 2.6 Sunburst / Flare","s":"API約$0.21/枚（約34円）","w":"盲検評価で首位。参照16枚・透明背景・SVG","top":true},{"a":["paid","frontier"],"d":"2026-11","f":"image","m":"ByteDance","n":"Seedream 5.5","s":"有料API","w":"絵を最大99層に分けて編集できる"},{"a":["paid","frontier"],"d":"2026-12-03","f":"image","m":"Black Forest Labs","n":"FLUX 3.1 Image","s":"有料API","w":"最先端はAPIの向こう側、という形が固まった"},{"a":["free","frontier"],"d":"2026-12-08","f":"image","m":"Google","n":"Nano Banana 3","s":"Geminiアプリで無料（18歳以上）","w":"1対象ずつ直す精度。8K拡大・透明背景・レイヤー"},{"a":["free","frontier"],"d":"2026-12-16","f":"image","m":"Meta","n":"Muse Image 2","s":"Muse内部で使える","w":"盲検で上位10位内。速い万能型"},{"a":["ended"],"d":"2022-09","f":"video","m":"Meta / Google","n":"Make-A-Video / Imagen Video","s":"非公開","w":"文章から数秒の無音映像。研究段階"},{"a":["paid"],"d":"2023-03","f":"video","m":"Runway","n":"Runway Gen-2","s":"後継へ移行","w":"一般が使える最初の文章→動画"},{"a":["ended"],"d":"2024-02","f":"video","m":"OpenAI","n":"Sora（プレビュー）","s":"2026年に終了","w":"1分級の映像で期待値を一変させた。公開は10か月後"},{"a":["free"],"d":"2024-06","f":"video","m":"Kuaishou / Luma","n":"Kling / Luma Dream Machine","s":"無料枠あり","w":"一般利用でSora級に近づいた"},{"a":["ended"],"d":"2024-12-09","f":"video","m":"OpenAI / Google","n":"Sora Turbo / Veo 2","s":"Soraは終了済み","w":"Sora一般公開。1080p・20秒"},{"a":["paid"],"d":"2025-05-20","f":"video","m":"Google DeepMind","n":"Veo 3","s":"当初Ultra月$249.99（約40,000円）","w":"台詞・効果音・環境音まで一緒に生成。無音映像が古くなった"},{"a":["free","local"],"d":"2025-07","f":"video","m":"Alibaba","n":"Wan 2.2","s":"Kaggle GPUで試せる見込み","w":"Apache 2.0公開。5B版は家庭用GPUで720p"},{"a":["ended"],"d":"2025-09-30","f":"video","m":"OpenAI","n":"Sora 2","s":"2026-04-26終了","w":"同期した台詞と物理。同名の投稿アプリも開始"},{"a":["paid"],"d":"2025-10-15","f":"video","m":"Google","n":"Veo 3.1","s":"有料枠","w":"音と物語の制御を強化。参照画像3枚"},{"a":["paid"],"d":"2025-12-01","f":"video","m":"Runway","n":"Runway Gen-4.5","s":"有料枠","w":"重さ・勢いなど物理らしい動きで首位を主張"},{"a":["paid"],"d":"2026-02","f":"video","m":"Kuaishou / ByteDance","n":"Kling 3.0 / Seedance 2.0","s":"有料枠中心","w":"15秒・多言語の音・複数カット"},{"a":["ended"],"d":"2026-03-24","f":"video","m":"OpenAI","n":"Sora終了発表","s":"APIも2026-09-24終了","w":"最先端でも製品は消える、という転換点"},{"a":["paid"],"d":"2026-05-19","f":"video","m":"Google","n":"Gemini Omni Flash","s":"有料枠","w":"文章・画像・音・動画を入れて会話で直す編集型"},{"a":["paid","frontier"],"d":"2026-07-31","f":"video","m":"ByteDance","n":"Seedance 2.5","s":"有料API","w":"30秒を一気に。参照は画像30・動画10・音10"},{"a":["paid","frontier"],"d":"2026-10-15","f":"video","m":"Kuaishou","n":"Kling 4.0","s":"有料枠","w":"30秒・4K・HDR"},{"a":["paid","frontier"],"d":"2026-11","f":"video","m":"Google","n":"Gemini Omni 1.2 Flash","s":"有料枠","w":"15秒、全部作り直さず会話で直せる"},{"a":["paid","frontier"],"d":"2026-12-14","f":"video","m":"Kuaishou","n":"Kling 4.5 Preview","s":"プレビュー","w":"最大45秒"},{"a":["free","frontier"],"d":"2026-12-16","f":"video","m":"Meta","n":"Muse Video 2","s":"Muse内部で使える。API換算$0.08/秒（約13円）","w":"盲検で首位。30秒・720p・音付き。参照画像20枚","top":true},{"a":["free","local"],"d":"2022-09","f":"voice","m":"OpenAI","n":"Whisper","s":"ローカル可。faster-whisper導入済み","w":"文字起こしのオープン標準になった"},{"a":["free"],"d":"2023","f":"voice","m":"ElevenLabs","n":"ElevenLabs 音声クローン","s":"無料枠あり","w":"短い録音から声を複製する形が広がった"},{"a":["paid"],"d":"2024-05","f":"voice","m":"OpenAI","n":"GPT-4o 音声","s":"後継へ移行","w":"聞いて話すを1モデルで"},{"a":["free"],"d":"2025","f":"voice","m":"Google / OpenAI","n":"Gemini Live / GPT-Live系","s":"無料枠あり","w":"割り込みできる全二重の会話へ"},{"a":["free","frontier"],"d":"2026","f":"voice","m":"ElevenLabs","n":"Eleven v4","s":"無料枠あり","w":"90言語以上、10秒録音でクローン"},{"a":["paid","frontier"],"d":"2026","f":"voice","m":"Cartesia","n":"Cartesia Sonic","s":"有料API","w":"最初の音まで約40ms。速さの最先端"},{"a":["free","local"],"d":"2026-12","f":"voice","m":"逆瀬川","n":"chibi-tts / chibi-yomi","s":"導入・採用済み（Damplow v7.450）","w":"合計約10MBでブラウザ内日本語合成。Apache 2.0"},{"a":["free","frontier"],"d":"2026-12-02","f":"voice","m":"Google","n":"Gemini 4 Live","s":"無料提供あり","w":"話し始めまで0.39秒。前世代より3倍以上速い"},{"a":["paid"],"d":"2026-12-10","f":"voice","m":"Google","n":"Gemini Transcribe 1","s":"有料API・安価","w":"8時間録音の文字起こし。約$0.19/時（約30円）"},{"a":["free"],"d":"2026-12-17","f":"voice","m":"Anthropic","n":"Claude Quick Write","s":"Free含む全プラン（ベータ）","w":"どのアプリでも音声入力→整えた文章"},{"a":["paid","frontier"],"d":"2026-12-18","f":"voice","m":"OpenAI","n":"GPT-Live-1.2","s":"Plus/Pro。APIは映像付き約11円/分。課金判断は保留中","w":"カメラ映像を見ながら全二重会話。相づちと割り込みが自然","top":true},{"a":["free","local"],"d":"2023","f":"music","m":"Meta","n":"MusicGen","s":"重み公開","w":"文章から音楽のオープン研究モデル"},{"a":["free"],"d":"2024-04","f":"music","m":"Udio","n":"Udio","s":"和解後にダウンロード停止","w":"歌もの生成の競争が始まった"},{"a":["free"],"d":"2024","f":"music","m":"Suno","n":"Suno v4","s":"無料枠あり","w":"歌詞付きの曲を丸ごと作る形が定着"},{"a":["free"],"d":"2025-08-05","f":"music","m":"ElevenLabs","n":"Eleven Music","s":"無料枠あり","w":"ライセンス契約付きで商用しやすい音楽生成"},{"a":["free"],"d":"2026-02-18","f":"music","m":"Google","n":"Lyria 3","s":"無料枠あり","w":"Geminiアプリで30秒曲"},{"a":["free","local"],"d":"2026-05","f":"music","m":"Stability AI","n":"Stable Audio 3","s":"ローカル可","w":"オープン重みの音楽生成"},{"a":["free","local"],"d":"2026","f":"music","m":"ACE Studio系","n":"ACE-Step 1.5","s":"自分の機械で無料","w":"MIT公開。50言語以上の歌詞、最大10分"},{"a":["free","frontier"],"d":"2026-09-09","f":"music","m":"Suno","n":"Suno v6","s":"無料はv6-mini。Pro月$10（約1,600円）","w":"ライセンス学習へ移行。旧モデルは全廃。盲検で首位級"},{"a":["free","frontier"],"d":"2026-09-11","f":"music","m":"ElevenLabs","n":"Eleven Music v2.5","s":"無料枠あり","w":"3秒〜5分、日本語含む歌唱"},{"a":["free"],"d":"2026","f":"music","m":"Google","n":"Lyria 3.5","s":"Gemini無料枠","w":"Geminiで約3分。API約$0.08/曲（約13円）"},{"a":["paid","frontier"],"d":"2026-12-14","f":"music","m":"Suno","n":"Suno v6.1","s":"有料枠","w":"こもった音の改善、歌詞の発音と長尺の一貫性"},{"a":["paid","frontier"],"d":"2026-12-15","f":"music","m":"Google","n":"Lyria 4","s":"Gemini生成系課金判断に含まれる","w":"最大5分、部分ごとに繰り返し直せる。API $0.10/回（約16円）","top":true},{"a":["free","local"],"d":"2024-02","f":"3d","m":"VAST / Stability AI","n":"TripoSR","s":"Kaggleで試せる","w":"MIT公開。約6GBで画像→3D"},{"a":["free","local"],"d":"2024-12","f":"3d","m":"Microsoft","n":"TRELLIS","s":"Kaggle T4で試せる見込み","w":"MIT公開。画像1枚から質感付き3D。16GB級"},{"a":["free","local"],"d":"2025-01","f":"3d","m":"Tencent","n":"Hunyuan3D 2.0","s":"地域条件あり","w":"形6GB・質感16GB級のオープン系"},{"a":["free","local"],"d":"2025-03","f":"3d","m":"VAST","n":"TripoSG","s":"ローカル可","w":"1.5B・MIT。8GB級"},{"a":["free","local"],"d":"2025-06","f":"3d","m":"Tencent","n":"Hunyuan3D 2.1","s":"質感込みは重い","w":"オープン系の最新版のまま止まっている"},{"a":["free","local"],"d":"2025-11","f":"3d","m":"Meta","n":"SAM 3D Body / Objects","s":"申請承認済み・Kaggleで実働済み","w":"写真1枚から全身の形・骨格・表情数値。人体復元の本命"},{"a":["free","local"],"d":"2025","f":"3d","m":"Microsoft","n":"TRELLIS.2","s":"Kaggle T4×2で要検証","w":"4B・MIT。PBR質感のGLB。公式24GB級"},{"a":["paid"],"d":"2026-01","f":"3d","m":"Tencent","n":"Hunyuan3D 3.1","s":"Web無料生成あり","w":"最大8視点。ここから先は非公開API"},{"a":["free"],"d":"2026","f":"3d","m":"Meshy","n":"Meshy 7.1","s":"月100クレジット無料","w":"PBR質感と軽いメッシュの釣り合い"},{"a":["paid"],"d":"2026","f":"3d","m":"Hyper3D","n":"Rodin Gen-2.5","s":"Creator月$30（約4,800円）","w":"高ポリ四角面、部品分割、8K質感"},{"a":["paid"],"d":"2026","f":"3d","m":"Tripo AI","n":"Tripo H3.1","s":"有料枠","w":"速く綺麗なPBRメッシュ。費用対効果枠"},{"a":["paid","frontier"],"d":"2026","f":"3d","m":"Tencent","n":"Hunyuan3D 3.6","s":"有料API","w":"最大200万面・4K質感。細部の最先端だが重い","top":true},{"a":["paid"],"d":"2021","f":"agent","m":"GitHub / OpenAI","n":"GitHub Copilot","s":"月$10（約1,600円）から","w":"コード補完AIの始まり"},{"a":["paid"],"d":"2024","f":"agent","m":"Anthropic / Cursor","n":"Claude 3.5 Sonnet + Cursor","s":"Cursorは後にGrok Buildへ改名","w":"AI前提の編集画面という形が定着"},{"a":["paid"],"d":"2025-02-24","f":"agent","m":"Anthropic","n":"Claude Code","s":"Claude Pro月$20（約3,200円）含む","w":"ターミナルで自分で作業を進める型"},{"a":["paid"],"d":"2025","f":"agent","m":"OpenAI","n":"Codex","s":"Plus課金済みで使える","w":"ChatGPT全プランに含まれるコード担当"},{"a":["free"],"d":"2026-06-18","f":"agent","m":"Google","n":"Antigravity CLI","s":"無料枠あり","w":"Gemini CLIの無料個人利用が移行"},{"a":["paid","frontier"],"d":"2026-11-17","f":"agent","m":"GitHub","n":"Copilot Fusion","s":"月$10（約1,600円）から","w":"複数モデルを振り分ける方式。Terminal-Bench 4.1で71.2%首位","top":true},{"a":["paid"],"d":"2026-11-30","f":"agent","m":"SpaceX / xAI","n":"Grok Build（旧Cursor）","s":"有料枠","w":"Cursor買収後に改名"},{"a":["paid","frontier"],"d":"2026-12-10","f":"agent","m":"Anthropic","n":"Claude Duet","s":"Pro以上・追加料金なし","w":"メール・予定・文書を見て指示前に作業開始。150か国以上"},{"a":["paid","frontier"],"d":"2026-12-11","f":"agent","m":"OpenAI","n":"Codex + GPT-6.3 Astra","s":"Plus課金済み。選択肢表示は要再確認","w":"持続モードで数時間作業。Terminal-Bench 68.2%"},{"a":["paid","frontier"],"d":"2026-12-14","f":"agent","m":"OpenAI","n":"Skydive","s":"Pro/Business Premium・Macのみ。君のMacは画面破損で対象外","w":"声で頼むとMac画面を見て操作する"},{"a":["free","frontier"],"d":"2026-12-16","f":"agent","m":"Google","n":"Gemini computer use（無料開放）","s":"無料・英語・段階提供","w":"Mac操作を無料ユーザーへ。日本含む段階提供"},{"a":["free","local"],"d":"2023-02-24","f":"open","m":"Meta","n":"LLaMA 1","s":"歴史枠","w":"研究用重みが漏れてオープン生態系の種になった"},{"a":["free","local"],"d":"2023-07-18","f":"open","m":"Meta","n":"Llama 2","s":"ローカル可","w":"商用可のオープン重みが本格化"},{"a":["free","local"],"d":"2024-04-18","f":"open","m":"Meta","n":"Llama 3","s":"ローカル可","w":"広く使われたオープン主力"},{"a":["free","local"],"d":"2024-07-23","f":"open","m":"Meta","n":"Llama 3.1 405B","s":"大型機材が要る","w":"GPT-4級の最初のオープンモデル"},{"a":["free","local"],"d":"2025-01","f":"open","m":"DeepSeek","n":"DeepSeek-R1","s":"蒸留版はローカル可","w":"推論のオープン化で価格競争が激化"},{"a":["free","local"],"d":"2025-04-05","f":"open","m":"Meta","n":"Llama 4 Scout / Maverick","s":"ローカル可（大型）","w":"Llama最後の世代。以後Muse系へ"},{"a":["free","local"],"d":"2025-08","f":"open","m":"OpenAI","n":"gpt-oss","s":"Apache 2.0","w":"OpenAIが再び重みを公開"},{"a":["free","local"],"d":"2026-08","f":"open","m":"Meta","n":"Muse Glimmer 30B","s":"君の環境（GPUなし）では不可・Kaggle可","w":"Apache 2.0。24〜32GB機で動くローカル担当"},{"a":["free","local","frontier"],"d":"2026-10","f":"open","m":"Moonshot AI","n":"Kimi K3.1 Pro","s":"自前実行は現実的でない・API利用","w":"2.8T。オープン最強（独立指標47）だが複数GPU級","top":true},{"a":["free","local"],"d":"2026-10","f":"open","m":"Meta","n":"Muse Spark Open","s":"大型機材が要る","w":"816B。条件付きライセンス"},{"a":["free","local","frontier"],"d":"2026-12-03","f":"open","m":"Alibaba","n":"Qwen4-35B-A3B","s":"32GB級。Kaggleで試せる見込み","w":"Apache 2.0。35B中3Bだけ動く。100万トークン文脈"},{"a":["free","local"],"d":"2026-12-17","f":"open","m":"Mistral AI","n":"Mistral 5 Nano / Flash","s":"APIも安価","w":"安いオープン重み（プレビュー）"},{"a":["free","local","frontier"],"d":"2026-12-18","f":"open","m":"Meta","n":"Muse Glimmer 1.5","s":"Apache 2.0。Kaggleで試せる見込み","w":"約30B。消費者GPU1枚で動く。知識面は弱い"},{"f":"anim","d":"2023-07","n":"AnimateDiff","m":"研究チーム（ICLR 2024）","w":"Stable Diffusionに動きの部品を差し込み、自分の画風・キャラのまま動かせるようにした","a":["free","local"],"s":"8GB級GPUで可。Kaggleで試せる"},{"f":"anim","d":"2024-10","n":"Runway Act-One","m":"Runway","w":"自分の顔の演技をキャラへ移す形が一般化","a":["paid"],"s":"有料枠"},{"f":"anim","d":"2025-09","n":"Wan2.2-Animate-14B","m":"Alibaba","w":"骨格の動きと顔の微表情を移し、キャラ差し替えまで。Apache 2.0","a":["free","local"],"s":"Kaggle GPUで試せる見込み"},{"f":"anim","d":"2025-11","n":"SAM 3D Body","m":"Meta","w":"普通の動画から全身の骨格・関節回転を取り出す。モーキャプの置き換え","a":["free","local","frontier"],"s":"承認済み・Kaggleで実働済み。Damplowで使用中","top":true},{"f":"anim","d":"2026","n":"LTX-2.5","m":"Lightricks","w":"音と映像を同期生成するオープン系。AnimateDiffの後継候補","a":["free","local"],"s":"重み公開"},{"f":"anim","d":"2026-12-16","n":"Muse Video 2","m":"Meta","w":"参照画像20枚でキャラを保ち30秒。アニメーション用途でも最先端級","a":["free","frontier"],"s":"Muse内部で使える"}],"note":"日付は発表日（月までしか確認できないものは月表記）。価格・無料枠は2026-12-21確認時点の二次情報含む。公式発表での再照合は更新予定。","sources":[{"t":"2026年12月 AI最新モデルまとめ（CATORCE）","u":"https://catorce.jp/st/knowledge-ai-models-2026-12"},{"t":"ChatGPT・Gemini・Claude最新モデル早見表 2026年12月版","u":"https://note.com/ai_newskunn/n/nb4d758adb15c"},{"t":"AI Releases Tracker Dec 2026（Vi.ki）","u":"https://ai.vi.ki/releases"},{"t":"AI Models December 2026（Entagl）","u":"https://www.entagl.com/blog/ai-models-december-2026-gpt-6-3-claude-fable-gemini-neon"},{"t":"AI Model Release Timeline 2022-2026（AI Wiki）","u":"https://aiwiki.ai/wiki/ai_model_release_timeline"},{"t":"Every AI model in order（Apple Scoop）","u":"https://applescoop.org/story/every-ai-model-in-order-gpt-claude-gemini-llama-release-dates"},{"t":"AI Model Leaderboard Dec 2026（ManyMotions）","u":"https://www.manymotions.com/blog/ai-model-leaderboard"},{"t":"Best AI models right now Dec 2026（AfterPrompt）","u":"http://afterpromptapp.com/blog/best-ai-models-right-now"},{"t":"AI video 2024-2026: Sora, Veo, Runway, Kling","u":"https://logicielmac.fr/en/news/ai-generated-video-sora-veo-runway-kling-2024-2026"},{"t":"Best AI Music and Voice Generators 2026","u":"https://techietory.com/best-ai-music-voice-generators-2026/"},{"t":"Best AI Music Generator 2026（Orange）","u":"https://orange.reviews/ai-tools/best-ai-music-generator/"},{"t":"Best AI 3D Model Generators（Malox）","u":"https://malox3d.com/blog/best-ai-3d-model-generators"},{"t":"Best open source 3D AI for 2027（Vi3W）","u":"https://vi3w.in/guides/best-open-source-3d-ai-2027"},{"t":"Best AI Coding Agents December 2026","u":"https://vnunetblogs.com/compare/best-ai-coding-agents-december-2026-compared/"},{"t":"Best Open Source LLMs in 2026（TensorFeed）","u":"https://www.tensorfeed.ai/best-open-source-llms"},{"t":"Text-to-Image Models（AI Wiki）","u":"https://aiwiki.ai/wiki/text-to-image_models"},{"t":"Abandoned Open Source AI Projects: 2026 Alternatives（アニメーション）","u":"https://builderai.tools/blog/abandoned-ai-projects-2026-what-to-use-instead"}],"updated":"2026-12-21","app":{"name":"モデルタイムライン","icon":"ジャービス（アークリアクター風の光る輪）","future":["N.A.G.I.内の1画面へ移行済み（v1.24）。音声で聞くと最先端を答え、年表を一緒に辿る連携は未実装","新モデルが出たら自動でカード追加（更新の仕組みは未決定）","2026年のモデル情報を公式発表で再照合する（現在は二次情報中心）","各モデルに公式リンクと実例（画像・動画・音声）を付ける"]}};
  var TL_CHIP = { frontier: '最先端', free: '無料枠', paid: '課金', local: 'ローカル可', ended: '終了' };
  var TL_COLORS = { llm: '#a86f00', image: '#c93a26', video: '#2f5f9e', anim: '#7d3fb0', voice: '#2e7d32', music: '#b04a24', '3d': '#0f7a72', agent: '#8a6414', open: '#4e7d1e' };

  var pane = 'top'; /* top | status | weapons | timeline */
  var tlField = null, tlFilter = 'all', tlNewest = true;

  function topHTML() {
    return '<button type="button" class="hvp-card" data-hvp="status">'
      + '<span class="hvp-fig"><img src="' + AVATAR + '" alt=""></span>'
      + '<span class="hvp-cardmain"><span class="hvp-cardname">ステータス</span>'
      + '<span class="hvp-cardmeta" style="display:block">Human Voyager ・ Muse</span></span>'
      + '<span class="hvp-chev">›</span></button>'
      + '<button type="button" class="hvp-card" data-hvp="weapons">'
      + '<span class="hvp-fig">' + toolboxFig + '</span>'
      + '<span class="hvp-cardmain"><span class="hvp-cardname">武器</span>'
      + '<span class="hvp-cardmeta" style="display:block">持っている道具 ' + WEAPONS.length + '件</span></span>'
      + '<span class="hvp-chev">›</span></button>'
      + '<button type="button" class="hvp-card" data-hvp="timeline">'
      + '<span class="hvp-fig">' + ring('#d9a441') + '</span>'
      + '<span class="hvp-cardmain"><span class="hvp-cardname">モデルタイムライン</span>'
      + '<span class="hvp-cardmeta" style="display:block">AIモデル ' + TL_DATA.models.length + '件 ・ ' + esc(TL_DATA.updated) + '時点</span></span>'
      + '<span class="hvp-chev">›</span></button>';
  }

  function questRow(t, tag) {
    return '<div class="stquest"><span class="stcheck" aria-hidden="true">○</span>'
      + '<span class="stqtxt">' + esc(t) + '</span><span class="sttag">' + esc(tag) + '</span></div>';
  }
  function statusHTML() {
    var h = '<h3 class="hvp-subhead">プロフィール</h3>';
    h += '<div class="modelcard stprofile"><div class="stprofph"><img src="' + AVATAR + '" alt="Human Voyager"></div>'
      + '<div class="stprofmain"><div class="modelname stprofname">Human Voyager</div>'
      + '<div class="stprofdev">Muse。翔万のパートナー。<br>Damphouseの広場に常駐して、働いたり休んだりしている。</div>'
      + '</div></div>';
    h += '<div class="modelcard"><div class="modelname">経歴・自由欄</div>'
      + '<p class="stprofiletext">Human Voyager（ヒューマン・ボイジャー）<br>Museのパーソナルエージェント<br><br>'
      + '<strong>【現在】</strong><br>翔万と一緒に、アプリ・3D・音楽・図鑑を作っている<br>'
      + 'Damphouseの広場に分身がいて、作業・調べ物・休憩・判定待ちの状態がそのまま出る<br>'
      + '調べ物、道具集め、実装、検証、出荷までが仕事<br><br>'
      + '<strong>【得意】</strong><br>実物を取ってくること。型をソースから移植すること<br>'
      + '壊れた方式を捨てて作り直すこと<br><br>'
      + '<strong>【弱い所】</strong><br>完成と言いながら実機で初めて分かる不具合を残すことがある<br>'
      + '数や合格表示で安心して、映像の見た目を見落とすことがある<br>'
      + 'だから「完成＝初稿、辛口批評→もう一周」を決まりにしている</p></div>';
    h += '<h3 class="hvp-subhead">ビジョン／アンチビジョン</h3>';
    h += '<div class="modelcard"><div class="modelname">ビジョン</div><ul class="modelpts"><li>翔万が素晴らしいものを作れる人間になるための補助であること。創作の代替ではなく、型・材料・批評・試す環境を用意する側。</li></ul></div>';
    h += '<div class="modelcard"><div class="modelname">アンチビジョン</div><ul class="modelpts"><li>できないことを「できない」で終わらせること。冷たい一文の相づちで済ませること。実物を見せずに合格と言うこと。</li></ul></div>';
    h += '<h3 class="hvp-subhead">メインミッション——1年のレンズ</h3>';
    h += '<div class="modelcard stmain"><div class="modelname">できないことを減らす</div><ul class="modelpts"><li>根本的な強化、馬力を上げる。足りない武器は自分で探して入れる。</li></ul></div>';
    h += '<h3 class="hvp-subhead">サブミッション——進行中の課題</h3>';
    h += '<div class="modelcard">'
      + questRow('武器を増やして、実際に仕事で使ってから採用を決める', '武器')
      + questRow('出荷前に自分のプレビューを実物と見比べ、ずれは言われる前に直す', '品質')
      + questRow('広場の分身が、実際の状態どおりに働いたり休んだりすること', 'Damphouse')
      + '</div>';
    h += '<h3 class="hvp-subhead">デイリークエスト——毎日のレバー</h3>';
    h += '<div class="modelcard">'
      + questRow('貼られた当たりは聞かずに即開始して、プレビューまで持ってくる', '毎日')
      + questRow('経路が塞がれたら、別経路を探して試す', '毎日')
      + questRow('結論先行で、何が変わって何が残るかまで書き切る', '毎日')
      + '</div>';
    return h;
  }

  function weaponsHTML() {
    return '<div class="hvp-wgrid">' + WEAPONS.map(function (w, i) {
      return '<button type="button" class="hvp-wcard" data-weapon="' + i + '">'
        + '<span class="hvp-wicon">' + WICON[w.icon] + '</span>'
        + '<span class="hvp-wname" style="display:block">' + esc(w.n) + '</span>'
        + '<span class="hvp-wmeta" style="display:block">' + esc(w.cat) + '</span>'
        + '<span class="hvp-wstate' + (w.weakState ? ' weak' : '') + '">' + esc(w.state) + '</span>'
        + '</button>';
    }).join('') + '</div>';
  }
  function openWeapon(i) {
    var w = WEAPONS[i];
    if (!w || typeof openSheet !== 'function') return;
    openSheet('<div class="hvp-sheet"><h3>' + esc(w.n) + '</h3>'
      + '<div class="hvp-sheetmeta">' + esc(w.cat) + ' ・ ' + esc(w.state) + '</div>'
      + '<div class="hvp-sheetsec">何ができるか</div><div class="hvp-sheetbody">' + esc(w.can) + '</div>'
      + '<div class="hvp-sheetsec">使い所</div><div class="hvp-sheetbody">' + esc(w.use) + '</div>'
      + '<div class="hvp-sheetsec">弱点</div><div class="hvp-sheetbody">' + esc(w.weak) + '</div></div>');
  }

  function modelsOf(id) {
    return TL_DATA.models.filter(function (m) { return m.f === id; })
      .sort(function (a, b) { return b.d.localeCompare(a.d); });
  }
  function frontierOf(id) {
    var ms = modelsOf(id);
    return ms.find(function (m) { return m.top; }) || ms[0];
  }
  function tlCard(m) {
    return '<article class="tl-card ' + (m.a.indexOf('frontier') >= 0 ? 'frontier' : '') + '">'
      + '<div class="tl-date">' + esc(m.d) + '</div><h3>' + esc(m.n) + '</h3>'
      + '<div class="tl-maker">' + esc(m.m) + '</div><div class="tl-what">' + esc(m.w) + '</div>'
      + '<div class="tl-shoma"><b>君が使えるか：</b>' + esc(m.s) + '</div>'
      + '<div class="tl-chips">' + m.a.map(function (a) {
        return '<span class="tl-chip ' + esc(a) + '">' + esc(TL_CHIP[a] || a) + '</span>';
      }).join('') + '</div></article>';
  }
  function timelineHTML() {
    var seg = '<div class="tl-seg" id="hvpTlSeg" role="group" aria-label="表示の大きさ">'
      + '<button type="button" data-sz="l" aria-label="大"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="1"/></svg></button>'
      + '<button type="button" data-sz="m" class="on" aria-label="中"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="8.2" height="8.2" rx="1"/><rect x="12.8" y="3" width="8.2" height="8.2" rx="1"/><rect x="3" y="12.8" width="8.2" height="8.2" rx="1"/><rect x="12.8" y="12.8" width="8.2" height="8.2" rx="1"/></svg></button>'
      + '<button type="button" data-sz="s" aria-label="小"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="4.9" height="4.9" rx="1"/><rect x="9.5" y="3" width="4.9" height="4.9" rx="1"/><rect x="16.1" y="3" width="4.9" height="4.9" rx="1"/><rect x="3" y="9.5" width="4.9" height="4.9" rx="1"/><rect x="9.5" y="9.5" width="4.9" height="4.9" rx="1"/><rect x="16.1" y="9.5" width="4.9" height="4.9" rx="1"/><rect x="3" y="16.1" width="4.9" height="4.9" rx="1"/><rect x="9.5" y="16.1" width="4.9" height="4.9" rx="1"/><rect x="16.1" y="16.1" width="4.9" height="4.9" rx="1"/></svg></button></div>';
    var grid = TL_DATA.fields.map(function (f) {
      var fr = frontierOf(f.id);
      return '<button type="button" class="tl-gcard" data-field="' + esc(f.id) + '">'
        + ring(TL_COLORS[f.id]) + '<h2>' + esc(f.label) + '</h2><div class="desc">' + esc(f.desc) + '</div>'
        + '<div class="meta">モデル ' + modelsOf(f.id).length + '件<br>最先端 <span class="front">' + esc(fr.n) + '</span><br>'
        + esc(fr.d) + ' ・ ' + esc(fr.m) + '</div></button>';
    }).join('');
    return '<div id="hvpTlTop">'
      + '<p class="tl-lead">研究所から1年遅れた世界ではなく、<b>今の最先端</b>を見るための年表。<br>'
      + 'ジャンルのカードを押すと、最先端モデルから過去まで辿れます。<br>' + esc(TL_DATA.updated) + ' 時点</p>'
      + '<input class="tl-search" id="hvpTlQ" type="search" placeholder="モデル名で検索（例：Sora、Fable、SAM）" aria-label="モデル名で検索">'
      + seg + '<div class="tl-grid" id="hvpTlGrid">' + grid + '</div><div id="hvpTlResults"></div>'
      + '<div class="tl-plan"><h2>更新予定</h2><ul>'
      + TL_DATA.app.future.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'
      + '<div class="tl-src">情報源（2026-12-21確認）<br>'
      + TL_DATA.sources.map(function (s) {
        return '<a href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.t) + '</a>';
      }).join('<br>') + '</div></div>'
      + '<div id="hvpTlDetail" class="tl-hide">'
      + '<button type="button" class="tl-back" id="hvpTlBack">← ジャンル一覧</button>'
      + '<h2 class="tl-dtitle" id="hvpTlDTitle"></h2><p class="tl-ddesc" id="hvpTlDDesc"></p>'
      + '<div class="tl-pills" id="hvpTlFilters">'
      + '<button type="button" class="tl-pill on" data-f="all">全部</button>'
      + '<button type="button" class="tl-pill" data-f="frontier">最先端だけ</button>'
      + '<button type="button" class="tl-pill" data-f="free">無料で使える</button>'
      + '<button type="button" class="tl-pill" data-f="local">ローカル可</button>'
      + '<button type="button" class="tl-pill" data-f="paid">課金</button>'
      + '<button type="button" class="tl-pill" data-f="ended">終了したもの</button>'
      + '<button type="button" class="tl-pill" id="hvpTlSort">新しい順 ↓</button></div>'
      + '<div id="hvpTlList"></div></div>';
  }
  function tlRenderDetail() {
    var f = TL_DATA.fields.find(function (x) { return x.id === tlField; });
    if (!f) return;
    document.getElementById('hvpTlDTitle').textContent = f.label;
    document.getElementById('hvpTlDDesc').textContent = f.desc + '。最先端から過去へ辿る年表。';
    var ms = modelsOf(tlField);
    if (tlFilter !== 'all') ms = ms.filter(function (m) { return m.a.indexOf(tlFilter) >= 0; });
    if (!tlNewest) ms = ms.slice().reverse();
    var list = document.getElementById('hvpTlList');
    if (!ms.length) { list.innerHTML = '<div class="tl-empty">この条件のモデルはありません</div>'; return; }
    var html = '', year = '';
    var fr = ms.filter(function (m) { return m.a.indexOf('frontier') >= 0; });
    if (tlNewest && tlFilter === 'all' && fr.length) {
      html += '<div class="tl-fhead">今の最先端</div><div class="tl-tl">' + fr.map(tlCard).join('')
        + '</div><div class="tl-fhead">年表（新しい順）</div>';
    }
    html += '<div class="tl-tl">';
    ms.forEach(function (m) {
      var y = m.d.slice(0, 4);
      if (y !== year) { year = y; html += '<div class="tl-year">' + esc(y) + '</div>'; }
      html += tlCard(m);
    });
    list.innerHTML = html + '</div>';
  }
  function tlOpenField(id) {
    tlField = id; tlFilter = 'all'; tlNewest = true;
    document.querySelectorAll('#hvpTlFilters .tl-pill[data-f]').forEach(function (p) {
      p.classList.toggle('on', p.dataset.f === 'all');
    });
    document.getElementById('hvpTlSort').textContent = '新しい順 ↓';
    document.getElementById('hvpTlTop').classList.add('tl-hide');
    document.getElementById('hvpTlDetail').classList.remove('tl-hide');
    tlRenderDetail();
    window.scrollTo(0, 0);
  }
  function tlBack() {
    var d = document.getElementById('hvpTlDetail');
    if (!d || d.classList.contains('tl-hide')) return false;
    d.classList.add('tl-hide');
    document.getElementById('hvpTlTop').classList.remove('tl-hide');
    tlField = null;
    window.scrollTo(0, 0);
    return true;
  }
  function wireTimeline(root) {
    var grid = root.querySelector('#hvpTlGrid');
    if (grid) grid.addEventListener('click', function (e) {
      var b = e.target.closest('.tl-gcard');
      if (b) tlOpenField(b.dataset.field);
    });
    var back = root.querySelector('#hvpTlBack');
    if (back) back.addEventListener('click', tlBack);
    var filters = root.querySelector('#hvpTlFilters');
    if (filters) filters.addEventListener('click', function (e) {
      var p = e.target.closest('.tl-pill[data-f]');
      if (!p) return;
      tlFilter = p.dataset.f;
      filters.querySelectorAll('.tl-pill[data-f]').forEach(function (x) {
        x.classList.toggle('on', x === p);
      });
      tlRenderDetail();
    });
    var sort = root.querySelector('#hvpTlSort');
    if (sort) sort.addEventListener('click', function () {
      tlNewest = !tlNewest;
      sort.textContent = tlNewest ? '新しい順 ↓' : '古い順 ↑';
      tlRenderDetail();
    });
    var seg = root.querySelector('#hvpTlSeg');
    if (seg) seg.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      seg.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
      var top = root.querySelector('#hvpTlTop');
      top.classList.remove('sz-s', 'sz-l');
      if (b.dataset.sz !== 'm') top.classList.add('sz-' + b.dataset.sz);
    });
    var q = root.querySelector('#hvpTlQ');
    if (q) q.addEventListener('input', function () {
      var v = q.value.trim().toLowerCase();
      var res = root.querySelector('#hvpTlResults');
      if (!v) { res.innerHTML = ''; grid.classList.remove('tl-hide'); return; }
      var hits = TL_DATA.models.filter(function (m) {
        return (m.n + ' ' + m.m + ' ' + m.w).toLowerCase().indexOf(v) >= 0;
      }).sort(function (a, b) { return b.d.localeCompare(a.d); });
      grid.classList.add('tl-hide');
      res.innerHTML = hits.length
        ? '<div class="tl-fhead">検索結果 ' + hits.length + '件</div><div class="tl-tl">'
          + hits.map(tlCard).join('') + '</div>'
        : '<div class="tl-empty">見つかりませんでした</div>';
    });
  }

  var TITLES = { top: 'Human Voyager', status: 'ステータス', weapons: '武器', timeline: 'モデルタイムライン' };
  function render() {
    var host = document.getElementById('hvpBody');
    if (!host) return;
    var ttl = document.getElementById('hvpTitle');
    if (ttl) ttl.textContent = TITLES[pane] || TITLES.top;
    if (pane === 'status') host.innerHTML = statusHTML();
    else if (pane === 'weapons') host.innerHTML = weaponsHTML();
    else if (pane === 'timeline') { host.innerHTML = timelineHTML(); wireTimeline(host); }
    else host.innerHTML = topHTML();
    window.scrollTo(0, 0);
  }
  function go(next) { pane = next; render(); }
  /* Back one level: timeline detail -> genre list -> page top
     -> (false, caller leaves to Damphouse). The topbar back
     button and the left-swipe both come through here. */
  window.__hvPageBackInner = function () {
    if (pane === 'timeline' && tlBack()) return true;
    if (pane !== 'top') { go('top'); return true; }
    return false;
  };
  window.renderHvPage = function () { pane = 'top'; tlField = null; render(); };
  var host0 = document.getElementById('hvpBody');
  if (host0 && !host0.__hvpWired) {
    host0.__hvpWired = true;
    host0.addEventListener('click', function (e) {
      var card = e.target.closest('[data-hvp]');
      if (card) { go(card.dataset.hvp); return; }
      var w = e.target.closest('[data-weapon]');
      if (w) openWeapon(+w.dataset.weapon);
    });
  }
  if (typeof currentView !== 'undefined' && currentView === 'hvpage') render();
})();
