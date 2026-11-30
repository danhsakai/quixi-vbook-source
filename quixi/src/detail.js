load("common.js");
function execute(url) { return guard(function(){
    var slug = slugOf(url), n = api("novels/" + slug);
    return Response.success({name:n.title,author:authorOf(n),cover:n.coverUrl || "",description:escapeHtml(n.description || n.shortDescription || ""),detail:escapeHtml(statusOf(n) + " · " + n.publishedChapterCount + " chương"),url:bookUrl(n.slug),ongoing:n.status !== "COMPLETED",genres:(n.genres || []).map(genreLink),type:"novel"});
}); }
