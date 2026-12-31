const test = require('node:test');
const assert = require('node:assert/strict');
const { calculatePrice, invoiceLine } = require('../src/pricing');

test('Giặt sấy 3,5 kg làm tròn 52.500đ thành 53.000đ', () => {
  const order = { service: 'wash_dry', kg: 3.5 };
  assert.equal(calculatePrice(order), 53000);
  assert.equal(invoiceLine(order), 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ');
});

test('Giặt sấy 1,2 kg tính tối thiểu 3 kg', () => {
  const order = { service: 'wash_dry', kg: 1.2 };
  assert.equal(calculatePrice(order), 45000);
  assert.equal(invoiceLine(order), 'Giặt sấy 3 kg x 15.000đ = 45.000đ');
});

test('Giặt ủi 1,5 kg tính tối thiểu 3 kg', () => {
  const order = { service: 'wash_iron', kg: 1.5 };
  assert.equal(calculatePrice(order), 75000);
  assert.equal(invoiceLine(order), 'Giặt ủi 3 kg x 25.000đ = 75.000đ');
});

test('Ủi 0,8 kg tính tối thiểu 2 kg', () => {
  const order = { service: 'iron', kg: 0.8 };
  assert.equal(calculatePrice(order), 24000);
  assert.equal(invoiceLine(order), 'Ủi 2 kg x 12.000đ = 24.000đ');
});

test('Giặt khô 2 món tính theo số món', () => {
  const order = { service: 'dry_clean', item_count: 2 };
  assert.equal(calculatePrice(order), 120000);
  assert.equal(invoiceLine(order), 'Giặt khô 2 món x 60.000đ = 120.000đ');
});

test('Giặt sấy 3,1 kg làm tròn lên 3,5 kg', () => {
  const order = { service: 'wash_dry', kg: 3.1 };
  assert.equal(calculatePrice(order), 53000);
  assert.equal(invoiceLine(order), 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ');
});

test('Giặt sấy gấp 6,1 kg tính 6,5 kg và làm tròn 146.250đ xuống 146.000đ', () => {
  const order = { service: 'wash_dry', kg: 6.1, rush: true };
  assert.equal(calculatePrice(order), 146000);
  assert.equal(invoiceLine(order), 'Giặt sấy 6,5 kg x 15.000đ, gấp +50% = 146.000đ');
});

test('Giặt ủi gấp 6,6 kg tính 7 kg và cộng 50%', () => {
  const order = { service: 'wash_iron', kg: 6.6, rush: true };
  assert.equal(calculatePrice(order), 263000);
  assert.equal(invoiceLine(order), 'Giặt ủi 7 kg x 25.000đ, gấp +50% = 263.000đ');
});

test('Ủi gấp 6,1 kg tính 6,5 kg và cộng 30%', () => {
  const order = { service: 'iron', kg: 6.1, rush: true };
  assert.equal(calculatePrice(order), 101000);
  assert.equal(invoiceLine(order), 'Ủi 6,5 kg x 12.000đ, gấp +30% = 101.000đ');
});

test('Giặt khô gấp 6 món của khách thường cộng 50%', () => {
  const order = { service: 'dry_clean', item_count: 6, rush: true };
  assert.equal(calculatePrice(order), 540000);
  assert.equal(invoiceLine(order), 'Giặt khô 6 món x 60.000đ, gấp +50% = 540.000đ');
});

test('Giặt sấy đúng 5 kg chưa giảm cho thành viên (chỗ lạ)', () => {
  const order = { service: 'wash_dry', kg: 5, member: true };
  assert.equal(calculatePrice(order), 75000);
  assert.equal(invoiceLine(order), 'Giặt sấy 5 kg x 15.000đ = 75.000đ');
});

test('Giặt ủi đúng 5 kg chưa giảm cho thành viên (chỗ lạ)', () => {
  const order = { service: 'wash_iron', kg: 5, member: true };
  assert.equal(calculatePrice(order), 125000);
  assert.equal(invoiceLine(order), 'Giặt ủi 5 kg x 25.000đ = 125.000đ');
});

test('Ủi đúng 5 kg chưa giảm cho thành viên (chỗ lạ)', () => {
  const order = { service: 'iron', kg: 5, member: true };
  assert.equal(calculatePrice(order), 60000);
  assert.equal(invoiceLine(order), 'Ủi 5 kg x 12.000đ = 60.000đ');
});

test('Giặt khô đúng 5 món chưa giảm cho thành viên (chỗ lạ)', () => {
  const order = { service: 'dry_clean', item_count: 5, member: true };
  assert.equal(calculatePrice(order), 300000);
  assert.equal(invoiceLine(order), 'Giặt khô 5 món x 60.000đ = 300.000đ');
});

test('Giặt sấy 5,1 kg tính 5,5 kg rồi giảm 10%', () => {
  const order = { service: 'wash_dry', kg: 5.1, member: true };
  assert.equal(calculatePrice(order), 74000);
  assert.equal(invoiceLine(order), 'Giặt sấy 5,5 kg x 15.000đ, thành viên -10% = 74.000đ');
});

test('Giặt ủi 5,5 kg giảm 10% cho thành viên', () => {
  const order = { service: 'wash_iron', kg: 5.5, member: true };
  assert.equal(calculatePrice(order), 124000);
  assert.equal(invoiceLine(order), 'Giặt ủi 5,5 kg x 25.000đ, thành viên -10% = 124.000đ');
});

test('Ủi 5,1 kg tính 5,5 kg rồi giảm 10%', () => {
  const order = { service: 'iron', kg: 5.1, member: true };
  assert.equal(calculatePrice(order), 59000);
  assert.equal(invoiceLine(order), 'Ủi 5,5 kg x 12.000đ, thành viên -10% = 59.000đ');
});

test('Giặt khô 6 món giảm 10% cho thành viên', () => {
  const order = { service: 'dry_clean', item_count: 6, member: true };
  assert.equal(calculatePrice(order), 324000);
  assert.equal(invoiceLine(order), 'Giặt khô 6 món x 60.000đ, thành viên -10% = 324.000đ');
});

test('Giặt sấy gấp 5,5 kg của thành viên làm tròn tiền sau cả hai điều chỉnh', () => {
  const order = { service: 'wash_dry', kg: 5.5, member: true, rush: true };
  assert.equal(calculatePrice(order), 111000);
  assert.equal(invoiceLine(order), 'Giặt sấy 5,5 kg x 15.000đ, thành viên -10%, gấp +50% = 111.000đ');
});

test('Giặt ủi gấp 6,5 kg của thành viên giảm 10% rồi cộng 50%', () => {
  const order = { service: 'wash_iron', kg: 6.5, member: true, rush: true };
  assert.equal(calculatePrice(order), 219000);
  assert.equal(invoiceLine(order), 'Giặt ủi 6,5 kg x 25.000đ, thành viên -10%, gấp +50% = 219.000đ');
});

test('Ủi gấp 6 kg của thành viên giảm 10% rồi cộng 30%', () => {
  const order = { service: 'iron', kg: 6, member: true, rush: true };
  assert.equal(calculatePrice(order), 84000);
  assert.equal(invoiceLine(order), 'Ủi 6 kg x 12.000đ, thành viên -10%, gấp +30% = 84.000đ');
});

test('Giặt khô gấp 7 món của thành viên giảm 10% rồi cộng 50%', () => {
  const order = { service: 'dry_clean', item_count: 7, member: true, rush: true };
  assert.equal(calculatePrice(order), 567000);
  assert.equal(invoiceLine(order), 'Giặt khô 7 món x 60.000đ, thành viên -10%, gấp +50% = 567.000đ');
});

test('Giặt khô thiếu số món tính 0đ (chỗ lạ)', () => {
  const order = { service: 'dry_clean' };
  assert.equal(calculatePrice(order), 0);
  assert.equal(invoiceLine(order), 'Giặt khô 0 món x 60.000đ = 0đ');
});

test('Dịch vụ ngoài bảng giá trả về -1 và ghi tên dịch vụ (chỗ lạ)', () => {
  const order = { service: 'steam', kg: 3 };
  assert.equal(calculatePrice(order), -1);
  assert.equal(invoiceLine(order), 'Dịch vụ không rõ: steam');
});
