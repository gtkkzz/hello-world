// 京东去开屏广告（精简版）：只处理 functionId=start 的响应
// 清空开屏素材数组并把每日展示次数置 0，其余字段原样保留
(function () {
  var body = $response && typeof $response.body === "string" ? $response.body : "";
  if (!body) return $done({});
  var obj;
  try { obj = JSON.parse(body); } catch (e) { return $done({}); }
  var changed = false;
  function clean(o) {
    if (!o || typeof o !== "object") return;
    if (Array.isArray(o.images) && o.images.length) { o.images = []; changed = true; }
    if (Array.isArray(o.data) && o.data.length) { o.data = []; changed = true; }
    if ("showTimesDaily" in o && o.showTimesDaily !== 0) { o.showTimesDaily = 0; changed = true; }
  }
  clean(obj);
  if (obj && typeof obj === "object") {
    for (var k in obj) {
      var v = obj[k];
      if (v && typeof v === "object" && !Array.isArray(v)) clean(v);
    }
  }
  return $done(changed ? { body: JSON.stringify(obj) } : {});
})();
