const home = document.getElementById("backhome");
if (home) {
    home.addEventListener("click", () => {
        window.location.href = "index.html";
    });
}

// Lấy dữ liệu an toàn
let dulieunhan = {};
try {
    const data1 = localStorage.getItem("dulieutrangchu");
    const data2 = localStorage.getItem("selectedProduct");
    
    if (data1) {
        dulieunhan = JSON.parse(data1);
    } else if (data2) {
        dulieunhan = JSON.parse(data2);
    } else {
        dulieunhan = {
            tendv: "Không có dữ liệu",
            anh: "./ảnh/SHOP BONG DA/shopbongda.jpg",
            tt1: "Không có mô tả cho sản phẩm này",
            gia: "0"
        };
    }
} catch (error) {
    console.error('Lỗi khi parse JSON:', error);
    dulieunhan = {
        tendv: "Không có dữ liệu",
        anh: "./ảnh/SHOP BONG DA/shopbongda.jpg",
        tt1: "Không có mô tả cho sản phẩm này",
        gia: "0"
    };
}

function hienthichitiet(data) {
    try {
        if (!data) {
            document.body.innerHTML = "<p>Không tìm thấy dữ liệu sản phẩm</p>";
            return;
        }

        let chitietcontainer = document.getElementById("noidung");
        if (!chitietcontainer) {
            chitietcontainer = document.createElement("div");
            chitietcontainer.id = "noidung";
            document.body.appendChild(chitietcontainer);
        }
        
        // Format giá
        let giaDisplay = "";
        if (data.gia) {
            const formattedPrice = parseInt(data.gia || 0).toLocaleString('vi-VN');
            giaDisplay = `<div class="gia">Giá: ${formattedPrice} VNĐ</div>`;
        }
        
        chitietcontainer.innerHTML = `
            <div class="product-detail">
                <h1>${data.tendv || 'Sản phẩm không tên'}</h1>
                <img src="${data.anh || './ảnh/default-flower.jpg'}" 
                     alt="${data.tendv || 'Sản phẩm'}" 
                     style="width: 100%; max-width: 500px; border-radius: 10px;"
                     onerror="this.src='./ảnh/default-flower.jpg'">
                ${giaDisplay}
                <p>${data.tt1 || 'Không có mô tả'}</p>
            </div>
        `;
    } catch (error) {
        console.error('Lỗi khi hiển thị chi tiết:', error);
        document.body.innerHTML = "<p>Đã xảy ra lỗi khi tải chi tiết sản phẩm</p>";
    }
}

window.addEventListener('DOMContentLoaded', () => {
    hienthichitiet(dulieunhan);
});