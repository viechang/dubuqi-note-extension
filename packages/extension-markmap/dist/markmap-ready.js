/* Local external ready signal (classic script, CSP script-src self compliant). */
(function () {
  window.__markmapReady = true;
  window.dispatchEvent(new CustomEvent('markmap-ready'));
})();
