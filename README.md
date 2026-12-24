# 白銀の城 攻略書庫 管理室

GitHub Pages で動作する管理ページ。URLそのものは公開されますが、編集には対象リポジトリへの書き込み権限を持つトークンが必要です。

## 公開
1. `ams-v-livers/silver-palace-admin` の main ブランチのルートに全ファイルを配置。
2. Settings → Pages → Deploy from a branch → main / (root) → Save。
3. 管理URL：`https://ams-v-livers.github.io/silver-palace-admin/`

## 接続
GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens。
- Repository access: Only select repositories → silver-palace-guide
- Repository permissions: Contents → Read and write
- 適切な有効期限。Metadata は自動で Read-only になります。

管理ページの接続画面に専用トークンを入力します。トークンはメモリ保持のみで、GitHub APIにだけ送信されます。トークンをソース、チャット、コミット、公開ファイルに貼り付けないでください。

公開中の記事だけを GitHub の catalog.json に保存します。下書きはこのブラウザ内の保存領域に保持され、他端末に同期しません。バックアップをダウンロードして管理してください。
画像アップロードは公開リポジトリへのコミットです。公開許可のある画像のみ選択してください。
公開データが別端末で変更されていれば古い SHA による上書きを停止します。
Pages の反映には数分かかることがあります。

## 開発
Node.js 22以降。npm install、npm run build。
src/gh.ts のリポジトリ設定は上記の固定値です。別名にする場合は OWNER / REPO を変更して再ビルドしてください。

キャラ別コンボでは属性・戦闘ロール、入力順（縦棒区切り）、ゲージ・派生条件の説明を管理できます。ゲーム内訓練で確認して随時更新してください。

ログイン画面の「Admin PASS」には従来の専用 GitHub トークンを入力します。固定パスワードはソースに置きません。
マップのカテゴリの記事には許諾済みの地図画像を登録できます。宝箱・任務などの記事ではマップを指定し、画像をクリックしてピンを登録します（横・縦位置は画像左上が 0%,0% の相対座標）。
