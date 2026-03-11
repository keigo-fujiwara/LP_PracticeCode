/*
  問題の目的: 数字が0から目標値まで増えるアニメーションを実装する
  学ぶ内容: data属性、setInterval または requestAnimationFrame、IntersectionObserver
  完成イメージ: 数値カードが見えたら、各数字が目標値まで増えて止まる
  主に編集するファイル: script.js
  実装ポイント:
  - .number をすべて取得する
  - data-target から最終値を取得する
  - 一定時間ごとに数字を書き換える
  - 一度だけ実行されるように制御する
*/

const numbers = document.querySelectorAll(".number");
const statsSection = document.querySelector(".stats-section");

// TODO: 1つの要素をカウントアップする関数を作る
// ヒント:
// 1. targetValue を取得する
// 2. 少しずつ currentValue を増やす
// 3. textContent を更新する
// 4. 最後は必ず targetValue で止める

// TODO: セクションが見えた時に numbers を順番に動かす処理を書く
// ヒント:
// IntersectionObserver を使うと実装しやすい
