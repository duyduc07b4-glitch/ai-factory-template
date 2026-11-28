import { describe, expect, it } from "vitest";
import { totalPrice, type Order } from "./order.js";
import { OrderService } from "./orderService.js";
import type { OrderRepository } from "./ports.js";

describe("totalPrice", () => {
  it("cộng đúng tiền các món", () => {
    const order: Order = {
      id: "1",
      items: [
        { name: "A", unitPrice: 500, quantity: 2 },
        { name: "B", unitPrice: 300, quantity: 1 },
      ],
    };
    expect(totalPrice(order)).toBe(1300);
  });

  it("giảm 5% cho đơn từ 10.000 yên", () => {
    const order: Order = {
      id: "2",
      items: [{ name: "C", unitPrice: 10_000, quantity: 1 }],
    };
    expect(totalPrice(order)).toBe(9500);
  });

  it("đơn trống bằng 0", () => {
    expect(totalPrice({ id: "3", items: [] })).toBe(0);
  });
});

describe("OrderService.checkout", () => {
  const fakeRepo: OrderRepository = {
    async findById(id: string) {
      if (id === "ok") {
        return {
          id,
          items: [{ name: "A", unitPrice: 1000, quantity: 3 }],
        };
      }
      return null;
    },
    async save() {},
  };

  it("trả tổng tiền khi đơn tồn tại", async () => {
    const service = new OrderService(fakeRepo);
    const result = await service.checkout("ok");
    expect(result.total).toBe(3000);
  });

  it("ném lỗi khi không thấy đơn", async () => {
    const service = new OrderService(fakeRepo);
    await expect(service.checkout("thieu")).rejects.toThrow(
      "Không tìm thấy đơn hàng",
    );
  });
});
