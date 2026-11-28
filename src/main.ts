// Điểm lắp ráp (composition root): nơi duy nhất nối ui -> domain -> infra lại với nhau.
import { OrderService } from "./domain/orderService.js";
import { InMemoryOrderRepository } from "./infra/inMemoryOrderRepository.js";
import { handleCheckout } from "./ui/orderHandler.js";

const repo = new InMemoryOrderRepository();
await repo.save({
  id: "demo",
  items: [{ name: "Sách", unitPrice: 2400, quantity: 2 }],
});

const service = new OrderService(repo);
const response = await handleCheckout(service, "demo");
process.stdout.write(`${response.status} — ${response.body}\n`);
