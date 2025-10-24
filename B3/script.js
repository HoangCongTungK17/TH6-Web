
document.addEventListener("DOMContentLoaded", function() {

    console.log("File script.js (Bài 4) đã được tải!");

    // --- LẤY CÁC PHẦN TỬ CHUNG ---
    const toggleButton = document.getElementById("toggle-form-btn");
    const addProductSection = document.getElementById("add-product-section");
    const addProductForm = document.getElementById("add-product-form");
    const productListContainer = document.getElementById("product-list");
    const errorMsg = document.getElementById("form-error-msg");
    const cancelBtn = document.getElementById("cancel-add-btn");
    const searchInput = document.getElementById("search-input");

    // --- BÀI 3: Xử lý ẩn/hiện Form ---
    if (toggleButton && addProductSection) {
        toggleButton.addEventListener("click", function() {
            addProductSection.classList.toggle("hidden");
            // Cập nhật text nút
            if (addProductSection.classList.contains("hidden")) {
                toggleButton.textContent = "Thêm sản phẩm mới";
            } else {
                toggleButton.textContent = "Đóng Form";
            }
        });
    }

    // --- Xử lý nút Hủy ---
    if (cancelBtn && addProductSection && addProductForm) {
        cancelBtn.addEventListener("click", function() {
            addProductSection.classList.add("hidden");
            toggleButton.textContent = "Thêm sản phẩm mới";
            addProductForm.reset(); // Xóa form
            errorMsg.textContent = ""; // Xóa lỗi
        });
    }

    // --- BÀI 4: Xử lý SUBMIT Form thêm sản phẩm ---
    if (addProductForm && productListContainer && errorMsg) {
        
        addProductForm.addEventListener("submit", function(event) {
            // 1. Ngăn trang tải lại (Hướng dẫn 2)
            event.preventDefault(); 
            
            // 2. Lấy giá trị từ form (Hướng dẫn 4)
            const name = document.getElementById("new-product-name").value.trim();
            const price = document.getElementById("new-product-price").value.trim();
            const desc = document.getElementById("new-product-desc").value.trim();

            // 3. Validate dữ liệu (Hướng dẫn 5)
            if (!name || !price) {
                errorMsg.textContent = "Lỗi: Tên sản phẩm và Giá không được để trống!";
                return; // Dừng lại
            }
            if (isNaN(price) || Number(price) <= 0) {
                errorMsg.textContent = "Lỗi: Giá phải là một số và lớn hơn 0!";
                return; // Dừng lại
            }

            // 4. Nếu hợp lệ -> Xóa lỗi
            errorMsg.textContent = "";

            // 5. Tạo phần tử sản phẩm mới 
            const newProduct = document.createElement("article");
            newProduct.classList.add("san-pham"); // Thêm class CSS 'san-pham'

            // Tạo ảnh placeholder dựa theo tên
            const placeholderImg = `https://placehold.co/300x200/e0e0e0/555?text=${encodeURIComponent(name)}`;
            
            // Dùng template string để tạo nội dung HTML
            newProduct.innerHTML = `
                <img src="${placeholderImg}" alt="Hình ảnh ${name}">
                <h3>${name}</h3>
                <p>${desc || 'Mô tả sản phẩm...'}</p> 
                <p class="gia">Giá: ${Number(price).toLocaleString('vi-VN')} VNĐ</p>
            `;

            // 6. Chèn sản phẩm mới vào danh sách 
            productListContainer.prepend(newProduct); // Thêm vào ĐẦU danh sách

            // 7. Reset và Ẩn form 
            addProductForm.reset();
            addProductSection.classList.add("hidden");
            toggleButton.textContent = "Thêm sản phẩm mới";
        });
    }


    //  Lọc/Tìm kiếm sản phẩm ---
    if (searchInput) {
        searchInput.addEventListener("input", function() {
            const tuKhoaTimKiem = searchInput.value.toLowerCase().trim();

            // Lấy danh sách sản phẩm MỚI NHẤT mỗi khi gõ
            // thay vì chỉ lấy 1 lần lúc tải trang.
            const tatCaSanPham = document.querySelectorAll(".san-pham");

            tatCaSanPham.forEach(function(sanPham) {
                const tenSanPham = sanPham.querySelector("h3").textContent.toLowerCase();

                if (tenSanPham.includes(tuKhoaTimKiem)) {
                    sanPham.style.display = "block";
                } else {
                    sanPham.style.display = "none";
                }
            });
        });
    }

});
