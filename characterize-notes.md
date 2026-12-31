# Bài 4: Ghi chú test bao quanh src/pricing.js

- Họ tên: Minh Tuyen
- Lớp: CNTT1

## Điều README nói và điều mã làm

Các lệnh chạy trong `laundry-api` trên mã gốc ở commit `94f57b1`. Mỗi lệnh in số tiền từ `calculatePrice` rồi đến dòng hóa đơn từ `invoiceLine`.

**Mốc giảm giá thành viên.** README ghi giảm 10% từ 5 kg hoặc 5 món. Với đúng 5 kg giặt sấy, mã vẫn tính 75.000đ và hóa đơn chưa có dòng giảm giá. Khi tăng lên 5,1 kg, mã tính 5,5 kg, giảm 10% rồi làm tròn 74.250đ thành 74.000đ. Giặt khô cũng chỉ bắt đầu giảm từ món thứ 6.

| Điều trong README | Lệnh | Mã trả về | Khớp hay Chỗ lạ |
|---|---|---|---|
| Giặt sấy 15.000đ/kg, tổng làm tròn đến nghìn đồng | `node -e "const bill=require('./src/pricing'), order={service:'wash_dry',kg:3.5}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `53000 Giặt sấy 3,5 kg x 15.000đ = 53.000đ` | Khớp |
| Giặt sấy tính ít nhất 3 kg | `node -e "const bill=require('./src/pricing'), order={service:'wash_dry',kg:1.2}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `45000 Giặt sấy 3 kg x 15.000đ = 45.000đ` | Khớp |
| Giặt ủi 25.000đ/kg, tối thiểu 3 kg | `node -e "const bill=require('./src/pricing'), order={service:'wash_iron',kg:1.5}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `75000 Giặt ủi 3 kg x 25.000đ = 75.000đ` | Khớp |
| Ủi 12.000đ/kg, tối thiểu 2 kg | `node -e "const bill=require('./src/pricing'), order={service:'iron',kg:0.8}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `24000 Ủi 2 kg x 12.000đ = 24.000đ` | Khớp |
| Giặt khô 60.000đ/món | `node -e "const bill=require('./src/pricing'), order={service:'dry_clean',item_count:2}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `120000 Giặt khô 2 món x 60.000đ = 120.000đ` | Khớp |
| Cân làm tròn lên bội số 0,5 kg | `node -e "const bill=require('./src/pricing'), order={service:'wash_dry',kg:3.1}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `53000 Giặt sấy 3,5 kg x 15.000đ = 53.000đ` | Khớp |
| Giặt sấy gấp cộng 50%, tổng làm tròn đến nghìn gần nhất | `node -e "const bill=require('./src/pricing'), order={service:'wash_dry',kg:6.1,rush:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `146000 Giặt sấy 6,5 kg x 15.000đ, gấp +50% = 146.000đ` | Khớp |
| Giặt ủi gấp cộng 50% sau khi làm tròn cân | `node -e "const bill=require('./src/pricing'), order={service:'wash_iron',kg:6.6,rush:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `263000 Giặt ủi 7 kg x 25.000đ, gấp +50% = 263.000đ` | Khớp |
| Ủi gấp chỉ cộng 30% | `node -e "const bill=require('./src/pricing'), order={service:'iron',kg:6.1,rush:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `101000 Ủi 6,5 kg x 12.000đ, gấp +30% = 101.000đ` | Khớp |
| Giặt khô gấp cộng 50% | `node -e "const bill=require('./src/pricing'), order={service:'dry_clean',item_count:6,rush:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `540000 Giặt khô 6 món x 60.000đ, gấp +50% = 540.000đ` | Khớp |
| Thành viên giặt sấy được giảm 10% từ 5 kg | `node -e "const bill=require('./src/pricing'), order={service:'wash_dry',kg:5,member:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `75000 Giặt sấy 5 kg x 15.000đ = 75.000đ` | Chỗ lạ |
| Thành viên giặt ủi được giảm 10% từ 5 kg | `node -e "const bill=require('./src/pricing'), order={service:'wash_iron',kg:5,member:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `125000 Giặt ủi 5 kg x 25.000đ = 125.000đ` | Chỗ lạ |
| Thành viên ủi được giảm 10% từ 5 kg | `node -e "const bill=require('./src/pricing'), order={service:'iron',kg:5,member:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `60000 Ủi 5 kg x 12.000đ = 60.000đ` | Chỗ lạ |
| Thành viên giặt khô được giảm 10% từ 5 món | `node -e "const bill=require('./src/pricing'), order={service:'dry_clean',item_count:5,member:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `300000 Giặt khô 5 món x 60.000đ = 300.000đ` | Chỗ lạ |
| Giặt sấy trên 5 kg được giảm 10% cho thành viên | `node -e "const bill=require('./src/pricing'), order={service:'wash_dry',kg:5.1,member:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `74000 Giặt sấy 5,5 kg x 15.000đ, thành viên -10% = 74.000đ` | Khớp |
| Giặt ủi trên 5 kg được giảm 10% cho thành viên | `node -e "const bill=require('./src/pricing'), order={service:'wash_iron',kg:5.5,member:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `124000 Giặt ủi 5,5 kg x 25.000đ, thành viên -10% = 124.000đ` | Khớp |
| Ủi trên 5 kg được giảm 10% cho thành viên | `node -e "const bill=require('./src/pricing'), order={service:'iron',kg:5.1,member:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `59000 Ủi 5,5 kg x 12.000đ, thành viên -10% = 59.000đ` | Khớp |
| Giặt khô trên 5 món được giảm 10% cho thành viên | `node -e "const bill=require('./src/pricing'), order={service:'dry_clean',item_count:6,member:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `324000 Giặt khô 6 món x 60.000đ, thành viên -10% = 324.000đ` | Khớp |
| Giặt sấy gấp của thành viên có cả giảm 10% và phụ thu 50% | `node -e "const bill=require('./src/pricing'), order={service:'wash_dry',kg:5.5,member:true,rush:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `111000 Giặt sấy 5,5 kg x 15.000đ, thành viên -10%, gấp +50% = 111.000đ` | Khớp |
| Giặt ủi gấp của thành viên có cả giảm 10% và phụ thu 50% | `node -e "const bill=require('./src/pricing'), order={service:'wash_iron',kg:6.5,member:true,rush:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `219000 Giặt ủi 6,5 kg x 25.000đ, thành viên -10%, gấp +50% = 219.000đ` | Khớp |
| Ủi gấp của thành viên có cả giảm 10% và phụ thu 30% | `node -e "const bill=require('./src/pricing'), order={service:'iron',kg:6,member:true,rush:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `84000 Ủi 6 kg x 12.000đ, thành viên -10%, gấp +30% = 84.000đ` | Khớp |
| Giặt khô gấp của thành viên có cả giảm 10% và phụ thu 50% | `node -e "const bill=require('./src/pricing'), order={service:'dry_clean',item_count:7,member:true,rush:true}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `567000 Giặt khô 7 món x 60.000đ, thành viên -10%, gấp +50% = 567.000đ` | Khớp |

### Hai trường hợp README không quy định

Hai trường hợp này ghi lại cách hàm xử lý dữ liệu ngoài bảng giá. README không quy định kết quả mong đợi cho chúng.

| Trường hợp | Lệnh | Mã trả về | Nhận xét |
|---|---|---|---|
| Bảng giá tính giặt khô theo món, không nêu trường hợp thiếu số món | `node -e "const bill=require('./src/pricing'), order={service:'dry_clean'}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `0 Giặt khô 0 món x 60.000đ = 0đ` | Chỗ lạ |
| Bảng giá không liệt kê dịch vụ `steam` | `node -e "const bill=require('./src/pricing'), order={service:'steam',kg:3}; console.log(bill.calculatePrice(order),bill.invoiceLine(order))"` | `-1 Dịch vụ không rõ: steam` | Chỗ lạ |

## Kết quả

- Tệp test bao quanh, số test: `test/pricing-characterization.test.js` có 24 test. Mỗi test kiểm tra cả số tiền và nguyên văn dòng hóa đơn.
- Chỗ lạ đã ghi lại (chưa sửa), test nào ghi: Bốn test có cụm “đúng 5 kg” hoặc “đúng 5 món” xác nhận cả bốn dịch vụ chưa giảm giá tại mốc 5. Hai test “Giặt khô thiếu số món” và “Dịch vụ ngoài bảng giá” ghi nhận lần lượt `0` và `-1`. Cả sáu tên test đều có chữ “chỗ lạ”.
- Kết quả lệnh broken (bản sai nào đỏ, bản nào xanh): Cả 3 bản sai đều đỏ. Mã gốc qua 24/24 test bao quanh và 33/33 test toàn dự án.

| Bản chạy | Test qua | Test đỏ | Hành vi được kiểm tra |
|---|---:|---:|---|
| `src/pricing.js` gốc | 24 | 0 | Cả giá tiền và dòng hóa đơn đều khớp kết quả đã ghi. |
| `broken_1_member_from_5.js` | 20 | 4 | Bản sai giảm giá ngay tại 5 kg hoặc 5 món. |
| `broken_2_round_up.js` | 17 | 7 | Bản sai luôn làm tròn lên nghìn, ví dụ 146.250đ thành 147.000đ trong khi mã gốc trả 146.000đ. |
| `broken_3_iron_rush_50.js` | 22 | 2 | Bản sai cộng 50% cho ủi gấp, trong khi mã gốc cộng 30% cho cả khách thường và thành viên. |

Commit `480cfb3` chỉ thêm tệp test. Mã tính giá và các test cũ giữ nguyên. Khi chạy `node check-exercise.mjs laundry-api` trong `ex4` ở mốc này, kết quả là **12/12 mục đạt**.

### Tự kiểm từ bản nộp chung

Nhánh `main` chứa cả mã và hai tệp nộp. Bộ chấm yêu cầu lịch sử mã kết thúc ở commit thêm test. Đặt bản sao repo trong thư mục `ex4` của gói bài tập rồi chạy các lệnh sau bằng Git Bash từ thư mục gốc của bản sao. Git sẽ mở mốc mã cần chấm trong một thư mục riêng.

```bash
git worktree add --detach ../kiem-tra/laundry-api 480cfb3
cp characterize-notes.md ../kiem-tra/
node ../check-exercise.mjs ../kiem-tra/laundry-api
```

### Chạy từng lệnh trong thư mục mã của gói bài tập

```bash
node ../check.mjs red test/pricing-characterization.test.js
node ../check.mjs broken test/pricing-characterization.test.js
npm test
```
