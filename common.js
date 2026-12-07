(function () {
  var CORE = ["holes", "fee_out", "reserve_method", "closed_days", "phone"];
  function pending(f) { return !f || !f.v || f.v === "확인 중"; }
  window.PG = {
    pending: pending,
    REGIONS: ["전체","서울","경기","인천","강원","충북","충남","대전","세종","전북","전남","경북","경남","부산","울산","대구","광주","제주"],
    status: function (c) {
      if (c.needs_check) return ["change", "변경 확인 필요"];
      var any = Object.keys(c).some(function (k) { return c[k] && c[k].src; });
      if (!any) return ["none", "미확인"];
      return CORE.every(function (k) { return !pending(c[k]) && c[k].src; }) ? ["ok", "확인 완료"] : ["ing", "확인 중"];
    },
    esc: function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); },
    agency: function (u) {
      if (!u) return "";
      if (u.indexOf("http") !== 0) return u;
      var h = u.split("/")[2];
      return ((window.COURSES || {}).agencies || {})[h] || h;
    },
    link: function (u) {
      if (!u) return "미확인";
      return u.indexOf("http") === 0 ? '<a href="' + this.esc(u) + '" target="_blank" rel="noopener">' + this.esc(this.agency(u)) + "</a>" : this.esc(u);
    }
  };
})();
