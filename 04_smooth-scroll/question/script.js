/*
  問題の目的: クリックしたリンク先へスムーズに移動する
  学ぶ内容: href取得、offsetTop、scrollTo、preventDefault
  完成イメージ: 固定ヘッダーの高さを考慮して、対象セクションの少し上で止まる
  主に編集するファイル: script.js
  実装ポイント:
  - .scroll-link をすべて取得する
  - クリック時に既定のリンク移動を止める
  - href から対象セクションを取得する
  - ヘッダー高さを引いた位置に smooth でスクロールする
*/

const scrollLinks = document.querySelectorAll(".scroll-link");
const header = document.querySelector(".site-header");

// TODO: 各リンクに click イベントを追加する
// ヒント:
// 1. event.preventDefault() で通常のジャンプを止める
// 2. link.getAttribute('href') で移動先IDを取得する
// 3. target.offsetTop から header.offsetHeight を引く
// 4. window.scrollTo({ top: 位置, behavior: 'smooth' }) を使う
