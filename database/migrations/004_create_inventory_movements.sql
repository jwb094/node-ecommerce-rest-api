CREATE TABLE inventory_movements (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_id BIGINT NOT NULL,

    quantity_change INTEGER NOT NULL
        CHECK (quantity_change <> 0),

    movement_type VARCHAR(20) NOT NULL
        CHECK (
            movement_type IN (
                'restock',
                'sale',
                'return',
                'adjustment'
            )
        ),

    reason TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_inventory_movements_product
        FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE RESTRICT
);

CREATE INDEX idx_inventory_movements_product_id
ON inventory_movements(product_id);