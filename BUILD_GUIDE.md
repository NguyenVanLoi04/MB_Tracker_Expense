# 📱 HƯỚNG DẪN KIỂM TRA, GIT & BUILD FILE APK (EXPENSE TRACKER)

Tài liệu hướng dẫn chi tiết về thông tin dự án, câu lệnh Git, câu lệnh kiểm tra tài khoản, quy trình Build Dev và tự động xuất file APK khi Git Push.

---

## 📌 1. THÔNG TIN DỰ ÁN (APP INFO)

- **Tên ứng dụng**: `Expense Tracker`
- **Expo Project ID**: `1d66fd49-7ca9-492d-b8f4-afe83e296a53`
- **Android Package**: `com.nguyenvanloi131204.myApp`
- **Icon App**: `assets/images/icon.png` (Dải màu Cyan-Emerald phát sáng)
- **Hạn ngạch miễn phí**: 30 lượt build Cloud / tháng (Reset đầu mỗi tháng).

---

## 🌿 2. QUY TRÌNH & CÂU LỆNH GIT (GIT WORKFLOW)

Để quản lý mã nguồn và đẩy code lên GitHub trước khi build:

### **Bước 1: Kiểm tra các file code vừa thay đổi**
```bash
git status
```

### **Bước 2: Thêm tất cả thay đổi vào hàng chờ**
```bash
git add .
```

### **Bước 3: Lưu Commit với thông điệp rõ ràng**
```bash
git commit -m "Update UI va tinh nang moi"
```

### **Bước 4: Đẩy Code lên Repository GitHub**
```bash
git push origin main
```
*(Nếu nhánh chính của bạn tên là `master`, đổi thành `git push origin master`)*

---

## 🔍 3. CÂU LỆNH KIỂM TRA TÀI KHOẢN & KẾT NỐI EXPO

### 👤 Kiểm tra xem đã đăng nhập tài khoản Expo chưa:
```bash
npx eas-cli@latest whoami
```

### 🔑 Đăng xuất tài khoản Expo cũ:
```bash
npx expo logout
```

### 🔓 Đăng nhập tài khoản Expo mới:
```bash
npx expo login
# Hoặc đăng nhập qua trình duyệt web:
npx eas-cli@latest login
```

### 🔄 Khởi tạo/Liên kết lại dự án khi đổi tài khoản (Fix lỗi "Entity not authorized"):
Nếu gặp lỗi không có quyền truy cập khi đổi tài khoản Expo mới:
1. Mở file `app.json` -> Xóa thuộc tính `"projectId"` cũ ở phần `"extra.eas"`.
2. Chạy lệnh sau để tạo và liên kết dự án với tài khoản mới:
```bash
npx eas-cli@latest project:init
```

### 📁 Kiểm tra thông tin kết nối dự án:
```bash
npx eas-cli@latest project:info
```

### 📊 Kiểm tra lịch sử các bản build gần đây:
```bash
npx eas-cli@latest build:list
```

---

## 💻 4. QUY TRÌNH BUILD DEV (DEVELOPMENT BUILD)

Bản **Dev Build** dùng để phát triển ứng dụng, gỡ lỗi (Debug, Hot Reloading) và sẽ hiển thị trực tiếp ở cột **Development builds** trên Expo Dashboard.

### **Câu lệnh xuất bản Dev Build**:
```bash
npx eas-cli@latest build -p android --profile development
```

### **Cách sử dụng bản Dev Build**:
1. Cài đặt file APK tạo ra từ lệnh trên vào điện thoại.
2. Mở Terminal trên máy tính chạy: `npx expo start`
3. Mở ứng dụng Dev trên điện thoại -> Kết nối tới IP máy tính của bạn để vừa gõ code vừa xem thay đổi lập tức!

---

## 🚀 5. QUY TRÌNH BUILD FILE APK HOÀN CHỈNH (PREVIEW / RELEASE APK)

Bản **Preview APK** dùng để gửi cho người dùng/bạn bè cài đặt trực tiếp trên điện thoại chạy độc lập không cần máy tính.

### **Bước 1: Đăng nhập tài khoản Expo**
```bash
npx eas-cli@latest login
```

### **Bước 2: Kết nối dự án với ID Expo chính chủ**
```bash
npx eas-cli@latest init --id 1d66fd49-7ca9-492d-b8f4-afe83e296a53
```

### **Bước 3: Tiến hành xuất file APK**
```bash
npx eas-cli@latest build -p android --profile preview
```

---

## 🔄 6. SETUP TỰ ĐỘNG BUILD KHI GIT PUSH (CI/CD AUTOMATION)

Để mỗi khi gõ `git push` code lên GitHub thì Expo tự động Build APK mà không cần gõ lệnh thủ công:

1. Truy cập [expo.dev](https://expo.dev) -> Chọn Dự án `myApp`.
2. Vào mục **Settings** -> Chọn **GitHub Integration** (hoặc **Connect GitHub Repository**).
3. Nhấn ủy quyền và chọn Repository GitHub chứa dự án của bạn.
4. Bật tính năng **Automatic Builds on Push**.
5. *Kết quả*: Từ lúc này, mỗi khi bạn gõ `git push origin main`, Expo sẽ tự động bắt webhook và chạy build APK cho bạn!

---

## 💻 7. QUY TRÌNH BUILD APK TRÊN MÁY TÍNH (LOCAL BUILD)

Nếu dùng hết 30 lượt build Cloud miễn phí và muốn build không giới hạn số lần bằng phần cứng máy tính:

1. **Tạo thư mục mã nguồn Android**:
   ```bash
   npx expo prebuild
   ```

2. **Chạy Gradle xuất file APK**:
   ```powershell
   cd android
   .\gradlew assembleRelease
   ```

3. **Vị trí file APK xuất ra**:
   `myApp/android/app/build/outputs/apk/release/app-release.apk`
