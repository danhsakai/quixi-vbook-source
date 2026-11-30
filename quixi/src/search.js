load("common.js");
function execute(query,page) { return guard(function(){
    query = String(query || "").trim();
    if (!query) return Response.success([], "");
    return listResult(api("search",{q:query,scope:"novels",limit:20,cursor:page || ""}),page);
}); }
