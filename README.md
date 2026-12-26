# ゴ魔乙 使い魔データ（非公式）

スマートフォンゲーム「ゴシックは魔法乙女」の使い魔について、限界突破MAXの魔力・HP、ショット、スキル倍率、ユニオンスキル倍率を検索・並べ替えできるページです。

- ページ: https://irregularprime-source.github.io/gomaotsu-cards/
- 数値は、2023年1月以降の公式お知らせに載ったものを集めています。誤りがあるかもしれないので、正しい値はゲーム内で確かめてください。
- 個人が作った非公式のページで、株式会社ケイブとは関係ありません。ゲームの名称や内容に関する権利は株式会社ケイブに、コラボ作品に関する権利は各権利者にあります。

## 構成と更新

- `docs/index.html` … ページ本体
- `docs/app.js` … 検索・絞り込み・並べ替え（安全のため、ページ内に直接書いたスクリプトは動かない設定）
- `docs/cards.js` … 使い魔の数値。自動生成なので、手で編集しない
- `docs/sitemap.xml` … 検索エンジン向けのサイトマップ。1ページだけなので、データを更新しても直さなくてよい
- `docs/googlec5a426f06dcfde4b.html` … Google Search Console の所有権確認用。消すと確認が外れるので、残しておく

`cards.js` は、手元に保存した公式お知らせから、別の非公開リポジトリのスクリプトで作っています。自動では更新されません。データの時点はページの上部に表示しています。

[ゴ魔乙 動画索引](https://irregularprime-source.github.io/gomaotsu-videos/) と、ページ上部のリンクで行き来できます。

## アクセス解析

閲覧数と流入元を知るため、[GoatCounter](https://www.goatcounter.com/) を使っています。Cookie は使いません（[公式の説明](https://www.goatcounter.com/help/privacy)）。動画索引と同じ集計先で、`/gomaotsu-cards/` のパスで区別します。計測スクリプトは、中身が固定される版を改ざん検知（SRI）付きで読み込みます。

## 連絡先

誤りの報告や掲載に関する連絡は、[Issues](https://github.com/irregularprime-source/gomaotsu-cards/issues) か [X（@irregular_prime）](https://x.com/irregular_prime) へお願いします。
