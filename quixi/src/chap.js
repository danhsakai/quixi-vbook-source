load("common.js");
function execute(url) { return guard(function(){
    var prefix = BASE + "/api/v1/chapters/", input = String(url || "");
    if (input.indexOf(prefix) !== 0) throw new Error("URL chương không hợp lệ.");
    var id = input.slice(prefix.length);
    if (!id || /[/?#]/.test(id)) throw new Error("ID chương không hợp lệ.");
    var r = api("chapters/" + encodeURIComponent(decodeURIComponent(id)));
    if (!r.access || !r.chapter) throw new Error("API chương không hợp lệ.");
    if (r.access.type === "PREVIEW") throw new Error("Chương cần mở khóa trên Quixi" + (typeof r.access.priceQ === "number" ? " (" + r.access.priceQ + " Q)" : "") + ". Bản extension này chỉ hỗ trợ đọc công khai.");
    if (r.access.type !== "FULL" || typeof r.access.body !== "string" || !r.access.body.trim()) throw new Error("Không có nội dung được phép đọc.");
    var html = paragraphs(r.access.body);
    if (r.access.authorNote) html += "<hr><p><b>Lời tác giả</b></p>" + paragraphs(r.access.authorNote);
    return Response.success(html, r.chapter.title || "");
}); }
