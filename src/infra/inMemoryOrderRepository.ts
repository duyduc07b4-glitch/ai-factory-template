// Lớp INFRA — cài đặt cổng của domain. Bản mẫu dùng bộ nhớ (Map);
// ở dự án thật, thay bằng DB/API thật mà không phải sửa domain hay ui.
import type { Order } from "../domain/order.js";
import type { OrderRepository } from "../domain/ports.js";

export class InMemoryOrderRepository implements OrderRepository {
  private readonly store = new Map<string, Order>();

  async findById(id: string): Promise<Order | null> {
    return this.store.get(id) ?? null;
  }

  async save(order: Order): Promise<void> {
    this.store.set(order.id, order);
  }
}
