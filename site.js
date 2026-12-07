// ステータスバーの時計（ケータイ風）
(function () {
  const el = document.querySelector('.statusbar .clock');
  if (!el) return;
  const tick = () => {
    const d = new Date();
    el.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  };
  tick();
  setInterval(tick, 10000);
})();

// 読み込み画面は1回見たら、同じタブでは次から出さない
try { sessionStorage.setItem('kf-loader-seen', '1'); } catch (e) {}
