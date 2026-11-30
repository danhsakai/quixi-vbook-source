load("common.js");
function execute() { return guard(function(){ return Response.success(api("genres").data.map(genreLink)); }); }
