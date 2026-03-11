/*
  問題の目的: スクロールで要素が見えたらフェードインさせる
  学ぶ内容: 要素監視、class付与、IntersectionObserver の基本
  完成イメージ: 下にスクロールするとカードが順番に表示される
  主に編集するファイル: script.js
  実装ポイント:
  - .fade-item をすべて取得する
  - IntersectionObserver を作成する
  - 画面内に入った要素へ is-visible を付ける
  - 一度表示したら監視解除してもよい
*/

const fadeItems = document.querySelectorAll(".fade-item");

// TODO: IntersectionObserver を作成する
// ヒント:
// 1. entries を受け取り、entry.isIntersecting を確認する
// 2. 画面内に入った要素に is-visible を付ける
// 3. 表示後に observer.unobserve(entry.target) してもよい

// TODO: fadeItems を observer.observe() で監視する
