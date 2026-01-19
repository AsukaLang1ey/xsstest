(function () {
  function addBanner() {
    try {
      if (document.getElementById('xss-poc-banner')) {
        return;
      }
      var banner = document.createElement('div');
      banner.id = 'xss-poc-banner';
      banner.textContent = 'XSS_POC_EXECUTED';
      banner.setAttribute(
        'style',
        'position:fixed;top:0;left:0;right:0;z-index:2147483647;background:#b00;color:#fff;padding:10px;font-size:16px;font-family:sans-serif;text-align:center'
      );
      (document.body || document.documentElement).appendChild(banner);
    } catch (e) {
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addBanner);
  } else {
    addBanner();
  }
})();
