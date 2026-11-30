load("common.js");
function execute(url) { return guard(function(){
    var slug = slugOf(url), cursor = "", seen = {}, ids = {}, chapters = [];
    for (var i=0; i<100; i++) {
        var r = api("novels/" + slug + "/chapters",{limit:100,cursor:cursor});
        if (!Array.isArray(r.data)) throw new Error("Mục lục API không hợp lệ.");
        r.data.forEach(function(c){
            if (!c.id || ids["$"+c.id]) return;
            ids["$"+c.id] = true;
            // Do not set lock/pay based on isFree alone: showcase and access policy can differ.
            chapters.push({name:c.title || (c.chapterNumber == null ? "Chương" : "Chương " + c.chapterNumber),url:BASE + "/api/v1/chapters/" + encodeURIComponent(c.id),description:c.isFree ? "Miễn phí" : "Kiểm tra quyền đọc khi mở chương"});
        });
        if (!r.hasMore) return Response.success(chapters);
        if (!r.nextCursor || seen["$"+r.nextCursor]) throw new Error("Cursor mục lục không hợp lệ.");
        cursor = String(r.nextCursor); seen["$"+cursor] = true;
    }
    throw new Error("Mục lục vượt giới hạn 10.000 chương; cần chia trang TOC.");
}); }
