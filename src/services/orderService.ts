import { type OrderRequest } from "../types/order";

/**
 * Service to handle order operations.
 * Currently simulates an API call, but ready to be connected to a Java Spring Boot backend.
 */
export const OrderService = {
  /**
   * Submits an order and saves it to localStorage.
   */
  createOrder: async (order: OrderRequest): Promise<{ success: boolean; orderId: string }> => {
    console.log("Submitting Order to Java Backend:", JSON.stringify(order, null, 2));
    
    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const orderId = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const newOrder = { ...order, id: orderId };

    // Save to local history
    const savedOrders = localStorage.getItem("khaytire_orders");
    const orders = savedOrders ? JSON.parse(savedOrders) : [];
    orders.unshift(newOrder); // Add to beginning
    localStorage.setItem("khaytire_orders", JSON.stringify(orders));

    return { success: true, orderId };
  },

  /**
   * Fetches all orders from history.
   */
  getOrders: async (): Promise<OrderRequest[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const savedOrders = localStorage.getItem("khaytire_orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  },

  /**
   * Fetches a single order by ID.
   */
  getOrderById: async (id: string): Promise<OrderRequest | null> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const savedOrders = localStorage.getItem("khaytire_orders");
    const orders: any[] = savedOrders ? JSON.parse(savedOrders) : [];
    return orders.find(o => o.id === id || o.orderId === id) || null;
  },

  /**
   * Updates an order status (Simulation).
   */
  updateOrderStatus: async (id: string, status: OrderRequest["status"]): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const savedOrders = localStorage.getItem("khaytire_orders");
    if (!savedOrders) return false;

    const orders: any[] = JSON.parse(savedOrders);
    const index = orders.findIndex(o => o.id === id || o.orderId === id);
    if (index === -1) return false;

    orders[index].status = status;
    localStorage.setItem("khaytire_orders", JSON.stringify(orders));
    return true;
  }
};
