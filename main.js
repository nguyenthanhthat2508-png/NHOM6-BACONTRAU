
// main.js - Quản lý hiển thị sản phẩm
console.log('main.js đang chạy...');

// Danh sách sản phẩm
const dsao = [
    {
        id: "ao1",
        tendv: "amigates xanh đen ", 
        anh: "shopbongda/ao/ao1.png",
        tt1: "Vải thun lạnh polyester cao cấp, nhẹ, thoáng khí, thấm hút mồ hôi tốt. Màu sắc:Tông màu chủ đạo xanh navy phối xanh đậm và viền trắng, kết hợp quần xanh đậm, mang phong cách nam tính, sang trọng và chuyên nghiệp.",
        gia: "250000",
        category: "Áo đá bóng",
        folder: './ảnh/shopbongda/ao',
        imgCount: 1,
    },
     {
        id: "ao2",
        tendv: "migates vàng", 
        anh: "shopbongda/ao/ao2.png",
        tt1: "Chất liệu:Vải thun lạnh polyester cao cấp, nhẹ, thoáng khí, thấm hút mồ hôi tốt. Màu sắc:Tông màu chủ đạo vàng tươi, phối viền xanh đậm ở cổ và tay áo, kết hợp quần đen, tạo vẻ ngoài nổi bật, năng động và chuyên nghiệp.",
        gia: "250000",
        category: "Áo đá bóng",
        folder: './ảnh/shopbongda/ao',
        imgCount: 1,
    },
     {
        id: "ao3",
        tendv: "migates trắng vai ", 
        anh: "shopbongda/ao/ao3.png",
        tt1: "Chất liệu:Vải thun lạnh polyester cao cấp, nhẹ, thoáng khí, thấm hút mồ hôi tốt. Màu sắc:Tông màu chủ đạo trắng, phối đen và đỏ ở vai và tay áo, tạo điểm nhấn nổi bật, mang phong cách thanh lịch và chuyên nghiệp.",
        gia: "250000",
        category: "Áo đá bóng",
        folder: './ảnh/shopbongda/ao',
        imgCount: 1,
    },
    {
        id: "ao4",
        tendv: "amigates sọc đỏ đen ", 
        anh: "shopbongda/ao/ao4.png",
        tt1: "Chất liệu:Vải thun lạnh polyester cao cấp, mềm mại, thoáng khí, thấm hút mồ hôi tốt. Màu sắc:Tông màu chủ đạo đỏ – đen truyền thống, phối viền đen và điểm nhấn đỏ, mang vẻ ngoài cá tính, nổi bật và chuyên nghiệp.",
        gia: "250000",
        category: "Áo đá bóng",
        folder: './ảnh/shopbongda/ao',
        imgCount: 1,
    },
    {
        id: "ao5",
        tendv: "ziggo xanh đậm ", 
        anh: "shopbongda/ao/ao5.png",
        tt1: "Chất liệu:Vải thun lạnh polyester cao cấp, mềm nhẹ, thoáng khí, thấm hút mồ hôi tốt. Màu sắc:Tông màu chủ đạo xanh navy kết hợp xanh nhạt, điểm viền trắng, mang phong cách mạnh mẽ, trẻ trung và chuyên nghiệp.",
        gia: "280000",
        category: "Áo đá bóng",
        folder: './ảnh/shopbongda/ao',
        imgCount: 1,
    },
    {
        id: "ao6",
        tendv: "ziggo trắng đỏ", 
        anh: "shopbongda/ao/ao6.png",
        tt1: "Chất liệu:Áo làm từ vải thun lạnh polyester cao cấp, thoáng khí, thấm hút mồ hôi tốt. Màu sắc:Phối màu chủ đạo đỏ – trắng, điểm viền đen tinh tế ở cổ và tay áo, tạo sự nổi bật và mạnh mẽ.",
        gia: "280000",
        category: "Áo đá bóng",
        folder: './ảnh/shopbongda/ao',
        imgCount: 1,
    },
    {
        id: "ao7",
        tendv: "KAFD Trắng kẻ vàng", 
        anh: "shopbongda/ao/ao7.png",
        tt1: "Chất liệu: Vải thể thao cao cấp, mềm mịn, nhẹ, thoáng khí, thấm hút mồ hôi tốt. Màu sắc: Trắng chủ đạo kết hợp xanh đậm và vàng ánh kim, tổng thể thanh lịch, trẻ trung và hiện đại.",
        gia: "270000",
        category: "Áo đá bóng",
        folder: './ảnh/shopbongda/ao',
        imgCount: 1,
    },
    {
        id: "ao8",
        tendv: "KAFD Xanh loang màu", 
        anh: "shopbongda/ao/ao8.png",
        tt1: "Chất liệu: Vải thể thao cao cấp, mềm nhẹ, thoáng khí, thấm hút mồ hôi tốt. Màu sắc: Xanh đen chủ đạo kết hợp xanh ánh và sọc trắng, tổng thể mạnh mẽ, sang trọng, dễ phối đồ.",
        gia: "270000",
        category: "Áo đá bóng",
        folder: './ảnh/shopbongda/ao',
        imgCount: 1,
    },
    {
        id: "ao9",
        tendv: "Đại bàng xanh", 
        anh: "shopbongda/ao/ao9.png",
        tt1: "Chất liệu: Vải thun lạnh thể thao cao cấp, mềm mịn, thoáng khí, thấm hút mồ hôi tốt. Màu sắc: Xanh navy chủ đạo phối vàng neon nổi bật, họa tiết xanh–trắng chuyển sắc, bền màu, không lem, không phai.",
        gia: "300000",
        category: "Áo đá bóng",
        folder: './ảnh/shopbongda/ao',
        imgCount: 1,
    },
    {
        id: "ao10",
        tendv: "Emirates rắng", 
        anh: "shopbongda/ao/ao10.png",
        tt1: "Chất liệu:Vải thể thao cao cấp, mềm mịn, nhẹ, co giãn tốt và thấm hút mồ hôi hiệu quả. Màu sắc:Tông trắng chủ đạo kết hợp màu đỏ đô sang trọng, nổi bật và trẻ trung.",
        gia: "250000",
        category: "Áo đá bóng",
        folder: './ảnh/shopbongda/ao',
        imgCount: 1,
    },
     {
        id: "ao11",
        tendv: "Riyadh season đỏ vàng", 
        anh: "shopbongda/ao/ao11.png",
        tt1: "Chất liệu: Vải thun lạnh cao cấp, mềm mịn, nhẹ, thoáng khí, thấm hút mồ hôi tốt. Màu sắc: Màu đỏ đô chủ đạo phối vàng nổi bật, sang trọng, mạnh mẽ, phù hợp thi đấu và tập luyện.",
        gia: "280000",
        category: "Áo đá bóng",
        folder: './ảnh/shopbongda/ao',
        imgCount: 1,
    },
     {
        id: "ao12",
        tendv: "Riyadh season trắng vàng", 
        anh: "shopbongda/ao/ao12.png",
        tt1: "Tượng trưng cho tình yêu vĩnh cửu, tinh khiết. Thường dùng làm hoa phụ trong các bó hoa chính.",
        gia: "280000",
        category: "Áo đá bóng",
        folder: './ảnh/shopbongda/ao',
        imgCount: 1,
    },
    
    

];

const dsbong = [
    {
        id: "bong1",
        tendv: "fifa xanh lá ", 
        anh: "shopbongda/bong/bong1.png",
        tt1: "Chất liệu: Da PU cao cấp, bề mặt mịn, bền, chống thấm nhẹ, giữ form tốt. Màu sắc: Xanh chuối neon chủ đạo phối đen và xám.",
        gia: "750000",
        category: "Bóng đá",
        folder: './ảnh/shopbongda/bong',
        imgCount: 1,
    },
    {
        id: "bong2",
        tendv: "fifa xanh dương ", 
        anh: "shopbongda/bong/bong2.png",
        tt1: "Chất liệu: Da PU cao cấp, bề mặt mịn, bền, chống thấm nhẹ, giữ form tốt. Màu sắc: Trắng chủ đạo phối xanh dương, đỏ và xanh lá.",
        gia: "770000",
        category: "Bóng đá",
        folder: './ảnh/shopbongda/bong',
        imgCount: 1,
    },
    {
        id: "bong3",
        tendv: "adidas sao đen ", 
        anh: "shopbongda/bong/bong3.png",
        tt1: "Chất liệu: Da PU cao cấp, bề mặt mịn, bền chắc, chống thấm nhẹ, giữ form tốt. Màu sắc: Trắng chủ đạo phối đen và cam nhạt, viền xanh nhạt.",
        gia: "770000",
        category: "Bóng đá",
        folder: './ảnh/shopbongda/bong',
        imgCount: 1,
    },
     {
        id: "bong4",
        tendv: "UCFA sao đen ", 
        anh: "shopbongda/bong/bong4.png",
        tt1: "Chất liệu: Da PU cao cấp, bề mặt mịn, bền chắc, chống thấm nhẹ, giữ form ổn định. Màu sắc: Trắng chủ đạo phối đen, điểm cam nhạt.",
        gia: "760000",
        category: "Bóng đá",
        folder: './ảnh/shopbongda/bong',
        imgCount: 1,
    },
     {
        id: "bong5",
        tendv: "adidas vàng viền đen", 
        anh: "shopbongda/bong/bong5.png",
        tt1: "Chất liệu: Da PU cao cấp, bề mặt mịn, bền chắc, chống thấm nhẹ, giữ form tốt. Màu sắc: Vàng ánh kim chủ đạo phối đen.",
        gia: "780000",
        category: "Bóng đá",
        folder: './ảnh/shopbongda/bong',
        imgCount: 1,
    },
     {
        id: "bong6",
        tendv: "adidas pháo ", 
        anh: "shopbongda/bong/bong6.png",
        tt1: "Chất liệu: Da PU mềm, bề mặt mịn, bền, dễ vệ sinh, giữ form tốt. Màu sắc: Xanh ngọc chủ đạo phối xanh đen.",
        gia: "770000",
        category: "Bóng đá",
        folder: './ảnh/shopbongda/bong',
        imgCount: 1,
    },
     {
        id: "bong7",
        tendv: "adidas real madrid ", 
        anh: "shopbongda/bong/bong7.png",
        tt1: "Chất liệu: Da PU cao cấp, bề mặt mịn, bền chắc, chống thấm nhẹ, giữ form ổn định. Màu sắc: Xám đậm và xanh than chủ đạo, logo trắng nổi bật.",
        gia: "780000",
        category: "Bóng đá",
        folder: './ảnh/shopbongda/bong',
        imgCount: 1,
    },
     {
        id: "bong8",
        tendv: "puma xanh ", 
        anh: "shopbongda/bong/bong8.png",
        tt1: "Chất liệu: Da PU cao cấp, bề mặt mịn, bền, chống thấm nhẹ, giữ form tốt. Màu sắc: Xanh chuối nhạt chủ đạo phối hồng neon và đen.",
        gia: "770000",
        category: "Bóng đá",
        folder: './ảnh/shopbongda/bong',
        imgCount: 1,
    },
     {
        id: "bong9",
        tendv: "UEFA ", 
        anh: "shopbongda/bong/bong9.png",
        tt1: "Chất liệu: Da PU cao cấp, bề mặt sần nhẹ, bền chắc, chống thấm tốt, giữ form ổn định. Màu sắc: Bạc ánh kim chủ đạo phối đen, vàng và cam.",
        gia: "770000",
        category: "Bóng đá",
        folder: './ảnh/shopbongda/bong',
        imgCount: 1,
    },
     {
        id: "bong10",
        tendv: "nike hồng trắng ", 
        anh: "shopbongda/bong/bong10.png",
        tt1: "Chất liệu: Da PU cao cấp, bề mặt mịn, bền chắc, chống thấm nhẹ, giữ form tốt. Màu sắc: Trắng xám chủ đạo phối hồng nhạt và đen.",
        gia: "760000",
        category: "Bóng đá",
        folder: './ảnh/shopbongda/bong',
        imgCount: 1,
    },
     {
        id: "bong11",
        tendv: "nike 23/24", 
        anh: "shopbongda/bong/bong11.png",
        tt1: "Chất liệu: Da PU cao cấp, bề mặt mịn, bền chắc, chống thấm nhẹ, giữ form tốt. Màu sắc: Trắng xám chủ đạo phối hồng neon và đen.",
        gia: "740000",
        category: "Bóng đá",
        folder: './ảnh/shopbongda/bong',
        imgCount: 1,
    },
    {
        id: "bong12",
        tendv: "socker trắng xanh ", 
        anh: "shopbongda/bong/bong12.png",
        tt1: "Chất liệu: Da PU cao cấp, bề mặt sần nhẹ, bền chắc, chống trơn trượt, giữ form tốt. Màu sắc: Trắng chủ đạo phối xanh dương và cam nổi bật, logo đen rõ nét.",
        gia: "900000",
        category: "Bóng đá",
        folder: './ảnh/shopbongda/bong',
        imgCount: 1,
    },
];

const dsgiay = [
    {
        id: "giay1",
        tendv: "giay nike cam ", 
        anh: "shopbongda/giay/giay1.png",
        tt1: "Chất liệu: Thân giày làm từ vải dệt tổng hợp (synthetic mesh) phủ lớp vân nổi tăng độ bám bóng, đế cao su TF nhiều đinh nhỏ chống trượt. Màu sắc: Chủ đạo cam – đỏ, phối logo trắng viền đen, đế đỏ cam.",
        gia: "2200000",
        category: "Giày đá bóng",
        folder: './ảnh/shopbongda/giay',
        imgCount: 1,
    },
    {
        id: "giay2",
        tendv: "nike xanh dương ", 
        anh: "shopbongda/giay/giay2.png",
        tt1: "Chất liệu: Thân giày làm từ vải dệt co giãn kết hợp da tổng hợp, cổ thun ôm chân, bề mặt vân nổi hỗ trợ kiểm soát bóng, đế cao su TF nhiều đinh chống trượt. Màu sắc: Xanh dương chủ đạo, phối logo vàng – trắng, đế xanh đậm.",
        gia: "1850000",
        category: "Giày đá bóng",
        folder: './ảnh/shopbongda/giay',
        imgCount: 1,
    },
    {
        id: "giay3",
        tendv: "nike trắng ", 
        anh: "shopbongda/giay/giay3.png",
        tt1: "Đôi giày có upper bằng vải dệt tổng hợp (mesh/knit) nhẹ, thoáng khí, form ôm chân.Đế cao su TF với gai nhỏ chống trượt. Màu sắc: Trắng chủ đạo, phối đỏ ở thân sau và đế, logo Nike đen, điểm nhấn chữ đỏ ở mặt đế.",
        gia: "1180000",
        category: "Giày đá bóng",
        folder: './ảnh/shopbongda/giay',
        imgCount: 1,
    },
    {
        id: "giay4",
        tendv: "nike xanh chuối ", 
        anh: "shopbongda/giay/giay4.png",
        tt1: "Chất liệu: Da tổng hợp phủ vân nổi, mềm nhẹ, dễ vệ sinh; đế cao su TF bám sân tốt. Màu sắc: Xám nhạt phối vàng neon, logo đen nổi bật.",
        gia: "2100000",
        category: "Giày đá bóng",
        folder: './ảnh/shopbongda/giay',
        imgCount: 1,
    },
    {
        id: "giay5",
        tendv: "nike xanh air zoom ", 
        anh: "shopbongda/giay/giay5.png",
        tt1: "Chất liệu: Thân giày vải tổng hợp dệt mịn, nhẹ và thoáng; đế cao su bám sân tốt. Màu sắc: Xanh dương chủ đạo, phối hồng – trắng nổi bật, logo đen.",
        gia: "1190000",
        category: "Giày đá bóng",
        folder: './ảnh/shopbongda/giay',
        imgCount: 1,
    },
    {
        id: "giay6",
        tendv: "nike phối hợp ", 
        anh: "shopbongda/giay/giay6.png",
        tt1: "Chất liệu: Thân giày vải dệt tổng hợp co giãn, nhẹ và thoáng; đế cao su TF bám sân tốt. Màu sắc: Xanh dương chủ đạo pha đen, điểm họa tiết đỏ cam, logo trắng nổi bật.",
        gia: "1670000",
        category: "Giày đá bóng",
        folder: './ảnh/shopbongda/giay',
        imgCount: 1,
    },
    {
        id: "giay7",
        tendv: "adidas trắng xanh lá ", 
        anh: "shopbongda/giay/giay7.png",
        tt1: "Chất liệu: Thân giày vải dệt tổng hợp nhẹ, phủ da nhân tạo tăng độ bền; đế nhựa trong suốt, đinh bám sân tốt. Màu sắc: Vàng neon chuyển trắng, phối sọc đen, đinh đỏ nổi bật.",
        gia: "1450000",
        category: "Giày đá bóng",
        folder: './ảnh/shopbongda/giay',
        imgCount: 1,
    },
    {
        id: "giay8",
        tendv: "adidas ", 
        anh: "shopbongda/giay/giay8.png",
        tt1: "Chất liệu: Thân giày vải dệt tổng hợp kết hợp da nhân tạo, nhẹ và bền; đế cao su trong suốt, đinh TF bám sân tốt. Màu sắc: Đen chủ đạo, phối trắng và đỏ nổi bật.",
        gia: "1180000",
        category: "Giày đá bóng",
        folder: './ảnh/shopbongda/giay',
        imgCount: 1,
    },
    {
        id: "giay9",
        tendv: "adidas cam ", 
        anh: "shopbongda/giay/giay9.png",
        tt1: "Chất liệu: Thân giày da tổng hợp phủ vân mịn, nhẹ và bền; đế cao su đúc nguyên khối, bám sân tốt. Màu sắc: Cam chủ đạo phối xanh dương và xám bạc, nổi bật và thể thao.",
        gia: "1530000",
        category: "Giày đá bóng",
        folder: './ảnh/shopbongda/giay',
        imgCount: 1,
    },
    {
        id: "giay10",
        tendv: "nike xanh lá air zoom", 
        anh: "shopbongda/giay/giay10.png",
        tt1: "Chất liệu: Thân giày vải tổng hợp dệt mịn, nhẹ, ôm chân; đế cao su bám sân tốt. Màu sắc: Xanh chuối chủ đạo, phối đen, trắng và điểm cam nổi bật.",
        gia: "1820000",
        category: "Giày đá bóng",
        folder: './ảnh/shopbongda/giay',
        imgCount: 1,
    },
    {
        id: "giay11",
        tendv: "nike trắng hồng đỏ ", 
        anh: "shopbongda/giay/giay11.png",
        tt1: "Chất liệu: Thân giày da tổng hợp cao cấp, bề mặt mịn nhẹ; đế nhựa TPU chắc chắn, đinh FG bám sân tốt. Màu sắc: Trắng chủ đạo chuyển sắc hồng–đỏ, logo đen nổi bật.",
        gia: "1580000",
        category: "Giày đá bóng",
        folder: './ảnh/shopbongda/giay',
        imgCount: 1,
    },
    {
        id: "giay12",
        tendv: "nike tím KM ", 
        anh: "shopbongda/giay/giay12.png",
        tt1: "Chất liệu: Thân giày da tổng hợp vân nổi kết hợp sợi dệt, ôm chân, nhẹ và bền; đế nhựa TPU chắc chắn, bám sân tốt. Màu sắc: Tím chủ đạo, logo trắng viền vàng, đế phối cam – đen – hồng nổi bật.",
        gia: "2220000",
        category: "Giày đá bóng",
        folder: './ảnh/shopbongda/giay',
        imgCount: 1,
    },
];

const dsgangtay = [
    {
        id: "gangtay1",
        tendv: "GKVN vàng", 
        anh: "shopbongda/gangtay/gangtay1.png",
        tt1: "Chất liệu: Lòng bàn tay latex trắng, mu tay da PU/vải đệm, cổ tay dán velcro.Màu sắc: Vàng chủ đạo, phối xanh dương và đen.",
        gia: "550000",
        category: "Găng tay",
        folder: './ảnh/shopbongda/gangtay',
        imgCount: 1,
    },
    {
        id: "gangtay2",
        tendv: "GKVN trắng hồng", 
        anh: "shopbongda/gangtay/gangtay2.png",
        tt1: "Chất liệu: Lòng bàn tay latex trắng, mu tay da PU/vải đệm, cổ tay dán velcro. Màu sắc: Trắng chủ đạo, phối hồng và đen.",
        gia: "580000",
        category: "Găng tay",
        folder: './ảnh/shopbongda/gangtay',
        imgCount: 1,
    },
    {
        id: "gangtay3",
        tendv: "GKVN đen ", 
        anh: "shopbongda/gangtay/gangtay3.png",
        tt1: "Chất liệu: Lòng bàn tay latex đen, mu tay da PU/vải đệm, cổ tay dán velcro. Màu sắc: Đen chủ đạo, phối vàng neon và xám.",
        gia: "620000",
        category: "Găng tay",
        folder: './ảnh/shopbongda/gangtay',
        imgCount: 1,
    },
    {
        id: "gangtay4",
        tendv: "GKVN xanh lá", 
        anh: "shopbongda/gangtay/gangtay4.png",
        tt1: "Chất liệu: Lòng bàn tay latex trắng, mu tay da PU/vải đệm nổi, cổ tay dán velcro. Màu sắc: Xanh mint chủ đạo, phối trắng, tím và đen.",
        gia: "530000",
        category: "Găng tay",
        folder: './ảnh/shopbongda/gangtay',
        imgCount: 1,
    },
    {
        id: "gangtay5",
        tendv: "GKVN trắng ", 
        anh: "shopbongda/gangtay/gangtay5.png",
        tt1: "Chất liệu: Lòng bàn tay latex trắng, mu tay vải co giãn và đệm cao su/PU, cổ tay thun có dán. Màu sắc: Xám chủ đạo, phối trắng và đen.",
        gia: "570000",
        category: "Găng tay",
        folder: './ảnh/shopbongda/gangtay',
        imgCount: 1,
    },
    {
        id: "gangtay6",
        tendv: "GKVN cam vàng ", 
        anh: "shopbongda/gangtay/gangtay6.png",
        tt1: "Chất liệu: Lòng bàn tay latex trắng, mu tay vải dệt co giãn phủ silicon chống trượt, cổ tay bo thun. Màu sắc: Cam chủ đạo, phối trắng và xanh neon.",
        gia: "510000",
        category: "Găng tay",
        folder: './ảnh/shopbongda/gangtay',
        imgCount: 1,
    },
    {
        id: "gangtay7",
        tendv: "GKVN núi đen ", 
        anh: "shopbongda/gangtay/gangtay7.png",
        tt1: "Chất liệu: Lòng bàn tay latex đen, mu tay vải co giãn, cổ tay thun dán. Màu sắc: Đen chủ đạo, họa tiết camo xanh rêu và trắng.",
        gia: "790000",
        category: "Găng tay",
        folder: './ảnh/shopbongda/gangtay',
        imgCount: 1,
    },
    {
        id: "gangtay8",
        tendv: "GKVN xanh dương", 
        anh: "shopbongda/gangtay/gangtay8.png",
        tt1: "Chất liệu: Lòng bàn tay latex trắng, mu tay vải co giãn và đệm cao su/PU, cổ tay thun có dán. Màu sắc: Xanh dương chủ đạo, phối trắng và đen.",
        gia: "530000",
        category: "Găng tay",
        folder: './ảnh/shopbongda/gangtay',
        imgCount: 1,
    },
    {
        id: "gangtay9",
        tendv: "GKVN đỏ ", 
        anh: "shopbongda/gangtay/gangtay9.png",
        tt1: "Chất liệu: Lòng bàn tay latex trắng, mu tay vải co giãn và đệm cao su/PU, cổ tay thun có dán. Màu sắc: Đỏ chủ đạo, phối trắng và đen.",
        gia: "530000",
        category: "Găng tay",
        folder: './ảnh/shopbongda/gangtay',
        imgCount: 1,
    },
    {
        id: "gangtay10",
        tendv: "GKVN con cò", 
        anh: "shopbongda/gangtay/gangtay10.png",
        tt1: "Chất liệu:Latex bám dính tốt ở lòng bàn tay, mặt ngoài vải co giãn bền và thoáng. Màu sắc:Vàng nâu phối trắng, họa tiết nổi bật, cá tính.",
        gia: "580000",
        category: "Găng tay",
        folder: './ảnh/shopbongda/gangtay',
        imgCount: 1,
    },
    {
        id: "gangtay11",
        tendv: "GKVN cam ", 
        anh: "shopbongda/gangtay/gangtay11.png",
        tt1: "Chất liệu: Latex trắng ở lòng bàn tay, vải co giãn và đệm cao su/PU ở mu tay, cổ tay thun có dán. Màu sắc: Cam chủ đạo, phối đen và trắng.",
        gia: "510000",
        category: "Găng tay",
        folder: './ảnh/shopbongda/gangtay',
        imgCount: 1,
    },
    {
        id: "gangtay12",
        tendv: "GKVN núi đen 2", 
        anh: "shopbongda/gangtay/gangtay12.png",
        tt1: "Chất liệu: lòng bàn tay latex bám tốt, mặt lưng vải + mút, cổ tay dán co giãn. Màu sắc: đen – trắng, họa tiết trắng trên nền đen.",
        gia: "560000",
        category: "Găng tay",
        folder: './ảnh/shopbongda/gangtay',
        imgCount: 1,
    },
];

const dsgate = [
    {
        id: "gate1",
        tendv: "adidas đen ", 
        anh: "shopbongda/gate/gate1.png",
        tt1: "Chất liệu: Nhựa cứng cao cấp kết hợp lớp đệm xốp EVA bên trong, nhẹ và chịu va đập tốt. Màu sắc: Mặt trước đen chủ đạo phối sọc vàng ánh kim và xám; mặt sau đen với các rãnh thoáng khí.",
        gia: "90000",
        category: "Gate",
        folder: './ảnh/shopbongda/gate',
        imgCount: 1,
    },
    {
        id: "gate2",
        tendv: "adidas trắng ", 
        anh: "shopbongda/gate/gate2.png",
        tt1: "Chất liệu: Nhựa cứng cao cấp kết hợp lớp đệm xốp EVA bên trong, nhẹ, bền và thoáng khí. Màu sắc: Trắng chủ đạo phối họa tiết sọc đen; mặt sau trắng với các lỗ thoáng khí.",
        gia: "80000",
        category: "Gate",
        folder: './ảnh/shopbongda/gate',
        imgCount: 1,
    },
    {
        id: "gate3",
        tendv: "king cam ", 
        anh: "shopbongda/gate/gate3.png",
        tt1: "Chất liệu: Nhựa cứng PP kết hợp lớp đệm xốp EVA và ống vải co giãn polyester–spandex, nhẹ, êm và bảo vệ tốt. Màu sắc: Mặt trước cam phối vàng trong suốt, họa tiết đen; viền vàng",
        gia: "80000",
        category: "Gate",
        folder: './ảnh/shopbongda/gate',
        imgCount: 1,
    },
    {
        id: "gate4",
        tendv: "king tím ", 
        anh: "shopbongda/gate/gate4.png",
        tt1: "Chất liệu: Nhựa cứng PP kết hợp lớp đệm xốp EVA và ống vải co giãn polyester–spandex, nhẹ, êm và ôm chân. Màu sắc: Mặt trước tím phối họa tiết đen–xám, viền hồng; logo trắng; ống bọc màu đen.",
        gia: "80000",
        category: "Gate",
        folder: './ảnh/shopbongda/gate',
        imgCount: 1,
    },
    {
        id: "gate5",
        tendv: "king đen ", 
        anh: "shopbongda/gate/gate5.png",
        tt1: "Chất liệu: Nhựa cứng PP kết hợp lớp đệm xốp EVA và ống vải co giãn polyester–spandex, ôm chân và bảo vệ tốt. Màu sắc: Đen chủ đạo phối logo và đường viền xám/trắng, ống bọc màu đen.",
        gia: "90000",
        category: "Gate",
        folder: './ảnh/shopbongda/gate',
        imgCount: 1,
    },
    {
        id: "gate6",
        tendv: "nike xanh ", 
        anh: "shopbongda/gate/gate6.png",
        tt1: "Chất liệu: Nhựa cứng PP cao cấp kết hợp lớp đệm xốp EVA bên trong và dây dán Velcro co giãn, nhẹ và bền. Màu sắc: Xanh ngọc chủ đạo phối logo trắng, viền đen; dây cố định màu đen.",
        gia: "80000",
        category: "Gate",
        folder: './ảnh/shopbongda/gate',
        imgCount: 1,
    },
    {
        id: "gate7",
        tendv: "adidas trắng ", 
        anh: "shopbongda/gate/gate7.png",
        tt1: "Chất liệu: Nhựa cứng cao cấp kết hợp lớp đệm xốp EVA và dây thun co giãn, bền nhẹ, bảo vệ tốt. Màu sắc: Mặt trước trắng – xám phối sọc đen và họa tiết giọt nước; mặt sau đen với dây cố định màu đen.",
        gia: "70000",
        category: "Gate",
        folder: './ảnh/shopbongda/gate',
        imgCount: 1,
    },
    {
        id: "gate8",
        tendv: "adidas đen ", 
        anh: "shopbongda/gate/gate8.png",
        tt1: "Chất liệu: Nhựa cứng cao cấp kết hợp lớp đệm xốp EVA bên trong, nhẹ và chịu va đập tốt. Màu sắc: Mặt trước đen chủ đạo phối sọc vàng ánh kim và xám; mặt sau đen với các rãnh thoáng khí.",
        gia: "90000",
        category: "Gate",
        folder: './ảnh/shopbongda/gate',
        imgCount: 1,
    },
    
];
const dstat = [
    {
        id: "tat1",
        tendv: "adidas đen viền trắng ", 
        anh: "shopbongda/tat/tatchan1.png",
        tt1: "Chất liệu: Sợi dệt tổng hợp (Nylon & Spandex) co giãn 4 chiều, ôm sát bắp chân; cấu trúc dệt lưới thoáng khí, thoát mồ hôi nhanh; phần gót và mũi tất gia cố đệm êm, giảm chấn và tăng độ bền khi vận động cường độ cao. Màu sắc: đen.",
        gia: "50000",
        category: "Tất chân",
        folder: './ảnh/shopbongda/tat',
        imgCount: 1,
    },
    {
        id: "tat2",
        tendv: "adidas vàng ", 
        anh: "shopbongda/tat/tatchan2.png",
        tt1: "Chất liệu: Sợi dệt tổng hợp (Nylon & Spandex) co giãn 4 chiều, ôm sát bắp chân; cấu trúc dệt lưới thoáng khí, thoát mồ hôi nhanh; phần gót và mũi tất gia cố đệm êm, giảm chấn và tăng độ bền khi vận động cường độ cao. Màu sắc: vàng.",
        gia: "50000",
        category: "Tất chân",
        folder: './ảnh/shopbongda/tat',
        imgCount: 1,
    },
    {
        id: "tat3",
        tendv: "adidas hồng ", 
        anh: "shopbongda/tat/tatchan3.png",
        tt1: "Chất liệu: Sợi dệt tổng hợp (Nylon & Spandex) co giãn 4 chiều, ôm sát bắp chân; cấu trúc dệt lưới thoáng khí, thoát mồ hôi nhanh; phần gót và mũi tất gia cố đệm êm, giảm chấn và tăng độ bền khi vận động cường độ cao. Màu sắc: hồng.",
        gia: "50000",
        category: "Tất chân",
        folder: './ảnh/shopbongda/tat',
        imgCount: 1,
    },
    {
        id: "tat4",
        tendv: "adidas xám ", 
        anh: "shopbongda/tat/tatchan4.png",
        tt1: "Chất liệu: Sợi dệt tổng hợp (Nylon & Spandex) co giãn 4 chiều, ôm sát bắp chân; cấu trúc dệt lưới thoáng khí, thoát mồ hôi nhanh; phần gót và mũi tất gia cố đệm êm, giảm chấn và tăng độ bền khi vận động cường độ cao. Màu sắc: xám.",
        gia: "50000",
        category: "Tất chân",
        folder: './ảnh/shopbongda/tat',
        imgCount: 1,
    },
    {
        id: "tat5",
        tendv: "adidas đen viền xanh ", 
        anh: "shopbongda/tat/tatchan5.png",
        tt1: "Chất liệu: Sợi dệt tổng hợp (Nylon & Spandex) co giãn 4 chiều, ôm sát bắp chân; cấu trúc dệt lưới thoáng khí, thoát mồ hôi nhanh; phần gót và mũi tất gia cố đệm êm, giảm chấn và tăng độ bền khi vận động cường độ cao. Màu sắc: đen.",
        gia: "50000",
        category: "Tất chân",
        folder: './ảnh/shopbongda/tat',
        imgCount: 1,
    },
    {
        id: "tat6",
        tendv: "adidas hồng nhạt", 
        anh: "shopbongda/tat/tatchan6.png",
        tt1: "Chất liệu: Sợi dệt tổng hợp (Nylon & Spandex) co giãn 4 chiều, ôm sát bắp chân; cấu trúc dệt lưới thoáng khí, thoát mồ hôi nhanh; phần gót và mũi tất gia cố đệm êm, giảm chấn và tăng độ bền khi vận động cường độ cao. Màu sắc: hồng nhạt.",
        gia: "50000",
        category: "Tất chân",
        folder: './ảnh/shopbongda/tat',
        imgCount: 1,
    },
    {
        id: "tat7",
        tendv: "adidas xanh lá ", 
        anh: "shopbongda/tat/tatchan7.png",
        tt1: "Chất liệu: Sợi dệt tổng hợp (Nylon & Spandex) co giãn 4 chiều, ôm sát bắp chân; cấu trúc dệt lưới thoáng khí, thoát mồ hôi nhanh; phần gót và mũi tất gia cố đệm êm, giảm chấn và tăng độ bền khi vận động cường độ cao. Màu sắc: xanh lá.",
        gia: "50000",
        category: "Tất chân",
        folder: './ảnh/shopbongda/tat',
        imgCount: 1,
    },
    {
        id: "tat8",
        tendv: "adidas tím ", 
        anh: "shopbongda/tat/tatchan8.png",
        tt1: "Chất liệu: Sợi dệt tổng hợp (Nylon & Spandex) co giãn 4 chiều, ôm sát bắp chân; cấu trúc dệt lưới thoáng khí, thoát mồ hôi nhanh; phần gót và mũi tất gia cố đệm êm, giảm chấn và tăng độ bền khi vận động cường độ cao. Màu sắc: tím.",
        gia: "50000",
        category: "Tất chân",
        folder: './ảnh/shopbongda/tat',
        imgCount: 1,
    },
    {
        id: "tat9",
        tendv: "nike trắng ", 
        anh: "shopbongda/tat/tatchan9.png",
        tt1: "Chất liệu: Sợi dệt tổng hợp (Nylon & Spandex) co giãn 4 chiều, ôm sát bắp chân; cấu trúc dệt lưới thoáng khí, thoát mồ hôi nhanh; phần gót và mũi tất gia cố đệm êm, giảm chấn và tăng độ bền khi vận động cường độ cao. Màu sắc: trắng.",
        gia: "50000",
        category: "Tất chân",
        folder: './ảnh/shopbongda/tat',
        imgCount: 1,
    },
    {
        id: "tat10",
        tendv: "nike đen ", 
        anh: "shopbongda/tat/tatchan10.png",
        tt1: "Chất liệu: Sợi dệt tổng hợp (Nylon & Spandex) co giãn 4 chiều, ôm sát bắp chân; cấu trúc dệt lưới thoáng khí, thoát mồ hôi nhanh; phần gót và mũi tất gia cố đệm êm, giảm chấn và tăng độ bền khi vận động cường độ cao. Màu sắc: đen.",
        gia: "50000",
        category: "Tất chân",
        folder: './ảnh/shopbongda/tat',
        imgCount: 1,
    },
   
];
function createProductCard(product, containerId, cardClass) {
    try {
        const container = document.getElementById(containerId);
        if (!container) {
            console.warn(`Không tìm thấy container: ${containerId}`);
            return;
        }
        
        if (!product || !product.id) {
            console.error('Dữ liệu sản phẩm không hợp lệ:', product);
            return;
        }
        
        const card = document.createElement("div");
        card.className = cardClass;
        
        // Sử dụng hàm formatPrice an toàn
        const formattedPrice = window.formatPrice ? window.formatPrice(product.gia) : formatPriceFallback(product.gia);
        
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.anh || './ảnh/default-flower.jpg'}" 
                     alt="${product.tendv}" 
                     onerror="this.onerror=null; this.src='./ảnh/default-flower.jpg';">
            </div>
            <div class="product-info">
                <div class="ten">${product.tendv || 'Sản phẩm không tên'}</div>
                <div class="gia">${formattedPrice} VNĐ</div>
                <button class="add-to-cart-btn" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> Thêm vào giỏ
                </button>
            </div>
        `;
        
        // Click vào card để xem chi tiết
        card.addEventListener("click", (e) => {
            if (e.target.closest('.add-to-cart-btn')) {
                return;
            }
            
            try {
                localStorage.setItem("selectedProduct", JSON.stringify(product));
                window.location.href = "product-detail.html";
            } catch (error) {
                console.error('Lỗi khi lưu sản phẩm:', error);
                alert('Không thể mở chi tiết sản phẩm. Vui lòng thử lại.');
            }
        });
        
        // Click nút thêm vào giỏ hàng
        const addBtn = card.querySelector('.add-to-cart-btn');
        if (addBtn) {
            addBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault();
                
                try {
                    // Kiểm tra đăng nhập
                    const currentUser = localStorage.getItem('currentUser');
                    if (!currentUser) {
                        alert('Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng!');
                        setTimeout(() => {
                            window.location.href = 'login.html';
                        }, 1000);
                        return;
                    }
                    
                    // Thêm vào giỏ hàng
                    if (window.cartManager && typeof window.cartManager.addToCart === 'function') {
                        const success = window.cartManager.addToCart(product, 1);
                        if (success) {
                            showNotification(`Đã thêm "${product.tendv}" vào giỏ hàng!`, 'success');
                            
                            // Hiệu ứng phản hồi
                            this.style.backgroundColor = '#000000';
                            this.innerHTML = '<i class="fas fa-check"></i> Đã thêm';
                            setTimeout(() => {
                                this.style.backgroundColor = '';
                                this.innerHTML = '<i class="fas fa-cart-plus"></i> Thêm vào giỏ';
                            }, 1000);
                        }
                    } else {
                        // Fallback
                        const cart = JSON.parse(localStorage.getItem('cart')) || [];
                        const existingItem = cart.find(item => item.id === product.id);
                        
                        if (existingItem) {
                            existingItem.quantity += 1;
                        } else {
                            cart.push({
                                id: product.id,
                                name: product.tendv,
                                image: product.anh || './ảnh/default-flower.jpg',
                                price: parseInt(product.gia || 0),
                                quantity: 1,
                                category: product.category || 'Không phân loại'
                            });
                        }
                        
                        localStorage.setItem('cart', JSON.stringify(cart));
                        updateCartCount();
                        showNotification(`Đã thêm "${product.tendv}" vào giỏ hàng!`, 'success');
                        
                        // Hiệu ứng phản hồi
                        this.style.backgroundColor = '#4CAF50';
                        this.innerHTML = '<i class="fas fa-check"></i> Đã thêm';
                        setTimeout(() => {
                            this.style.backgroundColor = '';
                            this.innerHTML = '<i class="fas fa-cart-plus"></i> Thêm vào giỏ';
                        }, 1000);
                    }
                } catch (error) {
                    console.error('Lỗi khi thêm vào giỏ hàng:', error);
                    showNotification('Không thể thêm sản phẩm vào giỏ hàng', 'error');
                }
            });
        }
        
        container.appendChild(card);
        
    } catch (error) {
        console.error(`Lỗi khi tạo card cho sản phẩm:`, error);
    }
}

function formatPriceFallback(price) {
    try {
        return parseInt(price || 0).toLocaleString('vi-VN');
    } catch (e) {
        return '0';
    }
}

function displayProductList(products, containerId, cardClass) {
    try {
        if (!products || !Array.isArray(products)) {
            console.error('Danh sách sản phẩm không hợp lệ:', products);
            return;
        }
        
        const container = document.getElementById(containerId);
        if (!container) {
            console.warn(`Không tìm thấy container: ${containerId}`);
            return;
        }
        
        // Xóa nội dung cũ
        container.innerHTML = '';
        
        // Hiển thị từng sản phẩm
        products.forEach(product => {
            createProductCard(product, containerId, cardClass);
        });
        
        console.log(`Đã hiển thị ${products.length} sản phẩm trong ${containerId}`);
    } catch (error) {
        console.error('Lỗi khi hiển thị danh sách sản phẩm:', error);
    }
}

function updateCartCount() {
    try {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + (parseInt(item.quantity) || 0), 0);
        
        document.querySelectorAll('#cart-badge, .cart-badge').forEach(badge => {
            if (badge) {
                badge.textContent = totalItems > 99 ? '99+' : totalItems;
                badge.style.display = totalItems > 0 ? 'flex' : 'none';
            }
        });
        
        return totalItems;
    } catch (error) {
        console.error('Lỗi khi cập nhật số lượng giỏ hàng:', error);
        return 0;
    }
}

function showNotification(message, type = 'success') {
    try {
        let notification = document.getElementById('global-notification');
        if (!notification) {
            notification = document.createElement('div');
            notification.id = 'global-notification';
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 25px;
                border-radius: 8px;
                color: white;
                font-weight: bold;
                z-index: 9999;
                display: none;
                min-width: 300px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            `;
            document.body.appendChild(notification);
        }
        
        const colors = {
            'success': 'linear-gradient(135deg, #4CAF50, #2E7D32)',
            'error': 'linear-gradient(135deg, #ff5252, #d32f2f)',
            'info': 'linear-gradient(135deg, #2196F3, #1976D2)',
            'warning': 'linear-gradient(135deg, #FF9800, #F57C00)'
        };
        
        notification.style.background = colors[type] || colors['success'];
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        notification.style.display = 'block';
        
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    } catch (error) {
        console.error('Lỗi khi hiển thị thông báo:', error);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Khởi tạo hiển thị sản phẩm...');
    
    try {
        // Hiển thị sản phẩm
        displayProductList(dsao, "danhsach1", "ten-card1");
        displayProductList(dsbong, "danhsach2", "ten-card2");
        displayProductList(dsgiay, "danhsach3", "ten-card3");
        displayProductList(dsgangtay, "danhsach4", "ten-card4");
        displayProductList(dsgate, "danhsach5", "ten-card5");
        displayProductList(dstat, "danhsach6", "ten-card6");
        
        console.log('Đã hiển thị tất cả sản phẩm');
    } catch (error) {
        console.error('Lỗi khi hiển thị sản phẩm:', error);
    }
});

// Xuất hàm ra global scope
window.displayProductList = displayProductList;
window.updateCartCount = updateCartCount;
window.showNotification = showNotification;