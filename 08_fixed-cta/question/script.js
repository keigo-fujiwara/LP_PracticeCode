/*
  問題の目的: 一定以上スクロールしたら固定CTAを表示する
  学ぶ内容: scrollイベント、scrollY、条件分岐、class付与
  完成イメージ: ページ上部では非表示、少し読み進めると画面下にCTAが表示される
  主に編集するファイル: script.js
  実装ポイント:
  - .fixed-cta を取得する
  - スクロール量がしきい値を超えたら is-visible を付ける
  - しきい値未満なら is-visible を外す
  - 最初の表示状態も関数でそろえると管理しやすい
*/

const fixedCta = document.querySelector(".fixed-cta");
const showPoint = 400;

// TODO: スクロール位置に応じて表示を切り替える関数を作る
// ヒント:
// window.scrollY を使って showPoint と比較する

// TODO: scroll イベントを追加する
// TODO: 初期表示のために一度関数を実行する
