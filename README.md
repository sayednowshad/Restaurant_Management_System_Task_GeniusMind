# Haven - Hotel & Restaurant Management Prototype

A responsive React UI prototype for a hotel and restaurant platform, organized around three business outcomes:

1. Customer experience
2. Revenue growth
3. Business growth

# 1. Customer Experience
Goal: Make the customer's experience simple, convenient and engaging.

Features:
1. Food Menu – Browse food items, prices and categories.
2. Online Ordering – Add food items to cart and place orders.
3. Table / Room Booking – View and manage reservations.
4. Offers & Coupons – View and apply available discounts.
5. Reward Points – Earn and redeem points through purchases.
6. Booking & Order History – View previous orders and bookings.
7. Feedback & Complaints – Submit feedback or report issues.
   
# 2. Revenue Growth
Goal: Increase sales, order value and repeat purchases.

Features:
1. Promotional Offers – Create discounts to attract customers.
2. Coupon Management – Create, activate and expire coupons.
3. Loyalty Rewards – Encourage customers to purchase again.
4. Upselling – Recommend additional food items.
5. Repeat Purchase Strategy – Encourage returning customers.
6. Sales Overview – Track orders and revenue.

# 3. Business Growth
Goal: Understand customers and improve business operations.

Features:
1. Customer Segmentation – Classify customers as New, Regular or VIP.
2. Customer Profiles – Maintain customer details and preferences.
3. Customer Insights – Understand customer ordering patterns.
4. Booking Management – Manage table and room reservations.
5. Feedback Analysis – Identify customer issues and satisfaction.
6. Business Performance – Monitor overall business growth.


```mermaid


flowchart TD
    A["🏨 Hotel & Restaurant System"]

    A --> B["👤 Customer Experience"]
    A --> C["💰 Revenue Growth"]
    A --> D["📈 Business Growth"]

    B --> B1["Browse Menu"]
    B1 --> B2["Place Order / Make Booking"]
    B2 --> B3["Offers & Reward Points"]
    B3 --> B4["Feedback & History"]

    C --> C1["Create Offers & Coupons"]
    C1 --> C2["Promote Food & Services"]
    C2 --> C3["Increase Sales"]
    C3 --> C4["Encourage Repeat Purchases"]

    D --> D1["Manage Customer Profiles"]
    D1 --> D2["Classify: New / Regular / VIP"]
    D2 --> D3["Analyze Customer Feedback"]
    D3 --> D4["Improve Business Services"]

    B4 --> E["🔄 Better Customer Relationships"]
    C4 --> E
    D4 --> E

    E --> F["🚀 Business Growth"]

    classDef main fill:#172554,color:#fff,stroke:#2563eb,stroke-width:2px
    classDef customer fill:#dbeafe,color:#1e3a8a,stroke:#3b82f6
    classDef revenue fill:#dcfce7,color:#14532d,stroke:#22c55e
    classDef business fill:#ffedd5,color:#7c2d12,stroke:#f97316
    classDef result fill:#f3e8ff,color:#581c87,stroke:#a855f7,stroke-width:2px

    class A main
    class B,B1,B2,B3,B4 customer
    class C,C1,C2,C3,C4 revenue
    class D,D1,D2,D3,D4 business
    class E,F result

``` 

# Customer Experience

```mermaid

flowchart TD
    A["🏨 Hotel & Restaurant System"]

    A --> B["👤 Customer Experience"]
    A --> C["💰 Revenue Growth"]
    A --> D["📈 Business Growth"]

    B --> B1["Browse Menu"]
    B1 --> B2["Place Order / Make Booking"]
    B2 --> B3["Offers & Reward Points"]
    B3 --> B4["Feedback & History"]

    C --> C1["Create Offers & Coupons"]
    C1 --> C2["Promote Food & Services"]
    C2 --> C3["Increase Sales"]
    C3 --> C4["Encourage Repeat Purchases"]

    D --> D1["Manage Customer Profiles"]
    D1 --> D2["Classify: New / Regular / VIP"]
    D2 --> D3["Analyze Customer Feedback"]
    D3 --> D4["Improve Business Services"]

    B4 --> E["🔄 Better Customer Relationships"]
    C4 --> E
    D4 --> E

    E --> F["🚀 Business Growth"]

    classDef main fill:#172554,color:#fff,stroke:#2563eb,stroke-width:2px
    classDef customer fill:#dbeafe,color:#1e3a8a,stroke:#3b82f6
    classDef revenue fill:#dcfce7,color:#14532d,stroke:#22c55e
    classDef business fill:#ffedd5,color:#7c2d12,stroke:#f97316
    classDef result fill:#f3e8ff,color:#581c87,stroke:#a855f7,stroke-width:2px

    class A main
    class B,B1,B2,B3,B4 customer
    class C,C1,C2,C3,C4 revenue
    class D,D1,D2,D3,D4 business
    class E,F result

```

# Revenue

```mermaid

flowchart TD
    A["Create Offers"] --> B["Promote Products"]
    B --> C["Attract Customers"]
    C --> D["Increase Orders"]
    D --> E["Generate More Revenue"]
    E --> F["Encourage Repeat Purchases"]

    classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A,B,C,D,E,F green

```
# Bussiness Growth

```mermaid

flowchart TD
    A["Collect Customer Data"] --> B["Create Customer Profiles"]
    B --> C["Classify Customers"]
    C --> D["Analyze Feedback"]
    D --> E["Understand Customer Needs"]
    E --> F["Improve Services"]
    F --> G["Grow Business"]

    classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
    class A,B,C,D,E,F,G orange

```

# Overall risk-handling workflow

```mermaid

flowchart TD
    A["User Performs an Action"] --> B["Validate Input"]
    B --> C{"Input Valid?"}

    C -->|No| D["Show Error Message"]
    D --> E["Allow User to Correct"]

    E --> B

    C -->|Yes| F["Check Business Rules"]
    F --> G{"Any Risk or Conflict?"}

    G -->|Yes| H["Handle Exception"]
    H --> I["Show Alternative or Retry"]

    G -->|No| J["Process Request"]
    J --> K["Confirm Success"]
    K --> L["Update Records"]

    classDef start fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef validation fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef error fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef success fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A start
    class B,C,F,G validation
    class D,E,H,I error
    class J,K,L success

```
