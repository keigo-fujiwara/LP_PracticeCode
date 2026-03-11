/*
  問題の目的: ハンバーガーメニューの開閉を class の切り替えで実装する
  学ぶ内容: DOM取得、clickイベント、classList.toggle、aria-expanded の更新
  完成イメージ: ボタンを押すとスマホ用メニューが開閉し、ボタンの見た目も変わる
  主に編集するファイル: script.js
  実装ポイント:
  - ハンバーガーボタンをクリックしたら開閉状態を切り替える
  - .hamburger と .nav の両方に is-open を付け外しする
  - 開いているかどうかに応じて aria-expanded を true / false にする
  - 余裕があればメニューリンクを押した時にも閉じる
*/

const hamburgerButton = document.querySelector(".hamburger");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");

// TODO: ボタンをクリックした時の処理を書く
// ヒント:
// 1. hamburgerButton と nav に is-open クラスを付け外しする
// 2. 開いているかどうかを classList.contains で確認する
// 3. aria-expanded の値を更新する

// TODO: 余裕があれば、メニューリンクをクリックしたらメニューを閉じる
// ヒント:
// navLinks を forEach で回して click イベントを追加する
