const ADMIN_ORDERS=[
{id:"ORD0001",customer:"John Doe",product:"Wireless Bluetooth Headphones",date:"01-01-2025",total:49.99,payment:"Paid",status:"Delivered"},
{id:"ORD0002",customer:"Jane Smith",product:"Men's T-Shirt",date:"01-01-2025",total:14.99,payment:"Unpaid",status:"Pending"},
{id:"ORD0003",customer:"Emily Davis",product:"Men's Leather Wallet",date:"01-01-2025",total:49.99,payment:"Paid",status:"Delivered"},
{id:"ORD0004",customer:"Michael Brown",product:"Memory Foam Pillow",date:"01-01-2025",total:39.99,payment:"Paid",status:"Shipped"},
{id:"ORD0005",customer:"Alex Wilson",product:"Adjustable Dumbbells",date:"01-01-2025",total:14.99,payment:"Unpaid",status:"Pending"},
{id:"ORD0006",customer:"Olivia Martin",product:"Coffee Maker",date:"01-01-2025",total:79.99,payment:"Unpaid",status:"Cancelled"},
{id:"ORD0007",customer:"Noah Taylor",product:"Casual Baseball Cap",date:"01-01-2025",total:49.99,payment:"Paid",status:"Delivered"},
{id:"ORD0008",customer:"Sophia Anderson",product:"Full HD Webcam",date:"01-01-2025",total:39.99,payment:"Paid",status:"Delivered"},
{id:"ORD0009",customer:"Liam Thomas",product:"Smart LED Color Bulb",date:"01-01-2025",total:79.99,payment:"Unpaid",status:"Delivered"},
{id:"ORD0010",customer:"Mia Jackson",product:"Men's T-Shirt",date:"01-01-2025",total:14.99,payment:"Unpaid",status:"Delivered"}];
const ADMIN_CUSTOMERS=[
{id:"CUST001",name:"John Doe",phone:"+1 234 567 890",orders:25,spend:3450,status:"Active"},
{id:"CUST002",name:"John Doe",phone:"+1 234 567 890",orders:25,spend:3450,status:"Active"},
{id:"CUST003",name:"John Doe",phone:"+1 234 567 890",orders:25,spend:3450,status:"Active"},
{id:"CUST004",name:"John Doe",phone:"+1 234 567 890",orders:25,spend:3450,status:"Active"},
{id:"CUST005",name:"Jane Smith",phone:"+1 234 567 890",orders:5,spend:250,status:"Inactive"},
{id:"CUST006",name:"Emily Davis",phone:"+1 234 567 890",orders:30,spend:4600,status:"VIP"},
{id:"CUST007",name:"Jane Smith",phone:"+1 234 567 890",orders:5,spend:250,status:"Inactive"},
{id:"CUST008",name:"John Doe",phone:"+1 234 567 890",orders:25,spend:3450,status:"Active"},
{id:"CUST009",name:"Emily Davis",phone:"+1 234 567 890",orders:30,spend:4600,status:"VIP"},
{id:"CUST010",name:"Jane Smith",phone:"+1 234 567 890",orders:5,spend:250,status:"Inactive"}];
const money=n=>"$"+Number(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
function statusClass(s){return String(s).toLowerCase()}
const NAV_GROUPS=[
{label:"Main menu",items:[["admin.html","⌂","Dashboard"],["admin-orders.html","🛒","Order Management"],["admin-customers.html","♙","Customers"],["admin-coupons.html","▣","Coupon Code"],["admin-categories.html","◈","Categories"],["admin-transactions.html","▤","Transaction"],["admin-brands.html","☆","Brand"]]},
{label:"Product",items:[["admin-add-product.html","⊕","Add Products"],["admin-media.html","▧","Product Media"],["admin-products.html","▤","Product List"],["admin-reviews.html","☆","Product Reviews"]]},
{label:"Admin",items:[["admin-role.html","♙","Admin role"],["admin-control.html","⚙","Control Authority"]]}
];
function renderAdminShell(){
 const page=location.pathname.split("/").pop()||"admin.html";
 const active=NAV_GROUPS.flatMap(g=>g.items).find(n=>n[0]===page)?.[0]||"admin.html";
 const title=NAV_GROUPS.flatMap(g=>g.items).find(n=>n[0]===active)?.[2]||"Dashboard";
 const side=document.getElementById("sidebar");
 if(side)side.innerHTML='<div class="brand-row"><a class="brandmark" href="admin.html">AERA<span>STORE</span></a><button class="collapse-btn" aria-label="Collapse menu">Ⅱ</button></div>'+NAV_GROUPS.map(g=>'<div class="nav-section"><div class="nav-label">'+g.label+'</div>'+g.items.map(n=>'<a class="nav-link '+(n[0]===active?'active':'')+'" href="'+n[0]+'"><span class="nav-icon">'+n[1]+'</span><span>'+n[2]+'</span></a>').join("")+'</div>').join("")+'<div class="sidebar-bottom"><div class="profile-mini"><span class="avatar">A</span><div><b>AeraStore</b><small>Administrator</small></div><span class="logout">↪</span></div><a class="store-link" href="index.html"><span>▣ &nbsp; Your Shop</span><span>↗</span></a></div>';
 const top=document.getElementById("topbar");
 if(top)top.innerHTML='<button class="mobile-menu" id="mobile-menu" aria-label="Toggle navigation">☰</button><div class="topbar-title">'+title+'</div><div class="topbar-actions"><label class="global-search"><input placeholder="Search data, users, or reports" aria-label="Search"><span>⌕</span></label><button class="top-icon" aria-label="Notifications">♧<i></i></button><button class="theme-toggle" aria-label="Toggle theme">☼</button><span class="top-avatar">A</span></div>';
 document.getElementById("mobile-menu")?.addEventListener("click",()=>side?.classList.toggle("open"));
 document.querySelector(".theme-toggle")?.addEventListener("click",()=>document.body.classList.toggle("dark-mode"));
}
function statCard(label,value,trend,foot="Last 7 days",negative=false){return '<article class="stat-card"><div class="stat-top"><span>'+label+'</span><button class="more-dots" aria-label="More options">⋮</button></div><div class="stat-value">'+value+' <span class="trend '+(negative?'negative':'positive')+'">'+trend+'</span></div><div class="stat-foot">'+foot+'</div></article>'}
function renderRecentOrders(){const el=document.getElementById("recent-orders");if(el)el.innerHTML=ADMIN_ORDERS.slice(0,5).map(o=>'<tr><td><b>#'+o.id+'</b></td><td>'+o.customer+'</td><td>'+o.date+'</td><td>'+money(o.total)+'</td><td><span class="status '+statusClass(o.payment)+'">'+o.payment+'</span></td><td><span class="status '+statusClass(o.status)+'">'+o.status+'</span></td></tr>').join("");}
function downloadCSV(name,rows){const csv=rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download=name;a.click();URL.revokeObjectURL(a.href)}
function initDashboard(){const el=document.getElementById("overview-stats");if(el)el.innerHTML=statCard("Total orders","1,240","↑ 14.4%")+statCard("New orders","240","↑ 20%")+statCard("Completed orders","960","85%")+statCard("Canceled orders","87","↓ 5%","Last 7 days",true);renderRecentOrders();document.getElementById("export-overview")?.addEventListener("click",()=>downloadCSV("aerastore-overview.csv",[["Metric","Value"],["Total orders","1240"],["New orders","240"],["Completed orders","960"],["Canceled orders","87"]]));}
document.addEventListener("DOMContentLoaded",()=>{renderAdminShell();initDashboard();});