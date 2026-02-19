/* -------------------------
   THEME
-------------------------- */
const themeBtn = document.getElementById("themeBtn");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

function loadTheme(){
  const saved = localStorage.getItem("admin_theme") || "dark";
  document.body.classList.toggle("light", saved === "light");
  updateThemeBtn();
}

function updateThemeBtn(){
  const isLight = document.body.classList.contains("light");
  themeIcon.textContent = isLight ? "☀️" : "🌙";
  themeText.textContent = isLight ? "Light" : "Dark";
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  localStorage.setItem("admin_theme", isLight ? "light" : "dark");
  updateThemeBtn();

  // rebuild charts to update axis text colors
  setTimeout(() => {
    revenueChart?.destroy();
    trafficChart?.destroy();
    usersChart?.destroy();
    categoryChart?.destroy();
    buildCharts();
  }, 50);
});

/* -------------------------
   SIDEBAR (MOBILE)
-------------------------- */
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const openSidebar = document.getElementById("openSidebar");
const closeSidebar = document.getElementById("closeSidebar");

function openSide(){
  sidebar.classList.add("open");
  overlay.classList.remove("hidden");
}

function closeSide(){
  sidebar.classList.remove("open");
  overlay.classList.add("hidden");
}

openSidebar?.addEventListener("click", openSide);
closeSidebar?.addEventListener("click", closeSide);
overlay.addEventListener("click", closeSide);

/* -------------------------
   NAVIGATION
-------------------------- */
const navItems = document.querySelectorAll(".navItem");
const pages = document.querySelectorAll(".page");

const pageTitle = document.getElementById("pageTitle");
const pageSub = document.getElementById("pageSub");

const pageMeta = {
  overview: {
    title: "Overview",
    sub: "Track performance, sales and users in real-time."
  },
  analytics: {
    title: "Analytics",
    sub: "Charts, conversion and insights for decision making."
  },
  users: {
    title: "Users",
    sub: "Manage user accounts, plans and status."
  },
  orders: {
    title: "Orders",
    sub: "Track payments, order status and export data."
  },
  products: {
    title: "Products",
    sub: "Inventory overview, pricing and performance."
  },
  settings: {
    title: "Settings",
    sub: "Customize preferences and system actions."
  }
};

function switchPage(page){
  pages.forEach(p => p.classList.remove("activePage"));
  document.getElementById(`page-${page}`).classList.add("activePage");

  navItems.forEach(i => i.classList.remove("active"));
  document.querySelector(`.navItem[data-page="${page}"]`).classList.add("active");

  pageTitle.textContent = pageMeta[page].title;
  pageSub.textContent = pageMeta[page].sub;

  localStorage.setItem("admin_last_page", page);

  if(window.innerWidth <= 820) closeSide();
}

navItems.forEach(item => {
  item.addEventListener("click", () => switchPage(item.dataset.page));
});

/* -------------------------
   DEMO DATA
-------------------------- */
function rand(min, max){
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatINR(n){
  return "₹ " + n.toLocaleString("en-IN");
}

const demoOrders = [
  { id: "#A1024", name: "Ravi Kumar", status: "Paid", amount: 2499, date: "2026-02-14" },
  { id: "#A1023", name: "Sneha Reddy", status: "Pending", amount: 1799, date: "2026-02-14" },
  { id: "#A1022", name: "Arjun Mehta", status: "Paid", amount: 3999, date: "2026-02-13" },
  { id: "#A1021", name: "Pooja Sharma", status: "Failed", amount: 1299, date: "2026-02-13" },
  { id: "#A1020", name: "Kiran Das", status: "Paid", amount: 2199, date: "2026-02-12" },
  { id: "#A1019", name: "Nikhil Jain", status: "Paid", amount: 6499, date: "2026-02-12" },
  { id: "#A1018", name: "Ananya Singh", status: "Pending", amount: 999, date: "2026-02-11" },
];

let users = [
  { name: "Rahul Sharma", email: "rahul@gmail.com", status: "active", plan: "Pro" },
  { name: "Sana Khan", email: "sana@gmail.com", status: "active", plan: "Business" },
  { name: "Karthik Reddy", email: "karthik@gmail.com", status: "blocked", plan: "Free" },
  { name: "Priya Verma", email: "priya@gmail.com", status: "active", plan: "Pro" },
  { name: "Aman Gupta", email: "aman@gmail.com", status: "blocked", plan: "Free" },
];

let products = [
  { name: "Wireless Headphones", tag: "Audio", price: 2499, stock: 42 },
  { name: "Gaming Mouse", tag: "Accessories", price: 1299, stock: 31 },
  { name: "Mechanical Keyboard", tag: "Accessories", price: 3999, stock: 18 },
  { name: "Smart Watch", tag: "Wearable", price: 1799, stock: 56 },
  { name: "Laptop Stand", tag: "Office", price: 999, stock: 74 },
  { name: "Power Bank 20,000mAh", tag: "Mobile", price: 2199, stock: 22 },
];

/* -------------------------
   RENDER ORDERS
-------------------------- */
const ordersBody = document.getElementById("ordersBody");
const ordersBody2 = document.getElementById("ordersBody2");

function statusClass(s){
  if(s === "Paid") return "sPaid";
  if(s === "Pending") return "sPending";
  return "sFailed";
}

function renderOrders(){
  const rows = demoOrders.map(o => `
    <tr>
      <td><strong>${o.id}</strong></td>
      <td>${o.name}</td>
      <td><span class="rowStatus ${statusClass(o.status)}">${o.status}</span></td>
      <td><strong>${formatINR(o.amount)}</strong></td>
      <td class="muted">${o.date}</td>
    </tr>
  `).join("");

  ordersBody.innerHTML = rows;
  ordersBody2.innerHTML = rows;
}

/* -------------------------
   PRODUCTS
-------------------------- */
const productsList = document.getElementById("productsList");
const productsGrid = document.getElementById("productsGrid");

function renderTopProducts(){
  const sorted = [...products].sort((a,b) => b.price - a.price).slice(0, 5);

  productsList.innerHTML = sorted.map(p => `
    <div class="productItem">
      <div>
        <h4>${p.name}</h4>
        <p>${p.tag} • Stock: ${p.stock}</p>
      </div>
      <div class="productRight">
        <span>${formatINR(p.price)}</span>
        <small>Top seller</small>
      </div>
    </div>
  `).join("");
}

function renderProductsGrid(){
  productsGrid.innerHTML = products.map(p => `
    <div class="pCard">
      <div class="pTop">
        <span class="pTag">${p.tag}</span>
        <span class="pill good">In Stock</span>
      </div>
      <h4>${p.name}</h4>
      <p>Premium product. Demo inventory description.</p>
      <div class="pBottom">
        <span class="price">${formatINR(p.price)}</span>
        <span class="stock">${p.stock} pcs</span>
      </div>
    </div>
  `).join("");
}

function shuffleArray(arr){
  for(let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function shuffleProducts(){
  shuffleArray(products);
  renderTopProducts();
  renderProductsGrid();
}

document.getElementById("shuffleProducts").addEventListener("click", shuffleProducts);
document.getElementById("shuffleProducts2").addEventListener("click", shuffleProducts);

/* -------------------------
   USERS
-------------------------- */
const usersBody = document.getElementById("usersBody");
const userFilter = document.getElementById("userFilter");

function renderUsers(){
  const f = userFilter.value;

  let filtered = [...users];
  if(f !== "all"){
    filtered = filtered.filter(u => u.status === f);
  }

  usersBody.innerHTML = filtered.map((u, idx) => `
    <tr>
      <td><strong>${u.name}</strong></td>
      <td class="muted">${u.email}</td>
      <td>
        <span class="rowStatus ${u.status === "active" ? "sPaid" : "sFailed"}">
          ${u.status === "active" ? "Active" : "Blocked"}
        </span>
      </td>
      <td><strong>${u.plan}</strong></td>
      <td>
        <button class="iconBtn" data-action="toggle" data-idx="${idx}">
          ${u.status === "active" ? "Block" : "Unblock"}
        </button>
      </td>
    </tr>
  `).join("");
}

userFilter.addEventListener("change", renderUsers);

usersBody.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if(!btn) return;

  const idx = Number(btn.dataset.idx);
  users[idx].status = users[idx].status === "active" ? "blocked" : "active";
  renderUsers();
});

/* -------------------------
   GLOBAL SEARCH
-------------------------- */
const globalSearch = document.getElementById("globalSearch");

globalSearch.addEventListener("input", () => {
  const q = globalSearch.value.trim().toLowerCase();

  const userRows = usersBody.querySelectorAll("tr");
  userRows.forEach(row => {
    row.style.display = row.innerText.toLowerCase().includes(q) ? "" : "none";
  });

  [ordersBody, ordersBody2].forEach(tbody => {
    const rows = tbody.querySelectorAll("tr");
    rows.forEach(row => {
      row.style.display = row.innerText.toLowerCase().includes(q) ? "" : "none";
    });
  });
});

/* -------------------------
   EXPORT CSV
-------------------------- */
function downloadCSV(filename, rows){
  const csv = rows.map(r => r.map(v => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
}

function exportOrdersCSV(){
  const rows = [
    ["Order", "Customer", "Status", "Amount", "Date"],
    ...demoOrders.map(o => [o.id, o.name, o.status, o.amount, o.date])
  ];
  downloadCSV("orders.csv", rows);
}

document.getElementById("exportOrders").addEventListener("click", exportOrdersCSV);
document.getElementById("exportOrders2").addEventListener("click", exportOrdersCSV);

/* -------------------------
   MODAL (ADD USER)
-------------------------- */
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const addUserBtn = document.getElementById("addUserBtn");

const mName = document.getElementById("mName");
const mEmail = document.getElementById("mEmail");
const mStatus = document.getElementById("mStatus");
const mPlan = document.getElementById("mPlan");
const saveModal = document.getElementById("saveModal");
const modalMsg = document.getElementById("modalMsg");

function openModal(){
  modal.classList.remove("hidden");
  modalMsg.textContent = "";
  mName.value = "";
  mEmail.value = "";
  mStatus.value = "active";
  mPlan.value = "Free";
}

function closeModalFn(){
  modal.classList.add("hidden");
}

addUserBtn.addEventListener("click", () => {
  switchPage("users");
  openModal();
});

closeModal.addEventListener("click", closeModalFn);

modal.addEventListener("click", (e) => {
  if(e.target === modal) closeModalFn();
});

saveModal.addEventListener("click", () => {
  const name = mName.value.trim();
  const email = mEmail.value.trim();

  if(name.length < 2){
    modalMsg.textContent = "Enter a valid name.";
    return;
  }
  if(!email.includes("@")){
    modalMsg.textContent = "Enter a valid email.";
    return;
  }

  users.unshift({
    name,
    email,
    status: mStatus.value,
    plan: mPlan.value
  });

  renderUsers();
  modalMsg.textContent = "User added successfully ✅";
  setTimeout(closeModalFn, 700);
});

/* -------------------------
   SETTINGS (LOCAL STORAGE)
-------------------------- */
const adminName = document.getElementById("adminName");
const adminCompany = document.getElementById("adminCompany");
const defaultPage = document.getElementById("defaultPage");
const saveSettings = document.getElementById("saveSettings");
const saveMsg = document.getElementById("saveMsg");

function loadSettings(){
  const s = JSON.parse(localStorage.getItem("admin_settings") || "{}");
  adminName.value = s.name || "Tarun Kori";
  adminCompany.value = s.company || "Kurnool Tech";
  defaultPage.value = s.defaultPage || "overview";
}

saveSettings.addEventListener("click", () => {
  const s = {
    name: adminName.value.trim(),
    company: adminCompany.value.trim(),
    defaultPage: defaultPage.value
  };

  localStorage.setItem("admin_settings", JSON.stringify(s));
  saveMsg.textContent = "Saved successfully ✅";
  setTimeout(() => saveMsg.textContent = "", 1100);
});

/* -------------------------
   CLEAR / RESET
-------------------------- */
document.getElementById("clearData").addEventListener("click", () => {
  localStorage.removeItem("admin_settings");
  localStorage.removeItem("admin_last_page");
  localStorage.removeItem("admin_theme");
  alert("Local storage cleared.");
  location.reload();
});

document.getElementById("resetDemo").addEventListener("click", () => {
  location.reload();
});

/* -------------------------
   NOTIFICATIONS (DEMO)
-------------------------- */
document.getElementById("notifyBtn").addEventListener("click", () => {
  alert("Demo notifications panel. (Upgrade: drawer UI)");
});

/* -------------------------
   LOGOUT (DEMO)
-------------------------- */
document.getElementById("logoutBtn").addEventListener("click", () => {
  alert("Demo logout. No backend connected.");
});

/* -------------------------
   HEATMAP (MOCK)
-------------------------- */
const heatmap = document.getElementById("heatmap");

function renderHeatmap(){
  heatmap.innerHTML = "";
  for(let i=0;i<60;i++){
    const c = document.createElement("div");
    c.className = "hCell";
    const intensity = rand(5, 85);
    c.style.background = `rgba(183,255,42, ${intensity/100})`;
    c.style.borderColor = "rgba(255,255,255,0.10)";
    heatmap.appendChild(c);
  }
}

/* -------------------------
   CHARTS (Chart.js)
-------------------------- */
let revenueChart, trafficChart, usersChart, categoryChart;

function axisColor(){
  return getComputedStyle(document.body).getPropertyValue("--muted").trim();
}

function chartCommonOptions(){
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true }
    },
    scales: {
      x: { ticks: { color: axisColor() } },
      y: { ticks: { color: axisColor() } }
    }
  };
}

function buildCharts(){
  const ctxRevenue = document.getElementById("revenueChart");
  const ctxTraffic = document.getElementById("trafficChart");
  const ctxUsers = document.getElementById("usersChart");
  const ctxCategory = document.getElementById("categoryChart");

  const labels = Array.from({length: 7}, (_,i) => `Day ${i+1}`);
  const revenueData = labels.map(() => rand(9000, 48000));

  revenueChart = new Chart(ctxRevenue, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Revenue",
        data: revenueData,
        borderWidth: 3,
        tension: 0.35
      }]
    },
    options: chartCommonOptions()
  });

  trafficChart = new Chart(ctxTraffic, {
    type: "doughnut",
    data: {
      labels: ["Direct", "Search", "Social", "Referral"],
      datasets: [{
        data: [38, 29, 18, 15],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } }
    }
  });

  usersChart = new Chart(ctxUsers, {
    type: "bar",
    data: {
      labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
      datasets: [{
        label: "New Users",
        data: [120, 160, 110, 210, 190, 240, 170],
        borderWidth: 0,
        borderRadius: 12
      }]
    },
    options: chartCommonOptions()
  });

  categoryChart = new Chart(ctxCategory, {
    type: "bar",
    data: {
      labels: ["Audio","Accessories","Wearable","Office","Mobile"],
      datasets: [{
        label: "Revenue",
        data: [68000, 92000, 52000, 41000, 76000],
        borderWidth: 0,
        borderRadius: 12
      }]
    },
    options: chartCommonOptions()
  });
}

/* range chips */
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("activeChip"));
    chip.classList.add("activeChip");

    const range = Number(chip.dataset.range);

    const labels = Array.from({length: range}, (_,i) => `D${i+1}`);
    const data = labels.map(() => rand(8000, 52000));

    revenueChart.data.labels = labels;
    revenueChart.data.datasets[0].data = data;
    revenueChart.update();
  });
});

/* -------------------------
   INIT
-------------------------- */
loadTheme();
loadSettings();
renderOrders();
renderTopProducts();
renderProductsGrid();
renderUsers();
renderHeatmap();

buildCharts();

const savedLast = localStorage.getItem("admin_last_page");
const savedSettings = JSON.parse(localStorage.getItem("admin_settings") || "{}");
const startPage = savedLast || savedSettings.defaultPage || "overview";
switchPage(startPage);
