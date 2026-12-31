export interface Order {
  id: string;
  user_id: string;
  total_amount: number;
  status:  | "pending" 
  | "processing" 
  | "shipped"  
  | "delivered" 
  | "cancelled";
  payment_status: "pending" | "paid" | "failed" | "refunded";
  shipping_address: string;
  created_at: Date;
  updated_at: Date;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  unit_price: string;
  quantity: number;
  created_at: Date;
}


export type OrderCount ={
  count:String
}

export const ORDER_STATUSES = new Set<string>([
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
] satisfies Order["status"][]);

export const PAYMENT_STATUSES = new Set<string>([
  "pending",
  "paid",
  "failed",
  "refunded",
] satisfies Order["payment_status"][]);
