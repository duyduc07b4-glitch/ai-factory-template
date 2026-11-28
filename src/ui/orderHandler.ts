// Lớp UI — chỉ nhận yêu cầu và gọi domain service.
// Bị dependency-cruiser cấm import thẳng từ infra: muốn dữ liệu gì cũng qua service.
import type { OrderService } from "../domain/orderService.js";

export interface CheckoutResponse {
  status: number;
  body: string;
}

export async function handleCheckout(
  service: OrderService,
  orderId: string,
): Promise<CheckoutResponse> {
  try {
    const { total } = await service.checkout(orderId);
    return { status: 200, body: `Tổng thanh toán: ${total} yên` };
  } catch {
    return { status: 404, body: "Không tìm thấy đơn hàng" };
  }
}
