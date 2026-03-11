/*
  問題の目的: フォーム送信前に未入力や形式エラーを判定する
  学ぶ内容: submitイベント、入力値取得、条件分岐、エラーメッセージ表示
  完成イメージ: 名前とメールが正しく入力されていない時はエラーを表示し、正しければ成功メッセージを出す
  主に編集するファイル: script.js
  実装ポイント:
  - submit 時に preventDefault() を使う
  - 各 input の value を trim() して判定する
  - エラーメッセージを出す前に一度リセットする
  - メールは簡単な正規表現または includes('@') などでチェックする
*/

const form = document.querySelector(".contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const successMessage = document.querySelector(".success-message");
const nameError = document.querySelector('[data-error-for="name"]');
const emailError = document.querySelector('[data-error-for="email"]');

// TODO: エラー表示をリセットする関数を作る
// ヒント:
// textContent を空にして、is-error クラスも外す

// TODO: メール形式を簡易チェックする関数を作る

// TODO: submit イベントを追加する
// ヒント:
// 1. preventDefault() を使う
// 2. resetError を実行する
// 3. 入力値をチェックして errorMessage を表示する
// 4. エラーがなければ successMessage を表示する
