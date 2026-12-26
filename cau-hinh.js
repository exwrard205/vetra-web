// Chỗ duy nhất để điền thêm. Để trống thì phần đó ẩn.
//   email:            hiện mục Liên hệ ở /rieng-tu và /xoa-du-lieu
//   windows, android: địa chỉ tải bản cài, hiện nút tải ở trang đầu và trang lời mời.
//                     Chỉ điền khi đã chốt chữ ký của app và được đồng ý đưa bản cài lên.
(function () {
  'use strict';
  var EMAIL = '', TAI = { windows: '', android: '' };

  function moi(chon, lam) { Array.prototype.forEach.call(document.querySelectorAll(chon), lam); }
  document.addEventListener('DOMContentLoaded', function () {
    if (EMAIL) {
      moi('[data-email]', function (a) { a.textContent = EMAIL; a.href = 'mailto:' + EMAIL; });
      moi('.lien-he', function (o) { o.hidden = false; });
    }
    if (!TAI.windows && !TAI.android) return;
    moi('[data-tai]', function (a) {
      var u = TAI[a.getAttribute('data-tai')];
      if (u) { a.href = u; a.hidden = false; }
    });
    moi('.tai', function (o) { o.hidden = false; });
    moi('.chua-tai', function (o) { o.hidden = true; });
  });
})();
