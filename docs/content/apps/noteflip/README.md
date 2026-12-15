# NoteFlip のストア用ページ

NoteFlip（Windows 向け楽譜 PDF ビューアー）の Microsoft Store 用ページ。D-024 により、このリポジトリを原本とする。

- 取り込み元：`higuma-lab/NoteFlip` の `docs/store/site/`（コミット `1a16e11`、2026-10-08 時点）
- **Phase 5 でサイトのコンテンツに移した。原本は `src/content/apps/noteflip/`**（Jekyll の変数はサイトの設定値に置き換え済み。取り込み時の原稿は git の履歴にある）
- 2026-10-13：NoteFlip `6de9ae8`（バックアップと復元、F-6f）の変更を反映。Jekyll の見出し ID の記法 `{#backup}` は Astro の Markdown では使えないため、生の `<h3 id="backup">` にした
- 2026-10-13：上の反映に続けて、このリポジトリで文面を直した（クラウドに置いたバックアップの扱い、復元で書き込みが戻ること、重複した楽譜を追加しないこと）。**ここから NoteFlip 側の `docs/store/site/` とは文面が異なる。以後の更新はこのリポジトリで行い、NoteFlip 側の写しは削除する（D-024）**
- 2026-11-17：NoteFlip F-12a・F-12b（エクスプローラーからのドラッグ＆ドロップでの取り込み。NoteFlip の ADR 0005 追補 DI）を反映し、サポートに FAQ を 1 問足した。プライバシーポリシーは変更なし（取り込むのはコピーのままで、保存するもの・通信は変わらない）
- 2026-12-08：Microsoft Store での名前が「NoteFlip Score Viewer」になった（「NoteFlip」は予約できなかった。アプリの画面とスタート メニューは「NoteFlip」のまま。NoteFlip の ADR 0008 追補 S2）ので、4 ページの冒頭にその 1 文を足した。プライバシーポリシーの最終更新日は 2026-12-08
- 2026-12-08：プライバシーポリシーの子どもの節の見出しを「お子様について」→「お子様の個人情報」、"Children" → "Children's privacy" にした（本文に合わせる。中身は変えていないので最終更新日はそのまま）
- 2026-12-12：規格外の PDF が真っ白に表示されることがある（NoteFlip の Q-40。アプリは変えず案内で対応する）ので、サポートに FAQ を 1 問足した。プライバシーポリシーは変更なし
- 2026-12-15：2 台目の PC でも同じ Microsoft アカウントで購入済みとして使えることをオーナーが確かめた（D-059）ので、サポートの「バックアップ・新しい PC」の FAQ（日英）に「同じアカウントなら別の PC でも買い直さずに使えます」を戻した。プライバシーポリシーは変更なし

| ファイル | 内容 | URL |
|---|---|---|
| `privacy.ja.md` | プライバシーポリシー（日本語） | `/apps/noteflip/privacy/` |
| `privacy.en.md` | Privacy Policy（英語） | `/apps/noteflip/en/privacy/` |
| `support.ja.md` | サポート（日本語） | `/apps/noteflip/support/` |
| `support.en.md` | Support（英語） | `/apps/noteflip/en/support/` |

## 更新するとき

アプリがデータの扱いを変えたとき（保存するもの、通信、ログの中身、外部サービスなど）は、このページも更新し、front matter の `updatedAt`（最終更新日）を変える。日英の両方を直す。
NoteFlip 側のリリース手順に、このページの更新要否の確認を入れておく。
