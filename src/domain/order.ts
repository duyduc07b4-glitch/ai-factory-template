// Lớp DOMAIN — nghiệp vụ thuần: không import infra/ui, không đọc process.env,
// không gọi setTimeout. Mọi thứ ở đây đều kiểm thử được bằng test đơn vị thuần.

export interface OrderItem {
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
}

/** Tổng tiền đơn hàng. Đơn từ 10.000 yên trở lên được giảm 5%. */
export function totalPrice(order: Order): number {
  const subtotal = order.items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );
  if (subtotal >= 10_000) {
    return Math.floor(subtotal * 0.95);
  }
  return subtotal;
}
