'use strict';

// 時間帯によってあいさつを変える
const greeting = document.getElementById('greeting');
const hour = new Date().getHours();

if (hour < 11) {
  greeting.innerText = 'おはようございます！';
} else if (hour < 18) {
  greeting.innerText = 'こんにちは！';
} else {
  greeting.innerText = 'こんばんは！';
}

// ラッキーカラー診断
const colors = [
  { name: 'さくらピンク', code: '#ffe4ec' },
  { name: 'ミントグリーン', code: '#e0f8ec' },
  { name: 'レモンイエロー', code: '#fffbd6' },
  { name: 'そらいろ', code: '#e0f0ff' },
  { name: 'ラベンダー', code: '#efe6ff' }
];

const colorButton = document.getElementById('color-button');
const colorResult = document.getElementById('color-result');

colorButton.onclick = () => {
  const index = Math.floor(Math.random() * colors.length);
  const color = colors[index];
  document.body.style.backgroundColor = color.code;
  colorResult.innerText = '今日のラッキーカラーは「' + color.name + '」です！';
};
