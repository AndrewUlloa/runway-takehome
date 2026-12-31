Runwayの変更履歴（2026年12月30日公開分、https://docs.dev.runwayml.com/changelog/）を日本語に訳したものです。原文の権利はRunwayにあります。runway.tsが読み込みます。

## Muse Video 2の参照動画と参照音声

Dec 21, 2026 · Models

Muse Video 2（`muse_video_2`）の[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)で、画像の`references`に加えて`referenceVideos`と`referenceAudio`を使えるようになりました。参照動画は5本まで追加できます。1本の長さは4秒以上、合計は30秒以内です。動画は出力の縦横比に合わせてサイズ変更され、切り抜かれます。MP3またはWAVの音声クリップも5本まで追加できます。`promptText`の中では`@Video1`、`@Video2`、`@Audio1`、`@Audio2`のように指定します。

出力はこれまでどおり、生成された音声付きの720pで4～30秒です。料金は出力1秒あたり8クレジットで、参照に追加料金はかかりません。[参照のフィールドと上限](/guides/models#muse-video-2-references)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=muse_video_2) · [料金](/guides/pricing#price-muse_video_2)

## Runway DevでTripo H3.5が使用可能に

Dec 21, 2026 · Models

Tripo H3.5（`tripo3d_h3_5`）がRunway Devで使えるようになりました。`POST /v1/text_to_mesh`では最大1,024文字の説明文から、`POST /v1/image_to_mesh`では同じ物体を写した1～4枚の画像から、3DメッシュをGLBファイルで生成できます。`textureQuality`は`standard`（デフォルト）、`detailed`、`extreme`から、`geometryQuality`は`standard`か`detailed`から選びます。`faceLimit`は1,000面から、標準のジオメトリでは2,000,000面、詳細なジオメトリでは5,000,000面まで設定できます。必要に応じて`autoSize`や`upscale`をオンにしてください。画像からメッシュでは、`textureAlignment`（`original_image`または`geometry`）と`orientation`（`default`または`align_image`）で、メッシュを参照画像にどう合わせるかを調整します。料金はメッシュ1つにつき、デフォルトの標準テクスチャで40クレジット（$0.40）、テクスチャなしで30、詳細なテクスチャで50、最高品質のテクスチャで60です。詳細なジオメトリでは15クレジットが加わり、最大75クレジット（$0.75）になります。[モデルガイド](/guides/models#3d-mesh-generation)、[料金](/guides/pricing#3d-generation-pricing)、[画像の入力](/assets/inputs#3d-mesh-inputs)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_mesh?modelId=tripo3d_h3_5) · [料金](/guides/pricing#price-tripo3d_h3_5)

## Runway DevでSeedance 2.6が使用可能に

Dec 18, 2026 · Models

Seedance 2.6（`seedance2_6`）がRunway Devで使えるようになりました。ByteDanceの最新のSeedanceモデルです。テキスト、最初のフレーム（最後のフレームは任意）、または動画から、720p、1080p、4Kで4～30秒の動画を生成します。音声の生成は任意です。`ratio`は、`1280:720`（デフォルト）、`1920:1080`、`3840:2160`など22種類のピクセルサイズから選びます。480pの出力はありません。`duration`は4～30秒または`auto`に設定します。プロンプトは最大15,000文字です。参照の上限は画像30枚、動画10本、音声クリップ10本です。動画から動画では、動画の枠の1つが`promptVideo`に使われ、`reference`、`extend`、`edit`の各モードに対応します。デフォルトの`.mp4`ではなく`.mov`で受け取るには、`outputFormat: "mov"`を設定します。ドラフトモードには対応していません。必要な場合は`seedance2_5`をお使いください。料金は出力1秒あたり720pで32クレジット、1080pで72、4Kで117です。入力動画と参照動画には、1秒あたり16（720p）、36（1080p）、61（4K）クレジットが加わります。参照の画像と音声は無料です。1回の生成につき最低128クレジットかかります。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_6) · [料金](/guides/pricing#price-seedance2_6)

## HappyWan Primeの4K SDRおよびHDR出力

Dec 18, 2026 · Models

HappyWan Prime（`happywan_prime`）は、テキストから動画、画像から動画、動画から動画で、ネイティブ4KのSDRとHDRに対応しています。`ratio`を`auto_4k`または対応するピクセルサイズに、`dynamicRange`を`sdr`（デフォルト）または`hdr`に設定します。テキストと参照ではUHD（`3840:2160`）とDCI（`4096:2160`）を使えますが、キーフレームではどちらも使えません。編集と延長では`auto_4k`を使います。SDRでもHDRでも、10ビットHEVCのMP4が返ります。長さはこれまでどおり2～45秒です。料金は出力1秒あたりSDRで51クレジット、HDRで59クレジットです。入力動画には1秒あたり31クレジットが加わります。[4Kの縦横比と例](/guides/models#happywan-prime-4k-output)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=happywan_prime) · [料金](/guides/pricing#price-happywan_prime-4k-sdr)

## Runway DevでKrea Image 3が使用可能に

Dec 17, 2026 · Models

Krea Image 3（`krea_image_3`）がRunway Devで使えるようになりました。最大5,000文字のプロンプトから2K画像を生成、編集できます。参照画像は7枚まで使え、プロンプトでは「1枚目の画像」「2枚目の画像」のように順番で指定します。`ratio`は、`3136:1344`（21:9）から`1536:2736`（9:16）まで10種類のピクセルサイズ、または`auto`です。`auto`は1枚目の参照画像の形に合わせ、参照画像がなければ`2048:2048`になります。`thinkingMode`を`high`にすると、複雑な場面やレイアウトをより細かく組み立てます（デフォルトは`fast`）。`variant`を`jam`にすると、品質より速度を優先します（デフォルトは`berry`）。`negativePromptText`は最大1,024文字のヒントで、`seed`を使うと同じ結果を再現できます。料金は縦横比、思考モード、バリアント、参照の数にかかわらず、画像1枚につき6クレジットです。[画像の入力](/assets/inputs#krea-image-3-inputs)と[テキストから画像のエンドポイント](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=krea_image_3) · [料金](/guides/pricing#price-krea_image_3)

## Runway DevでFish Audio S2.1 Proが使用可能に

Dec 17, 2026 · Models

Fish Audio S2.1 Pro（`fish_s2_1_pro`）がRunway Devで使えるようになりました。最大5,000文字の台本から表現豊かな音声を生成し、`[curious]`や`[confident]`のような角括弧の指示で話し方を調整できます。`voice: { "type": "fish-preset", "presetId": "<voice>" }`で、7種類のプリセットの声から1つを選びます。`sarah`（デフォルト）、`adrian`、`selene`、`ethan`、`hannah`、`jordan`、`laura`があります。`format`は`mp3`（デフォルト）または`wav`に設定します。料金は1,000文字あたり4クレジット（250文字あたり1クレジット）で、リクエストごとに整数のクレジットに切り上げます。最低1クレジットかかります。まずは[テキスト読み上げ](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_speech?modelId=fish_s2_1_pro) · [料金](/guides/pricing#price-fish_s2_1_pro)

## Runway DevでFish Audio Drama 3が使用可能に

Dec 17, 2026 · Models

Fish Audio Drama 3（`fish_drama_3`）がRunway Devで使えるようになりました。最大5,000文字の台本で、表現豊かな音声を1行ずつ演出できます。`[barely holding it together]`や`[small laugh]`のような角括弧の指示を入れるか、言葉を`<whisper>...</whisper>`で囲みます。`voice: { "type": "preset", "presetId": "<voice>" }`で、7種類のプリセットの声から1つを選びます。`sarah`（デフォルト）、`adrian`、`selene`、`ethan`、`hannah`、`jordan`、`laura`があります。`outputFormat`は`mp3`（デフォルト）または`wav`に設定します。料金は1,000文字あたり4クレジット（250文字あたり1クレジット）で、リクエストごとに整数のクレジットに切り上げます。最低1クレジットかかります。まずは[テキスト読み上げ](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_speech?modelId=fish_drama_3) · [料金](/guides/pricing#price-fish_drama_3)

## Runway DevでMuse Image 2が使用可能に

Dec 16, 2026 · Models

Muse Image 2（`muse_image_2`）がRunway Devで使えるようになりました。Metaの画像モデルで、テキストから画像を生成したり、最大10枚の参照画像を編集、合成したりできます。プロンプトは最大32,000文字です。`outputCount`は1～10（デフォルトは1）、`outputFormat`は`png`（デフォルト）、`jpeg`、`webp`のいずれかに設定します。

必須の`ratio`には、`2464:1056`、`2048:1152`、`1920:1280`、`1792:1344`、`1760:1408`、`1600:1600`、`1408:1760`、`1344:1792`、`1280:1920`、`1152:2048`、`1056:2464`、またはプロンプトから構図を決める`auto`を指定できます。料金は画像1枚につき1クレジットで、参照画像に追加料金はかかりません。[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)を使い、[入力の要件](/assets/inputs#muse-image-2-inputs)をご確認ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=muse_image_2) · [料金](/guides/pricing#price-muse_image_2)

## Runway DevでMuse Video 2が使用可能に

Dec 16, 2026 · Models

Muse Video 2（`muse_video_2`）がRunway Devで使えるようになりました。Metaの動画モデルで、テキストプロンプトと最大20枚の参照画像から、生成された音声付きの720p動画を4～30秒で生成します。プロンプトは最大32,000文字です。`duration`のデフォルトは10秒です。`ratio`は`1680:720`、`1280:720`（デフォルト）、`960:720`、`720:720`、`720:960`、`720:1280`のいずれかに設定します。

料金は出力1秒あたり8クレジットです。[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)を使い、現在の参照フィールドと入力の上限は[Muse Video 2](/guides/models#muse-video-2-references)でご確認ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=muse_video_2) · [料金](/guides/pricing#price-muse_video_2)

## Runway DevでACE Music v1が使用可能に

Dec 16, 2026 · Models

ACE Music v1（`ace_music_v1`）がRunway Devで使えるようになりました。ジャンル、雰囲気、楽器、テンポ、歌い方を最大2,000文字で説明すると、最長6分の曲を丸ごと生成します。最大5,000文字の自作の`lyrics`を渡し、`[Verse]`や`[Chorus]`などのセクションタグで構成を決められます。省略すると、モデルが歌詞を書きます。ボーカルのない曲にするには`instrumental`を`true`に設定します。`lyrics`とは併用できません。`duration`には30～360の整数の秒数を指定します。省略すると、プロンプトと歌詞に合う長さをモデルが選びます。`format`は`mp3`（デフォルト）、`wav`、`flac`のいずれかに設定します。料金は1曲につき12クレジットです。まずは[テキストから音楽](/api#tag/Start-generating/paths/~1v1~1text_to_music/post)のエンドポイントをお使いください。プロンプトだけのリクエストは、[音声のModel Router](/model-routers/generating#generate-audio)で`input.type: "music"`を使ってルーティングすることもできます。`lyrics`、`instrumental`、`format`を渡すには、テキストから音楽のエンドポイントを直接呼び出してください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_music?modelId=ace_music_v1) · [料金](/guides/pricing#price-ace_music_v1)

## Runway DevでMirelo SFX 2.1が使用可能に

Dec 15, 2026 · Models

Mirelo SFX 2.1（`mirelo_sfx_2_1`）がRunway Devで使えるようになりました。Mireloの最新の効果音モデルです。最大2,000文字の説明から、高品質なステレオ音声をすばやく生成します。動画から音声のエンドポイントでは、最長600秒の動画に合わせた音を生成でき、音声だけが返ります。`duration`は必須です。テキストからは0.1～600秒、動画からは1～600秒で、動画の長さを超えることはできません。`numVariants`で最大4つのバリエーションをリクエストし、`negativePrompt`に避けたい音を並べ、`format`を`mp3`（デフォルト）または`wav`に設定できます。`seed`を設定すると、同じ結果を再現できます。動画から生成する場合、`promptText`は任意で、`preserveSpeech`を使うと動画のセリフが残ります。料金はバリエーションごとに音声1秒あたり2クレジットで、端数は切り上げ、最低1クレジットです。まずは[効果音](/api#tag/Start-generating/paths/~1v1~1sound_effect/post)または[動画から音声](/api#tag/Start-generating/paths/~1v1~1video_to_audio/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/sound_effect?modelId=mirelo_sfx_2_1) · [料金](/guides/pricing#price-mirelo_sfx_2_1)

## Runway DevでPixVerse V7が使用可能に

Dec 15, 2026 · Models

PixVerse V7（`pixverse_v7`）がRunway Devで使えるようになりました。3～60秒の動画を`480p`、`720p`（デフォルト）、`1080p`、`2k`で生成します。ネイティブ音声はオンとオフを切り替えられます（`audio`のデフォルトは`true`で、追加料金なし）。[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)では、プロンプトだけ、または最大で画像30枚、動画5本、音声5本の参照を使えます。[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)では最初のフレームを使います。[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)では、メインのMP4またはMOVクリップに加え、最大で参照動画4本、画像30枚、音声クリップ5本を使えます。`promptText`の中では、参照を`@Image1`、`@<tag>`、`@Video1`、`@Audio1`で指定します。料金は出力と参照動画の合計秒数に対して、1秒あたり480pで3.552クレジット、720pで7.104、1080pで14.208、2kで26.64で、整数のクレジットに切り上げます。画像と音声の参照に料金はかかりません。[PixVerse V7の参照とエンドポイント](/guides/models#pixverse-v7-references-and-endpoints)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=pixverse_v7) · [料金](/guides/pricing#price-pixverse_v7) · [プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=pixverse_v7)

## Runway DevでKling 4.5が使用可能に

Dec 14, 2026 · Models

Kling 4.5（`kling_4_5`）がRunway Devで使えるようになりました。テキスト、または最初と最後のフレームから、ネイティブ音声付きの1080p動画を3～45秒で生成します。`duration: "auto"`を使うと、長さをプロンプトから読み取ります（デフォルトは30秒）。プロンプトは英語で最大52,000文字、英語以外で最大22,000文字です（混在する場合は上限を共有します）。テキストから動画の`ratio`には、480pと1080pの12種類のピクセル値（デフォルトは`1920:1080`）と、プロンプトから構図を決める`auto_480p`と`auto_1080p`を使えます。画像から動画では`auto_1080p`（デフォルト）または`auto_480p`を使え、入力フレームの縦横比が保たれます。プレビューするには、`draft: true`または480pの縦横比を設定します。14日以内にテキストから動画で`draftTaskId`を使うと、1080pに仕上げられます。料金は480p（ドラフト）で1秒あたり6.6クレジット、1080p（直接生成または仕上げ）で24.6クレジットで、端数は切り上げます。[Kling 4.5のドラフトモード](/guides/models#kling-45-draft-mode)をご覧ください。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4_5) · [料金](/guides/pricing#price-kling_4_5)

## Nano Banana 3のマスク編集、背景、SVGデザイン

Dec 11, 2026 · Models

Nano Banana 3（`nano_banana_3`）がPNG画像を返すようになりました。1枚の参照画像の一部を編集する`maskUri`、`background`（`transparent`または`opaque`）、テキストと図形がSVG要素になった編集可能なデザインを作る`outputFormat: "svg"`も使えます。マスク編集は1Kでレンダリングされ、1Kの料金がかかります。SVGデザインは1Kまたは2Kで、1つにつき24クレジットです。[マスク編集、背景、SVGデザイン](/guides/models#nano-banana-3-mask-edits-backgrounds-and-svg-designs)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_3) · [料金](/guides/pricing#price-nano_banana_3)

## Runway DevでNano Banana 3 Layersが使用可能に

Dec 8, 2026 · Models

Nano Banana 3 Layers（`nano_banana_3_layers`）がRunway Devで使えるようになりました。Googleのレイヤーモデルで、1枚の元画像を編集可能な透明PNGレイヤーに分けます。どの要素を分けるかをプロンプトで説明することもできます。完了したタスクの`layers`フィールドに、元画像での各レイヤーの位置が入ります。料金は返るレイヤーの数にかかわらず、分解1回につき24クレジットです。[レイヤーの出力](/guides/models#nano-banana-3-layers)をご覧ください。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

## Runway DevでNano Banana 3 Upscaleが使用可能に

Dec 8, 2026 · Models

Nano Banana 3 Upscale（`nano_banana_3_upscale`）がRunway Devで使えるようになりました。Googleの高解像度化モデルです。画像1枚と、`2k`（デフォルト）、`4k`、`8k`のいずれかの`resolution`を受け取り、画像の縦横比を保ちます。画像は選んだサイズより小さい必要があります。すでにそのサイズに達している画像では400が返ります。料金は画像1枚につき2Kで6クレジット、4Kで12、8Kで35です。まずは[画像の高解像度化](/api#tag/Start-generating/paths/~1v1~1image_upscale/post)のエンドポイントをお使いください。

## Runway DevでNano Banana 3が使用可能に

Dec 8, 2026 · Models

Nano Banana 3（`nano_banana_3`）がRunway Devで使えるようになりました。Googleの画像モデルです。最大45,000文字のプロンプトから画像を生成し、最大14枚の参照画像を編集、合成します。それぞれの参照画像には、プロンプトで指定できる`tag`を任意で付けられます。出力は1K、2K、4K、8Kです。`ratio`は出力の正確なピクセルサイズで、たとえば1Kの16:9なら`1344:756`、8Kの正方形なら`8192:8192`です。Nano Banana 3のサイズは、Nano Banana 2.1とわずかに異なります。`thinkingLevel`は`minimal`、`medium`（デフォルト）、`high`のいずれか、`outputCount`は1～4です。料金は画像1枚につき1Kで4クレジット、2Kで6、4Kで12、8Kで35で、`outputCount`を掛けます。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_3) · [料金](/guides/pricing#price-nano_banana_3)

## Runway DevでHappyWanが使用可能に

Dec 7, 2026 · Models

HappyWan（`happywan`）がRunway Devで使えるようになりました。AlibabaのWAN 3.0の後継モデルです。テキストプロンプト、開始フレーム、または最初と最後のキーフレームから、ネイティブ音声付きの動画を2～45秒で生成します。画像50枚、動画10本、音声10本までの参照を渡して人物やスタイルを一貫させたり、入力動画を編集、延長したりできます。出力は480p、720p、1080pです。料金は出力と入力動画のそれぞれについて、1秒あたり480pで5クレジット、720pで10、1080pで20です。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=happywan) · [料金](/guides/pricing#price-happywan)

## Runway DevでHappyWan Primeが使用可能に

Dec 7, 2026 · Models

HappyWan Prime（`happywan_prime`）がRunway Devで使えるようになりました。より速く生成できる高速版のHappyWanです。入力は同じで、ネイティブ音声付きの2～45秒の動画、キーフレーム、画像、動画、音声の参照、動画の編集と延長に対応します。出力は480p、720p、1080pです。料金は出力1秒あたり480pで6.8クレジット、720pで14、1080pで28です。入力動画には1秒あたり4.08、8.4、16.8クレジットが加わります。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=happywan_prime) · [料金](/guides/pricing#price-happywan_prime)

## APIキーの最終使用

Dec 3, 2026 · Features

[開発者ポータル](https://dev.runway.com)のAPIキーのページに、**最終使用**の列が加わりました。過去30日間に各キーが最後にリクエストを送った日時がわかります。

## Kling 4.0の4KとHDR

Dec 1, 2026 · Models

Kling 4.0（`kling_4`）で、ネイティブ4Kと10ビットHDRの動画を生成できるようになりました。4Kにするには、`ratio`を`3840:2160`、`2160:3840`、`2880:2880`、`4396:1884`、`auto_4k`のいずれかに設定します。1080pまたは4KでHDR出力にするには、`hdr`を`true`に設定します。4Kの料金は、入力動画なしで1秒あたり54.9クレジット、入力動画ありで32.9クレジットです。HDRでは出力1秒あたり、1080pで4.7クレジット、4Kで7.8クレジットが加わります。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4) · [料金](/guides/pricing#price-kling_4)

## 開発者ポータルの上部バーにクレジット残高を表示

Dec 1, 2026 · Features

[開発者ポータル](https://dev.runway.com)のすべてのページで、上部のバーにプロジェクトのクレジット残高が表示されます。選択すると、クレジットの追加や「お支払い」の表示ができます。

## 開発者ポータルの新しいナビゲーション

Nov 25, 2026 · Features

[開発者ポータル](https://dev.runway.com)の上部のナビゲーションバーが、サイドバーに変わりました。「APIキー」と「使用状況」は最上位にあります。Characters、Model Routers、Workflowsは「開発」に、「お支払い」「メンバー」「リクエスト履歴」「接続」は「設定」に入っています。ページのURLは変わりません。

## Runway DevでHunyuan 3D 3.1 Proが使用可能に

Nov 23, 2026 · Models

Hunyuan 3D 3.1 Pro（`hunyuan_3d_3_1_pro`）がRunway Devで使えるようになりました。`POST /v1/text_to_mesh`ではテキストの説明から、`POST /v1/image_to_mesh`では同じ物体を写した1～8枚の画像から、3DメッシュをGLBファイルで生成できます。テクスチャなしのジオメトリ、PBRマテリアル、40,000～1,500,000の面数を選べます。料金はメッシュ1つにつき38～83クレジットです。[モデルガイド](/guides/models#3d-mesh-generation)、[料金](/guides/pricing#3d-generation-pricing)、[画像の入力](/assets/inputs#3d-mesh-inputs)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_mesh?modelId=hunyuan_3d_3_1_pro) · [料金](/guides/pricing#price-hunyuan_3d_3_1_pro)

## Runway DevでTrellis 2が使用可能に

Nov 23, 2026 · Models

Trellis 2（`trellis_2`）がRunway Devで使えるようになりました。`POST /v1/image_to_mesh`で、1枚の画像から3DメッシュをGLBファイルで生成できます。ジオメトリ用の`resolution`は512、1024（デフォルト）、1536から、テクスチャ用の`textureSize`は1024、2048（デフォルト）、4096から選びます。料金は`resolution`に応じて、メッシュ1つにつき25、30、35クレジットです。[モデルガイド](/guides/models#3d-mesh-generation)、[料金](/guides/pricing#3d-generation-pricing)、[画像の入力](/assets/inputs#3d-mesh-inputs)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/image_to_mesh?modelId=trellis_2) · [料金](/guides/pricing#price-trellis_2)

## Runway DevでTripo H3.1が使用可能に

Nov 20, 2026 · Models

Tripo H3.1（`tripo3d_h3_1`）がRunway Devで使えるようになりました。`POST /v1/text_to_mesh`ではテキストの説明から、`POST /v1/image_to_mesh`では同じ物体を写した1～4枚の画像から、3DメッシュをGLBファイルで生成できます。`textureQuality`と`geometryQuality`は`standard`または`detailed`に設定します。料金はメッシュ1つにつき10～60クレジットで、デフォルトではテキストから20、画像から30です。[モデルガイド](/guides/models#3d-mesh-generation)、[料金](/guides/pricing#3d-generation-pricing)、[画像の入力](/assets/inputs#3d-mesh-inputs)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_mesh?modelId=tripo3d_h3_1) · [料金](/guides/pricing#price-tripo3d_h3_1)

## Runway DevでMiniMax H3 Imageが使用可能に

Nov 20, 2026 · Models

MiniMax H3 Image（`minimax_h3_image`）がRunway Devで使えるようになりました。最大32,000文字のプロンプトから画像を生成します。参照画像は16枚まで、`outputCount`は1～10です。`ratio`は1K、2K、4Kの`width:height`サイズで、`1:1`、`5:4`、`4:5`、`4:3`、`3:4`、`3:2`、`2:3`、`16:9`、`9:16`、`2:1`、`1:2`、`21:9`、`9:21`、`3:1`、`1:3`に対応します。`auto_1k`、`auto_2k`、`auto_4k`にすると、モデルが構図を選びます。プロンプトでは、参照画像をアップロード順に「画像1」「画像2」のように指定します。より速いHighspeedモデルを使うには、`highspeed`を`true`に設定します。料金は解像度と送る参照画像の数に応じて、画像1枚につき3～18クレジット、Highspeedでは4～27クレジットです。テキストだけの1Kまたは2K画像は3クレジットです。[料金](/guides/pricing#minimax-h3-image)、[画像の入力](/assets/inputs#minimax-h3-image-inputs)、[テキストから画像のエンドポイント](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=minimax_h3_image) · [料金](/guides/pricing#price-minimax_h3_image)

## ワークスペースのメンバー

Nov 20, 2026 · Features

`GET /v1/organization/webapp/members`は、組織が管理するRunwayウェブアプリのワークスペースのメンバーを一覧で返します。現在のメンバー、保留中の招待、削除されたメンバーが含まれます。各行には、その人のロールとステータス、追加、削除、最後の利用の日時が入ります。まずは[ワークスペースのメンバーのスナップショットを取得する](/usage/workspace-reporting#take-a-snapshot-of-workspace-members)をご覧ください。

## リクエストのタグ

Nov 18, 2026 · Features

生成リクエストの`X-Runway-Tags`ヘッダーにタグを付けられるようになりました。`POST /v1/organization/usage`では、そのタグでクレジットの使用量を絞り込み、内訳を確認できます。タグは、`campaign-q4`のようなラベルか、`team:growth`のような`key:value`の組み合わせです。Workflowを実行すると、開始するすべての生成にそのタグがコピーされます。同じ内訳は、開発者ポータルの[使用状況のページ](https://dev.runway.com/usage)でも見られます。まずは[リクエストのタグ](/usage/request-tags)と[Organization APIリファレンス](/api#tag/Organization)をご覧ください。

## Runway DevでSeedance 2.5 Flashが使用可能に

Nov 16, 2026 · Models

Seedance 2.5 Flash（`seedance2_5_flash`）がRunway Devで使えるようになりました。Seedance 2.5をより速く、低コストにしたモデルです。テキスト、最初のフレーム（最後のフレームは任意）、または動画から、480pまたは720pで4～30秒の動画を生成します。音声の生成は任意です。プロンプトは最大15,000文字です。参照の上限は画像10枚、動画5本、音声クリップ5本です。動画から動画では、動画の枠の1つが`promptVideo`に使われます。デフォルトの`.mp4`ではなく`.mov`で受け取るには、`outputFormat: "mov"`を設定します。1080pと4Kには対応していません。必要な場合は`seedance2_5`をお使いください。料金は出力1秒あたり720pで20クレジット、480pで13です。入力動画と参照動画には、1秒あたり10（720p）または7（480p）クレジットが加わります。参照の画像と音声は無料です。1回の生成につき最低52クレジットかかります。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5_flash)

## Runway DevでSeedream 5.5とSeedream 5.5 Layersが使用可能に

Nov 12, 2026 · Models

Seedream 5.5（`seedream5.5`）とSeedream 5.5 Layers（`seedream5.5_layers`）がRunway Devで使えるようになりました。どちらも[テキストから画像のエンドポイント](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)で使います。

Seedream 5.5は、最大4,000文字のプロンプトから画像を生成、編集します。参照画像は10枚まで、`outputCount`は1～4です。`ratio`は1K、1.5K、2Kの`width:height`サイズで、8種類の縦横比（`1:1`、`4:3`、`3:4`、`16:9`、`9:16`、`3:2`、`2:3`、`21:9`）に対応します。`auto_1k`、`auto_1.5k`、`auto_2k`にすると、モデルが縦横比を選びます。`outputFormat`は`png`（デフォルト）または`jpeg`、`background`は`transparent`（PNGのみ）または`opaque`です。料金は画像1枚につき1Kまたは1.5Kで2クレジット、2Kで4クレジットで、参照画像1枚につき0.8クレジットが加わります。[入力画像の要件](/assets/inputs#seedream-55-inputs)をご覧ください。

Seedream 5.5 Layersは、1枚のPNGまたはJPEGの元画像を、ベース画像と編集可能な透明PNGレイヤーに分けます。プロンプトは任意で、解像度は`auto`、`1k`、`1.5k`、`2k`から選びます。`maxImages`（2～100、デフォルトは30）で、返る画像の数を制限できます。料金は返った画像ごとに同じ単価でかかり、autoは2Kの単価です。分解1回ごとに`maxImages`枚分のクレジットを確保し、実際に返った画像の数で精算します。[レイヤーの出力](/guides/models#seedream-55-layers)と[料金](/guides/pricing#image-generation-pricing)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5.5) · [料金](/guides/pricing#price-seedream5.5)

## テキスト読み上げのカスタムの声

Nov 11, 2026 · Models

Eleven v4（`eleven_v4`）、Eleven v3（`eleven_v3`）、Eleven Multilingual v2（`eleven_multilingual_v2`）のテキスト読み上げで、カスタムの声を使えるようになりました。Voices APIで、テキストプロンプトから声を作るか、音声サンプルから声をコピーします。声が`READY`になったら、そのIDを`voice: { "type": "custom", "id": "<voice-id>" }`として`POST /v1/text_to_speech`に渡します。声は、リクエストと同じAPIプロジェクトのものである必要があります。音声から音声では、引き続きプリセットの声だけを使えます。まずは[カスタムの声](/characters/custom-voice)と[テキスト読み上げのエンドポイント](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4) · [料金](/guides/pricing#price-eleven_v4)

## Seedance 2.5の4K対応

Nov 11, 2026 · Models

Seedance 2.5（`seedance2_5`）が、テキストから動画、画像から動画、参照モードの動画から動画で4K出力に対応しました。`ratio`を`3840:2160`（16:9）や`2160:3840`（9:16）などの4Kのピクセルサイズに設定します。料金は出力1秒あたり110クレジットで、入力動画と参照動画には1秒あたり57クレジットが加わります。最低料金は同じ80クレジットです。ドラフトのプレビューは480p、仕上げたドラフトは1080pのままです。[料金](/guides/pricing#video-generation-pricing)、[入力の要件](/assets/inputs)、[テキストから動画のエンドポイント](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [料金](/guides/pricing#price-seedance2_5-4k)

## Seedream 5 Pro Layersの料金が、返った画像ごとに

Nov 11, 2026 · Models

Seedream 5 Pro Layers（`seedream5_pro_layers`）の料金が、分解1回につき18クレジットから、返った画像ごとの課金に変わりました。画像1枚につき1Kまたは1.5Kで3クレジット、2Kまたはautoで5クレジットで、ベース画像と各レイヤーを数えます。分解1回ごとに、返る可能性のある最大の枚数（17枚）分のクレジットを確保し、実際に返った画像の数で精算します。[料金](/guides/pricing#image-generation-pricing)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro_layers) · [料金](/guides/pricing#price-seedream5_pro_layers)

## Runway DevでEleven v4 Turboが使用可能に

Nov 10, 2026 · Models

Eleven v4 Turbo（`eleven_v4_turbo`）がRunway Devで使えるようになりました。Eleven v4をより速く、低コストにした、表現豊かな音声のモデルです。台本に`[laughs]`、`[whispers]`、`[pause]`などの音声タグを入れられます。台本は最大2,500文字で、Runwayのプリセットの声か、Voices APIのカスタムの声を使えます。料金は1,000文字あたり3クレジットで、最低1クレジットです。まずは[テキスト読み上げ](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4_turbo) · [料金](/guides/pricing#price-eleven_v4_turbo)

## Runway DevでSeedream 5 Pro Layersが使用可能に

Nov 10, 2026 · Models

Seedream 5 Pro Layers（`seedream5_pro_layers`）がRunway Devで使えるようになりました。画像編集の作業のために、画像を編集可能なレイヤーに分けます。1枚のPNGまたはJPEGの元画像を[テキストから画像のエンドポイント](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)に送ります。プロンプトは任意で、解像度は`auto`、`1k`、`1.5k`、`2k`から選びます。タスクが成功すると、ベース画像と編集可能な透明PNGレイヤーが返り、情報がある場合はレイヤーの名前、重なり順、範囲も付きます。料金は解像度にかかわらず、分解1回につき18クレジットです。[料金](/guides/pricing#image-generation-pricing)と[入力画像の要件](/assets/inputs#seedream-layers-inputs)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro_layers) · [料金](/guides/pricing#price-seedream5_pro_layers)

## Runway DevでKling 4.0 Flashが使用可能に

Nov 5, 2026 · Models

Kling 4.0 Flash（`kling_4_flash`）がRunway Devで使えるようになりました。テキスト、最初のフレーム、または画像と動画の参照から、3～20秒の720p動画（デフォルトは5秒）を生成できます。元の動画の編集もできます。出力には音声が付きます。画像は最初のフレームを含めて10枚まで、動画は5本まで使え、長さは元の動画を含めて合計20秒以内です。料金は、入力動画なしで出力1秒あたり9.4クレジットです。入力動画がある場合は1秒あたり6.3クレジットで、出力の長さに、入力動画の合計と出力のうち長いほうを足した秒数にかかります。端数は切り上げます。[料金](/guides/pricing#video-generation-pricing)と[入力の要件](/assets/inputs)をご覧ください。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、または[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4_flash) · [料金](/guides/pricing#price-kling_4_flash)

## Runway DevでGPT Image 2.6 Flareが使用可能に

Nov 5, 2026 · Models

GPT Image 2.6 Flare（`gpt_image_2_6_flare`）がRunway Devで使えるようになりました。最大32,000文字のプロンプトからPNG画像を生成します。参照画像は16枚まで、`outputCount`は1～10です。1K、2K、4Kの30種類のピクセルの`width:height`サイズ、または`auto`を選べます。`quality`と`reasoningEffort`はどちらも`low`、`medium`、`high`（デフォルト）に対応しています。透明な背景にも対応しています。料金は画像1枚につき1～19クレジットで、生成する画像ごとに参照画像1枚につき1クレジットが加わります。[料金](/guides/pricing#image-generation-pricing)と[テキストから画像のエンドポイント](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_6_flare) · [料金](/guides/pricing#price-gpt_image_2_6_flare)

## Runway DevでGPT Image 2.6 Sunburstが使用可能に

Nov 5, 2026 · Models

GPT Image 2.6 Sunburst（`gpt_image_2_6_sunburst`）がRunway Devで使えるようになりました。最大32,000文字のプロンプトからPNG画像を生成します。参照画像は16枚まで、`outputCount`は1～10です。1K、2K、4Kの30種類のピクセルの`width:height`サイズ、または`auto`を選べます。`quality`と`reasoningEffort`はどちらも`low`、`medium`、`high`（デフォルト）に対応しています。透明な背景にも対応しています。料金は画像1枚につき1～19クレジットで、生成する画像ごとに参照画像1枚につき1クレジットが加わります。[料金](/guides/pricing#image-generation-pricing)と[テキストから画像のエンドポイント](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)をご覧ください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_6_sunburst) · [料金](/guides/pricing#price-gpt_image_2_6_sunburst)

## Runway DevでGemini Omni 1.2 Flashが使用可能に

Nov 5, 2026 · Models

Gemini Omni 1.2 Flash（`gemini_omni_flash_1.2`）がRunway Devで使えるようになりました。最大4,000文字のプロンプトで、360p、720p、1080p、4Kの3～15秒の動画を生成します。テキストと最大で参照画像5枚、参照動画3本から生成する、最初のフレームを動かす（最後のフレームは任意）、または動画から動画の参照、延長、編集モードを使うことができます。料金は解像度に応じて1秒あたり2、7、10、21クレジットで、画像と入力動画の料金が加わります。[料金](/guides/pricing#video-generation-pricing)と[入力の要件](/assets/inputs)をご覧ください。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、または[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=gemini_omni_flash_1.2) · [料金](/guides/pricing#price-gemini_omni_flash_1.2)

## Runway Devプラグイン

Oct 28, 2026 · Features

Codex、Cursor、Grok Bot、Claude CodeでRunway Devプラグインを使えるようになりました。1回のインストールで、コーディングエージェントがRunway Devで開発できるようになります。プラグインにはRunway Dev MCPと7つのスキルが入っています。MCPはエージェントをアカウントにつなぎ、プロジェクトで使えるモデルとその上限や料金の確認、Model Routersの設定、Charactersの管理、失敗したタスクの調査をできるようにします。スキルは、公式SDKでAPIを組み込む方法をエージェントに示します。プラグイン自体はメディアを生成しません。生成はAPIを通じてアプリの中で行われます。まずは[Runway Devプラグインをインストールする](/guides/plugin)をご覧ください。

## Runway DevでIdeogram Vectorが使用可能に

Oct 28, 2026 · Models

Ideogram Vector（`ideogram_vector`）がRunway Devで使えるようになりました。最大9,500文字のプロンプトから、拡大縮小できるSVGイラストを1点生成します。参照画像は5枚まで使え、`seed`は任意です。`quality`は`low`、`medium`（デフォルト）、`high`で、SVG1点につき14、17、22クレジットです。参照画像を使う`high`では35クレジットです。元画像をベクターアートに変換するには、`imageUri`を1つ`POST /v1/image_to_vector`に送り、`vectorizationMode`を`default`（デフォルト）か、図形を減らす`simple`に設定します。変換の料金はSVG1点につき11クレジットです。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_vector) · [料金](/guides/pricing#price-ideogram_vector)

## Seedance 2.0のビットレート

Oct 27, 2026 · Models

Seedance 2.0（`seedance2`）、Seedance 2.0 Fast（`seedance2_fast`）、Seedance 2.0 Mini（`seedance2_mini`）のテキストから動画、画像から動画、動画から動画で、`bitrate`を使えるようになりました。`bitrate`のデフォルトは`standard`で、これまでの出力と同じです。`bitrate`を`high`に設定すると、ファイルサイズは大きくなりますが、圧縮による乱れが減り、細部がより多く残ります。料金はどちらの設定でも同じです。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [料金](/guides/pricing#price-seedance2)

## Runway DevでEleven Music v2.5が使用可能に

Oct 26, 2026 · Models

Eleven Music v2.5（`eleven_music_v2_5`）がRunway Devで使えるようになりました。ジャンル、雰囲気、楽器、ボーカルを最大4,100文字で説明して、歌やインストゥルメンタルを生成します。長さは3～600の整数の秒数です（デフォルトは30）。ボーカルのない曲にするには`instrumental`を`true`に設定します。特定のアーティストや曲の名前を挙げたプロンプトは拒否されます。料金はリクエストした長さ10分あたり196クレジットで、端数は切り上げ、最低1クレジットです。[テキストから音楽](/api#tag/Start-generating/paths/~1v1~1text_to_music/post)のエンドポイントを使うか、[音声のModel Router](/model-routers/generating#generate-audio)で`input.type: "music"`を使ってルーティングしてください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_music?modelId=eleven_music_v2_5) · [料金](/guides/pricing#price-eleven_music_v2_5)

## Workflowsのガイド

Oct 26, 2026 · Features

Runway DevにWorkflowsのガイドができました。Runwayアプリで複数ステップのパイプラインをノードグラフとして組み立て、バージョン付きのエンドポイントとして公開すると、`POST /v1/workflows/{id}`へのリクエスト1つで全ステップを実行できます。まずは[Workflows](/workflows)をご覧ください。

## Runway DevでMirelo SFX 2.0が使用可能に

Oct 23, 2026 · Models

Mirelo SFX 2.0（`mirelo_sfx_2_0`）がRunway Devで使えるようになりました。最大2,000文字の説明から効果音を生成できます。新しい動画から音声のエンドポイントでは、動画に合わせた音を生成でき、音声だけが返ります。`duration`は必須です。テキストからは0.1～600秒、動画からは1～600秒で、動画の長さを超えることはできません。`numVariants`で最大4つのバリエーションをリクエストし、`negativePrompt`に避けたい音を並べ、`format`を`mp3`（デフォルト）、`wav`、`flac`のいずれかに設定できます。`seed`を設定すると、同じ結果を再現できます。動画から生成する場合、`promptText`は任意で、`preserveSpeech`を使うと動画のセリフが残ります。料金はバリエーションごとに音声1秒あたり2クレジットで、端数は切り上げ、最低1クレジットです。まずは[効果音](/api#tag/Start-generating/paths/~1v1~1sound_effect/post)または[動画から音声](/api#tag/Start-generating/paths/~1v1~1video_to_audio/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/sound_effect?modelId=mirelo_sfx_2_0) · [料金](/guides/pricing#price-mirelo_sfx_2_0)

## Runway DevでKling 4.0が使用可能に

Oct 23, 2026 · Models

Kling 4.0（`kling_4`）がRunway Devで使えるようになりました。テキスト、最初のフレーム（途中と最後のフレームは任意）、または画像と動画の参照から動画を生成できます。元の動画の編集もできます。長さは3～30秒（デフォルトは5秒）で、`720p`（デフォルト）または`1080p`です。テキストから動画の出力サイズは、ピクセル単位の`ratio`（たとえば`1280:720`、`940:940`、`1920:1080`）で選びます。`auto_720p` / `auto_1080p`を使うと、モデルが構図を決めます。画像から動画と動画から動画では、autoの値で品質を選べ、構図は入力に合わせます。フレームと参照画像は合わせて10枚までです。参照動画は5本まで、合計30秒以内で、スタイル、動き、カメラの手本にできます。動画から動画では、長さと構図が元の動画に合います。生成した動画には音声が付きます。料金は入力動画なしの場合、1秒あたり720pで15.7クレジット、1080pで23.5です。入力動画がある場合は1秒あたり9.4と14.1クレジットで、出力の長さに、入力動画の合計と出力のうち長いほうを足した秒数にかかります。端数は切り上げます。Kling 4.0は2026年11月30日（UTC）まで20%割引です。入力動画なしで1秒あたり12.56と18.8クレジット、入力動画ありで7.52と11.28クレジットになります。[料金](/guides/pricing)をご覧ください。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4) · [料金](/guides/pricing#price-kling_4)

## Runway DevでNano Banana 2 Liteが使用可能に

Oct 21, 2026 · Models

Nano Banana 2 Lite（`gemini_image3.1_flash_lite`）がRunway Devで使えるようになりました。最大5,500文字のプロンプトから画像を生成するか、最大14枚の参照画像（人物5枚、物9枚まで）で編集します。`outputCount`は1または4です。1Kの出力サイズ10種類に対応しています。料金は画像1枚につき4クレジットで、`outputCount`を掛けます。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=gemini_image3.1_flash_lite) · [料金](/guides/pricing#price-gemini_image3.1_flash_lite)

## Seedance 2.5のMOV出力

Oct 21, 2026 · Models

Seedance 2.5（`seedance2_5`）で、デフォルトの`.mp4`の代わりに`.mov`を受け取れるようになりました。テキストから動画、画像から動画、動画から動画で`outputFormat: "mov"`を設定します。MOVはカラーグレーディングや合成のために色の精度を高く保ち、料金はMP4と同じです。ドラフトのプレビューと仕上げたドラフトは`.mp4`のままです。[プロ向けの出力](/guides/professional-outputs#editorial-containers)をご覧ください。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)のエンドポイントをお使いください。

## Runway DevでSeedream 5.0 Flashが使用可能に

Oct 15, 2026 · Models

Seedream 5.0 Flash（`seedream5_flash`）がRunway Devで使えるようになりました。最大4,000文字のプロンプトから画像を生成、編集します。参照画像は10枚まで、`outputCount`は1～4です。`ratio`は1Kと2Kの`width:height`サイズで、8種類の縦横比（`1:1`、`4:3`、`3:4`、`16:9`、`9:16`、`3:2`、`2:3`、`21:9`）に対応します。`auto_1k` / `auto_2k`にすると、モデルが縦横比を選びます。`outputFormat`は`png`（デフォルト）または`jpeg`です。料金はどちらの解像度でも画像1枚につき2クレジットで、`outputCount`を掛けます。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_flash) · [料金](/guides/pricing#price-seedream5_flash)

## Runway DevでKlingが使用可能に

Oct 13, 2026 · Models

KlingがRunway Devで使えるようになりました。Kling 2.5 Turbo Pro（`kling2.5_turbo_pro`）は、テキストまたは開始フレーム（最後のフレームは任意）から、5秒または10秒（デフォルトは5秒）の動画を生成します。テキストから動画の`ratio`は`1920:1080`（デフォルト）、`1440:1440`、`1080:1920`です（`1280:720`、`720:720`、`720:1280`も引き続き使えます）。画像から動画では入力画像に合わせます。料金は1秒あたり12クレジットです。Kling 3.0 Standard（`kling3.0_standard`）、Kling 3.0 Pro（`kling3.0_pro`）、Kling 3.0 4K（`kling3.0_4k`）は、テキストまたは最初と最後のフレームから3～15秒（デフォルトは5秒）の動画を生成します。音声は任意で（`audio`のデフォルトはtrue）、`providerSettings.multiPrompt`で複数ショットのプロンプトも使えます（最大6区間、合計3～15秒）。テキストから動画の`ratio`は、`1280:720`、`720:1280`、`960:960`（Standard）、`1920:1080`、`1080:1920`、`1440:1440`（Pro）、`3840:2160`、`2160:3840`、`2880:2880`（4K）です。料金は1秒あたり、Standardが音声なしで9クレジット、音声ありで13、Proが12と17、4Kはどちらも43です。Kling O3 Standard（`klingO3_standard`）、Kling O3 Pro（`klingO3_pro`）、Kling O3 4K（`klingO3_4k`）は、同じ縦横比と長さを使います。さらに、画像から動画で最大7枚の参照画像（キーフレームも数に含みます）と、最長10秒のクリップの動画から動画での編集に対応します。O3の料金は1秒あたり13、17、43クレジットで、`audio`が`false`の場合も同じです。Kling O3の動画から動画では、入力動画の秒数に料金がかかります。`cfgScale`（0～1、デフォルトは0.5）は、Kling 2.5 Turbo ProとKling 3.0で使えます。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=kling2.5_turbo_pro) · [料金](/guides/pricing#price-kling2.5_turbo_pro)

## Runway DevでIdeogram 4.5が使用可能に

Oct 12, 2026 · Models

Ideogram 4.5（`ideogram_4_5`）がRunway Devで使えるようになりました。最大10,000文字のプロンプトから、文字が読みやすくレイアウトの整った画像を生成します。参照画像は5枚まで、`outputCount`は1～8です。`ratio`は1Kと2Kの`width:height`サイズ（たとえば`1024:1024`、`2560:1440`、`1440:2880`）、またはモデルに任せる`auto`（デフォルト）です。`preciseEdit: true`を設定すると、構図とサイズを保ったまま1枚目の参照画像を編集します。白黒の`maskUri`を渡すと、黒い部分だけを編集します。`quality`は`very_low`、`low`、`medium`、`high`で、画像1枚につき1、4、8、25クレジットに`outputCount`を掛けます。デフォルトは、参照画像がある場合は`medium`、ない場合は`high`です。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_4_5) · [料金](/guides/pricing#price-ideogram_4_5)

## Runway DevでIdeogram 4.0が使用可能に

Oct 12, 2026 · Models

Ideogram 4.0（`ideogram_4_0`）がRunway Devで使えるようになりました。最大4,000文字のプロンプトから、文字の読みやすい画像を生成するか、1枚の参照画像をリミックスします。`outputCount`は1～4です。`ratio`は9種類の2Kの`width:height`サイズのいずれかです（デフォルトは`2048:2048`、ほかに`2560:1440`、`1440:2560`、`2304:1728`、`1728:2304`、`2496:1664`、`1664:2496`、`3072:1280`、`1280:3072`）。`quality`は`low`、`medium`（デフォルト）、`high`で、画像1枚につき4、7、11クレジットに`outputCount`を掛けます。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_4_0) · [料金](/guides/pricing#price-ideogram_4_0)

## Runway DevでFIBO 1.5が使用可能に

Oct 8, 2026 · Models

BriaのFIBO 1.5（`bria_fibo_1_5`）とFIBO Edit 1.5（`bria_fibo_edit_1_5`）がRunway Devで使えるようになりました。どちらも、ライセンスを得たデータだけで学習しています。FIBO 1.5は、最大10,000文字のプロンプトと、任意の参照画像1枚から画像を生成します。`ratio`は18種類の`width:height`サイズのいずれかで、9種類の縦横比に1MP（たとえば`1024:1024`、`1024:576`）と4MP（たとえば`2048:2048`、`2048:1152`）があります。FIBO Edit 1.5は、最大10,000文字の指示で1～4枚の参照画像を編集し、1MPでレンダリングします。`ratio`を省略する（または`auto`を渡す）と、1枚目の画像の構図を保ちます。サイズを選ぶには画像が2枚以上必要です。どちらも`seed`を任意で指定でき、`outputFormat`は`png`（デフォルト）または`jpeg`です。料金はFIBO 1.5が1MPの画像1枚につき5クレジット、4MPで10クレジット、FIBO Edit 1.5が画像1枚につき5クレジットです。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=bria_fibo_1_5) · [料金](/guides/pricing#price-bria_fibo_1_5)

## Runway DevでNano Banana 2.1が使用可能に

Oct 6, 2026 · Models

Nano Banana 2.1（`nano_banana_2.1`）がRunway Devで使えるようになりました。最大45,000文字のプロンプトから画像を生成します。参照画像は14枚まで（プロンプトで指定できるタグは任意）、`outputCount`は1～4です。`ratio`は1K、2K、4Kの`width:height`サイズで、14種類の縦横比（`1:1`、`2:3`、`3:2`、`3:4`、`4:3`、`4:5`、`5:4`、`9:16`、`16:9`、`21:9`、`1:4`、`4:1`、`1:8`、`8:1`）に合わせて42サイズあります。`thinkingLevel`は`minimal`、`medium`（デフォルト）、`high`です。料金は画像1枚につき1Kで4クレジット、2Kで6、4Kで12で、`outputCount`を掛けます。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_2.1) · [料金](/guides/pricing#price-nano_banana_2.1)

## Runway DevでGrok Imagine Video 1.5 Liteが使用可能に

Oct 1, 2026 · Models

Grok Imagine Video 1.5 Lite（`grok_imagine_1_5_lite`）がRunway Devで使えるようになりました。Grok Imagine Video 1.5をより速く、低コストにしたモデルで、テキストまたは開始フレームの画像から動画を生成します。テキストから動画の`ratio`には、480p、720p、1080pの`width:height`サイズ（たとえば`848:480`、`1280:720`、`1904:1072`）を使います。画像から動画では、`first`のフレーム（`promptImage`）を1枚使い、`ratio`は`auto_480p`、`auto_720p`、`auto_1080p`のいずれかです。出力の縦横比は入力画像に合わせます。1080pは720pでレンダリングしてから高解像度化します。長さは1～15秒です。参照の画像と音声には対応していません。必要な場合は`grok_imagine_1_5`をお使いください。料金は1秒あたり480pで2クレジット、720pで3、1080pで14です。画像から動画の開始フレームには1クレジットが加わります。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=grok_imagine_1_5_lite) · [料金](/guides/pricing#price-grok_imagine_1_5_lite)

## Runway DevでEleven v4が使用可能に

Sep 30, 2026 · Models

Eleven v4（`eleven_v4`）がRunway Devで使えるようになりました。台本に`[laughs]`、`[whispers]`、`[pause]`などの音声タグを入れて、表現豊かな音声を生成できます。台本は最大2,500文字で、Eleven v3と同じRunwayのプリセットの声を使えます。料金は2026年10月12日（太平洋時間）まで1,000文字あたり2.2クレジット、その後は1,000文字あたり5クレジットで、最低1クレジットです。まずは[テキスト読み上げ](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4) · [料金](/guides/pricing#price-eleven_v4)

## Seedance 2.5のドラフトモード

Sep 28, 2026 · Models

Seedance 2.5（`seedance2_5`）がドラフトモードに対応しました。[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)で`draft: true`を渡すと、480pのプレビューを480pの料金で作れます。そのタスクが成功したら、`draftTaskId`だけをテキストから動画に送って1080pに仕上げます。仕上げでは、プレビューのプロンプト、参照、長さ、シード、音声の設定を引き継ぎ、1080pの料金がかかります。プレビューは作成から7日以内に仕上げられます。[Seedance 2.5のドラフトモード](/guides/models#seedance-25-draft-mode)をご覧ください。

## Runway DevでEnhance Frame Rateが使用可能に

Sep 17, 2026 · Models

Enhance Frame Rate（`enhance_frame_rate`）がRunway Devで使えるようになりました。動画を、`24`、`25`、`30`、`48`、`50`、`60`、`120`、`23_98`（23.98 fps）、`29_97`（29.97 fps）、`59_94`（59.94 fps）のいずれかのフレームレートに変換します。入力は最長300秒です。料金は2秒あたり1クレジットです。まずは[動画の高解像度化のエンドポイント](/api#tag/Start-generating/paths/~1v1~1video_upscale/post)で`model: "enhance_frame_rate"`をお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/video_upscale?modelId=enhance_frame_rate) · [料金](/guides/pricing#price-enhance_frame_rate)

## RubyのACEScgシーケンスの基準が元の映像に

Sep 12, 2026 · Models

[`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post)の`hdr_exr_acescg_sequence_1_3`と`hdr_exr_acescg_sequence_2_0`の出力が、元のプレートから作られるようになりました。プレートを逆ACES SDR（Rec.709）Output TransformでACEScgに変換し、Rubyが復元したハイライトの細部を加えます。標準の`ACES - ACEScg`入力トランスフォームで読み込むと、ACES SDRビューでは元の映像が再現され、ACES HDRビューでは同じ場面が復元されたハイライト付きで表示されます。以前のシーケンスは、HDR10の映像をACES 1000-nit Output Transformで逆変換したものでした。HDRビューでは`hdr10`と一致しましたが、SDRビューでは中間調が明るくなり、彩度が下がっていました。`colorimetry.json`サイドカーには`construction: plate-referenced`が記録されるようになりました。Gen-4.5のACEScg出力は変わりません。

## `/v1/video_to_hdr`のアルファチャンネル対応

Sep 11, 2026 · Models

Rubyの[`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post)で、元の動画のアルファチャンネルが保たれるようになりました。アルファのある素材（ProRes 4444、アルファ付きWebM、RGBAコーデック）は自動で検出されるので、リクエストのパラメータは不要です。EXRでの納品（`hdr_exr_sequence`、`hdr_exr_acescg_sequence_1_3`、`hdr_exr_acescg_sequence_2_0`）では、アルファを`A`チャンネルとして書き込みます。`hdr_prores`は、`proresProfile`の設定にかかわらず、アルファプレーンを持つ唯一の種類であるProRes `4444`で届きます。アルファは変更されずにそのまま渡され、乗算済みにはなりません。`hdr10`と`hlg`はアルファを持てないため、アルファなしの動画が届きます。料金は変わりません。

## Runway DevでGPT Image 2.5が使用可能に

Sep 8, 2026 · Models

OpenAIのGPT Image 2.5 Flare（`gpt_image_2_5_flare`）とGPT Image 2.5 Sunburst（`gpt_image_2_5_sunburst`）がRunway Devで使えるようになりました。どちらも最大32,000文字のプロンプトから画像を生成し、参照画像は16枚まで使えます（プロンプトで指定できるタグは任意）。1K、2K、4Kの30種類の`width:height`と`auto`の解像度に対応し、`outputCount`は1～10です。`quality`は`low`、`medium`、`high`（デフォルト）、`xhigh`、`max`です。Sunburstは`background: "transparent"`で透明な背景を返せます。Flareが対応するのは`opaque`と`auto`だけです。料金は品質と解像度に応じて画像1枚につき1～76クレジットで、生成する画像ごとに参照画像1枚につき1クレジットが加わります。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_5_flare) · [料金](/guides/pricing#price-gpt_image_2_5_flare)

## Runway DevでMiniMax H3 Maxが使用可能に

Sep 3, 2026 · Models

MiniMax H3 Max（`h3_max`）がRunway Devで使えるようになりました。テキストプロンプトまたは開始フレームの画像から動画を生成します。最後のフレームのキーフレームは任意です。長さは5～15秒、解像度は`480p`または`768p`です。`promptExpansionMode`で、プロンプトを書いたまま使うか（`disabled`）、短く書き直すか（`balanced`、デフォルト）、時間をかけて書き直すか（`quality`）を選べます。料金は1秒あたり`480p`で5クレジット、`768p`で8クレジットです。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=h3_max) · [料金](/guides/pricing#price-h3_max)

## Seedance 2.5の編集モード

Sep 1, 2026 · Models

Seedance 2.5（`seedance2_5`）の動画から動画が`mode: "edit"`に対応し、入力動画をそのまま変更できるようになりました。編集モードでは`promptText`と`duration: "auto"`が必須で、`ratio`は使えません。入力動画の縦横比が保たれます。[Seedance 2.5の動画から動画のモード](/guides/models#seedance-25-video-to-video-modes)をご覧ください。まずは[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

## ACEScg EXRでの納品

Aug 31, 2026 · Models

[`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post)とGen-4.5のHDR生成で、HDR出力をシーンリファードのACEScg OpenEXRシーケンスとして受け取れるようになりました。ACES 1.3とACES 2.0の両方があり、パイプラインの設定のバージョンに合わせて`outputFormat: "hdr_exr_acescg_sequence_1_3"`または`"hdr_exr_acescg_sequence_2_0"`を選びます。納品される映像は、対応するACES Output Transform（Rec.2100 PQ、1000-nit）で逆変換してACEScgの作業空間に入れるため、フレームをACESで設定したコンポジットにそのまま置けます。標準の`ACES - ACEScg`入力トランスフォームで読み込むと、ACESの表示パイプラインで納品された映像が再現されます。ZIPの構成は`hdr_exr_sequence`と同じ（測色情報と来歴のサイドカー、元に音声があれば`audio.wav`）、料金もほかのHDRプロファイルと同じ1秒あたり20 / 40クレジットです。

## Runway DevでWAN 3.0が使用可能に

Aug 26, 2026 · Models

WAN 3.0（`wan3`）がRunway Devで使えるようになりました。テキストプロンプトまたは開始フレームの画像から、ネイティブ音声付きの動画を最長30秒で生成します。WAN 3.0は参照を使うショット向けに作られています。画像、動画、音声を渡して人物やスタイルを一貫させたり、最初と最後のキーフレームで編集点を固定したりできます。出力は480p、720p、1080pです。料金は1秒あたり480pで5クレジット、720pで10、1080pで20です。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=wan3) · [料金](/guides/pricing#price-wan3)

## Runway DevでMuse Imageが使用可能に

Aug 26, 2026 · Models

Meta Muse Image（`muse_image`）がRunway Devで使えるようになりました。テキストから画像を生成します。参照画像は任意で、渡した場合はプロンプトの説明に沿ってモデルが編集、合成します。プロンプトは最大4,000文字、参照画像は10枚まで、`outputCount`は1～10で、8種類の`width:height`と`auto`に対応します。料金は画像1枚につき1クレジットで、`outputCount`を掛けます。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=muse_image) · [料金](/guides/pricing#price-muse_image)

## Runway APIのSDRからHDRへの変換

Aug 20, 2026 · Models

Ruby（`ruby`）がRunway APIで使えるようになりました。アップロードした動画でも、どのモデルで生成した動画でも、SDR動画を本物のHDRに変換します。形式は、BT.2020の信号情報と測定したHDR10メタデータを持つ10ビットHEVCのHDR10（`outputFormat: "hdr10"`、デフォルト）またはHLG（`"hlg"`）、BT.2020 + PQのProRes `.mov`編集用中間ファイル（`"hdr_prores"`。種類は`proresProfile`で`422`、`422 HQ`、`4444`から選べ、デフォルトは`422 HQ`）、またはハーフフロートOpenEXRフレームの`.zip`（`"hdr_exr_sequence"`）です。EXRは、変換後の信号をリニアBT.2020の光として持つ合成向けの形式で、ZIPには測色情報と来歴のサイドカー、元に音声があれば`audio.wav`も入ります。変換では元の画素と音声が保たれます。色を保つ範囲内の補正で明るさをHDRの余裕まで広げるだけで、何も再レンダリングしません。入力はSDRで（HDRタグの付いた動画は拒否されます）、最長30秒、各辺4096ピクセル未満である必要があります。料金は1秒あたり20クレジット、元が4メガピクセル（およそ4K）を超える場合は1秒あたり40クレジットです。まずは[`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post)のエンドポイントをお使いください。

## Gen-4.5とAleph 2.0のHDR出力形式

Aug 20, 2026 · Models

Gen-4.5のテキストから動画と画像から動画で、`outputFormat`を使ってHDRやポストプロダクション向けの形式を直接受け取れるようになりました。配信用HDRの`hdr10`と`hlg`、10ビットSDRグレーディング用の`sdr_rec709_10bit`、マスタリング品質の`hdr_pq_12bit_master`（12ビットロスレス）、`hdr_prores`（ProRes 422 HQ）、`hdr_png_sequence`（ビット単位で正確な16ビットフレーム）、`hdr_exr_sequence`（リニアBT.2020の光を持つハーフフロートOpenEXRフレーム、コンポジットソフトでそのまま使用可能）があります。HDR出力は後からトーンマッピングしたものではなく、測定したHDR10メタデータ付きでBT.2020にグレーディングした本物のHDRレンダリングです。Aleph 2.0には、10ビットSDRで受け取る`sdr_rec709_10bit`が加わりました。Alephの編集をHDRで受け取るには、続けて[`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post)に通します。これらの形式はアカウントごとに順次使えるようになります。mp4以外の形式では、`prores`と`png_sequence`で1秒あたり5クレジット、10ビット以上のプロファイル（EXRを含む）で1秒あたり20クレジットが加わり、出力が4メガピクセル（およそ4K）を超えると1秒あたり40クレジットになります。まずは[HDR動画を生成する](/guides/professional-outputs#generate-hdr-video)をご覧ください。

## Seedance 2.5の1080p対応

Aug 15, 2026 · Models

Seedance 2.5（`seedance2_5`）が、テキストから動画、画像から動画、動画から動画で1080p出力に対応しました。`1920:1080`（16:9）や`1080:1920`（9:16）などの1080pの`ratio`を渡します。4Kは引き続きSeedance 2.0で使えます。料金は出力1秒あたり68クレジット、入力動画と参照動画1秒あたり34クレジットです。最低料金の80クレジットは変わりません。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [料金](/guides/pricing#price-seedance2_5-1080p)

## Runway DevでGrok Imagine Image 2が使用可能に

Aug 11, 2026 · Models

Grok Imagine Image 2（`grok_imagine_image_2`）がRunway Devで使えるようになりました。テキストから画像を生成します。参照画像は任意です。画像を直接編集したり参照を合成したりする`edit`モード、`low`または`medium`の`quality`（デフォルトは`medium`）、1～4の`outputCount`、1Kと2Kの固定の`width:height`と`auto_1k`、`auto_2k`に対応します。参照画像は3枚までです。料金は品質と解像度に応じて画像1枚につき4～8クレジットで、参照画像1枚につき1クレジットが、出力ごとではなくリクエストごとに1回加わります。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=grok_imagine_image_2) · [料金](/guides/pricing#price-grok_imagine_image_2)

## Runway DevでGrok Imagine Video 1.5が使用可能に

Aug 7, 2026 · Models

Grok Imagine Video 1.5（`grok_imagine_1_5`）がRunway Devで使えるようになりました。テキストまたは開始フレームの画像から動画を生成します。ネイティブ音声、プロンプトで指定できる参照画像、参照音声を任意で使えます。テキストから動画の`ratio`は`1:1`、`16:9`、`9:16`、`4:3`、`3:4`、`3:2`、`2:3`に、`resolution`は`480p`、`720p`、`1080p`（デフォルトは`480p`）に対応します。長さは1～15秒です。参照は画像7枚、音声3本（各3～15秒）までです。参照音声には参照画像が1枚以上必要で、参照画像を使うリクエストは720pまでです。画像から動画では、`first`のフレーム（`promptImage`）を1枚使い、出力の縦横比は入力画像に合わせます。料金は1秒あたり480pで10クレジット、720pで16、1080pで29です。参照の画像または音声1つにつき1クレジットが加わります（画像から動画の開始フレームを含みます）。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=grok_imagine_1_5) · [料金](/guides/pricing#price-grok_imagine_1_5)

## Runway DevでSeedance 2.5が使用可能に

Aug 7, 2026 · Models

Seedance 2.5（`seedance2_5`）がRunway Devで使えるようになりました。テキスト、画像、動画から映画のような動画を生成します。音声の生成は任意で、より多くの参照を使え、480pまたは720pで4～30秒の長さを選べます。テキストから動画は、参照だけでも実行できます（画像、動画、音声の参照が1つ以上あれば`promptText`を省略できます）。動画から動画では`mode: "reference"`（デフォルト）または`mode: "extend"`を使えます。延長には`promptText`が必要で、入力の縦横比に合わせるため`ratio`は指定できません。参照の上限は画像30枚、動画10本、音声クリップ10本です（参照の動画と音声の合計は30秒未満で、動画から動画では動画の枠の1つが`promptVideo`に使われます）。入力動画は480p以上である必要があります。480pでは、縦横比の`864:496`と`496:864`は、表記どおりのピクセル数ではなく標準の854×480 / 480×854で出力されます。料金は出力1秒あたり720pで30クレジット、480pで20です。入力動画と参照動画には、1秒あたり15（720p）または10（480p）クレジットが加わります。参照の画像と音声は無料です。1回の生成につき最低80クレジットかかります。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [料金](/guides/pricing#price-seedance2_5)

## Runway DevでHailuo 3.0が使用可能に

Aug 5, 2026 · Models

Hailuo 3.0（`hailuo3`）がRunway Devで使えるようになりました。テキスト、画像、動画から動画を生成します。キーフレームでの制御、参照画像、参照動画、参照音声に対応します。Hailuo 3.0はテキストから動画、画像から動画、動画から動画の生成モードに対応し、長さは5～15秒、出力は`768P`または`2K`です。料金は1秒あたり`768P`で10クレジット、`2K`で15クレジットで、参照画像1枚につき2クレジットが加わります。参照動画には出力と同じ1秒あたりの料金がかかります（上限15秒）。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=hailuo3) · [料金](/guides/pricing#price-hailuo3)

## Gen-3 Alpha TurboとGen-4 Alephの提供終了

Jul 30, 2026 · Models

Gen-3 Alpha Turbo（`gen3a_turbo`）とGen-4 Aleph（`gen4_aleph`）は、Runway Devで使えなくなりました。これらのモデルIDを使うリクエストは失敗します。Gen-3 Alpha TurboからはGen-4.5（最高品質）またはGen-4 Turbo（最速）に、Gen-4 AlephからはAleph 2.0（`aleph2`）に移行してください。現在の選択肢は[使えるモデル](/guides/models)と[料金](/guides/pricing)をご覧ください。

## Runway DevでEleven v3が使用可能に

Jul 30, 2026 · Models

Eleven v3（`eleven_v3`）がRunway Devで使えるようになりました。台本に`[laughs]`や`[whispers]`などの音声タグを入れて、表現豊かな音声を生成できます。Runwayのプリセットの声はMultilingual v2と同じです。料金は50文字あたり1クレジットで、最低1クレジットです。まずは[テキスト読み上げ](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v3) · [料金](/guides/pricing#price-eleven_v3)

## 組織のワークスペースのレポート

Jul 28, 2026 · Features

エンタープライズプランの組織は、APIプロジェクトに連携したRunwayウェブアプリのワークスペースについて、生成ごとのクレジット使用量と監査ログの履歴を書き出せるようになりました。`/v1/organization/webapp/usage`は生成ごとに1行と、かかったクレジットを返します。`/v1/organization/webapp/audit_logs`は監査の記録を返し、`actions`、`actorEmails`、`workspaceIds`で絞り込めます。1件のイベントの詳細をすべて取得するエンドポイントもあります。まずは[ワークスペースのレポートのガイド](/usage/workspace-reporting)と[Organization APIリファレンス](/api#tag/Organization)をご覧ください。

## Model Router

Jul 23, 2026 · Features

Model RouterがRunway Devで使えるようになりました。ルーティングの設定を一度保存すれば、`configId`で参照するだけで、動画、画像、音声の生成を用途に最も合うモデルに振り分けられます。ルーターは条件に合うモデルに絞り込み、最適化の優先順位（コスト、待ち時間、品質）に沿って1つを選ぶので、モデル名を指定する必要はありません。モデルの許可リストと拒否リスト、種類ごとの任意のクレジット上限（`video`、`image`、`audio`）を設定でき、生成の前に`dryRun`で振り分けの結果を確認できます。まずは[Model Routers](/model-routers)と[Model Router APIリファレンス](/api#tag/Model-Router)をご覧ください。

## Veoのネガティブプロンプト

Jul 10, 2026 · Models

`veo3`、`veo3.1`、`veo3.1_fast`のテキストから動画と画像から動画のリクエストで、任意の`negativePrompt`を使えるようになりました。出力に入れたくないものを説明するテキスト（最大1,000文字）を渡します。省略すると、Runwayのデフォルトのネガティブプロンプトが使われます。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)のエンドポイントをお使いください。

## Runway DevでSeedream 5.0 Liteが使用可能に

Jul 10, 2026 · Models

Seedream 5.0 Lite（`seedream5_lite`）がRunway Devで使えるようになりました。テキストから画像を生成します。参照画像は任意で、複数の画像の融合や対話的な編集に使えます。プロンプトは最大4,000文字、参照画像は14枚まで、`outputCount`は1～4、任意の`outputFormat`は`png`または`jpeg`（デフォルトは`png`）です。`ratio`は2Kと3Kで16種類あり、8種類の縦横比（`1:1`、`4:3`、`3:4`、`16:9`、`9:16`、`3:2`、`2:3`、`21:9`）に対応します。料金は解像度にかかわらず画像1枚につき4クレジットで、`outputCount`を掛けます。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_lite) · [料金](/guides/pricing#price-seedream5_lite)

## Runway DevでSeedream 5.0 Proが使用可能に

Jul 8, 2026 · Models

Seedream 5.0 Pro（`seedream5_pro`）がRunway Devで使えるようになりました。テキストから画像を生成します。参照画像は任意で、複数の画像の融合や対話的な編集に使えます。プロンプトは最大4,000文字、参照画像は10枚まで、`outputCount`は1～4、任意の`outputFormat`は`png`または`jpeg`（デフォルトは`png`）です。固定の`ratio`は1Kと2Kで14種類あり、7種類の縦横比（`1:1`、`4:3`、`3:4`、`16:9`、`9:16`、`3:2`、`2:3`）に対応します。`auto_1k`と`auto_2k`では、決まった解像度でモデルが縦横比を選びます。料金は画像1枚につき1Kで5クレジット、2Kで9クレジットで、`outputCount`を掛けます。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro) · [料金](/guides/pricing#price-seedream5_pro)

## Runway DevでGemini Omni Flashが使用可能に

Jul 1, 2026 · Models

Gemini Omni Flash（`gemini_omni_flash`）がRunway Devで使えるようになりました。テキスト、最初のフレームの画像、または既存の動画から、720pの動画を生成します。音声の生成は任意です。テキストから動画と画像から動画は、横長の`1280:720`または縦長の`720:1280`で3～10秒（デフォルトは5秒）に対応します。動画から動画では最長10秒の入力動画を編集します。出力の長さと向きは入力と同じで、最大5枚の参照画像を編集の手本にできます。料金は、テキストから動画と画像から動画が1秒あたり10クレジット（画像から動画では最初のフレームの画像に1クレジットを追加）、動画から動画が入力動画1秒あたり11クレジットに、参照画像1枚につき1クレジットを加えた額です。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=gemini_omni_flash) · [料金](/guides/pricing#price-gemini_omni_flash)

## Runway DevでSeed Audio 1.0が使用可能に

Jun 30, 2026 · Models

Seed Audio 1.0（`seed_audio`）がRunway Devで使えるようになりました。テキストから音声と効果音を生成します。最長30秒の参照音声を任意で渡し、出力の手本にできます。Seed Audio 1.0は最長120秒の音声を生成でき、WAV、MP3、Ogg Opus形式で出力できます。料金は1秒あたり0.25クレジットで、1回の生成につき最低5クレジットです。まずは[テキスト読み上げ](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post)、[効果音](/api#tag/Start-generating/paths/~1v1~1sound_effect/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_speech?modelId=seed_audio) · [料金](/guides/pricing#price-seed_audio)

## Runway DevでSeedance 2.0 Miniが使用可能に

Jun 26, 2026 · Models

Seedance 2.0 Mini（`seedance2_mini`）がRunway Devで使えるようになりました。テキスト、画像、動画から動画を生成します。キーフレームでの制御、参照画像、参照動画、音声の生成に対応します。Seedance 2.0 Miniは画像から動画、テキストから動画、動画から動画の生成モードに対応し、長さは4～15秒、出力は480pまたは720pです。料金は1秒あたり16クレジットで、1回の生成につき最低64クレジットです。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_mini) · [料金](/guides/pricing#price-seedance2_mini)

## Ad Localizationレシピ

Jun 25, 2026 · Features

Ad Localizationレシピ（`ad_localization`）がRunway Devで使えるようになりました。ビジュアルとレイアウトを保ったまま、既存の広告画像を目的の言語にローカライズします。料金はローカライズした画像1枚につき21クレジットです。まずは[Ad Localizationレシピ](/recipes/ad-localization)のガイドと[APIリファレンス](/api#tag/Recipes/paths/~1v1~1recipes~1ad_localization/post)をご覧ください。

## Seedance 2.0の4K対応

Jun 24, 2026 · Models

Seedance 2.0（`seedance2`）が4K出力に対応しました。[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントで、新しい4Kの`ratio`を6種類使えます。`3840:1646`（21:9）、`3840:2160`（16:9）、`3840:2880`（4:3）、`3840:3840`（1:1）、`2880:3840`（3:4）、`2160:3840`（9:16）です。これまでの480p、720p、1080pも引き続き使え、`ratio`のデフォルトは`1280:720`のままです。4Kの生成の料金は1秒あたり150クレジットです。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [料金](/guides/pricing#price-seedance2-4k)

## Magnific Video Upscaler

Jun 11, 2026 · Models

Magnific Video Upscaler（`magnific_video_upscaler_creative`）がRunway Devで使えるようになりました。最長30秒の入力動画を、`720p`、`1k`、`2k`（デフォルト）、`4k`の解像度に高めます。クリエイティビティ、シャープネス、スマートグレイン、フレーバー、フレームレートの向上を任意で調整できます。[動画の高解像度化のエンドポイント](/api#tag/Start-generating/paths/~1v1~1video_upscale/post)では、必ず`model`を`magnific_video_upscaler_creative`に設定してください。料金は出力フレームごとにかかります。[動画の高解像度化の料金](/guides/pricing#video-upscale-pricing)をご覧ください。

## Runway DevでSeedance 2.0 Fastが使用可能に

Jun 5, 2026 · Models

Seedance 2.0 Fast（`seedance2_fast`）がRunway Devで使えるようになりました。テキスト、画像、動画から、より速く動画を生成します。キーフレームでの制御、参照画像、参照動画、音声の生成に対応します。Seedance 2.0 Fastは画像から動画、テキストから動画、動画から動画の生成モードに対応し、長さは4～15秒、出力は480pまたは720pです。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)、[動画から動画](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_fast) · [料金](/guides/pricing#price-seedance2_fast)

## Runway DevでAleph 2.0が使用可能に

Jun 2, 2026 · Models

Aleph 2.0がRunway Devで使えるようになりました。テキストプロンプトと、特定の時点に置いた任意のキーフレーム画像で、既存の動画を編集します。Aleph 2.0は2～30秒の入力動画、最大5枚のキーフレーム画像、任意のコンテンツモデレーション設定に対応します。[動画から動画のエンドポイント](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)で、モデルID`aleph2`をお使いください。`aleph2_alpha`のIDも、非推奨の別名として引き続き使えます。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/video_to_video?modelId=aleph2) · [料金](/guides/pricing#price-aleph2)

## HappyHorse 1.0

May 29, 2026 · Models

HappyHorse 1.0（`happyhorse_1_0`）がRunway Devで使えるようになりました。テキストまたは最初のフレームの画像から、3～15秒の動画を生成します。テキストから動画は、720pと1080pの10種類の出力サイズに対応します。画像から動画では入力の縦横比が保たれ、動きのプロンプトを任意で使えます。まずは[テキストから動画](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)、[画像から動画](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=happyhorse_1_0) · [料金](/guides/pricing#price-happyhorse_1_0)

## Runway DevでSeedance 2.0が使用可能に

May 28, 2026 · Models

Seedance 2.0がRunway Devで使えるようになりました。テキスト、画像、動画から高品質な動画を生成します。キーフレームでの制御、参照画像、参照動画、音声の生成に対応します。Seedance 2.0は画像から動画、テキストから動画、動画から動画の生成モードに対応し、長さは4～15秒です。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [料金](/guides/pricing#price-seedance2)

## Gemini 3 Pro Image（Nano Banana Pro）

Apr 30, 2026 · Models

Nano Banana Proとしても知られるGemini 3 Pro Image（`gemini_image3_pro`）が、Runway Devで使えるようになりました。最大5,500文字のプロンプトと最大14枚の参照画像から、1K、2K、4Kの解像度と10種類の縦横比で画像を生成します。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=gemini_image3_pro) · [料金](/guides/pricing#price-gemini_image3_pro)

## GPT Image 2

Apr 23, 2026 · Models

OpenAIのGPT Image 2（`gpt_image_2`）がRunway Devで使えるようになりました。参照画像は16枚まで使え（プロンプトで指定できるタグは任意）、1K、2K、4Kの30種類の`width:height`と`auto`の解像度に対応します。料金は解像度と品質で段階的に変わります。`gpt_image_1`と違い、透明な背景には対応していません。まずは[テキストから画像](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)のエンドポイントをお使いください。

[プレイグラウンドで試す](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2) · [料金](/guides/pricing#price-gpt_image_2)

## Runway DevでGen-4.5が使用可能に

Feb 10, 2026 · Models

Gen-4.5がRunway Devで使えるようになりました。テキストだけ、または画像から、より高い品質と制御で高品質な動画を生成します。Gen-4.5はテキストから動画と画像から動画の両方の生成モードに対応し、長さは2～10秒です。詳しくは[Gen-4.5の発表](https://runwayml.com/research/introducing-runway-gen-4.5)をご覧ください。

## ElevenLabsの音声クリーンアップ

Oct 16, 2025 · Models

ElevenLabsのVoice Isolationを、Runway Devで直接使えます。どんな録音からでも背景の雑音を取り除き、くっきりとした明瞭な声を取り出します。映画、ポッドキャスト、インタビューの制作のために作られています。

## ElevenLabsの音声の吹き替え

Oct 16, 2025 · Models

ElevenLabsのDubbingを、Runway Devで直接使えます。話し手の元の声の特徴と感情の調子を保ったAI生成音声で、コンテンツを29の言語に翻訳します。

## Google Veo 3.1

Oct 15, 2025 · Models

Google Veo 3.1のテキストから画像と画像から動画が、Runway Devで使えるようになりました。最初と最後のキーフレーム、新しい「参照から動画」機能、1080pのフル出力への対応により、さらに高い忠実度と制御で生成できます。詳しくは下のリンクをご覧ください。

## ElevenLabsのテキストから効果音

Oct 8, 2025 · Models

Runwayの動画モデルで、生成の長さを自由に選べるようになりました。Runway Devで、Gen-4 Turboを使って2～10秒の好きな長さを選べます。料金は生成した分だけです。

## 生成の長さを自由に選択

Oct 8, 2025 · Models

Runwayの動画モデルで、生成の長さを自由に選べるようになりました。Runway Devで、Gen-4 Turboを使って2～10秒の好きな長さを選べます。料金は生成した分だけです。

## テキスト読み上げ

Sep 25, 2025 · Models

本日から、ElevenLabsのMultilingual v2テキスト読み上げをRunway Devで直接使えます。声の品質と個性を一貫して保ちながら、感情のこもった自然な音声を29の言語で生成します。

## APIプレイグラウンド

Sep 24, 2025 · Features

本日、Runway Devプレイグラウンドを公開します。開発者が本番に移る前に、組み込みを試して磨き上げられる、新しいインタラクティブな環境です。自信を持って作り、より速く公開できます。Runway Devプレイグラウンドは、最新のモデルをすべて備えた完全なサンドボックス環境です。

## サードパーティのモデル

Sep 23, 2025 · Models

厳選したサードパーティのモデルが、Runway Devで使えるようになりました。Runwayでの創作を、さらに強力で思いどおりにするためのモデルです。まずはGoogle Veo3とNano Banana（gemini_2.5_flash）から始まります。

## Runway DevでGen-4 Image Turboを提供開始

Aug 19, 2025 · Models

Runwayで最も速い画像モデルをご紹介します。参照画像を使って10秒以内に生成します。Gen-4 Image Turboの料金は通常版の2.5～4分の1で、標準のGen-4 Imageの生成と比べて93.3%のDreambench++品質スコアを達成しています。

## Runway DevでAlephが使用可能に

Aug 1, 2025 · Models

[Aleph](https://runwayml.com/research/introducing-runway-aleph)がRunway Devで使えるようになりました。動画を編集、変換、生成するまったく新しい方法を、アプリ、製品、プラットフォーム、ウェブサイトに直接組み込めます。

## Runway DevでAct-Twoが使用可能に

Jul 21, 2025 · Models

Act-TwoがRunway Devで使えるようになりました。Runwayの最も高度なモーションキャプチャを、アプリ、製品、プラットフォーム、ウェブサイトに直接組み込めます。

## Runway MCPサーバー

Jun 13, 2025 · Features

Runwayの[MCPサーバー](https://github.com/runwayml/runway-api-mcp-server)をGitHubで公開しました。Claudeや、MCPに対応したほかのアシスタントをRunwayの生成機能に直接つなぎ、自動化されたワークフローの中で動画や画像などを生成するAIエージェントを作れます。

## Runway DevでGen-4 Imageを提供開始

May 16, 2025 · Models

Gen-4 ImageがRunway Devで使えるようになりました。その強力なマルチモーダル生成機能を、だれでもアプリ、製品、プラットフォーム、ウェブサイトに直接組み込めます。
