export interface Cart {
  id: string;
  user_id: string;
  status: "active" | "converted" | "abandoned";
  created_at: Date;
  updated_at: Date;
}
