// "Cổng" (port): domain chỉ định nghĩa interface cần gì từ thế giới bên ngoài.
// Lớp infra cài đặt các cổng này. Nhờ vậy domain không phụ thuộc DB/API cụ thể nào.
import type { Order } from "./order.js";

export interface OrderRepository {
  findById(id: string): Promise<Order | null>;
  save(order: Order): Promise<void>;
}
