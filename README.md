# Quixi Reader – vBook extension (v1)

Bản tích hợp độc lập, chỉ đọc qua API v1 của Quixi. Không sao chép backend, không dùng API admin, không đăng nhập, không tự mở khóa, không lưu cookie/token trong mã. Chương có `access.type=FULL` mới trả nội dung; `PREVIEW` trả thông báo mở khóa trên Quixi. App vBook có thể lưu nội dung đã đọc/tải, vì vậy bản này không dành cho nội dung trả phí cần kiểm soát việc lưu ngoại tuyến. Không gọi API tracking hoặc đồng bộ kệ sách.

## Cấu hình trước khi phát hành

Domain `https://quixi.vn` trong gói mẫu chỉ là giả định, chưa xác minh production. Xác nhận giá trị `NEXT_PUBLIC_SITE_URL` của môi trường triển khai. `danhsakai/quixi-vbook` là tên repo public đề xuất, chưa được tạo. Không công khai repo backend Private.

Tạo repo public mới tại https://github.com/new, nhánh `main`. Giải nén toàn bộ bộ mã nguồn (bao gồm `.github` nếu dùng Actions). Có thể thêm `quixi/icon.png` của bạn nếu muốn.

```sh
node tests/test.js
python build.py --origin https://thank-louisiana-textile-knife.trycloudflare.com --repo danhsakai/quixi-vbook --version 1
```

Lệnh tạo `plugin.json` (registry), `quixi/plugin.json` (manifest), `quixi/plugin.zip` (gói cài). `quixi/src/common.js` chứa placeholder origin, được thay trong ZIP lúc build; không dùng nguyên file template để debug trực tiếp. Không sửa ZIP hoặc registry bằng tay. Nếu dùng repo khác, truyền `--repo` tương ứng. Chỉ commit các file của bộ mã nguồn extension.

```sh
git init -b main
git add .
git commit -m "Add Quixi vBook extension"
git remote add origin https://github.com/danhsakai/quixi-vbook.git
git push -u origin main
```

Nếu repo đã có commit (README, license...), clone trước và chép bộ mã nguồn vào repo clone thay vì dùng `git init`. Link nhập kho nguồn vBook:

`https://raw.githubusercontent.com/danhsakai/quixi-vbook-source/main/plugin.json`

Chỉ hoạt động sau khi repo public và file được push. Trong vBook vào mục Extension/tiện ích mở rộng, thêm nguồn kho bằng URL registry, cài Quixi Reader. Tùy phiên bản app có thể nhập trực tiếp ZIP hoặc dùng developer server. Giữ nguyên tên, author, source, đường dẫn registry và ZIP; thay đổi tên miền có thể ảnh hưởng nhận diện nguồn/sách đã lưu.

## Cập nhật lâu dài

Sửa `quixi/src/*.js`, chạy `node tests/test.js`, build lại với version số nguyên tăng dần (2, 3...). Commit manifest, registry, ZIP và mã nguồn cùng nhau, push `main`. Không đổi link registry; vBook kiểm tra version khi làm mới/kiểm tra cập nhật. GitHub Raw có thể cache, nên bản cập nhật có thể không hiện ngay.

Hoặc sau bản phát hành đầu tiên, push thay đổi mã nguồn và vào Actions > Publish vBook extension > Run workflow, chọn `main`, nhập origin chính thức và version mới. Workflow kiểm thử, build, commit ba artifact lên main. Cần cho phép GitHub Actions ghi contents và không có branch protection ngăn push; nếu bị chặn hãy build và mở PR thủ công. Workflow không dùng PAT. Không lưu secrets trong repo public.

## Kiểm thử

10 kịch bản Node VM với mock `fetch`, `Response`, `load` kiểm tra search và cursor, chi tiết, TOC nhiều trang và trùng ID, cursor lặp, FULL và escape HTML, PREVIEW, URL sai nguồn, catalog, genre, 429. Chưa test HTTP production hay runtime vBook thật. TOC tuần tự tối đa 100 request (10.000 chương) và không lấy nội dung chương hàng loạt; truyện dài hơn cần triển khai `page.js`.

QA trước phát hành: bật chế độ nhà phát triển vBook (xem tài liệu chính thức), kiểm thử home/search/genre/detail/toc/chap với URL thực, cả chương miễn phí, khóa, 404, 429, truyện trên 100 chương và ngoại truyện; đảm bảo không hiển thị PREVIEW như chương đầy đủ. Nếu muốn test bằng source, giải nén plugin.zip vào thư mục riêng rồi dùng developer tester trên thư mục đó.

Tài liệu: https://github.com/Darkrai9x/vbook-extensions/blob/master/extension-api.md
