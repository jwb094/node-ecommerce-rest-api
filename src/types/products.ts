export interface Product{
    id:string;
    category_id:string;
    name:string;
    description:string | null;
    sku:string;
    price:string;
    stock_quantity:number;
    is_active:boolean;
    created_at:Date;
    updated_at:Date;
    deleted_at: Date | null;
}



export interface StockInventory{
    id:string;
    name:string;
     sku:string;
    stock_quantity:number;
}