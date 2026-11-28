import { totalPrice, type Order } from "./order.js";
import type { OrderRepository } from "./ports.js";

/** Service nghiệp vụ: nhận cổng (port) qua constructor, không biết DB là gì. */
export class OrderService {
  constructor(private readonly orders: OrderRepository) {}

  async checkout(id: string): Promise<{ order: Order; total: number }> {
    const order = await this.orders.findById(id);
    if (!order) {
      throw new Error(`Không tìm thấy đơn hàng: ${id}`);
    }
    return { order, total: totalPrice(order) };
  }
}
