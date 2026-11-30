load("common.js");
function execute(input,page) { return guard(function(){
    if (!input) throw new Error("Thiếu thể loại.");
    return listResult(api("novels",{genre:input,sort:"updated",limit:24,cursor:page || ""}),page);
}); }
