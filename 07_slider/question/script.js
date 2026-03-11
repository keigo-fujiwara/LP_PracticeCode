/*
  問題の目的: ボタン操作でスライドを切り替える
  学ぶ内容: 配列的な考え方、現在位置の管理、transform の更新
  完成イメージ: 「前へ」「次へ」でカードが1枚ずつ切り替わる
  主に編集するファイル: script.js
  実装ポイント:
  - 現在のスライド番号を表す変数を用意する
  - .slider-track を translateX で動かす
  - 次へで index を増やし、最後まで行ったら最初に戻す
  - 前へで index を減らし、最初より前なら最後へ移動する
*/

const sliderTrack = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slide");
const prevButton = document.querySelector(".prev-button");
const nextButton = document.querySelector(".next-button");
let currentIndex = 0;

// TODO: スライド位置を更新する関数を作る
// ヒント:
// sliderTrack.style.transform = 'translateX(...)'

// TODO: nextButton を押した時の処理を書く
// TODO: prevButton を押した時の処理を書く
