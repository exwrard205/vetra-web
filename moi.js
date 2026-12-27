// Trang lời mời: /moi/?m=<mã>. Chỉ khi mã toàn chữ và số thì mới hiện lời mời.
(function () {
  'use strict';
  var khop = /[?&]m=([A-Za-z0-9]{1,32})(?:&|$)/.exec(location.search);
  if (!khop) return;
  var ma = khop[1], goc = document.documentElement, GOI = 'hoc.ngaanh', DUONG = '/moi/?m=' + ma;
  goc.className = 'co-moi';

  function moi(chon, lam) { Array.prototype.forEach.call(document.querySelectorAll(chon), lam); }
  function hien(lop) { goc.classList.add(lop); }

  document.addEventListener('DOMContentLoaded', function () {
    moi('.khong', function (o) { o.parentNode.removeChild(o); });
    moi('.ma', function (o) { o.textContent = ma; });

    // App nhận vetra://moi?m=<mã> rồi hỏi «Đồng ý». Chưa cài, hay bản cũ chưa có phần kết bạn, thì trình duyệt quay lại đây.
    var dt = /Android/i.test(navigator.userAgent);
    moi('.mo', function (a) {
      if (dt) {
        a.href = 'intent://moi?m=' + ma + '#Intent;scheme=vetra;package=' + GOI + ';S.browser_fallback_url='
          + encodeURIComponent(location.origin + DUONG + '&khong-mo=1') + ';end';
      }
      a.addEventListener('click', function (e) {
        if (!dt) { e.preventDefault(); hien('khong-mo'); return; }
        setTimeout(function () { if (!document.hidden) hien('khong-mo'); }, 2000);
      });
    });
    if (/[?&]khong-mo=1/.test(location.search)) hien('khong-mo');

    moi('.chep', function (n) {
      n.addEventListener('click', function () {
        var o = n.parentNode.querySelector('.ma'), xong = function () {
          n.textContent = n.getAttribute('data-xong');
          setTimeout(function () { n.textContent = n.getAttribute('data-chep'); }, 2500);
        }, boi = function () {
          var r = document.createRange(), s = getSelection();
          r.selectNodeContents(o);
          s.removeAllRanges();
          s.addRange(r);
          if (document.execCommand('copy')) xong();
        };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(ma).then(xong, boi);
        else boi();
      });
    });
  });
})();
