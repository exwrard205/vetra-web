// 404.html hiện ở mọi địa chỉ lạ. Link mời kiểu cũ /moi/<mã>, mã toàn chữ và số, thì chuyển sang kiểu mới /moi/?m=<mã>.
(function () {
  'use strict';
  var khop = /^\/moi\/([A-Za-z0-9]{1,32})\/?$/.exec(location.pathname);
  if (!khop) return;
  document.documentElement.className = 'dang-chuyen';
  var t = (/[?&]t=([a-z]{2})(?:&|$)/.exec(location.search) || [])[1];
  location.replace('/moi/?m=' + khop[1] + (t ? '&t=' + t : ''));
})();
