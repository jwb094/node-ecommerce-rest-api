
-- ==========================================
-- PRODUCT SEED DATA
-- 112 REALISTIC PRODUCTS
-- 8 PRODUCTS PER CATEGORY
-- ==========================================

INSERT INTO products (
    category_id,
    name,
    description,
    sku,
    price,
    stock_quantity,
    is_active
)
SELECT
    c.id,
    p.name,
    p.description,
    p.sku,
    p.price,
    p.stock_quantity,
    p.is_active
FROM (
    VALUES

    -- ==========================================
    -- 1. ELECTRONICS (8 PRODUCTS)
    -- ==========================================

    ('electronics', 'Wireless Bluetooth Headphones',
     'Over-ear wireless headphones with active noise cancellation, Bluetooth connectivity and 30-hour battery life.',
     'ELEC-001', 79.99, 45, TRUE),

    ('electronics', 'Smartphone 128GB',
     'Unlocked smartphone featuring a 6.5-inch AMOLED display, 128GB storage and dual rear cameras.',
     'ELEC-002', 349.99, 25, TRUE),

    ('electronics', 'USB-C Fast Charging Adapter',
     'Compact 65W USB-C wall charger with fast charging support for compatible phones, tablets and laptops.',
     'ELEC-003', 24.99, 120, TRUE),

    ('electronics', 'Wireless Optical Mouse',
     'Ergonomic wireless mouse with adjustable DPI, silent clicks and a USB receiver.',
     'ELEC-004', 18.50, 85, TRUE),

    ('electronics', 'Mechanical Gaming Keyboard',
     'Full-size mechanical keyboard with RGB lighting, tactile switches and detachable USB-C cable.',
     'ELEC-005', 59.99, 32, TRUE),

    ('electronics', 'Portable Bluetooth Speaker',
     'Water-resistant portable speaker with stereo sound, Bluetooth connectivity and up to 12 hours of playback.',
     'ELEC-006', 39.99, 60, TRUE),

    ('electronics', '27-inch IPS Monitor',
     'Full HD IPS monitor with a 100Hz refresh rate, HDMI connectivity and adjustable viewing angle.',
     'ELEC-007', 159.99, 18, TRUE),

    ('electronics', 'External SSD 1TB',
     'Portable 1TB solid-state drive with USB-C connectivity for fast file transfers and backups.',
     'ELEC-008', 89.99, 40, TRUE),


    -- ==========================================
    -- 2. CLOTHING (8 PRODUCTS)
    -- ==========================================

    ('clothing', 'Classic Cotton T-Shirt',
     'Regular-fit everyday T-shirt made from breathable 100% cotton fabric.',
     'CLTH-001', 14.99, 100, TRUE),

    ('clothing', 'Slim Fit Denim Jeans',
     'Classic slim-fit denim jeans with five-pocket styling and stretch cotton fabric.',
     'CLTH-002', 39.99, 55, TRUE),

    ('clothing', 'Men''s Lightweight Hoodie',
     'Comfortable cotton-blend hoodie featuring an adjustable drawstring hood and front kangaroo pocket.',
     'CLTH-003', 29.99, 48, TRUE),

    ('clothing', 'Women''s Floral Summer Dress',
     'Lightweight floral-print summer dress with short sleeves and a relaxed fit.',
     'CLTH-004', 34.99, 35, TRUE),

    ('clothing', 'Waterproof Rain Jacket',
     'Lightweight waterproof jacket with sealed seams, adjustable hood and zipped pockets.',
     'CLTH-005', 54.99, 28, TRUE),

    ('clothing', 'Classic Polo Shirt',
     'Smart-casual cotton polo shirt with a two-button collar and regular fit.',
     'CLTH-006', 22.99, 70, TRUE),

    ('clothing', 'Wool Blend Winter Scarf',
     'Soft wool-blend scarf designed for warmth and everyday winter wear.',
     'CLTH-007', 19.99, 42, TRUE),

    ('clothing', 'Unisex Cotton Socks 5-Pack',
     'Five pairs of breathable cotton-blend everyday crew socks.',
     'CLTH-008', 12.99, 90, TRUE),


    -- ==========================================
    -- 3. BOOKS (8 PRODUCTS)
    -- ==========================================

    ('books', 'The Complete JavaScript Guide',
     'A practical programming guide covering JavaScript fundamentals, modern ES features and application development.',
     'BOOK-001', 32.99, 35, TRUE),

    ('books', 'Learning React Development',
     'A hands-on introduction to building modern user interfaces with React components, hooks and state management.',
     'BOOK-002', 36.99, 28, TRUE),

    ('books', 'Database Design Fundamentals',
     'An introduction to relational database design, SQL queries, normalisation and data modelling.',
     'BOOK-003', 29.99, 40, TRUE),

    ('books', 'The Modern Web Developer',
     'A comprehensive guide to HTML, CSS, JavaScript and modern frontend development workflows.',
     'BOOK-004', 27.50, 32, TRUE),

    ('books', 'Introduction to Python Programming',
     'Beginner-friendly programming book covering Python syntax, functions, data structures and practical projects.',
     'BOOK-005', 24.99, 50, TRUE),

    ('books', 'Business Management Essentials',
     'An introduction to business strategy, leadership, operations and organisational management.',
     'BOOK-006', 21.99, 22, TRUE),

    ('books', 'The Art of Personal Finance',
     'A practical guide to budgeting, saving, managing expenses and building healthy financial habits.',
     'BOOK-007', 16.99, 45, TRUE),

    ('books', 'World History Illustrated',
     'An illustrated educational overview of major historical periods, civilisations and world events.',
     'BOOK-008', 19.99, 30, TRUE),


    -- ==========================================
    -- 4. HOME & KITCHEN (8 PRODUCTS)
    -- ==========================================

    ('home-kitchen', 'Stainless Steel Cookware Set',
     'Five-piece stainless steel cookware set including saucepans and a frying pan.',
     'HOME-001', 89.99, 20, TRUE),

    ('home-kitchen', 'Digital Air Fryer 5L',
     '5-litre digital air fryer with adjustable temperature, timer and multiple cooking programmes.',
     'HOME-002', 74.99, 30, TRUE),

    ('home-kitchen', 'Ceramic Dinner Set 16-Piece',
     'Sixteen-piece ceramic dinnerware set suitable for everyday dining and entertaining.',
     'HOME-003', 49.99, 25, TRUE),

    ('home-kitchen', 'Electric Kettle 1.7L',
     '1.7-litre stainless steel electric kettle with automatic shut-off and boil-dry protection.',
     'HOME-004', 27.99, 65, TRUE),

    ('home-kitchen', 'Memory Foam Pillow',
     'Supportive memory foam pillow with a removable washable cover.',
     'HOME-005', 24.99, 50, TRUE),

    ('home-kitchen', 'Non-Stick Frying Pan 28cm',
     '28cm non-stick aluminium frying pan with an ergonomic heat-resistant handle.',
     'HOME-006', 21.99, 40, TRUE),

    ('home-kitchen', 'Digital Kitchen Scale',
     'Precision digital kitchen scale with LCD display and measurements in grams and ounces.',
     'HOME-007', 14.99, 75, TRUE),

    ('home-kitchen', 'Cotton Bedding Set',
     'Three-piece cotton bedding set consisting of one duvet cover and two pillowcases.',
     'HOME-008', 39.99, 18, TRUE),


    -- ==========================================
    -- 5. SPORTS & OUTDOORS (8 PRODUCTS)
    -- ==========================================

    ('sports-outdoors', 'Adjustable Dumbbell Set',
     'Pair of adjustable dumbbells with interchangeable weight plates for home strength training.',
     'SPORT-001', 69.99, 22, TRUE),

    ('sports-outdoors', 'Non-Slip Yoga Mat',
     '6mm thick non-slip yoga mat with a textured surface for stretching and floor exercises.',
     'SPORT-002', 19.99, 80, TRUE),

    ('sports-outdoors', 'Stainless Steel Water Bottle',
     'Insulated 750ml stainless steel bottle designed to keep drinks hot or cold.',
     'SPORT-003', 18.99, 65, TRUE),

    ('sports-outdoors', 'Football Training Ball',
     'Durable size 5 football suitable for training sessions and recreational matches.',
     'SPORT-004', 16.99, 45, TRUE),

    ('sports-outdoors', 'Camping Sleeping Bag',
     'Lightweight sleeping bag designed for camping and outdoor trips in mild conditions.',
     'SPORT-005', 34.99, 30, TRUE),

    ('sports-outdoors', 'Resistance Bands Set',
     'Five-piece resistance band set with different resistance levels for strength and mobility exercises.',
     'SPORT-006', 15.99, 95, TRUE),

    ('sports-outdoors', 'Foldable Camping Chair',
     'Portable folding outdoor chair with a steel frame and integrated cup holder.',
     'SPORT-007', 27.99, 38, TRUE),

    ('sports-outdoors', 'Cycling Helmet',
     'Adjustable lightweight cycling helmet with ventilation channels and removable padding.',
     'SPORT-008', 32.99, 26, TRUE),


    -- ==========================================
    -- 6. BEAUTY & PERSONAL CARE (8 PRODUCTS)
    -- ==========================================

    ('beauty-personal-care', 'Hydrating Facial Moisturiser',
     'Daily facial moisturiser formulated to hydrate skin and support its natural moisture barrier.',
     'BEAUTY-001', 16.99, 60, TRUE),

    ('beauty-personal-care', 'Vitamin C Facial Serum',
     'Lightweight facial serum formulated with vitamin C to improve the appearance of uneven skin tone.',
     'BEAUTY-002', 19.99, 45, TRUE),

    ('beauty-personal-care', 'Gentle Facial Cleanser',
     'Daily facial cleanser designed to remove dirt, excess oil and everyday impurities.',
     'BEAUTY-003', 11.99, 75, TRUE),

    ('beauty-personal-care', 'SPF 50 Sunscreen Lotion',
     'Broad-spectrum SPF 50 sunscreen lotion for everyday skin protection.',
     'BEAUTY-004', 13.99, 85, TRUE),

    ('beauty-personal-care', 'Ceramic Hair Straightener',
     'Ceramic hair straightener with adjustable temperature settings and rapid heating.',
     'BEAUTY-005', 34.99, 24, TRUE),

    ('beauty-personal-care', 'Electric Hair Trimmer',
     'Rechargeable grooming trimmer with adjustable cutting lengths and washable attachments.',
     'BEAUTY-006', 29.99, 35, TRUE),

    ('beauty-personal-care', 'Shea Butter Body Lotion',
     'Moisturising body lotion enriched with shea butter for everyday skin hydration.',
     'BEAUTY-007', 9.99, 90, TRUE),

    ('beauty-personal-care', 'Makeup Brush Set',
     'Ten-piece makeup brush set with synthetic bristles and a storage pouch.',
     'BEAUTY-008', 17.99, 42, TRUE),


    -- ==========================================
    -- 7. TOYS & GAMES (8 PRODUCTS)
    -- ==========================================

    ('toys-games', 'Building Blocks Starter Set',
     'Colourful interlocking building blocks designed to encourage creativity and construction skills.',
     'TOY-001', 24.99, 55, TRUE),

    ('toys-games', 'Classic Chess Board Set',
     'Traditional chess set with wooden-style playing pieces and a folding board.',
     'TOY-002', 19.99, 30, TRUE),

    ('toys-games', 'Family Trivia Board Game',
     'Family-friendly trivia game featuring general knowledge questions across multiple categories.',
     'TOY-003', 21.99, 40, TRUE),

    ('toys-games', 'Remote Control Racing Car',
     'Rechargeable remote control racing car with forward, reverse and turning controls.',
     'TOY-004', 34.99, 28, TRUE),

    ('toys-games', '1000-Piece Landscape Puzzle',
     'Detailed 1000-piece jigsaw puzzle featuring a scenic mountain landscape.',
     'TOY-005', 14.99, 65, TRUE),

    ('toys-games', 'Wooden Alphabet Learning Blocks',
     'Wooden educational blocks featuring letters and numbers for early learning activities.',
     'TOY-006', 18.99, 48, TRUE),

    ('toys-games', 'Plush Teddy Bear',
     'Soft plush teddy bear suitable as a gift or cuddly companion.',
     'TOY-007', 16.99, 50, TRUE),

    ('toys-games', 'Magnetic Drawing Board',
     'Reusable magnetic drawing board with an attached stylus and shape stamps.',
     'TOY-008', 12.99, 70, TRUE),


    -- ==========================================
    -- 8. HEALTH & WELLNESS (8 PRODUCTS)
    -- ==========================================

    ('health-wellness', 'Digital Thermometer',
     'Digital body thermometer with a clear LCD display and audible reading indicator.',
     'HEALTH-001', 8.99, 80, TRUE),

    ('health-wellness', 'First Aid Kit 100-Piece',
     'Portable first aid kit containing assorted dressings, plasters, bandages and basic emergency supplies.',
     'HEALTH-002', 19.99, 45, TRUE),

    ('health-wellness', 'Digital Blood Pressure Monitor',
     'Automatic upper-arm blood pressure monitor with digital display and memory function.',
     'HEALTH-003', 34.99, 25, TRUE),

    ('health-wellness', 'Pill Organiser Weekly',
     'Seven-day medication organiser with separate compartments for daily organisation.',
     'HEALTH-004', 6.99, 100, TRUE),

    ('health-wellness', 'Reusable Hot and Cold Pack',
     'Flexible reusable gel pack suitable for hot or cold application.',
     'HEALTH-005', 9.99, 65, TRUE),

    ('health-wellness', 'Digital Bathroom Scale',
     'Digital bathroom weighing scale with a tempered glass platform and LCD display.',
     'HEALTH-006', 17.99, 40, TRUE),

    ('health-wellness', 'Orthopaedic Lumbar Support Cushion',
     'Ergonomic lumbar cushion designed to provide additional lower-back support when sitting.',
     'HEALTH-007', 22.99, 32, TRUE),

    ('health-wellness', 'Reusable Water Therapy Bottle',
     'Durable reusable water bottle with measurement markings to help monitor daily hydration.',
     'HEALTH-008', 11.99, 55, TRUE),


    -- ==========================================
    -- 9. AUTOMOTIVE (8 PRODUCTS)
    -- ==========================================

    ('automotive', 'Portable Tyre Inflator',
     'Compact 12V portable tyre inflator with digital pressure display and automatic shut-off.',
     'AUTO-001', 32.99, 35, TRUE),

    ('automotive', 'Car Phone Holder',
     'Adjustable dashboard and windscreen phone holder with a secure mounting mechanism.',
     'AUTO-002', 14.99, 75, TRUE),

    ('automotive', 'Jump Starter Power Pack',
     'Portable vehicle battery jump starter with integrated LED light and USB charging ports.',
     'AUTO-003', 69.99, 18, TRUE),

    ('automotive', 'Car Cleaning Kit',
     'Multi-piece car cleaning kit containing microfiber cloths, brushes and detailing accessories.',
     'AUTO-004', 24.99, 50, TRUE),

    ('automotive', 'Heavy-Duty Car Floor Mats',
     'Universal-fit rubber floor mats designed to protect vehicle interiors from dirt and moisture.',
     'AUTO-005', 29.99, 28, TRUE),

    ('automotive', 'Digital Tyre Pressure Gauge',
     'Compact digital tyre pressure gauge with an illuminated display and pressure unit selection.',
     'AUTO-006', 12.99, 65, TRUE),

    ('automotive', 'Car Battery Charger',
     'Automatic smart battery charger compatible with supported 12V vehicle batteries.',
     'AUTO-007', 39.99, 20, TRUE),

    ('automotive', 'Microfibre Car Drying Towel',
     'Large absorbent microfibre towel designed for drying and detailing vehicle surfaces.',
     'AUTO-008', 10.99, 90, TRUE),


    -- ==========================================
    -- 10. PET SUPPLIES (8 PRODUCTS)
    -- ==========================================

    ('pet-supplies', 'Premium Adult Dog Food 5kg',
     'Complete dry food formulated for adult dogs with balanced everyday nutritional ingredients.',
     'PET-001', 22.99, 35, TRUE),

    ('pet-supplies', 'Cat Scratching Post',
     'Vertical scratching post with a stable base and durable sisal-wrapped scratching surface.',
     'PET-002', 27.99, 20, TRUE),

    ('pet-supplies', 'Stainless Steel Pet Bowl',
     'Non-slip stainless steel feeding bowl suitable for cats and dogs.',
     'PET-003', 8.99, 85, TRUE),

    ('pet-supplies', 'Adjustable Dog Walking Harness',
     'Padded adjustable dog harness with secure clips and reflective detailing.',
     'PET-004', 18.99, 45, TRUE),

    ('pet-supplies', 'Interactive Cat Toy',
     'Interactive cat play toy designed to encourage movement and natural hunting behaviour.',
     'PET-005', 12.99, 55, TRUE),

    ('pet-supplies', 'Pet Grooming Brush',
     'Grooming brush designed to remove loose fur and help maintain a healthy-looking coat.',
     'PET-006', 11.99, 60, TRUE),

    ('pet-supplies', 'Orthopaedic Dog Bed',
     'Comfortable supportive dog bed with a removable washable cover.',
     'PET-007', 39.99, 18, TRUE),

    ('pet-supplies', 'Pet Travel Carrier',
     'Ventilated pet carrier suitable for transporting small cats and dogs.',
     'PET-008', 34.99, 22, TRUE),


    -- ==========================================
    -- 11. OFFICE SUPPLIES (8 PRODUCTS)
    -- ==========================================

    ('office-supplies', 'A4 Printer Paper 500 Sheets',
     'Pack of 500 sheets of white A4 multipurpose paper suitable for printing and photocopying.',
     'OFFICE-001', 6.99, 150, TRUE),

    ('office-supplies', 'Wireless Office Keyboard',
     'Full-size wireless keyboard with a numeric keypad and comfortable low-profile keys.',
     'OFFICE-002', 24.99, 45, TRUE),

    ('office-supplies', 'A5 Hardcover Notebook',
     'Hardcover ruled notebook with 200 pages and an elastic closure.',
     'OFFICE-003', 7.99, 100, TRUE),

    ('office-supplies', 'Ergonomic Office Chair',
     'Adjustable office chair featuring lumbar support, padded seating and height adjustment.',
     'OFFICE-004', 129.99, 12, TRUE),

    ('office-supplies', 'Desktop Organiser',
     'Multi-compartment desk organiser for storing stationery and everyday office accessories.',
     'OFFICE-005', 15.99, 50, TRUE),

    ('office-supplies', 'Laser Printer',
     'Compact monochrome laser printer with wireless connectivity and automatic duplex printing.',
     'OFFICE-006', 119.99, 15, TRUE),

    ('office-supplies', 'A4 Lever Arch File 5-Pack',
     'Five durable A4 lever arch files for organising documents and office paperwork.',
     'OFFICE-007', 18.99, 70, TRUE),

    ('office-supplies', 'Whiteboard 90 x 60cm',
     'Wall-mounted magnetic whiteboard with an aluminium frame and accessory tray.',
     'OFFICE-008', 29.99, 25, TRUE),


    -- ==========================================
    -- 12. GARDEN & DIY (8 PRODUCTS)
    -- ==========================================

    ('garden-diy', 'Cordless Electric Drill',
     '18V cordless drill with variable speed control, rechargeable battery and carrying case.',
     'GARDEN-001', 79.99, 20, TRUE),

    ('garden-diy', 'Stainless Steel Garden Trowel',
     'Durable hand garden trowel with a stainless steel blade and comfortable grip.',
     'GARDEN-002', 8.99, 80, TRUE),

    ('garden-diy', 'Garden Hose 20 Metres',
     'Flexible 20-metre garden hose suitable for watering plants and outdoor cleaning.',
     'GARDEN-003', 24.99, 35, TRUE),

    ('garden-diy', 'Pruning Shears',
     'Bypass pruning shears designed for trimming shrubs, flowers and small branches.',
     'GARDEN-004', 13.99, 55, TRUE),

    ('garden-diy', 'Outdoor Solar Garden Lights',
     'Pack of six solar-powered garden lights with automatic dusk activation.',
     'GARDEN-005', 22.99, 40, TRUE),

    ('garden-diy', 'Raised Wooden Garden Planter',
     'Outdoor wooden raised planter suitable for growing herbs, flowers and vegetables.',
     'GARDEN-006', 49.99, 14, TRUE),

    ('garden-diy', 'Adjustable Spanner Set',
     'Three-piece adjustable spanner set for common household plumbing and DIY tasks.',
     'GARDEN-007', 19.99, 30, TRUE),

    ('garden-diy', 'Electric Lawn Trimmer',
     'Lightweight electric grass trimmer designed for maintaining lawn edges and small garden areas.',
     'GARDEN-008', 59.99, 16, TRUE),


    -- ==========================================
    -- 13. JEWELLERY & WATCHES (8 PRODUCTS)
    -- ==========================================

    ('jewellery-watches', 'Classic Stainless Steel Watch',
     'Minimalist analogue wristwatch featuring a stainless steel case and adjustable metal bracelet.',
     'JEWEL-001', 59.99, 25, TRUE),

    ('jewellery-watches', 'Sterling Silver Necklace',
     '925 sterling silver necklace with a simple polished pendant.',
     'JEWEL-002', 44.99, 30, TRUE),

    ('jewellery-watches', 'Gold-Plated Hoop Earrings',
     'Lightweight gold-plated hoop earrings with a polished finish.',
     'JEWEL-003', 24.99, 45, TRUE),

    ('jewellery-watches', 'Leather Strap Wristwatch',
     'Classic analogue wristwatch with a genuine leather strap and minimalist dial.',
     'JEWEL-004', 69.99, 18, TRUE),

    ('jewellery-watches', 'Stainless Steel Bracelet',
     'Polished stainless steel link bracelet with a secure clasp.',
     'JEWEL-005', 29.99, 40, TRUE),

    ('jewellery-watches', 'Crystal Pendant Earrings',
     'Elegant crystal pendant earrings with a lightweight setting.',
     'JEWEL-006', 19.99, 50, TRUE),

    ('jewellery-watches', 'Classic Wedding Band',
     'Polished stainless steel wedding band with a smooth comfort-fit interior.',
     'JEWEL-007', 34.99, 22, TRUE),

    ('jewellery-watches', 'Digital Sports Watch',
     'Digital sports watch featuring a stopwatch, alarm, backlight and water-resistant construction.',
     'JEWEL-008', 39.99, 32, TRUE),


    -- ==========================================
    -- 14. FOOD & DRINK (8 PRODUCTS)
    -- ==========================================

    ('food-drink', 'Organic Extra Virgin Olive Oil 500ml',
     'Cold-pressed extra virgin olive oil suitable for cooking, dressings and marinades.',
     'FOOD-001', 9.99, 65, TRUE),

    ('food-drink', 'Premium Ground Coffee 250g',
     'Medium-roast ground coffee with a balanced flavour and smooth finish.',
     'FOOD-002', 6.99, 90, TRUE),

    ('food-drink', 'Organic Green Tea 40 Bags',
     'Pack of 40 green tea bags made from carefully selected tea leaves.',
     'FOOD-003', 4.99, 100, TRUE),

    ('food-drink', 'Natural Honey 500g',
     'Natural honey suitable for breakfast, baking and everyday use.',
     'FOOD-004', 7.49, 55, TRUE),

    ('food-drink', 'Mixed Nuts 500g',
     'Assorted roasted nuts including almonds, cashews and hazelnuts.',
     'FOOD-005', 8.99, 45, TRUE),

    ('food-drink', 'Dark Chocolate Selection Box',
     'Assorted premium dark chocolate pieces with a variety of cocoa intensities.',
     'FOOD-006', 12.99, 35, TRUE),

    ('food-drink', 'Wholegrain Breakfast Cereal',
     'Wholegrain breakfast cereal made with rolled grains and a source of dietary fibre.',
     'FOOD-007', 3.99, 80, TRUE),

    ('food-drink', 'Sparkling Mineral Water 12-Pack',
     'Twelve 500ml bottles of naturally sparkling mineral water.',
     'FOOD-008', 6.49, 70, TRUE)

) AS p (
    category_slug,
    name,
    description,
    sku,
    price,
    stock_quantity,
    is_active
)
INNER JOIN categories c
    ON c.slug = p.category_slug;
a