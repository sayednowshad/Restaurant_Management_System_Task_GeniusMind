import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, HeartHandshake, TrendingUp, ChartNoAxesCombined,
  Search, Bell, ChevronDown, ArrowUpRight, ArrowDownRight, BedDouble,
  Utensils, CalendarDays, TicketPercent, Gift, Users, Star, Clock3,
  Plus, MoreHorizontal, MapPin, ShoppingBag, CircleCheck, Menu,
  X, CreditCard, Sparkles, ChevronRight, Filter, Download, UserRound,
  MessageSquare, CarFront, Settings, LogOut, Flame, Crown, Coffee
} from "lucide-react";

const food = [
  { name: "Hyderabadi Chicken Biryani", category: "Biryani", price: 280, rating: "4.8", image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700&q=85" },
  { name: "Paneer Butter Masala", category: "Main course", price: 220, rating: "4.7", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700&q=85" },
  { name: "Classic Curd Rice", category: "South Indian", price: 110, rating: "4.6", image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=700&q=85" },
  { name: "Tandoori Fish", category: "Chef's special", price: 320, rating: "4.9", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=700&q=85" }
];
const initialOrders = [
  { id: "#ORD-2084", customer: "Ananya Rao", item: "Chicken Biryani × 2", amount: "₹560", status: "Preparing", time: "2 min ago" },
  { id: "#ORD-2083", customer: "Rahul Kumar", item: "Paneer Butter Masala", amount: "₹220", status: "Ready", time: "8 min ago" },
  { id: "#ORD-2082", customer: "Meera Shah", item: "Curd Rice × 2", amount: "₹220", status: "Delivered", time: "15 min ago" },
];
const nav = [
  { section: "OVERVIEW", items: [{ id: "customer", label: "Customer experience", icon: HeartHandshake }, { id: "revenue", label: "Revenue growth", icon: TrendingUp }, { id: "business", label: "Business growth", icon: ChartNoAxesCombined }] },
  { section: "OPERATIONS", items: [{ id: "orders", label: "Orders & bookings", icon: CalendarDays }, { id: "menu", label: "Menu management", icon: Utensils }, { id: "customers", label: "Customers", icon: Users }, { id: "offers", label: "Offers & rewards", icon: Gift }] }
];

function App() {
  const [active, setActive] = useState("customer");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState(initialOrders);
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState("");
  const [category, setCategory] = useState("All");
  const [coupon, setCoupon] = useState("WELCOME10");
  const [couponApplied, setCouponApplied] = useState(false);
  const [tab, setTab] = useState("All");

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  };
  const addToCart = (item) => {
    setCart((old) => [...old, item]);
    notify(`${item.name} added to cart`);
  };
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const discount = couponApplied ? Math.min(Math.round(total * 0.1), 150) : 0;
  const currentTitle = [...nav.flatMap(x => x.items)].find(x => x.id === active)?.label || "Dashboard";

  return (
    <div className="app-shell">
      {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">H<span>.</span></div>
          <div><strong>haven<span>.</span></strong><small>HOTEL & RESTAURANT</small></div>
          <button className="icon-btn close-mobile" onClick={() => setMobileOpen(false)}><X size={18}/></button>
        </div>
        <div className="hotel-switch">
          <div className="hotel-avatar">TH</div>
          <div><strong>The Haven Hotel</strong><small><span className="live-dot"/> Live workspace</small></div>
          <ChevronDown size={15} className="muted"/>
        </div>
        <nav>
          {nav.map(group => <div className="nav-group" key={group.section}>
            <p className="nav-label">{group.section}</p>
            {group.items.map(item => <button key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`} onClick={() => {setActive(item.id);setMobileOpen(false);}}>
              <item.icon size={18}/><span>{item.label}</span>{item.id === "orders" && <b className="nav-count">4</b>}
            </button>)}
          </div>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><Sparkles size={17}/></div><strong>Need a hand?</strong><p>Explore the product guide and quick tips.</p><button onClick={() => notify("Product guide is part of the prototype.")}>Open guide <ArrowUpRight size={14}/></button></div>
          <button className="nav-item"><Settings size={18}/><span>Settings</span></button>
          <div className="user-mini"><div className="user-avatar">SN</div><div><strong>Sayed Nowshad</strong><small>Hotel administrator</small></div><MoreHorizontal size={18}/></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="top-left"><button className="icon-btn menu-toggle" onClick={() => setMobileOpen(true)}><Menu size={20}/></button><div className="breadcrumb">Workspace <span>/</span> <strong>{currentTitle}</strong></div></div>
          <div className="top-actions">
            <div className="searchbox"><Search size={16}/><input placeholder="Search anything..." value={search} onChange={e => setSearch(e.target.value)}/><kbd>⌘ K</kbd></div>
            <button className="icon-btn notification" onClick={() => notify("You're all caught up.")}><Bell size={18}/><i/></button>
            <div className="top-user"><div className="user-avatar">SN</div><ChevronDown size={14}/></div>
          </div>
        </header>

        <div className="page-wrap">
          <div className="page-heading">
            <div><div className="eyebrow"><span className="live-dot"/> YOUR BUSINESS AT A GLANCE</div><h1>{pageHeading(active)}</h1><p>{pageSubheading(active)}</p></div>
            <div className="heading-actions"><button className="btn btn-light" onClick={() => notify("Report prepared in this UI prototype.")}><Download size={16}/> Export</button><button className="btn btn-dark" onClick={() => notify(active === "menu" ? "New menu item form would open." : "Create action would open.")}><Plus size={16}/> {active === "menu" ? "Add item" : "Create new"}</button></div>
          </div>

          {active === "customer" && <CustomerView addToCart={addToCart} cart={cart} total={total} discount={discount} coupon={coupon} setCoupon={setCoupon} couponApplied={couponApplied} setCouponApplied={setCouponApplied} notify={notify}/>}
          {active === "revenue" && <RevenueView notify={notify}/>}
          {active === "business" && <BusinessView notify={notify}/>}
          {active === "orders" && <OrdersView orders={orders} setOrders={setOrders} tab={tab} setTab={setTab} notify={notify}/>}
          {active === "menu" && <MenuView addToCart={addToCart} category={category} setCategory={setCategory}/>}
          {active === "customers" && <CustomersView search={search}/>}
          {active === "offers" && <OffersView notify={notify}/>}
          <footer className="footer"><span>© 2026 Haven Platform</span><span>Prototype preview <i/> Sample data only</span></footer>
        </div>
      </main>
      {toast && <div className="toast"><CircleCheck size={17}/>{toast}</div>}
    </div>
  );
}

function pageHeading(id) {
  return ({customer:"Customer experience",revenue:"Revenue growth",business:"Business growth",orders:"Orders & bookings",menu:"Menu management",customers:"Customer management",offers:"Offers & rewards"})[id];
}
function pageSubheading(id) {
  return ({
    customer:"A seamless journey from discovery to checkout — built around your guests.",
    revenue:"Understand performance, improve order value and turn demand into revenue.",
    business:"Build lasting relationships and turn first-time guests into loyal customers.",
    orders:"Manage incoming restaurant orders and hotel reservations in one place.",
    menu:"Keep your restaurant menu, pricing and availability up to date.",
    customers:"Understand your guests and deliver more relevant experiences.",
    offers:"Create meaningful incentives that bring customers back."
  })[id];
}
function Metric({label,value,change,icon:Icon,negative=false}) {
  return <div className="metric-card"><div className="metric-top"><span>{label}</span><div className="metric-icon"><Icon size={17}/></div></div><div className="metric-value">{value}</div><div className={`metric-change ${negative?"down":""}`}>{negative?<ArrowDownRight size={14}/>:<ArrowUpRight size={14}/>}<strong>{change}</strong><span>vs last month</span></div></div>;
}
function SectionTitle({title,desc,action}) { return <div className="section-title"><div><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>{action}</div>; }

function CustomerView({addToCart,cart,total,discount,coupon,setCoupon,couponApplied,setCouponApplied,notify}) {
  const [activeCategory,setActiveCategory] = useState("All");
  const [showCart,setShowCart] = useState(false);
  const filtered = food.filter(f => activeCategory === "All" || f.category === activeCategory);
  return <div className="content-grid">
    <div className="primary-column">
      <div className="welcome-banner"><div className="welcome-copy"><span className="banner-tag"><Sparkles size={13}/> THE HAVEN EXPERIENCE</span><h2>Good food. Great stays.<br/><em>One seamless experience.</em></h2><p>Discover something delicious or plan your next stay.</p><button className="btn btn-white" onClick={() => document.getElementById("food-discovery")?.scrollIntoView({behavior:"smooth"})}>Explore menu <ArrowUpRight size={15}/></button></div><div className="banner-art"><div className="banner-orbit orbit-one"/><div className="banner-orbit orbit-two"/><div className="banner-plate"><img src="https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600&q=85" alt="Biryani"/></div><div className="floating-rating"><Star size={13} fill="currentColor"/> 4.9 guest rating</div></div></div>
      <div className="quick-actions">
        <button onClick={() => notify("Room discovery screen selected.")}><span className="quick-icon lilac"><BedDouble/></span><span><strong>Book a room</strong><small>Find your stay</small></span><ChevronRight/></button>
        <button onClick={() => notify("Table reservation screen selected.")}><span className="quick-icon peach"><CalendarDays/></span><span><strong>Reserve a table</strong><small>Skip the wait</small></span><ChevronRight/></button>
        <button onClick={() => setShowCart(true)}><span className="quick-icon mint"><ShoppingBag/></span><span><strong>Order food</strong><small>{cart.length} items in cart</small></span><ChevronRight/></button>
      </div>
      <div id="food-discovery" className="section-block">
        <SectionTitle title="Popular right now" desc="Guest favourites, made fresh every day." action={<button className="text-link" onClick={() => notify("Showing all menu items.")}>View full menu <ArrowUpRight size={14}/></button>}/>
        <div className="category-pills">{["All","Biryani","Main course","South Indian","Chef's special"].map(c=><button key={c} className={activeCategory===c?"selected":""} onClick={()=>setActiveCategory(c)}>{c}</button>)}</div>
        <div className="food-grid">{filtered.map(item=><FoodCard key={item.name} item={item} addToCart={addToCart}/>)}</div>
      </div>
      <div className="section-block offer-strip"><div className="offer-symbol"><TicketPercent size={24}/></div><div><span className="offer-kicker">A LITTLE SOMETHING EXTRA</span><h3>10% off your first order</h3><p>Use code <strong>WELCOME10</strong> at checkout. Up to ₹150 off.</p></div><button className="btn btn-dark" onClick={()=>{setCoupon("WELCOME10");setCouponApplied(true);setShowCart(true);}}>Use offer <ArrowUpRight size={15}/></button></div>
    </div>
    <aside className="right-column">
      <div className="side-card loyalty-card"><div className="loyalty-head"><span>HAVEN REWARDS</span><Crown size={18}/></div><p className="loyalty-label">Your available points</p><div className="points">1,240 <small>pts</small></div><div className="points-progress"><span/></div><div className="points-foot"><span>760 pts to Gold tier</span><strong>62%</strong></div><button className="loyalty-link" onClick={()=>notify("Rewards wallet opened.")}>Explore rewards <ArrowUpRight size={14}/></button></div>
      <div className="side-card"><SectionTitle title="Your next stay" desc="A little getaway awaits."/><div className="stay-image"><img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=700&q=85" alt="Hotel room"/><span>DELUXE ROOM</span></div><h3>Deluxe Garden View</h3><div className="stay-meta"><span><CalendarDays size={14}/> 18–20 Jan, 2027</span><span><Users size={14}/> 2 guests</span></div><button className="btn btn-outline full" onClick={()=>notify("Booking details opened.")}>View booking <ArrowUpRight size={15}/></button></div>
      <div className="side-card mini-review"><div className="review-top"><div className="review-avatar">AR</div><div><strong>Guest love</strong><small>Recent review</small></div><div className="review-stars">★★★★★</div></div><p>“Wonderful food and a really smooth experience. Will definitely visit again!”</p><span>— Ananya R. · Verified guest</span></div>
    </aside>
    {showCart && <div className="modal-backdrop" onClick={()=>setShowCart(false)}><div className="cart-modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><span className="eyebrow">YOUR ORDER</span><h2>Shopping cart</h2></div><button className="icon-btn" onClick={()=>setShowCart(false)}><X/></button></div>{cart.length===0?<div className="empty-state"><ShoppingBag size={30}/><p>Your cart is waiting for something delicious.</p></div>:<>{cart.map((item,i)=><div className="cart-line" key={i}><span>{item.name}</span><strong>₹{item.price}</strong></div>)}<div className="coupon-row"><input value={coupon} onChange={e=>setCoupon(e.target.value)} placeholder="Coupon code"/><button onClick={()=>setCouponApplied(coupon.trim().toUpperCase()==="WELCOME10")}>Apply</button></div>{couponApplied&&<p className="success-note">WELCOME10 applied successfully.</p>}<div className="cart-total"><span>Subtotal</span><strong>₹{total}</strong></div><div className="cart-total"><span>Discount</span><strong className="green">−₹{discount}</strong></div><div className="cart-total grand"><span>Total</span><strong>₹{total-discount}</strong></div><button className="btn btn-dark full" onClick={()=>{setShowCart(false);notify("Demo checkout completed — no payment was processed.");}}>Continue to checkout <ArrowUpRight size={15}/></button></>}</div></div>}
  </div>;
}
function FoodCard({item,addToCart}) {
  return <div className="food-card"><div className="food-image"><img src={item.image} alt={item.name}/><span className="food-rating"><Star size={12} fill="currentColor"/> {item.rating}</span></div><div className="food-info"><span className="food-category">{item.category}</span><h3>{item.name}</h3><div className="food-bottom"><strong>₹{item.price}</strong><button aria-label={`Add ${item.name}`} onClick={()=>addToCart(item)}><Plus size={17}/></button></div></div></div>;
}

function RevenueView({notify}) {
  return <><div className="metrics-grid"><Metric label="Total revenue" value="₹8,52,400" change="+12.8%" icon={TrendingUp}/><Metric label="Orders this month" value="1,284" change="+8.2%" icon={ShoppingBag}/><Metric label="Average order value" value="₹664" change="+5.4%" icon={CreditCard}/><Metric label="Coupon conversion" value="18.6%" change="+2.1%" icon={TicketPercent}/></div>
    <div className="two-col-panels"><div className="panel"><SectionTitle title="Revenue overview" desc="Monthly performance · Sample data" action={<button className="select-small">Last 6 months <ChevronDown size={13}/></button>}/><RevenueChart/><div className="chart-legend"><span><i className="legend-dot purple"/> Revenue</span><span><i className="legend-dot pale"/> Previous period</span></div></div><div className="panel"><SectionTitle title="Revenue by channel" desc="Where sales are coming from"/><div className="donut-wrap"><div className="donut"><div><strong>₹8.5L</strong><small>Total sales</small></div></div><div className="donut-legend"><span><i className="legend-dot purple"/> Dine-in <b>42%</b></span><span><i className="legend-dot orange"/> Room service <b>31%</b></span><span><i className="legend-dot blue"/> Takeaway <b>27%</b></span></div></div></div></div>
    <div className="panel"><SectionTitle title="Revenue opportunities" desc="Simple actions to improve order value."/><div className="opportunity-grid"><Opportunity icon={Flame} title="Create a meal combo" desc="Pair best-selling items to increase average order value." action="Create combo" onClick={()=>notify("Combo creation preview opened.")}/><Opportunity icon={TicketPercent} title="Launch a weekday offer" desc="Encourage visits during quieter dining hours." action="Create offer" onClick={()=>notify("Offer creation preview opened.")}/><Opportunity icon={Sparkles} title="Promote add-ons" desc="Suggest drinks and desserts at checkout." action="Manage add-ons" onClick={()=>notify("Add-on management preview opened.")}/></div></div>
    <div className="panel"><SectionTitle title="Top-selling items" desc="Products contributing most to sales." action={<button className="text-link" onClick={()=>notify("Full product report opened.")}>View report <ArrowUpRight size={14}/></button>}/><div className="table-wrap"><table><thead><tr><th>ITEM</th><th>ORDERS</th><th>REVENUE</th><th>PERFORMANCE</th></tr></thead><tbody>{[{n:"Chicken Biryani",o:"386",r:"₹1,08,080",p:88},{n:"Paneer Butter Masala",o:"248",r:"₹54,560",p:66},{n:"Tandoori Fish",o:"192",r:"₹61,440",p:58}].map(x=><tr key={x.n}><td><strong>{x.n}</strong></td><td>{x.o}</td><td><strong>{x.r}</strong></td><td><div className="bar-track"><i style={{width:`${x.p}%`}}/></div></td></tr>)}</tbody></table></div></div>
  </>;
}
function RevenueChart() {
  const vals=[35,48,42,63,54,73,66,88,71,92,81,100];
  return <div className="chart-area"><div className="chart-y"><span>₹10L</span><span>₹7.5L</span><span>₹5L</span><span>₹2.5L</span><span>₹0</span></div><div className="chart-main"><div className="chart-gridlines"><i/><i/><i/><i/><i/></div><div className="chart-bars">{vals.map((v,i)=><div className="bar-pair" key={i}><i className="bar-prev" style={{height:`${v*.72}%`}}/><i className="bar-current" style={{height:`${v}%`}}/></div>)}</div><div className="chart-months">{["Jul","Aug","Sep","Oct","Nov","Dec"].map(m=><span key={m}>{m}</span>)}</div></div></div>;
}
function Opportunity({icon:Icon,title,desc,action,onClick}) {return <div className="opportunity"><div className="op-icon"><Icon size={18}/></div><h3>{title}</h3><p>{desc}</p><button className="text-link" onClick={onClick}>{action} <ArrowUpRight size={14}/></button></div>}

function BusinessView({notify}) {
  return <><div className="metrics-grid"><Metric label="Active customers" value="2,486" change="+14.2%" icon={Users}/><Metric label="Returning customers" value="38.6%" change="+4.8%" icon={HeartHandshake}/><Metric label="New customers" value="412" change="+11.5%" icon={UserRound}/><Metric label="Referral conversions" value="126" change="+9.3%" icon={Gift}/></div>
    <div className="two-col-panels"><div className="panel"><SectionTitle title="Customer segments" desc="Understand who visits your business."/><div className="segment-list"><Segment name="Regular customers" count="1,426" percent={57} color="purple" detail="Frequent visitors"/><Segment name="New customers" count="684" percent={27} color="orange" detail="First-time guests"/><Segment name="VIP customers" count="376" percent={16} color="blue" detail="High-value guests"/></div></div><div className="panel"><SectionTitle title="Loyalty programme" desc="Reward customers for coming back."/><div className="loyalty-summary"><div className="loyalty-big-icon"><Gift size={26}/></div><div><strong>Haven Rewards</strong><p>Give guests a reason to return.</p></div></div><div className="loyalty-stats"><div><strong>18,420</strong><span>Points earned</span></div><div><strong>6,840</strong><span>Points redeemed</span></div></div><button className="btn btn-dark full" onClick={()=>notify("Loyalty programme settings opened.")}>Manage rewards <ArrowUpRight size={15}/></button></div></div>
    <div className="panel"><SectionTitle title="Customer retention" desc="Returning customer trend · Sample data"/><div className="retention-row"><div><span className="eyebrow">REPEAT VISIT RATE</span><div className="retention-number">38.6% <span className="metric-change">↑ 4.8%</span></div><p>More guests are choosing to visit again.</p></div><div className="retention-bars">{[42,48,45,55,61,58,72,68,78,74,86,92].map((v,i)=><i key={i} style={{height:`${v}%`}}/> )}</div></div></div>
    <div className="panel"><SectionTitle title="Growth opportunities" desc="Practical ways to build long-term relationships."/><div className="opportunity-grid"><Opportunity icon={Gift} title="Referral programme" desc="Reward guests who bring friends and family." action="Set up referral" onClick={()=>notify("Referral setup preview opened.")}/><Opportunity icon={Crown} title="VIP experience" desc="Create exclusive benefits for your best guests." action="Define VIP benefits" onClick={()=>notify("VIP benefits preview opened.")}/><Opportunity icon={MessageSquare} title="Guest feedback" desc="Review feedback and spot service improvements." action="View feedback" onClick={()=>notify("Feedback preview opened.")}/></div></div>
  </>;
}
function Segment({name,count,percent,color,detail}) {return <div className="segment-row"><div className="segment-head"><div><strong>{name}</strong><small>{detail}</small></div><b>{count}</b></div><div className="segment-track"><i className={color} style={{width:`${percent}%`}}/></div><small className="segment-percent">{percent}% of customers</small></div>}

function OrdersView({orders,setOrders,tab,setTab,notify}) {
  const filtered=orders.filter(o=>tab==="All"||o.status===tab);
  const update=(id)=>setOrders(old=>old.map(o=>o.id===id?{...o,status:o.status==="Preparing"?"Ready":o.status==="Ready"?"Delivered":"Delivered"}:o));
  return <><div className="metrics-grid"><Metric label="Today's orders" value="128" change="+8.4%" icon={ShoppingBag}/><Metric label="Awaiting preparation" value="12" change="3 urgent" icon={Clock3}/><Metric label="Completed" value="104" change="+12.1%" icon={CircleCheck}/><Metric label="Room reservations" value="24" change="+6.2%" icon={BedDouble}/></div><div className="panel"><SectionTitle title="Live order queue" desc="Update order status as the team works."/><div className="filter-tabs">{["All","Preparing","Ready","Delivered"].map(x=><button className={tab===x?"active":""} onClick={()=>setTab(x)} key={x}>{x}</button>)}</div><div className="table-wrap"><table><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>ITEM</th><th>AMOUNT</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{filtered.map(o=><tr key={o.id}><td><strong>{o.id}</strong><small className="cell-sub">{o.time}</small></td><td>{o.customer}</td><td>{o.item}</td><td><strong>{o.amount}</strong></td><td><span className={`status ${o.status.toLowerCase()}`}>{o.status}</span></td><td><button className="small-action" onClick={()=>{update(o.id);notify("Order status updated in prototype.");}}>{o.status==="Preparing"?"Mark ready":o.status==="Ready"?"Mark delivered":"View"}</button></td></tr>)}</tbody></table></div></div></>;
}
function MenuView({addToCart,category,setCategory}) {
  return <div className="panel"><SectionTitle title="Restaurant menu" desc="Manage the items customers can discover and order." action={<button className="btn btn-dark"><Plus size={15}/> Add item</button>}/><div className="category-pills">{["All","Biryani","Main course","South Indian","Chef's special"].map(c=><button className={category===c?"selected":""} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div><div className="food-grid menu-grid">{food.filter(f=>category==="All"||f.category===category).map(item=><FoodCard key={item.name} item={item} addToCart={addToCart}/>)}</div></div>;
}
function CustomersView({search}) {
  const people=[["Ananya Rao","ananya@email.com","VIP","12","₹24,800","AR"],["Rahul Kumar","rahul@email.com","Regular","8","₹16,200","RK"],["Meera Shah","meera@email.com","New","1","₹2,450","MS"],["Arjun Reddy","arjun@email.com","Regular","5","₹11,600","AR"],["Priya Nair","priya@email.com","VIP","16","₹38,400","PN"]];
  const rows=people.filter(p=>p.join(" ").toLowerCase().includes(search.toLowerCase()));
  return <div className="panel"><SectionTitle title="Customer directory" desc="A snapshot of your guest relationships." action={<button className="btn btn-light"><Filter size={15}/> Filter</button>}/><div className="table-wrap"><table><thead><tr><th>CUSTOMER</th><th>SEGMENT</th><th>COMPLETED VISITS</th><th>LIFETIME SPEND</th><th>PROFILE</th></tr></thead><tbody>{rows.map((p,i)=><tr key={p[0]}><td><div className="customer-cell"><div className="table-avatar">{p[5]}</div><div><strong>{p[0]}</strong><small className="cell-sub">{p[1]}</small></div></div></td><td><span className={`segment-badge ${p[2].toLowerCase()}`}>{p[2]}</span></td><td>{p[3]}</td><td><strong>{p[4]}</strong></td><td><button className="small-action">View profile</button></td></tr>)}</tbody></table></div></div>;
}
function OffersView({notify}) {
  const offers=[["WELCOME10","10% off first order","New customers","Active"],["WEEKEND150","₹150 off above ₹999","All customers","Active"],["HAPPYBIRTHDAY","Free dessert","Birthday guests","Scheduled"],["FESTIVE20","20% off dining","Loyalty members","Expired"]];
  return <div className="panel"><SectionTitle title="Offers & coupons" desc="Manage promotions across your hotel and restaurant." action={<button className="btn btn-dark" onClick={()=>notify("New coupon form preview opened.")}><Plus size={15}/> Create coupon</button>}/><div className="offer-cards">{offers.map(o=><div className="coupon-card" key={o[0]}><div className="coupon-top"><TicketPercent size={20}/><span className={`status ${o[3].toLowerCase()}`}>{o[3]}</span></div><h3>{o[0]}</h3><strong>{o[1]}</strong><p>Eligible: {o[2]}</p><div className="coupon-bottom"><span>Coupon code</span><button onClick={()=>notify(`${o[0]} copied in prototype.`)}>Copy code</button></div></div>)}</div></div>;
}

export default App;