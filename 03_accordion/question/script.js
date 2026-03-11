/*
  問題の目的: FAQの各項目をクリックで開閉する
  学ぶ内容: closest、classList.toggle、属性更新、複数要素へのイベント設定
  完成イメージ: 質問ボタンを押すと、その項目だけ回答が開いたり閉じたりする
  主に編集するファイル: script.js
  実装ポイント:
  - .accordion-question をすべて取得する
  - クリックされたボタンに対応する .accordion-item を探す
  - .accordion-item に is-open を付け外しする
  - 開閉状態に合わせて aria-expanded を更新する
*/

const accordionButtons = document.querySelectorAll(".accordion-question");

// TODO: 各質問ボタンに click イベントを追加する
// ヒント:
// 1. button.closest('.accordion-item') で親要素を取得する
// 2. is-open クラスを toggle する
// 3. 開いているかどうかを調べて aria-expanded を更新する
