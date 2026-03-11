/*
  問題の目的: タブボタンと対応するコンテンツを切り替える
  学ぶ内容: data属性、clickイベント、複数要素への class 切り替え
  完成イメージ: タブを押すたびに active 状態が移り、対応するパネルだけが表示される
  主に編集するファイル: script.js
  実装ポイント:
  - ボタンの data-tab とパネルの id を対応させる
  - いったん全ての is-active を外してから、対象にだけ付ける
  - ボタン側とパネル側の両方を切り替える
*/

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

// TODO: 各タブボタンに click イベントを追加する
// ヒント:
// 1. クリックされたボタンの data-tab を取得する
// 2. tabButtons / tabPanels の is-active をいったん全て外す
// 3. クリックされたボタンに is-active を付ける
// 4. 対応する id を持つパネルに is-active を付ける
