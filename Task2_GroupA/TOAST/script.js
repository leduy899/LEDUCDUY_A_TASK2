const toastDetails = {
  success: {
    icon: "fa-regular fa-circle-check",
    message: "Hành động thành công!",
  },
  error: {
    icon: "fa-regular fa-circle-xmark",
    message: "Đã có lỗi xảy ra.",
  },
  info: {
    icon: "fa-solid fa-circle-info",
    message: "Đây là một thông báo.",
  },
  warning: {
    icon: "fa-solid fa-triangle-exclamation",
    message: "Cảnh báo: Kiểm tra lại dữ liệu.",
  },
};

const showToast = (type) => {
  const toastContainer = document.getElementById("toast-container");
  const { icon, message } = toastDetails[type];

  // 1. Tạo phần tử toast bằng JS (Không viết sẵn HTML)
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  // Cấu trúc HTML bên trong toast
  toast.innerHTML = `
        <i class="${icon}"></i>
        <div class="message">${message}</div>
        <i class="fa-solid fa-xmark close-btn" onclick="removeToast(this.parentElement)"></i>
    `;

  // 2. Thêm toast vào container (hệ thống queue tự động xếp hàng nhờ flexbox)
  toastContainer.appendChild(toast);

  // 3. Tự động xóa toast sau ~4 giây
  const timeoutId = setTimeout(() => {
    removeToast(toast);
  }, 4000);

  // Lưu trữ timeout ID vào DOM element để có thể clear nếu người dùng bấm nút đóng sớm
  toast.dataset.timeoutId = timeoutId;
};

const removeToast = (toastElement) => {
  // Thêm class để chạy animation ẩn đi
  toastElement.classList.add("hiding");

  // Clear timeout nếu người dùng chủ động bấm tắt trước khi hết 4s
  if (toastElement.dataset.timeoutId) {
    clearTimeout(toastElement.dataset.timeoutId);
  }

  // Đợi animation chạy xong (400ms) rồi mới gỡ element khỏi DOM
  setTimeout(() => {
    toastElement.remove();
  }, 400); // 400ms tương ứng với thời gian animation fadeOut trong CSS
};
