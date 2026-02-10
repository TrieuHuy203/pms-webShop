be 

THỨ TỰ CODE CÁC FILE (BOTTOM-UP APPROACH)

Nguyên tắc : Code từ dưới lên (bottom-up)

1. User.cs (Entity) ✅
2. Connection String ✅
3. DTOs (RegisterRequest, AuthResponse) ⏭️ NEXT
4. Contracts (IUserRepository, IAuthService) ⏭️
5. DAL (DbContext, Repository) ⏭️
6. Business (AuthService) ⏭️
7. API (AuthController) ⏭️
8. Program.cs ⏭️





FE : cấu trúc file 

Component : tái sử dụng 
page : trang 
service: gọi api be
types - typeScript Interface : định nghĩa kiểu dữ liệu 
hooks - Custom React Hooks : chứa các hàm logic tái sử dụng 
context - state management : chia sẻ state toàn app
utils - hàm tiện ích : chứa các hàm helper