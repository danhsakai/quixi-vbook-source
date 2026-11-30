load("common.js");
function execute(input, page) { return guard(function(){
    var options = {sort:"updated",limit:24,cursor:page || ""};
    if (input === "completed") options.status = "COMPLETED";
    else if (input === "free") options.access = "free";
    else if (input === "newest" || input === "popular") options.sort = input;
    return listResult(api("novels",options),page);
}); }
