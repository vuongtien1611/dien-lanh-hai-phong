/* Dữ liệu trung tâm của website Điện Lạnh Hải Phòng.
   Khi có địa chỉ chính thức: điền address, mapQuery và đặt official: true.
   Sửa thông tin tại đây rồi chạy: node tools/build.mjs */
(function (root) {
  "use strict";

  var config = {
    brand: "Điện Lạnh Hải Phòng",
    phone: "0342647066",
    phoneText: "0342 647 066",
    siteUrl: "",              // Ví dụ: "https://tenmiencuaban.vn" (không có dấu / cuối)
    zaloUrl: "",              // Ví dụ: "https://zalo.me/xxxxxxxxxx" sau khi doanh nghiệp xác nhận
    googleMapsApiKey: "",     // Có khóa: bản đồ nhiều marker. Không có: bản đồ nhúng
    workingHours: "",         // Chỉ điền khi có giờ làm việc chính thức
    email: "",
    social: []                // [{ name: "Facebook", url: "https://..." }]
  };

  var services = [
    {
      key: "dieu-hoa", photo: "assets/images/ai/hero-aircon.webp", tips: ["Tắt máy và ngắt aptomat nếu có mùi khét hoặc tiếng nổ lách tách.", "Có thể tự rửa lưới lọc, không xịt nước vào bo mạch.", "Không tự nạp gas hoặc tháo ống đồng."], slug: "sua-chua-dieu-hoa", icon: "airVent",
      name: "Sửa chữa, lắp đặt, bảo dưỡng điều hòa", tab: "Điều hòa", h1: "Sửa chữa điều hòa tại Hải Phòng",
      summary: "Vệ sinh, nạp gas, xử lý lỗi không lạnh, chảy nước và lắp đặt mới.",
      intro: [
        "Điều hòa làm việc liên tục trong những tháng nắng nóng, còn khí hậu ven biển Hải Phòng nhiều ẩm và hơi muối dễ làm dàn trao đổi nhiệt bám bẩn, ăn mòn. Bảo dưỡng đúng lúc giúp máy mát nhanh và đỡ tốn điện.",
        "Kỹ thuật viên kiểm tra tại nhà, đo đạc để xác định đúng nguyên nhân, báo phương án và chi phí trước khi tiến hành."
      ],
      signs: ["Máy chạy nhưng không mát hoặc mát chậm", "Dàn lạnh chảy nước vào trong phòng", "Có mùi ẩm mốc khi bật máy", "Kêu to, rung hoặc có tiếng lạ", "Đèn báo nhấp nháy, máy tự tắt", "Hóa đơn tiền điện tăng bất thường"],
      faults: [["Thiếu gas do rò rỉ", "Máy yếu lạnh, ống đồng đóng tuyết. Cần tìm và xử lý điểm rò trước khi nạp bổ sung."], ["Tắc đường thoát nước", "Nước tràn máng và chảy ngược vào phòng."], ["Bám bẩn dàn lạnh, dàn nóng", "Giảm lưu lượng gió, máy phải chạy lâu hơn."], ["Hỏng tụ, quạt hoặc bo mạch", "Máy không khởi động, quạt không quay hoặc báo mã lỗi."]],
      items: [["Kiểm tra, chẩn đoán lỗi điều hòa", "Lần", "Xác định nguyên nhân trước khi báo giá"], ["Vệ sinh, bảo dưỡng điều hòa treo tường", "Bộ", "Gồm dàn lạnh và dàn nóng"], ["Vệ sinh điều hòa âm trần, tủ đứng", "Bộ", "Theo công suất"], ["Nạp gas bổ sung", "Máy", "Theo loại gas và lượng nạp"], ["Xử lý rò rỉ gas", "Điểm", "Vật tư tính theo thực tế"], ["Thay tụ quạt, tụ máy nén", "Cái", "Theo thông số linh kiện"], ["Sửa bo mạch điều khiển", "Bo", "Tùy mức độ hư hỏng"], ["Xử lý chảy nước dàn lạnh", "Máy", "Thông tắc, chỉnh độ dốc"], ["Lắp đặt điều hòa mới", "Bộ", "Chưa gồm ống đồng, giá đỡ"], ["Tháo lắp, di chuyển vị trí", "Bộ", "Theo khoảng cách và độ cao"]],
      faq: [["Bao lâu nên vệ sinh điều hòa một lần?", "Gia đình sử dụng thông thường nên vệ sinh 3 đến 6 tháng một lần. Nơi dùng liên tục hoặc nhiều bụi nên rút ngắn chu kỳ."], ["Điều hòa thiếu lạnh có phải luôn do hết gas?", "Không. Lưới lọc bẩn, dàn nóng bí gió hay hỏng quạt cũng gây yếu lạnh. Cần đo kiểm trước khi nạp gas."], ["Có lắp đặt máy mua ở nơi khác không?", "Bạn có thể đặt lịch lắp đặt và ghi rõ loại máy, công suất, vị trí dự kiến để kỹ thuật viên chuẩn bị vật tư."]]
    },
    {
      key: "binh-nong-lanh", photo: "assets/images/ai/water-heater.webp", tips: ["Ngắt aptomat của bình ngay khi thấy tê tay hoặc rò nước.", "Không bật lại nhiều lần khi thiết bị chống giật đã nhảy.", "Không tự mở nắp điện khi nguồn chưa được ngắt."], slug: "sua-binh-nong-lanh", icon: "heater",
      name: "Sửa chữa bình nóng lạnh", tab: "Bình nóng lạnh", h1: "Sửa bình nóng lạnh tại Hải Phòng",
      summary: "Khắc phục không nóng, rò điện, rò nước, thay thanh đốt và rơ le.",
      intro: [
        "Bình nóng lạnh làm việc trong môi trường nước và điện nên an toàn là ưu tiên hàng đầu. Cặn bám lâu ngày làm thanh đốt giảm hiệu suất, thanh magie mòn hết khiến lòng bình bị ăn mòn.",
        "Kỹ thuật viên ngắt nguồn, kiểm tra cách điện, thanh đốt, rơ le và hệ thống chống giật trước khi đề xuất phương án."
      ],
      signs: ["Bật lâu nhưng nước không nóng", "Cầu dao chống giật nhảy liên tục", "Nước rò ở đáy bình hoặc đầu nối", "Nước ra có màu vàng đục, mùi tanh", "Bình kêu lục bục khi đun", "Đèn báo không sáng"],
      faults: [["Cháy thanh đốt", "Nước không nóng dù đèn vẫn báo."], ["Hỏng rơ le nhiệt", "Nước quá nóng hoặc không ngắt đúng nhiệt độ."], ["Rò điện", "Nguy hiểm, cần ngừng sử dụng ngay và ngắt nguồn."], ["Đóng cặn, mòn thanh magie", "Tốn điện, giảm tuổi thọ lòng bình."]],
      items: [["Kiểm tra, chẩn đoán bình nóng lạnh", "Lần", "Gồm kiểm tra rò điện"], ["Vệ sinh, xả cặn bình", "Bình", "Theo dung tích"], ["Thay thanh đốt", "Cái", "Theo mã bình"], ["Thay thanh magie", "Cái", "Theo dung tích"], ["Thay rơ le nhiệt", "Cái", "Linh kiện tương thích"], ["Xử lý rò nước đầu nối, van an toàn", "Điểm", "Vật tư theo thực tế"], ["Lắp đặt bình nóng lạnh", "Bộ", "Chưa gồm vật tư phụ"]],
      faq: [["Aptomat chống giật nhảy thì có nên bật lại?", "Không nên bật lại nhiều lần. Hãy ngắt nguồn bình và gọi thợ kiểm tra cách điện."], ["Bao lâu nên vệ sinh bình?", "Thông thường 6 đến 12 tháng, tùy chất lượng nước tại nhà bạn."], ["Có cần tắt bình khi tắm không?", "Nên tắt bình trước khi tắm, kể cả khi đã có thiết bị chống giật."]]
    },
    {
      key: "tu-lanh", photo: "assets/images/ai/fridge.webp", tips: ["Hạn chế mở cửa để giữ lạnh cho thực phẩm.", "Chuyển thực phẩm dễ hỏng sang nơi giữ lạnh khác.", "Không dùng vật nhọn cạy đá trên dàn lạnh."], slug: "sua-tu-lanh", icon: "fridge",
      name: "Sửa chữa tủ lạnh, tủ đông", tab: "Tủ lạnh, tủ đông", h1: "Sửa tủ lạnh, tủ đông tại Hải Phòng",
      summary: "Xử lý tủ không lạnh, đóng tuyết, chảy nước, máy nén không chạy.",
      intro: [
        "Tủ lạnh, tủ đông giữ thực phẩm suốt ngày đêm nên khi gặp sự cố cần được xử lý sớm. Lỗi thường đến từ hệ thống xả đá, gioăng cửa, quạt gió hoặc mạch điều khiển.",
        "Kỹ thuật viên kiểm tra tại chỗ, hạn chế di chuyển thiết bị khi không cần thiết và giải thích rõ tình trạng trước khi sửa."
      ],
      signs: ["Ngăn mát không lạnh, ngăn đá yếu", "Đóng tuyết dày bất thường", "Chảy nước dưới đáy tủ", "Máy chạy liên tục không nghỉ", "Tủ không chạy, không sáng đèn", "Cửa đóng không kín"],
      faults: [["Hỏng bộ xả đá", "Tuyết bám kín dàn lạnh, ngăn mát mất lạnh."], ["Hở gioăng cửa", "Hơi ẩm lọt vào, tủ chạy liên tục."], ["Thiếu gas, tắc ẩm", "Giảm lạnh dần theo thời gian."], ["Hỏng block hoặc rơ le khởi động", "Máy nén không chạy hoặc đóng ngắt liên tục."]],
      items: [["Kiểm tra, chẩn đoán tủ lạnh, tủ đông", "Lần", "Xác định lỗi trước khi báo giá"], ["Sửa hệ thống xả đá", "Máy", "Sò, timer, cảm biến"], ["Thay quạt dàn lạnh", "Cái", "Theo mã tủ"], ["Thay gioăng cửa", "Cánh", "Theo kích thước"], ["Nạp gas tủ lạnh, tủ đông", "Máy", "Theo loại gas"], ["Thay rơ le khởi động", "Cái", "Linh kiện tương thích"], ["Sửa bo mạch tủ inverter", "Bo", "Tùy mức độ"], ["Thay máy nén", "Cái", "Theo công suất"]],
      faq: [["Tủ đóng tuyết nhiều có tự xử lý được không?", "Bạn có thể rút điện để rã đông tạm thời. Không dùng vật nhọn cạy đá vì dễ thủng dàn. Nếu tuyết đóng lại nhanh, cần kiểm tra bộ xả đá."], ["Sau khi di chuyển tủ bao lâu thì cắm điện?", "Nên để tủ đứng ổn định vài giờ rồi mới cắm lại."], ["Có sửa tủ đông của cửa hàng không?", "Hãy gửi mô tả loại tủ, dung tích và tình trạng khi đặt lịch để được tư vấn."]]
    },
    {
      key: "may-giat", photo: "assets/images/ai/washer.webp", tips: ["Rút phích và khóa van cấp nước nếu máy rò nước.", "Ghi lại mã lỗi trên màn hình để báo cho thợ.", "Không cố mở cửa khi trong lồng còn nước."], slug: "sua-may-giat", icon: "washer",
      name: "Sửa chữa máy giặt", tab: "Máy giặt", h1: "Sửa máy giặt tại Hải Phòng",
      summary: "Sửa lỗi không vắt, không xả, rung lắc, báo mã lỗi và vệ sinh lồng.",
      intro: [
        "Máy giặt cửa trên và cửa trước có cấu tạo khác nhau, lỗi cũng khác nhau. Việc đọc đúng mã lỗi và kiểm tra cơ cấu truyền động giúp sửa đúng điểm, tránh thay linh kiện không cần thiết.",
        "Kỹ thuật viên kiểm tra nguồn điện, đường cấp xả, giảm xóc, dây curoa và bo mạch theo từng triệu chứng."
      ],
      signs: ["Máy không vào nước hoặc không xả", "Không vắt, quần áo còn ướt sũng", "Rung lắc mạnh, di chuyển khỏi vị trí", "Hiện mã lỗi và dừng giữa chu trình", "Lồng giặt có mùi hôi, cặn bẩn", "Rò nước dưới chân máy"],
      faults: [["Kẹt bơm xả, van cấp", "Máy đứng ở bước xả hoặc không vào nước."], ["Mòn giảm xóc, lệch chân", "Rung và ồn lớn khi vắt."], ["Đứt, chùng dây curoa", "Motor chạy nhưng lồng không quay."], ["Lỗi bo mạch, công tắc cửa", "Không khởi động hoặc dừng ngẫu nhiên."]],
      items: [["Kiểm tra, chẩn đoán máy giặt", "Lần", "Đọc mã lỗi"], ["Vệ sinh lồng giặt", "Máy", "Cửa trên hoặc cửa trước"], ["Thay van cấp nước", "Cái", "Theo mã máy"], ["Thay motor, bơm xả", "Cái", "Theo mã máy"], ["Thay dây curoa", "Sợi", "Đúng kích thước"], ["Thay giảm xóc, ty treo", "Bộ", "Khắc phục rung lắc"], ["Thay bạc đạn, phớt lồng", "Bộ", "Tháo lồng"], ["Sửa bo mạch máy giặt", "Bo", "Tùy mức độ"]],
      faq: [["Máy rung mạnh khi vắt do đâu?", "Có thể do đồ dồn một phía, máy kê chưa cân hoặc giảm xóc đã mòn."], ["Bao lâu nên vệ sinh lồng giặt?", "Khoảng 3 đến 6 tháng tùy tần suất giặt."], ["Máy báo lỗi thì nên làm gì?", "Ghi lại mã lỗi, tắt nguồn vài phút rồi thử lại. Nếu lỗi lặp lại, gửi mã lỗi khi đặt lịch."]]
    },
    {
      key: "lo-vi-song", photo: "assets/images/services/lo-vi-song.webp", tips: ["Rút phích ngay khi thấy tia lửa hoặc mùi khét.", "Không tự tháo vỏ: tụ cao áp vẫn tích điện.", "Không bật lò khi cửa đóng không khớp."], slug: "sua-lo-vi-song", icon: "microwave",
      name: "Sửa chữa lò vi sóng", tab: "Lò vi sóng", h1: "Sửa lò vi sóng tại Hải Phòng",
      summary: "Lò không nóng, đánh lửa, đĩa không quay, liệt phím điều khiển.",
      intro: [
        "Lò vi sóng có mạch cao áp còn tích điện ngay cả sau khi rút phích, vì vậy không nên tự tháo vỏ. Kỹ thuật viên có dụng cụ xả tụ và kiểm tra an toàn.",
        "Sau khi sửa, lò được thử chức năng đun, hẹn giờ, khóa cửa trước khi bàn giao."
      ],
      signs: ["Lò chạy nhưng thức ăn không nóng", "Có tia lửa trong khoang lò", "Đĩa xoay không quay", "Phím bấm không ăn", "Cửa không đóng khớp", "Lò tắt đột ngột"],
      faults: [["Hỏng nguồn phát sóng", "Lò quay, sáng đèn nhưng không sinh nhiệt."], ["Cháy tấm mica chắn sóng", "Đánh lửa, có mùi khét."], ["Hỏng motor đĩa", "Thức ăn nóng không đều."], ["Liệt bàn phím, lỗi công tắc cửa", "Không nhận lệnh hoặc không khởi động."]],
      items: [["Kiểm tra, chẩn đoán lò vi sóng", "Lần", "Xả tụ an toàn"], ["Thay tấm mica chắn sóng", "Tấm", "Theo kích thước"], ["Thay motor đĩa xoay", "Cái", "Theo mã lò"], ["Thay cầu chì, diode cao áp", "Cái", "Linh kiện tương thích"], ["Thay nguồn phát sóng", "Cái", "Theo công suất"], ["Sửa bàn phím, bo điều khiển", "Bo", "Tùy mức độ"]],
      faq: [["Lò đánh lửa có dùng tiếp được không?", "Nên ngừng dùng ngay, kiểm tra có đồ kim loại trong lò không và liên hệ thợ."], ["Lò đã cũ có nên sửa?", "Kỹ thuật viên sẽ so sánh chi phí linh kiện với giá trị thiết bị để bạn quyết định."], ["Có cần mang lò đến cơ sở?", "Tùy lỗi và khu vực. Hãy trao đổi qua hotline khi đặt lịch."]]
    },
    {
      key: "gia-dung", photo: "assets/images/services/gia-dung.webp", tips: ["Rút phích thiết bị trước khi kiểm tra bên ngoài.", "Không dùng tiếp khi dây nguồn nóng hoặc nứt.", "Ghi lại hãng, model và biểu hiện lỗi."], slug: "sua-thiet-bi-gia-dung", icon: "plug",
      name: "Sửa chữa thiết bị điện gia dụng", tab: "Thiết bị gia dụng", h1: "Sửa thiết bị điện gia dụng tại Hải Phòng",
      summary: "Bếp từ, quạt điện, máy hút mùi, máy lọc nước, nồi cơm điện.",
      intro: [
        "Các thiết bị nhỏ trong nhà như bếp từ, quạt, máy hút mùi hay nồi cơm điện đều có thể sửa chữa nếu xác định đúng lỗi, giúp bạn tiết kiệm so với mua mới.",
        "Khi đặt lịch, hãy ghi tên thiết bị, hãng và biểu hiện lỗi để kỹ thuật viên chuẩn bị dụng cụ phù hợp."
      ],
      signs: ["Thiết bị không lên nguồn", "Chạy yếu, nóng bất thường", "Có mùi khét hoặc khói", "Phát tiếng ồn lạ", "Báo mã lỗi liên tục", "Nút điều khiển không phản hồi"],
      faults: [["Đứt cầu chì, hỏng dây nguồn", "Thiết bị mất nguồn hoàn toàn."], ["Hỏng tụ, kẹt bạc quạt", "Quạt quay yếu hoặc không quay."], ["Lỗi mạch công suất bếp từ", "Bếp báo lỗi, không nhận nồi."], ["Tắc lõi, hỏng bơm máy lọc", "Nước chảy yếu hoặc máy chạy không ngừng."]],
      items: [["Kiểm tra, chẩn đoán thiết bị", "Lần", "Theo từng loại"], ["Sửa bếp từ, bếp hồng ngoại", "Máy", "Tùy lỗi"], ["Sửa quạt điện, quạt trần", "Cái", "Tụ, bạc, mô tơ"], ["Sửa, vệ sinh máy hút mùi", "Máy", "Theo kiểu máy"], ["Thay lõi, sửa máy lọc nước", "Máy", "Lõi tính riêng"], ["Sửa nồi cơm điện, ấm siêu tốc", "Cái", "Linh kiện tương thích"]],
      faq: [["Thiết bị nào được nhận sửa?", "Phổ biến là bếp từ, quạt, máy hút mùi, máy lọc nước, nồi cơm. Thiết bị khác hãy gọi để xác nhận."], ["Có linh kiện cho hàng nhập khẩu không?", "Một số linh kiện cần đặt trước. Kỹ thuật viên sẽ thông báo sau khi kiểm tra."], ["Sửa tại nhà hay tại cơ sở?", "Tùy thiết bị và lỗi, được thống nhất khi tiếp nhận."]]
    },
    {
      key: "dien-nuoc", photo: "assets/images/services/dien-nuoc.webp", tips: ["Ngắt aptomat tổng khi có mùi khét hoặc tia lửa.", "Khóa van tổng khi đường ống rò mạnh.", "Giữ trẻ em tránh xa khu vực ẩm có điện."], slug: "sua-dien-nuoc", icon: "wrench",
      name: "Sửa chữa điện nước dân dụng", tab: "Điện nước dân dụng", h1: "Sửa chữa điện nước dân dụng tại Hải Phòng",
      summary: "Chập điện, mất điện cục bộ, rò nước, tắc ống, lắp thiết bị.",
      intro: [
        "Sự cố điện nước cần xử lý nhanh để tránh cháy nổ, thấm dột và hư hại nội thất. Dịch vụ bao gồm sửa chữa, thay mới và lắp đặt cho nhà ở, cửa hàng nhỏ.",
        "Kỹ thuật viên kiểm tra nguồn gây lỗi, đề xuất vật tư phù hợp và thống nhất trước khi thi công."
      ],
      signs: ["Aptomat nhảy thường xuyên", "Ổ cắm nóng, có mùi khét", "Một khu vực mất điện", "Tường ẩm, thấm, hóa đơn nước tăng", "Vòi, bồn cầu rò rỉ", "Máy bơm chạy liên tục"],
      faults: [["Chập, quá tải đường dây", "Aptomat ngắt, dây dẫn nóng."], ["Rò rỉ đường ống âm", "Thấm tường, đồng hồ nước quay khi không dùng."], ["Tắc đường thoát", "Nước rút chậm, trào ngược."], ["Hỏng phao, máy bơm", "Bơm không tự ngắt hoặc không lên nước."]],
      items: [["Kiểm tra sự cố điện, nước", "Lần", "Khảo sát tại nhà"], ["Sửa chập, mất điện cục bộ", "Điểm", "Theo độ phức tạp"], ["Thay, lắp ổ cắm, công tắc, đèn", "Cái", "Chưa gồm thiết bị"], ["Thay aptomat", "Cái", "Theo dòng định mức"], ["Sửa rò rỉ đường ống nước", "Điểm", "Vật tư theo thực tế"], ["Thông tắc bồn rửa, thoát sàn", "Điểm", "Theo tình trạng"], ["Lắp đặt, sửa máy bơm nước", "Máy", "Theo loại bơm"], ["Lắp thiết bị vệ sinh", "Bộ", "Chưa gồm thiết bị"]],
      faq: [["Có mùi khét ở ổ điện thì làm gì?", "Ngắt aptomat tổng ngay, không chạm vào ổ cắm và gọi thợ."], ["Làm sao biết đường ống âm bị rò?", "Khóa hết các vòi và quan sát đồng hồ nước. Nếu đồng hồ vẫn quay, nên đặt lịch kiểm tra."], ["Có nhận lắp mới toàn bộ hệ thống không?", "Hãy gửi mô tả công trình để được khảo sát và báo phương án."]]
    }
  ];

  var branches = [
    { id: 1, name: "Cơ sở Dương Kinh", area: "Dương Kinh", official: false, address: "Khu vực Dương Kinh, Hải Phòng (địa chỉ chi tiết đang cập nhật)", pending: false, lat: null, lng: null, mapQuery: "Dương Kinh, Hải Phòng" },
    { id: 2, name: "Cơ sở Kiến An", area: "Kiến An", official: false, address: "Khu vực Kiến An, Hải Phòng (địa chỉ chi tiết đang cập nhật)", pending: false, lat: null, lng: null, mapQuery: "Kiến An, Hải Phòng" }
  ];
  for (var n = 3; n <= 8; n++) {
    branches.push({ id: n, name: "Cơ sở số " + n, area: "Đang cập nhật", address: "Đang cập nhật địa chỉ", pending: true, official: false, lat: null, lng: null, mapQuery: "" });
  }

  var categories = ["Kiến thức điện lạnh", "Mẹo sử dụng thiết bị", "Bảo dưỡng thiết bị", "Tiết kiệm điện", "Tin tức doanh nghiệp"];

  var posts = [
    { slug: "khi-nao-can-ve-sinh-dieu-hoa", title: "Khi nào cần vệ sinh điều hòa? 6 dấu hiệu dễ nhận biết", category: "Bảo dưỡng thiết bị", date: "2026-12-08", image: "aircon-maintenance", service: "dieu-hoa",
      excerpt: "Gió yếu, mùi ẩm hay nước nhỏ giọt là những tín hiệu máy đang cần được làm sạch.",
      body: [["h2", "Vì sao điều hòa nhanh bẩn"], ["p", "Dàn lạnh hút không khí trong phòng liên tục. Bụi, sợi vải và hơi ẩm bám lại trên lưới lọc và lá nhôm, tạo điều kiện cho nấm mốc phát triển. Ở vùng ven biển, độ ẩm cao làm quá trình này diễn ra nhanh hơn."], ["h2", "Sáu dấu hiệu cần chú ý"], ["ul", ["Gió thổi ra yếu dù đã chọn mức quạt cao", "Có mùi ẩm mốc khi mới bật máy", "Nước nhỏ giọt ở dàn lạnh", "Phòng lâu mát hơn trước", "Tiếng ồn lớn hơn bình thường", "Tiền điện tăng khi thói quen dùng không đổi"]], ["img", "aircon-cleaning", "Kỹ thuật viên đo kiểm thiết bị điện lạnh (ảnh minh họa)"], ["h2", "Bạn có thể tự làm gì"], ["p", "Tháo lưới lọc rửa bằng nước sạch, để khô tự nhiên rồi lắp lại, khoảng 2 đến 4 tuần một lần trong mùa dùng nhiều. Việc làm sạch dàn trao đổi nhiệt, máng nước và dàn nóng nên để thợ thực hiện vì liên quan đến điện và làm việc trên cao."], ["h2", "Chu kỳ bảo dưỡng gợi ý"], ["p", "Gia đình: 3 đến 6 tháng một lần. Cửa hàng, văn phòng dùng liên tục: nên kiểm tra thường xuyên hơn."]] },
    { slug: "cai-dat-nhiet-do-dieu-hoa-tiet-kiem-dien", title: "Cài đặt điều hòa thế nào để vừa mát vừa tiết kiệm điện", category: "Tiết kiệm điện", date: "2026-11-27", image: "aircon-energy", service: "dieu-hoa",
      excerpt: "Chênh lệch nhiệt độ hợp lý, đóng kín phòng và giữ máy sạch là ba việc quan trọng nhất.",
      body: [["h2", "Chọn nhiệt độ hợp lý"], ["p", "Mức 26 đến 28°C phù hợp với đa số gia đình. Đặt quá thấp khiến máy nén chạy lâu và cơ thể dễ sốc nhiệt khi ra ngoài."], ["h2", "Kết hợp quạt"], ["p", "Quạt giúp không khí lạnh lan đều, bạn có thể đặt nhiệt độ cao hơn một chút mà vẫn dễ chịu."], ["h2", "Hạn chế thất thoát nhiệt"], ["ul", ["Đóng kín cửa, kéo rèm phía nắng", "Không đặt dàn nóng ở nơi bí gió", "Hạn chế bật tắt liên tục trong thời gian ngắn", "Vệ sinh lưới lọc định kỳ"]]] },
    { slug: "tu-lanh-dong-tuyet-nguyen-nhan", title: "Tủ lạnh đóng tuyết dày: nguyên nhân và cách xử lý an toàn", category: "Kiến thức điện lạnh", date: "2026-11-15", image: "fridge-frost", service: "tu-lanh",
      excerpt: "Tuyết đóng nhanh thường liên quan đến gioăng cửa hoặc hệ thống xả đá.",
      body: [["h2", "Nguyên nhân thường gặp"], ["ul", ["Gioăng cửa hở làm hơi ẩm lọt vào", "Mở cửa tủ quá thường xuyên", "Để thức ăn nóng vào tủ", "Hỏng sò, cảm biến hoặc timer xả đá"]], ["h2", "Cách xử lý tạm thời"], ["p", "Rút điện, mở cửa để tuyết tan tự nhiên và lau khô. Tuyệt đối không dùng dao hay vật nhọn cạy đá vì dễ làm thủng dàn lạnh."], ["h2", "Khi nào cần gọi thợ"], ["p", "Nếu tuyết đóng lại sau vài ngày hoặc ngăn mát mất lạnh, hãy đặt lịch kiểm tra hệ thống xả đá."]] },
    { slug: "su-dung-binh-nong-lanh-an-toan", title: "5 nguyên tắc dùng bình nóng lạnh an toàn mùa lạnh", category: "Mẹo sử dụng thiết bị", date: "2026-11-02", image: "water-heater-safety", service: "binh-nong-lanh",
      excerpt: "Lắp chống giật, tắt bình khi tắm và kiểm tra định kỳ giúp giảm rủi ro.",
      body: [["h2", "Năm nguyên tắc"], ["ul", ["Lắp aptomat chống rò điện và nối đất cho bình", "Tắt nguồn trước khi tắm", "Không bật bình khi chưa có nước", "Ngừng dùng khi thấy rò nước hoặc tê tay", "Vệ sinh, thay thanh magie định kỳ"]], ["h2", "Dấu hiệu nguy hiểm"], ["p", "Aptomat nhảy liên tục, nước có cảm giác tê hoặc có mùi khét là tình huống cần ngắt điện ngay và gọi thợ."]] },
    { slug: "may-giat-rung-lac-manh", title: "Máy giặt rung lắc mạnh khi vắt: kiểm tra từ đâu?", category: "Mẹo sử dụng thiết bị", date: "2026-10-20", image: "washer-vibration", service: "may-giat",
      excerpt: "Trước khi gọi thợ, hãy kiểm tra cách xếp đồ và độ cân bằng của máy.",
      body: [["h2", "Kiểm tra đồ giặt"], ["p", "Chăn, áo khoác dày dễ dồn về một phía. Hãy tạm dừng, dàn đều rồi vắt lại."], ["h2", "Kiểm tra chân máy"], ["p", "Máy cần đặt trên nền phẳng, chắc. Vặn chân đế cho đến khi máy không còn bập bênh."], ["h2", "Lỗi cần thợ xử lý"], ["p", "Giảm xóc, ty treo mòn hoặc bạc đạn hỏng gây tiếng gầm lớn. Trường hợp này nên ngừng giặt để tránh hư thêm lồng."]] },
    { slug: "dat-lich-sua-chua-truc-tuyen", title: "Hướng dẫn đặt lịch sửa chữa trên website", category: "Tin tức doanh nghiệp", date: "2026-10-05", image: "booking-technician", service: "",
      excerpt: "Chọn dịch vụ, mô tả sự cố, chọn thời gian mong muốn: chỉ vài bước.",
      body: [["h2", "Các bước đặt lịch"], ["ul", ["Chọn dịch vụ và hạng mục cần sửa", "Điền họ tên, số điện thoại, địa chỉ", "Mô tả tình trạng thiết bị", "Chọn ngày, giờ mong muốn và gửi yêu cầu"]], ["h2", "Lưu ý"], ["p", "Website đang ở giai đoạn trình diễn, biểu mẫu chỉ mô phỏng và thông tin không được lưu hay gửi đi. Để được hỗ trợ ngay, vui lòng gọi 0342 647 066."]] }
  ];

  var faqs = [
    ["Chi phí sửa chữa được tính như thế nào?", "Chi phí gồm công sửa chữa và vật tư, linh kiện (nếu có). Kỹ thuật viên kiểm tra tình trạng thực tế rồi báo giá, bạn đồng ý mới tiến hành."],
    ["Làm thế nào để đặt lịch?", "Gọi 0342 647 066 hoặc điền biểu mẫu đặt lịch trên website với dịch vụ, địa chỉ và thời gian mong muốn."],
    ["Có sửa chữa tại nhà không?", "Phần lớn hạng mục được xử lý tại nhà. Một số lỗi cần mang thiết bị về cơ sở, kỹ thuật viên sẽ trao đổi trước với bạn."],
    ["Chính sách bảo hành như thế nào?", "Thời hạn và phạm vi bảo hành tùy hạng mục và linh kiện, được thông báo trước khi sửa. Xem thêm tại trang Chính sách bảo hành."],
    ["Có thể thay đổi lịch sửa chữa không?", "Được. Vui lòng gọi hotline càng sớm càng tốt để sắp xếp lại thời gian."],
    ["Các khu vực phục vụ tại Hải Phòng?", "Hệ thống gồm 8 cơ sở tại Hải Phòng, trong đó có khu vực Dương Kinh và Kiến An. Danh sách đầy đủ đang được cập nhật, hãy gọi hotline để được xác nhận khu vực của bạn."]
  ];

  var process = [
    ["phone", "Tiếp nhận yêu cầu", "Ghi nhận thiết bị, triệu chứng, địa chỉ và thời gian bạn mong muốn."],
    ["search", "Kiểm tra thiết bị", "Kỹ thuật viên đo đạc, xác định đúng nguyên nhân hư hỏng."],
    ["receipt", "Tư vấn và báo giá", "Giải thích phương án, chi phí. Chỉ làm khi bạn đồng ý."],
    ["wrench", "Tiến hành sửa chữa", "Thao tác đúng kỹ thuật, giữ vệ sinh khu vực làm việc."],
    ["shield", "Nghiệm thu, bảo hành", "Chạy thử cùng bạn, bàn giao và ghi nhận bảo hành."]
  ];

  var values = [
    ["users", "Đội ngũ kỹ thuật chuyên nghiệp", "Phân công theo đúng nhóm thiết bị, tác phong gọn gàng và giải thích dễ hiểu."],
    ["pin", "Hệ thống 8 cơ sở", "Mạng lưới tại Hải Phòng giúp chọn điểm hỗ trợ thuận tiện."],
    ["receipt", "Báo giá minh bạch", "Chi phí được trao đổi và thống nhất trước khi sửa."],
    ["route", "Quy trình rõ ràng", "Năm bước từ tiếp nhận đến nghiệm thu, bạn luôn biết việc đang làm."],
    ["shield", "Chính sách bảo hành", "Phạm vi và thời hạn bảo hành được thông báo theo từng hạng mục."],
    ["calendar", "Liên hệ thuận tiện", "Gọi hotline hoặc đặt lịch trực tuyến vào thời gian bạn chọn."]
  ];

  var reviews = [1, 2, 3, 4, 5].map(function (i) {
    var s = ["Điều hòa", "Máy giặt", "Tủ lạnh", "Bình nóng lạnh", "Điện nước"][i - 1];
    return { name: "Khách hàng minh họa " + i, area: "Hải Phòng", stars: 5, service: s,
      text: "Nội dung mẫu để trình bày bố cục đánh giá về dịch vụ " + s.toLowerCase() + ". Phản hồi thật của khách hàng sẽ được cập nhật tại đây.", demo: true };
  });

  var galleryCats = ["Điều hòa", "Bình nóng lạnh", "Tủ lạnh, tủ đông", "Máy giặt", "Lò vi sóng", "Thiết bị gia dụng", "Điện nước", "Đội ngũ"];
  var gallery = [
    ["assets/images/ai/hero-aircon.webp", 0, "Vệ sinh lưới lọc điều hòa"],
    ["aircon-cleaning", 0, "Đo kiểm thiết bị điện lạnh"],
    ["assets/images/ai/washer.webp", 3, "Sửa chữa máy giặt tại nhà"],
    ["freezer-repair", 2, "Kỹ thuật viên kiểm tra tủ đông"],
    ["electrical-outlet", 6, "Thao tác với ổ điện trong nhà"],
    ["assets/images/ai/team.webp", 7, "Trao đổi phương án sửa chữa"],
    ["assets/images/ai/water-heater.webp", 1, "Kiểm tra bình nóng lạnh"],
    ["microwave-repair", 4, "Kiểm tra lò vi sóng"],
    ["plumbing-repair", 6, "Kỹ thuật viên thao tác với đường ống"],
    ["appliance-repair", 5, "Sửa chữa thiết bị gia dụng nhỏ"],
    ["assets/images/ai/fridge.webp", 2, "Đo kiểm tủ lạnh"],
    ["aircon-unit", 0, "Điều hòa treo tường trong nhà"],
    ["aircon-gauges", 0, "Đo kiểm hệ thống điều hòa"],
    ["laundry-room", 1, "Bình nóng lạnh và máy giặt trong khu giặt"],
    ["freezer-interior", 2, "Ngăn đông tủ lạnh"],
    ["washer-laundry", 3, "Máy giặt cửa trước trong gia đình"],
    ["microwave-kitchen", 4, "Lò vi sóng trên bàn bếp"],
    ["microwave-interior", 4, "Lò vi sóng trong bếp hiện đại"],
    ["coffee-repair", 5, "Kiểm tra máy pha cà phê"],
    ["hood-kitchen", 5, "Máy hút mùi trong bếp"],
    ["electrician-wiring", 6, "Kỹ thuật viên làm việc với dây điện"],
    ["faucet-parts", 6, "Vòi nước và dụng cụ lắp đặt"]
  ].map(function (g) { return { image: g[0], category: galleryCats[g[1]], title: g[2], demo: true }; });

  var data = { config: config, services: services, branches: branches, categories: categories, posts: posts, faqs: faqs, process: process, values: values, reviews: reviews, gallery: gallery, galleryCats: galleryCats };

  // Bảng giá sinh từ hạng mục dịch vụ. price = "" nghĩa là "Liên hệ báo giá".
  data.prices = [];
  services.forEach(function (s) {
    s.items.forEach(function (it, i) {
      data.prices.push({ id: s.key + "-" + (i + 1), service: s.key, name: it[0], unit: it[1], price: "", note: it[2] });
    });
  });

  root.DLHP = root.DLHP || {};
  root.DLHP.data = data;
})(typeof window !== "undefined" ? window : globalThis);
