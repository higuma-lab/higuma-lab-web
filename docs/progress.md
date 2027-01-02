# 進捗

セッションの開始時に読む。各フェーズ・各作業の終わりに更新してコミットする。
方針は [decisions.md](decisions.md)、設計は [design.md](design.md) を参照。

## 現在地

- Phase 1〜9 はすべて完了（2026-10-09）。今は公開に向けて、作業を1件ずつ片付ける段階（D-037。進め方は CLAUDE.md「Phase 9 の後の作業」）
- 基本デザインの 1 件目（サンプルサイト）を仮の URL で公開し、Works と料金のページに反映した（D-049）
- 2 件目のサンプル（架空の整体院）を公開し、基本デザインをテンプレートにした。Works に追加し、作業時間の見込みを直した（D-050）
- ドメインを取得し、AWS の構築を手順5（デプロイ用のロール）まで終えた。Zoho Mail で `info@`・`support@` の送受信ができる（2026-10-19）
- **サイトを公開した（2026-10-29、https://higuma-lab.jp）**。リポジトリも Public にした。初回のデプロイは OIDC の sub が不変の ID 付きの形式だったため失敗し、信頼条件を合わせて通した（#49）
- **NoteFlip が Microsoft Store で公開された（2026-12-14、ストアでの名前は NoteFlip Score Viewer）**。Works を「公開中」にし、ストアのページへのリンクとスクリーンショットを入れ、SNS で 2 回目の告知をした（2026-12-15）

## 公開までの順番

Partner Center の登録を待たずに、サイトを先に公開する（D-056）。NoteFlip の提出までにプライバシーポリシーの URL が開ければよい（D-024）。各項目の詳細は下の「作業の一覧」と `docs/operations.md` 9章。

1. **並行して進めるもの**（順番は問わない）
   - [x] オーナー：GitHub の設定のうち、手順6 の 1（environment）・3（ブランチ保護）・4（Dependabot）（2026-10-21）
   - [x] オーナー：決めること（ライセンス → D-057、正規 URL → apex で確定、Cloudflare Web Analytics → 使う。D-006）（2026-10-21）
   - [x] オーナー：Cloudflare の Web Analytics に `higuma-lab.jp` を追加し（JS スニペットの方式）、トークンを控える（2026-10-21）
   - [x] オーナー：NoteFlip のページの突き合わせ（2026-10-21。#38）
   - [x] オーナー：SNS のプロフィールのうち、サイトの URL 以外（アイコンと X のヘッダーは `docs/content/brand/`、名前、紹介文）。勤務先や経歴を推測させる内容は書かない（2026-10-22。位置情報は「日本（オンラインで対応）」、サイトの URL は公開の当日）
   - [x] Claude Code：「TODO:」の確認（2026-10-22）。残りは公開の PR（制定日・記事）、公開の後（GitHub のリンク）、NoteFlip の Store の公開後（ストアの URL）で解消するものだけ
2. **構築記録の記事を仕上げる**：AWS の構築（手順0〜5）の段落を足し（2026-10-23、Claude Code）、オーナーが自分の言葉に直した（2026-10-23）。数値は 4 で公開時点のものにする
3. [x] **点検**：content-reviewer・site-auditor は済み（2026-10-23。重大 0、要修正は直したか公開の PR で直す。D-059）。外部リンクは 9 件とも開けた。Lighthouse はトップ・制作物・About の 3 ページともモバイルで 4 項目 100 点（2026-10-23）。iPhone の Safari は端末がないため未確認（下の作業の一覧）
4. [x] **公開の PR**（Claude Code。2026-10-29、#46。公開日 2026-10-29）：プライバシーポリシーの制定日、記事を `draft: false` にして公開日と数値を入れる、RSS の追加、Webサイト制作の指導・サポートの説明に構築記録の記事へのリンクを足す（D-058）、記事の公開時点で古くなる文（自動公開がまだ動かない、請求額、10 月 9 日時点の件数）、Works「ひぐま開発室 Webサイト」の「AWS は準備中」「公開前に解消します」と状態（開発中→公開中）、公開される `docs/` の勤務先の規程に触れた文を中立な言い方に、履歴に個人情報・秘密情報がないことの確認。オーナーがマージする（Variables を登録する前なので、まだデプロイされない）
5. **公開の当日**（オーナー）
   1. [x] リポジトリを Public にし、外部からの PR のワークフローに承認を必要とする設定にする。`main` のルールと environment の制限が効いていることを確かめる（無料のプランでは、非公開のリポジトリでは効かないため、公開してから効く）
   2. [x] 手順6 の 2（Variables。`PUBLIC_CF_ANALYTICS_TOKEN` も登録する）→ 5（初回のデプロイ）（2026-10-29。1 回目は OIDC の信頼条件の不一致で失敗 → #49 と `cdk deploy HigumaLabGithubOidc` で解消）
   3. [x] 手順7 の確認：ステータス・リダイレクト（www・末尾のスラッシュ・http）・ヘッダー・404・CSP・アクセス解析の読み込みは Claude Code が確認済み（2026-10-29）。`info@`・`support@` の送受信と Android の Chrome での表示はオーナーが確認（2026-10-29）。iPhone の Safari は端末がないため未確認
   4. [x] Search Console に登録し、サイトマップを送る（2026-12-07。#63。ドメインのプロパティ。サイトマップは `https://higuma-lab.jp/sitemap-index.xml` と URL を全部入れる）。`infra/config/mail.ts` には、登録に使わなかったアカウントの以前の値（`ENhx0z37...`）も残している（2026-12-07、オーナーが残すと決めた）。消すことにしたら、そのアカウントの Search Console からプロパティを削除してから値を外し、`HigumaLabDns` をデプロイする
   5. [x] SNS のプロフィールにサイトの URL を入れ、1 回目の告知（サイトの公開、できること、モニター募集、構築記録の記事）（2026-10-29）
6. **公開の後**
   - [x] Claude Code：GitHub のリンクを `src/config/social.ts` と Works に入れる、手順書の Actions の設定の画面の名前を直す（2026-10-29）。Works から構築記録の記事へのリンクは #46 で済み
   - オーナー：最初の請求額（手順6〜7 の分は `build-log.md` に記録済み）。本番の URL での Lighthouse（任意）
7. **NoteFlip**（DUNS の取得の後）：Partner Center の登録 → 名前の予約 → 提出 → 審査 → Store に公開。Store の公開後に、ストアの URL・スクリーンショットを Works に入れて、SNS で 2 回目の告知
   - [x] Store に公開（2026-12-14）、Works にストアの URL を入れた（2026-12-14）
   - [x] スクリーンショットを Works の `cover` に入れる（2026-12-15）
   - [x] オーナー：SNS で 2 回目の告知（2026-12-15、X と Instagram）

## 作業の一覧

作業が終わったら、ここを更新してコミットする。大きさ（小・中・大）は CLAUDE.md の表による。

### Claude Code の作業

- [x] プロフィールの経歴の記載を見直す（小、D-037）
- [x] NoteFlip のストア用ページにバックアップと復元の記述を反映（小。NoteFlip `6de9ae8` の内容。サポートの FAQ 追加、プライバシーポリシーの1文と最終更新日 2026-10-13）
- [x] NoteFlip のサポートにドラッグ＆ドロップでの取り込みを反映（小。NoteFlip F-12a・F-12b、ADR 0005 追補 DI。日英の FAQ を 1 問追加。プライバシーポリシーは変更なし。2026-11-17）。マージして公開したら、NoteFlip の `docs/store/README.md`「higuma-lab-web に未反映の変更」からこの項目を消す
- [x] NoteFlip のストア用ページに Microsoft Store での名前（NoteFlip Score Viewer）を反映（小。NoteFlip 0-4、ADR 0008 追補 S2。プライバシーポリシーとサポートの冒頭（日英）に 1 文、プライバシーポリシーの最終更新日 2026-12-08。2026-12-08）。マージして公開したら、NoteFlip の `docs/store/README.md`「higuma-lab-web に未反映の変更」からこの項目を消す
- [x] NoteFlip のプライバシーポリシーの子どもの節の見出しを本文に合わせる（小。「お子様の個人情報」／"Children's privacy"。中身は同じなので最終更新日は変えない。2026-12-08）
- [x] ChordSwap（Android・Windows のパズルゲーム）のプライバシーポリシーとサポート（日英）を追加（中。harmony-tile の `docs/release/store/` の `a304990` から写した。`privacy.en.md` の `description` を短くし、プライバシーポリシーの保存する設定に「構成音を表示するかどうか」を足し、概要の「利用状況の分析」の文の主語をはっきりさせて、最終更新日を 2026-12-14 にした。2026-12-14）。harmony-tile の下書きにも同じ変更を入れた（`88c5722`）
- [x] ChordSwap（Android 版）の AdMob 用に `public/app-ads.txt` を追加（小。中身は harmony-tile の `docs/release/admob.md` の表の 1 行。2026-12-14）
- [x] ChordSpot（Android・Windows の耳トレゲーム）のプライバシーポリシーとサポート（日英）を追加（中。harmony-ear の `docs/release/store/` の `6b73577` から写した。`privacy.en.md` の `description` をサイトの上限（160 文字）に収まるように短くし、content-reviewer の点検を受けて、利用状況の分析の文を ChordSwap に合わせ、保存する設定とボタンの名前などをアプリに合わせた。同じ変更を harmony-ear の下書きにも入れた。2026-12-19）。AdMob のパブリッシャー ID は ChordSwap と同じなので、`app-ads.txt` は変えない
- [x] Works に ChordSwap を追加し、プライバシーポリシーとサポートへリンク。サイトのプライバシーポリシーのアプリの例にも並べる（中。紹介文は harmony-tile の `CLAUDE.md` と `docs/release/` から。状態は「公開予定」。公開日・ストアの URL・スクリーンショットは決まったら追記。2026-12-14）
- [x] ChordSwap の Windows 版が Microsoft Store で公開された（2026-12-17）。Works を「公開中」にし、ストアのページへのリンクを入れた（小。2026-12-19）。残りは Google Play のリンク（公開後）とスクリーンショット
- [x] ChordSwap の Android 版が Google Play で公開された（2026-12-19 に確認）。Works に Google Play のページへのリンクを足した（小。2026-12-20）。残りはスクリーンショット
- [x] ChordSwap のスクリーンショットを Works に入れた（小。2026-12-20）。`cover` は盤面の部分、本文の冒頭にプレイ・クリア・デイリーパズルの 3 画面を並べた画像。元は Google Play に出している日本語の画面
- [x] X のヘッダー画像を 5:2（3000×1200）に作り直した（小。X の表示が 3:1 から変わり、1500×500 では左右が切れるため。`scripts/sns/x-header.mjs` と `docs/content/brand/x-header-3000x1200.png`。2026-12-24）。X への設定はオーナー
- [x] Works に ChordSpot を追加し、ストアの 2 つのページ、プライバシーポリシー、サポートへリンク（中。2027-01-01。原本は harmony-ear の `docs/release/store/works.md`。Google Play と Microsoft Store で公開されたのを確かめてから載せた。画像は ChordSwap と同じ作りで、`cover` は正解した画面の一部、本文の冒頭に 3 画面を並べた画像）
- [x] ClefChase（Android・Windows の譜読みゲーム）のプライバシーポリシーとサポート（日英）を追加（中。原本は ClefDash リポジトリの `docs/release/store/`。文章は変えず、プライバシーポリシーの最終更新日だけを 2027-01-01 にした。アプリは未公開なので、Works にはまだ載せない）。AdMob のパブリッシャー ID は ChordSwap と同じなので、`app-ads.txt` は変えない
- [x] ClefChase のプライバシーポリシー（日英）の「設定」に、答えるボタンの形を足した（小。2027-01-02。アプリに設定が 1 つ増えたため）
- [x] サイトのプライバシーポリシーのアプリの一覧を、アプリ用ページのデータから作るようにした（中、D-060。本文のアプリ名の手書きをやめ、末尾に一覧。改定日は変えない。2026-12-14）
- [x] 対応地域・経験年数・打ち合わせの方法を反映（小、D-039）
- [x] 料金・無料相談の範囲・モニター募集を反映（中、D-040）
- [x] Webサイト制作の「基本デザイン」の 1 件目（架空のパン屋のサンプルサイト。D-048・D-049。進捗は `site-template` の `docs/`）
  - [x] Works にサンプル制作として追加、料金のページで「基本デザイン」と書く（中、D-049）
  - [x] Works のリンク（こむぎと湯気・からだ休符の 2 件）を `higuma-lab.jp` のサブドメイン（`<店名>.sample.higuma-lab.jp`）に差し替える（2026-10-19、D-051）。2 つのサンプルのリポジトリの URL の差し替えは、それぞれのリポジトリの PR
  - [x] 2 件目のサンプル（別の業種）で、基本デザインを使い回せるか確かめる（2026-10-18、D-050。Works に追加）
  - [x] お店の方が自分で更新できる仕組みを、Webサイト制作のプランに含めるか決める：希望する方に含める（2026-10-19、D-053）
- [x] 画面の「TODO:」の解消：プライバシーポリシーの制定日と構築記録の記事（公開の PR）、GitHub のリンク（公開の後）、NoteFlip のストアの URL（2026-12-14）
- [ ] 構築記録の記事（中、D-016・D-038）：下書き（`draft: true`）に AWS の構築（手順0〜5）の段落を足し、オーナーが言い回しを直した（2026-10-23）→ 公開前の点検 → サイトの公開時に数値を最新にして公開、RSS を追加（D-034）
- [x] 公開前の点検：site-auditor・content-reviewer（2026-10-23、D-059）
- [ ] iPhone の Safari での表示の確認（オーナーは iPhone を持っていない。E2E は Chromium だけ。iPhone を持つ人に見てもらうか、Safari に起因する表示の不具合の連絡があったときに直す）
- [x] Phase 8 で見送った提案：Dependabot と CDK の推奨 feature flags は採用、OIDC の sub に ref を含めるのと解析ありのビルドで E2E は見送り（D-044・D-045）
- [ ] Works の種別で絞り込むページ（中。Works が 6〜8 件以上になったら。decisions.md の TODO）
- [ ] Node.js 26 への移行（中、`chore/...`。2027 年春ごろ、主な依存が 26 を推奨・24 のサポートをやめたとき、24 のサポート終了（2028-04-30）の半年前のどれかで。D-031）：CI・デプロイのワークフローの `node-version`、`engines`、手元を一度にそろえ、ビルドと E2E で確かめる

### オーナーの作業

- [x] ドメイン `higuma-lab.jp` の取得（2026-10-19。`higuma-lab.com` も合わせて取得）
- [x] `higuma-lab.com` の扱い：転送せず持っておくだけ（2026-10-19、D-054）
- [x] `higuma-lab.com` のなりすまし対策：お名前.com の DNS に null MX（`0 .`）・SPF（`v=spf1 -all`）・DMARC（`_dmarc` に `v=DMARC1; p=reject`）を置いた（2026-10-20、公開の DNS で反映を確認。D-054）
- [ ] 両ドメインの更新の料金を確かめる（取得はキャンペーンの価格だった）。`.com` を更新するかは更新の時期に決める
- [ ] AWS の構築（`infra/README.md` の手順0〜7）：手順0〜5 は完了（2026-10-19。証明書・S3・CloudFront・デプロイ用のロールまで。バケットは空）。手順6 の 1・3・4 は完了（2026-10-21）。**手順6 の 2（Variables）と 5（初回のデプロイ）は、公開前の点検の後**（登録すると `main` へのマージで公開される）
- [ ] GitHub：environment `production`（main のみ）・`main` のルール（Rulesets）・Dependabot の alerts とセキュリティ更新は設定済み（2026-10-21）。無料のプランのため、ルールと environment の制限はリポジトリを Public にしてから効く。残りは Variables（`infra/README.md` 手順6 の 2）
- [x] Zoho Mail の登録と `support@` の別名作成（2026-10-19。所有確認・MX・SPF・DKIM は `infra/config/mail.ts`、表示名と署名は事業の名前、D-004・D-025）
- [ ] DMARC の監視（`p=none` で開始。レポートで問題がなければ `quarantine` → `reject` に強める）
- [ ] NoteFlip リポジトリの更新（指示文は渡し済み、D-024）
- [ ] 素材の用意（`docs/content/README.md` のチェックリスト）
- [x] 構築記録の記事：下書きの言い回しを自分の言葉に直す（2026-10-23）（インタビューは回答済み、D-038）
- [ ] AWS の構築作業のメモ：手順0〜5 とメールの分は `build-log.md` に記録済み（2026-10-23）。残りは手順6〜7 と、最初の請求額
- [x] リポジトリのライセンス：All rights reserved（2026-10-21、D-057。`LICENSE` と README）
- [ ] 公開前のチェックリスト（`docs/operations.md` 9章）
- [x] Node.js を最新の 24 LTS に更新（2026-10-23、24.22.1。D-031）：winget の `OpenJS.NodeJS.LTS` の 24.22.1 に入れ替え、`winget pin` で 24 系統に固定する（`winget uninstall --id OpenJS.NodeJS` → `winget install --id OpenJS.NodeJS.LTS --version 24.22.1` → `winget pin add --id OpenJS.NodeJS.LTS --version "24.*"`。今の `OpenJS.NodeJS` のまま上げると 26 になる）
- [x] 仮の文面の確認：サービス6件（`src/content/services/`）、特徴・ご相談の流れ・FAQ（`src/data/home.ts`）、About（`src/pages/about.astro`、`src/data/profile.ts`）、プライバシーポリシー（`src/content/pages/privacy.md`）（2026-10-15 確定、D-042・D-043）
- [x] AI のクローラーを robots.txt で許可するか：全部許可（2026-10-19、D-052）
- [x] SNS の URL：X・Instagram は設定済み（2026-10-15、`src/config/social.ts`、D-012）。GitHub はリポジトリの公開後
- [ ] プライバシーポリシーの制定日を公開日に入れる（`src/content/pages/privacy.md`。アクセスログは保存しないことに決定、D-043）
- [x] 正規 URL は apex（`https://higuma-lab.jp`）で確定（2026-10-21、D-003）
- [x] NoteFlip のスクリーンショット（2026-12-15。公開時期とストアの URL は 2026-12-14 に Works に反映済み）
  - 順番：サイトを公開（審査でプライバシーポリシーの URL が開ける必要がある。D-024。DUNS の取得を待つ間に先に公開する）→ Partner Center で名前を予約（Store ID が決まる。予約には期限があるので確認する）→ 提出（公開のしかたは「手動」か「日時の指定」）→ 審査 → Store に公開。サイトの公開から Store への公開までの間、Store のリンクは出さない
- [x] 未確定の情報：対応地域・経験年数・打ち合わせの方法は D-039、料金は D-040、スキルとアプリの対応プラットフォームは D-041 で確定
- [x] プロフィールの経歴の記載が、公開してよい範囲に収まっているかの確認（2026-10-15 確認済み）
- [x] NoteFlip：2台目の PC に同じ Microsoft アカウントで入れ、購入済みとして起動するかを実機で確認（9-5 の購入テストのとき。2026-12-15、オーナーが確認し、文を戻した）。確認できたら、サポート（日英）と Works の「購入は Microsoft アカウントに紐付きます」を「同じアカウントなら別の PC でも買い直さずに使えます」に戻してよい（D-059）
- [x] NoteFlip のページの突き合わせ（2026-10-21）：数値・技術・試用 7 日・通信の書き分けは NoteFlip の ADR・計測・roadmap で裏付けあり。プライバシーポリシーの「設定」をアプリのコードに合わせ（譜めくりのキー、鉛筆）、「販売しています」を「Store を通じて提供します」に直した（日英、最終更新日 2026-10-21）。返信の目安「数日以内」はそのまま

## メモ

- インフラのコマンド：`cd infra` で `npm test`・`npm run check`・`npm run synth`（AWS に接続しない。値は `infra/.env` か環境変数）
- 実環境の作業（AWS アカウント・DNS・GitHub の設定）は行わない。オーナーが `infra/README.md` の手順で行う
- OGP 画像などを作り直すとき：`node scripts/ogp/build.mjs`（D-034）
- Markdown（`src/content/`）の HTML コメント（`<!-- -->`）は公開ページの HTML にそのまま出る。オーナー向けのメモや TODO は書かず、この作業の一覧で管理する（front matter の YAML コメントは出ない）
- 画面に点線枠の「TODO:」が出ている箇所は、オーナーの確認・情報待ち。公開前にすべて解消する
- ローカル確認：`.claude/launch.json` の `astro-dev`（開発サーバー、4321 番。下書きも表示）と `astro-preview`（ビルド結果、4323 番。`npm run build` の後に使う）。E2E は 4322 番を使うので、ほかのサーバーに 4322 番を使わせない

## 素材の場所

- ロゴ：`src/assets/brand/`（生成スクリプトは `scripts/brand/`、SNS 用 PNG は `docs/content/brand/`。X のヘッダーは `scripts/sns/x-header.mjs`）
- マスコット：`src/assets/mascot/`
- ChordSwap のストア用ページ：`src/content/apps/chordswap/`
- ChordSpot のストア用ページ：`src/content/apps/chordspot/`（原本は harmony-ear の `docs/release/store/`）
- ClefChase のストア用ページ：`src/content/apps/clefchase/`（原本は ClefDash リポジトリの `docs/release/store/`）
- NoteFlip のストア用ページ：`src/content/apps/noteflip/`（原本。更新方法は `docs/content/apps/noteflip/README.md`）

## 完了したフェーズ

| フェーズ | 完了日 | 主な成果 |
|---|---|---|
| 準備 | 2026-10-08 | CLAUDE.md、要件、決定事項、レビュー用サブエージェント |
| Phase 1〜2 | 2026-10-08 | `docs/design.md`、git 初期化、非公開リポジトリ作成 |
| ロゴ・ブランド | 2026-10-08 | シンボル・ロゴ一式・マスコット（D-019〜D-021） |
| NoteFlip のページ方針 | 2026-10-08 | D-024、D-025、原稿の取り込み |
| Phase 3 | 2026-10-08 | `docs/design.md` 12章、見本 HTML、D-026〜D-030（配色・フォント・コピー・ラベル・アプリ用ページ） |
| Phase 4 | 2026-10-08 | Astro 7 の初期化、Lint・Formatter、トークン CSS、共通レイアウト・部品、コンテンツのスキーマ（D-031、D-032） |
| Phase 5 | 2026-10-09 | 全ページ・データ・NoteFlip のアプリ用ページ、content-reviewer の指摘を反映（D-033） |
| Phase 6 | 2026-10-09 | サイトマップ・robots.txt・構造化データ・OGP 画像・CSS の1ファイル化、site-auditor の指摘を反映（D-034） |
| Phase 7 | 2026-10-09 | Vitest 24件・E2E 79件（axe 含む）・リンク切れチェック、メールの案内文、site-auditor の指摘を反映（D-035） |
| Phase 8 | 2026-10-09 | CDK 4スタック・CloudFront Function・CI/デプロイのワークフロー・構築手順書、infra-reviewer の指摘を反映（D-036） |
| Phase 9 | 2026-10-09 | README・運用手順・Works の本文・構築記録の下書き、content-reviewer の指摘を反映 |
