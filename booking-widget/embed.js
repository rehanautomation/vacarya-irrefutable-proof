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
  // ad tracking for Meta CAPI: Facebook cookies + the real page URL
  var ck = function (n) { var m = document.cookie.match('(^|; )' + n + '=([^;]*)'); return m ? decodeURIComponent(m[2]) : ''; };
  if (ck('_fbp')) src.searchParams.set('_fbp', ck('_fbp'));
  if (ck('_fbc')) src.searchParams.set('_fbc', ck('_fbc'));
  src.searchParams.set('_url', location.href.split('#')[0].slice(0, 500));
  if (document.referrer) src.searchParams.set('_ref', document.referrer.slice(0, 300));

  holder.style.maxWidth = (parseInt(holder.getAttribute('data-max-width'), 10) || 820) + 'px';
  holder.style.margin = '0 auto';
  holder.style.width = '100%';

  var frame = document.createElement('iframe');
  frame.src = src.href;
  frame.title = 'Book a call with Vacarya';
  frame.setAttribute('scrolling', 'no');
  frame.style.cssText = 'display:block;width:100%;height:520px;border:0;overflow:hidden;background:transparent';
  holder.appendChild(frame);

  // first-time visitors: the Meta pixel sets _fbp/_fbc after this script runs -> send them to the box when they appear (20 s)
  var sent = '', tries = 0;
  var push = function () {
    var v = ck('_fbp') + '|' + ck('_fbc');
    if (v !== '|' && v !== sent) {
      try { frame.contentWindow.postMessage({ vbTrk: 1, fbp: ck('_fbp'), fbc: ck('_fbc') }, base.origin); sent = v; } catch (err) {}
    }
    if (++tries < 40) setTimeout(push, 500);
  };
  frame.addEventListener('load', function () { sent = ''; push(); });

  var ALLOWED = /^https:\/\/([a-z0-9-]+\.)*(vacaryastr\.com|hostvacarya\.com|stayvacarya\.com)(\/|$)/i;
  window.addEventListener('message', function (e) {
    if (e.origin !== base.origin || e.source !== frame.contentWindow) return;
    var d = e.data || {};
    if (!d.vb) return;
    if (d.type === 'height' && d.h > 100 && d.h < 6000) frame.style.height = d.h + 'px';
    if (d.type === 'redirect' && typeof d.url === 'string' && ALLOWED.test(d.url)) window.location.href = d.url;
    // browser pixel, same event_id as the server-side event (Meta dedups them)
    if (d.type === 'pixel' && window.fbq && /^(SubmitApplication|Schedule)$/.test(d.event) && /^[\w-]{3,80}$/.test(String(d.id))) {
      try { window.fbq('trackSingle', '1492122809442554', d.event, {}, { eventID: String(d.id) }); } catch (err) {}
    }
  });
})();
