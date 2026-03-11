/*
  問題の目的: ボタン操作でモーダルを開閉する
  学ぶ内容: clickイベント、class付与、背景クリック判定
  完成イメージ: 開くボタン、閉じるボタン、背景クリックでモーダルを制御できる
  主に編集するファイル: script.js
  実装ポイント:
  - 開く時は .modal に is-open を付ける
  - 閉じる時は .modal から is-open を外す
  - aria-hidden も true / false に更新すると親切
  - 背景要素 .modal-overlay をクリックした時も閉じる
*/

const openButton = document.querySelector(".open-modal-button");
const closeButton = document.querySelector(".close-modal-button");
const modal = document.querySelector(".modal");
const modalOverlay = document.querySelector(".modal-overlay");

// TODO: モーダルを開く関数を作る
// TODO: モーダルを閉じる関数を作る

// TODO: 開くボタンに click イベントを追加する
// TODO: 閉じるボタンに click イベントを追加する
// TODO: 背景クリックで閉じる処理を追加する
