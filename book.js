const rawBookData = `
28 - Jeong You-Jeong | https://vuotnhanh.com/eI5m
Âm Dương Quái Đàm - Thiên Hạ Bá Xướng | https://vuotnhanh.com/x9l3
Âm Gian Thần Thám - Đạo Môn Lão Cửu | https://vuotnhanh.com/BAZn
Bách Hóa Giấc Mơ Của Ngài Dollargut - Lee Miye | https://vuotnhanh.com/ZuOu
Bác Sĩ Dịch Bệnh - Ngõa Lực | https://vuotnhanh.com/426L
Bá Võ - Khai Hoang | https://vuotnhanh.com/M3Cf
Bảo Ngươi Làm Trò Chơi Ngươi Lại Làm Video CG - Tiềm Thủy Đích Oa Ba | https://vuotnhanh.com/pFBW
Bảy Vị Sư Tỷ Tuyệt Sắc Của Ta - Lạp Mỗ Ca | https://vuotnhanh.com/RLtb
Bạch Viên Khách Sạn - Liệp Y Dương | https://vuotnhanh.com/KhGj
Bắt Đầu Đánh Dấu Hoang Cổ Thánh Thể - J Thần | https://vuotnhanh.com/AotI
Bắt Đầu Nạp Tiền Một Tỷ - Tiểu Tiểu Yêu Tiên | https://vuotnhanh.com/fkE3
Bắt Đầu Quá Mạnh Làm Sao Bây Giờ - Phạm Thần | https://vuotnhanh.com/2jiY
Bắt Đầu Từ Hỗn Độn Thể - Tiên Nữ Xuyên Liễu Bàn Thứ | https://vuotnhanh.com/Pa4u
Bậc Thầy Phong Thủy - Đào Hoa Độ | https://vuotnhanh.com/3c2d
Bệnh Viện Số 444 - Hắc Sắc Hỏa Chủng | https://vuotnhanh.com/Cddv
Bói Quẻ Trúng Đội Hình Sự - Thập Lý Thanh Hoan | https://vuotnhanh.com/IuUt
Bóng Tối Trỗi Dậy - Susan Cooper | https://vuotnhanh.com/IrUH
Bột Mì Vĩnh Cửu - Alexander Romanovich Belyaev | https://vuotnhanh.com/RX8C
Càn Khôn Kiếm Thần - Trần Sơn | https://vuotnhanh.com/Kz1K
Cái Nguyền Rủa Này Thật Quá Tuyệt Vời - Hành Giả Hữu Tam | https://vuotnhanh.com/fne2
Câu Lạc Bộ Thiên Tài - Thành Thành Dữ Thiền | https://vuotnhanh.com/44zB
Cậu Cả Tu Chân - Vũ Hạ Đích Hảo Đại | https://vuotnhanh.com/22xJ
Chân Tướng Suy Luận Sư: Phá Kính - Hồ Diên Vân | https://vuotnhanh.com/DjHj
Chân Tướng Suy Lý Sư Thiện Biến - Hô Diên Vân | https://vuotnhanh.com/90ql
Chết Trên Sao Hỏa - Thiên Thụy Thuyết Phù | https://vuotnhanh.com/TXfD
Chung Cư Địa Ngục - Hắc Sắc Hỏa Chủng | https://vuotnhanh.com/3xWk
Cổ Mộ Mật Mã - Ngũ Nhất Thư | https://vuotnhanh.com/xhBF
Cỗ Máy Thời Gian - Herbert George Wells | https://vuotnhanh.com/2QvZ
Cuộc Sống Tốt Đẹp Của Tôi - Cửu Lộ Phi Hương | https://vuotnhanh.com/r6fE
Cục Quản Lý Truyền Thuyết -  Sát Trùng Đội Đội Viên | https://vuotnhanh.com/rWII
Dân Gian Quỷ Văn Thực Lục 2 - La Tiều Sâm | https://vuotnhanh.com/cfX0
Dân Gian Quỷ Văn Thực Lục - La Tiều Sâm | https://vuotnhanh.com/tIE0
Đại Y Lăng Nhiên - Chí Điểu Thôn | https://vuotnhanh.com/OKCJ
Đạo Sĩ Không Dễ Chọc - Khốn Đích Thụy Bất Trứ | https://vuotnhanh.com/mRc0
Địa Cầu Lang Thang - Lưu Từ Hân | https://vuotnhanh.com/isLq
Hàng Xóm Của Tôi Là Yêu Quái - Thiên Hạ Bá Xướng | https://vuotnhanh.com/pz6K
Hầu Đại Lợi: Ký Sự Hình Trinh (1-5) - Tiểu Kiều Lão Thụ | https://vuotnhanh.com/c8UY
Lão Tăng Tu Phật - Bất Dĩ Đạo Nhân | https://vuotnhanh.com/BjRH
Mao Sơn Hậu Duệ - Đại Lực Kim Cương Chưởng | https://vuotnhanh.com/ZiVW
Ma Y Thần Toán Tử - Kỵ Mã Điếu Ngư | https://vuotnhanh.com/Nww4
Mật Mã Chung Nam Sơn - Vu Đồng | https://vuotnhanh.com/9qQC
Miêu Cương Cổ Sự 1 - Nam Vô Cà Sa Lý Khoa Phật | https://vuotnhanh.com/QbSi
Miêu Cương Cổ Sự 2 - Nam Vô Cà Sa Lý Khoa Phật | https://vuotnhanh.com/8hXd
Miêu Cương Đạo Sự - Nam Vô Cà Sa Lý Khoa Phật | https://vuotnhanh.com/SkDG
Ngô Thừa Ân Tróc Yêu Ký 1 - Mã Bá Dung | https://vuotnhanh.com/Nd4n
Ngô Thừa Ân Tróc Yêu Ký 2 - Mã Bá Dung | https://vuotnhanh.com/t7Jf
Người Sống Cấm Kỵ - Đạo Môn Cửu Đương Gia | https://vuotnhanh.com/w4UJ
Những Năm Làm Thầy Phong Thủy Giới Showbiz - Khổ Qua Xào Cua Hoa | https://vuotnhanh.com/bWHm
Những Năm Tháng Tôi Làm Người Chim - Thôi Tẩu Triệu | https://vuotnhanh.com/G4qJ
Những Năm Tháng Tôi Làm Thầy Âm Dương - Thôi Tẩu Triệu | https://vuotnhanh.com/PVDi
Răng Của Dòng Sông - Sử Mại | https://vuotnhanh.com/P8va
Tân Kỷ Nguyên Linh Khí - Ái Cật Lạt Kê Phấn | https://vuotnhanh.com/rFU1
Thầy Xăm Âm Dương - Mặc Đại Tiên Sinh | https://vuotnhanh.com/hkaQ
Tiệm Quan Tài Số 44 - Trùng Hạ Nguyệt Bán | https://vuotnhanh.com/A8IO
Tôi Đọc Sách Ít, Bạn Đừng Lừa Tôi – Mã Bá Dung | https://vuotnhanh.com/cREZ
Tương Tây Cản Thi Quỷ Sự 1: Nghênh Hỷ Thần - Vu Môn Lão Cửu | https://vuotnhanh.com/Y9Hi
Tương Tây Cản Thi Quỷ Sự 2: Tạo Súc - Vu Môn Lão Cửu | https://vuotnhanh.com/wQMa
Võng Lượng Chi Hạp - Kyogoku Natsuhiko | https://vuotnhanh.com/yg4B
Vườn Địa Đàng Đầu Tiên Của Phòng Tư Kỳ - Lâm Dịch Hàm | https://vuotnhanh.com/TEmn
Thành Phố Câm Lặng - Mã Bá Dung | https://vuotnhanh.com/hbx2
Thanh Nang Thi Y - Lỗ Ban Thước | https://vuotnhanh.com/Hwsc
Kiếm Lai - Phong Hỏa Hí Chư Hầu | https://vuotnhanh.com/XiAI
Tróc Cổ Ký - Nam Vô Cà Sa Lý Khoa Phật | https://vuotnhanh.com/tJMz
Ngõa Miêu - Cát Lượng | https://vuotnhanh.com/0Sbw
Đại Tần Đế Quốc - Tôn Hạo Huy | https://vuotnhanh.com/9DPB
Âm Dương Lý Đại Nhân - Ám Tu La | https://vuotnhanh.com/i2Bv
Tiểu Đạo Sĩ Trong Thành - Ngải Hàn | https://vuotnhanh.com/4ws5
Vay Mệnh Mà Sống - Thạch Nhất Phong | https://vuotnhanh.com/5iCh
Tử Chú Đảo - Hắc Sắc Hỏa Chủng | https://vuotnhanh.com/UALR
Truyền Kỳ Cáp Bổng - Cửu Bả Đao | https://vuotnhanh.com/Huw6
Những Đứa Con Của Thời Gian - Adrian Tchaikovsky | https://vuotnhanh.com/SbfV
Hung Trạch Bút Ký Trọn Bộ - Nhị Thập Tam | https://iili.io/ozKdMYJ.jpg
Tử Thư Tây Hạ - Cố Phi Ngư | https://vuotnhanh.com/rNz1
Đệ Tam Trọng Nhân Cách - Thường Thư Hân | https://vuotnhanh.com/R6Fd
Đại Bát Hầu - Giáp Ngư Bất Thị Quy | https://vuotnhanh.com/t1o2
Bộ Ba Trọng Án - Không Thành | https://vuotnhanh.com/CRbz
Nhập Liệm Sư - Đạo Môn Lão Cửu | https://vuotnhanh.com/Cdso
Oán Khí Tràng Linh - Vĩ Ngư | https://vuotnhanh.com/oFtf
Tuyết Trung Hãn Đao Hành - Phong Hỏa Hí Chư Hầu | https://vuotnhanh.com/5lVH
Mô Kim Quyết: Quỷ Môn Thiên Sư - Thiên Hạ Bá Xướng | https://vuotnhanh.com/za8m
Cổ Miếu Cấm Địa - Tương Tây Quỷ Vương | https://vuotnhanh.com/vNV7
Những Năm Tháng Tôi Bán Phật Bài Ở Thái Lan - Quỷ Điếm Chủ | https://vuotnhanh.com/f0n0
Thanh Vi Ngự Tà Lục - Đại Lực Kim Cương Chưởng | https://vuotnhanh.com/ids0
Hàn Môn Quỷ Tướng - Từ Vô Lượng | https://vuotnhanh.com/H943
Thập Mỹ Đồ - Quả Nhân Hữu Miêu | https://vuotnhanh.com/0sZM
Tàng Phong - Lữ Tranh | https://vuotnhanh.com/OT6Z
Vị Tiên Nhân Này Quá Đứng Đắn - Ngôn Quy Chính Truyện | https://vuotnhanh.com/CDSY
Bên Phải Sông Ngạch Nhĩ Cổ Nạp - Trì Tử Kiến | https://vuotnhanh.com/bc6G
Màn Sương Biển (The Haar) - David Sodergren | 
Phong Sinh Thủy Khởi - Đạo Môn Lão Cửu | https://vuotnhanh.com/zMvb
Linh Cảnh Hành Giả - Mại Báo Tiểu Lang Quân | https://vuotnhanh.com/E8wL
Đích Mẫu Tại Thượng - Triều Vân Tử | https://vuotnhanh.com/MFh8
Luyện Hồn Pháp Tắc - Đạo Môn Lão Cửu | https://vuotnhanh.com/vK0i
Giải Mã Tam Quốc - Tống Kiệt | https://vuotnhanh.com/wK2m
Nông Gia Lạc Của Sơn Thần - Thỏ Nhĩ Tề | https://vuotnhanh.com/BMg5
Hắc Oa - Thường Thư Hân | https://vuotnhanh.com/QM1s
Hoạt Nhân Cấm Kỵ 2 - Đạo Môn Cửu Đương Gia | https://vuotnhanh.com/O9A8
Phá Tâm Trung Thập Tặc – Tâm Pháp Nội Tâm Của Vương Dương Minh - Trịnh Hòa Sinh | https://vuotnhanh.com/6DLP
Bà Già Noel - Higashino Keigo | https://vuotnhanh.com/LBsW
Mao Sơn Cấm Kỵ Lục - Bỉ Ngạn Phù Đồ | https://vuotnhanh.com/NP3t
Ta Làm Cá Mặn Ở Thế Giới Quỷ Dị - Khinh Vân Đạm | https://vuotnhanh.com/qZKZ
Bách Nhật Phục Ma - Nam Sơn Cựu Tàng | https://vuotnhanh.com/Sf0j
Thính Lôi: Mười Năm Tôi Ở Tổ Án Quỷ 091 - Bàng Hiểu Phong | https://vuotnhanh.com/QH14
Mao Sơn Tróc Quỷ Nhân | https://vuotnhanh.com/CM9l
Những Đứa Con Của Tàn Tích – Adrian Tchaikovsky | https://vuotnhanh.com/h6DW
Những Đứa Con Của Ký Ức – Adrian Tchaikovsky | https://vuotnhanh.com/DkCR
Tam Đồ Chí - Thôi Tẩu Triện | https://vuotnhanh.com/cixs
Cục Cải Tạo Tam Giới - Nhất Mộng Hoàng Lương | https://vuotnhanh.com/HGcw
Hồ Sơ Tâm Lý Tội Phạm - Full - Cương Tuyết Ấn & Phiêu | https://vuotnhanh.com/0NYR
`;
