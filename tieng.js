// Chọn ngôn ngữ trước khi trang hiện ra: ?t=ru trong địa chỉ, rồi lần chọn trước, rồi ngôn ngữ của trình duyệt.
(function () {
  'use strict';
  var CO = ['vi', 'ru', 'en'], goc = document.documentElement;

  function nho(t) {
    try {
      if (t) localStorage.setItem('tieng', t);
      return localStorage.getItem('tieng');
    } catch (e) { return null; }
  }

  function dau() {
    var q = (/[?&]t=([a-z]{2})(?:&|$)/.exec(location.search) || [])[1];
    if (CO.indexOf(q) >= 0) return q;
    var l = nho();
    if (CO.indexOf(l) >= 0) return l;
    var may = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < may.length; i++) {
      var m = String(may[i]).slice(0, 2).toLowerCase();
      if (CO.indexOf(m) >= 0) return m;
    }
    return 'en';
  }

  function dat(t) {
    goc.lang = t;
    var ten = document.querySelector('.t[lang="' + t + '"][data-ten]');
    if (ten) document.title = ten.getAttribute('data-ten');
    var nut = document.querySelectorAll('.tieng button');
    for (var i = 0; i < nut.length; i++) nut[i].setAttribute('aria-pressed', String(nut[i].value === t));
  }

  dat(dau());
  document.addEventListener('DOMContentLoaded', function () {
    dat(goc.lang);
    var nut = document.querySelectorAll('.tieng button');
    for (var i = 0; i < nut.length; i++) {
      nut[i].addEventListener('click', function () {
        nho(this.value);
        dat(this.value);
      });
    }
  });
})();
