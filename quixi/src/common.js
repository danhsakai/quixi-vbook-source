var BASE = "__QUIXI_ORIGIN__";
function api(path, params) {
    var query = [];
    Object.keys(params || {}).forEach(function (key) {
        var value = params[key];
        if (value !== undefined && value !== null && value !== "") query.push(encodeURIComponent(key) + "=" + encodeURIComponent(String(value)));
    });
    var res = fetch(BASE + "/api/v1/" + path + (query.length ? "?" + query.join("&") : ""), {headers:{Accept:"application/json"}, timeout:30000});
    if (!res.ok) {
        if (res.status === 429) throw new Error("Quixi đang giới hạn yêu cầu. Vui lòng thử lại sau.");
        if (res.status === 404) throw new Error("Không tìm thấy nội dung trên Quixi.");
        throw new Error("Quixi: HTTP " + res.status);
    }
    return res.json();
}
function slugOf(url) {
    var value = String(url || "");
    if (value.indexOf(BASE + "/") !== 0) throw new Error("URL không thuộc nguồn Quixi.");
    var m = value.slice(BASE.length).match(/^\/truyen\/([^/?#]+)(?:[/?#]|$)/);
    if (!m) throw new Error("URL truyện không hợp lệ.");
    return encodeURIComponent(decodeURIComponent(m[1]));
}
function bookUrl(slug) { return BASE + "/truyen/" + encodeURIComponent(slug); }
function authorOf(n) { return (n.author && n.author.name) || n.authorName || ""; }
function statusOf(n) { return ({ONGOING:"Đang ra",PAUSED:"Tạm dừng",COMPLETED:"Hoàn thành"})[n.status] || ""; }
function escapeHtml(t) { return String(t == null ? "" : t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"); }
function paragraphs(text) { return String(text || "").replace(/\r\n?/g,"\n").trim().split(/\n{2,}/).map(function(p){return "<p>" + escapeHtml(p).replace(/\n/g,"<br>") + "</p>";}).join(""); }
function card(n) {
    return {name:n.title, link:bookUrl(n.slug), cover:n.coverUrl || "", description:authorOf(n) + (n.latestChapter ? " · " + n.latestChapter.title : ""), tag:statusOf(n), host:BASE};
}
function listResult(r, previous) {
    if (!r || !Array.isArray(r.data)) throw new Error("API danh sách không hợp lệ.");
    var next = r.hasMore && r.nextCursor ? String(r.nextCursor) : "";
    if (r.hasMore && (!next || next === previous)) throw new Error("Cursor phân trang không hợp lệ.");
    return Response.success(r.data.map(card), next);
}
function guard(fn) { try { return fn(); } catch(e) { return Response.error(String(e && e.message || e)); } }
function genreLink(g) { return {title:g.name,input:g.slug,script:"genre_items.js"}; }
