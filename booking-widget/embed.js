/* Vacarya booking widget embed.
   Paste this where the form should go (e.g. a GHL "Custom JS/HTML" element):

   <div id="vacarya-booking"></div>
   <script src="https://vacarya-booking-widget.vercel.app/embed.js" async></script>

   Optional: data-max-width="820" on the div (default 820px, the video width).
   Page URL params are passed through to the widget (utm_*, v=, test=1). */
(function () {
  var script = document.currentScript;
  var base = script && script.src ? new URL('.', script.src) : new URL('https://vacarya-booking-widget.vercel.app/');
  var holder = document.getElementById('vacarya-booking');
  if (!holder) { holder = document.createElement('div'); holder.id = 'vacarya-booking'; script.parentNode.insertBefore(holder, script); }
  if (holder.getAttribute('data-ready')) return;
  holder.setAttribute('data-ready', '1');

  var src = new URL(base.href);
  new URLSearchParams(window.location.search).forEach(function (v, k) { src.searchParams.set(k, v); });
  src.searchParams.set('embed', '1');

  holder.style.maxWidth = (parseInt(holder.getAttribute('data-max-width'), 10) || 820) + 'px';
  holder.style.margin = '0 auto';
  holder.style.width = '100%';

  var frame = document.createElement('iframe');
  frame.src = src.href;
  frame.title = 'Book a call with Vacarya';
  frame.setAttribute('scrolling', 'no');
  frame.style.cssText = 'display:block;width:100%;height:520px;border:0;overflow:hidden;background:transparent';
  holder.appendChild(frame);

  var ALLOWED = /^https:\/\/([a-z0-9-]+\.)*(vacaryastr\.com|hostvacarya\.com|stayvacarya\.com)(\/|$)/i;
  window.addEventListener('message', function (e) {
    if (e.origin !== base.origin || e.source !== frame.contentWindow) return;
    var d = e.data || {};
    if (!d.vb) return;
    if (d.type === 'height' && d.h > 100 && d.h < 6000) frame.style.height = d.h + 'px';
    if (d.type === 'redirect' && typeof d.url === 'string' && ALLOWED.test(d.url)) window.location.href = d.url;
  });
})();
