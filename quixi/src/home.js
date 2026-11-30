function execute() {
    return Response.success([
        {title:"Mới cập nhật",input:"updated",script:"catalog.js"},
        {title:"Truyện mới",input:"newest",script:"catalog.js"},
        {title:"Đọc nhiều",input:"popular",script:"catalog.js"},
        {title:"Hoàn thành",input:"completed",script:"catalog.js"},
        {title:"Miễn phí",input:"free",script:"catalog.js"}
    ]);
}
