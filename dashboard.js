
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const menuItems = document.querySelectorAll(".sidebar-menu li");

const dashboardPage = document.getElementById("dashboardPage");
const otherPage = document.getElementById("otherPage");

const pageTitle = document.getElementById("pageTitle");
const sectionTitle = document.getElementById("sectionTitle");
const sectionDescription = document.getElementById("sectionDescription");
const sectionContent = document.getElementById("sectionContent");

menuBtn.addEventListener("click", function () {
    sidebar.classList.toggle("show");
});

const pageData = {
    dashboard: {
        title: "Dashboard",
        description: "Welcome to your FreshFruit Admin Dashboard.",
        content: ""
    },

    products: {
        title: "Products",
        description: "Manage all your fruit products.",
        content: `
            <button class="view-btn" onclick="alert('Connect product form to add products.')">+ Add Product</button>
            <table>
                <thead>
                    <tr><th>ID</th><th>Product</th><th>Price</th><th>Stock</th><th>Action</th></tr>
                </thead>
                <tbody>
                    <tr><td>1</td><td>Apple</td><td>₹150/kg</td><td>50 kg</td><td><button onclick="alert('Edit Apple')">Edit</button> <button onclick="alert('Delete Apple')">Delete</button></td></tr>
                    <tr><td>2</td><td>Orange</td><td>₹80/kg</td><td>40 kg</td><td><button onclick="alert('Edit Orange')">Edit</button> <button onclick="alert('Delete Orange')">Delete</button></td></tr>
                    <tr><td>3</td><td>Mango</td><td>₹120/kg</td><td>30 kg</td><td><button onclick="alert('Edit Mango')">Edit</button> <button onclick="alert('Delete Mango')">Delete</button></td></tr>
                    <tr><td>4</td><td>Banana</td><td>₹60/dozen</td><td>60 dozen</td><td><button onclick="alert('Edit Banana')">Edit</button> <button onclick="alert('Delete Banana')">Delete</button></td></tr>
                </tbody>
            </table>`
    },

    categories: {
        title: "Categories",
        description: "Manage fruit categories.",
        content: `
            <button class="view-btn" onclick="alert('Connect category form to add categories.')">+ Add Category</button>
            <table>
                <thead><tr><th>ID</th><th>Category Name</th><th>Products</th></tr></thead>
                <tbody>
                    <tr><td>1</td><td>Fresh Fruits</td><td>30</td></tr>
                    <tr><td>2</td><td>Seasonal Fruits</td><td>20</td></tr>
                    <tr><td>3</td><td>Organic Fruits</td><td>15</td></tr>
                </tbody>
            </table>`
    },

    orders: {
        title: "Orders",
        description: "View and manage customer orders.",
        content: `
            <table>
                <thead><tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Amount</th><th>Status</th></tr></thead>
                <tbody>
                    <tr><td>#FF101</td><td>Rahul Kumar</td><td>Apple</td><td>₹500</td><td>Delivered</td></tr>
                    <tr><td>#FF102</td><td>Amit Sharma</td><td>Orange</td><td>₹350</td><td>Pending</td></tr>
                    <tr><td>#FF103</td><td>Priya Singh</td><td>Mango</td><td>₹800</td><td>Cancelled</td></tr>
                </tbody>
            </table>`
    },

    customers: {
        title: "Customers",
        description: "Manage registered customers.",
        content: `
            <table>
                <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Mobile</th></tr></thead>
                <tbody>
                    <tr><td>1</td><td>Rahul Kumar</td><td>rahul@gmail.com</td><td>9876543210</td></tr>
                    <tr><td>2</td><td>Amit Sharma</td><td>amit@gmail.com</td><td>9876543211</td></tr>
                    <tr><td>3</td><td>Priya Singh</td><td>priya@gmail.com</td><td>9876543212</td></tr>
                </tbody>
            </table>`
    },

    payments: {
        title: "Payments",
        description: "Manage payment information.",
        content: `
            <table>
                <thead><tr><th>Payment ID</th><th>Customer</th><th>Amount</th><th>Method</th><th>Status</th></tr></thead>
                <tbody>
                    <tr><td>#P101</td><td>Rahul</td><td>₹500</td><td>UPI</td><td>Paid</td></tr>
                    <tr><td>#P102</td><td>Amit</td><td>₹350</td><td>Cash</td><td>Pending</td></tr>
                    <tr><td>#P103</td><td>Priya</td><td>₹800</td><td>Card</td><td>Paid</td></tr>
                </tbody>
            </table>`
    },

    reports: {
        title: "Reports",
        description: "View your store performance.",
        content: `
            <h3>Business Reports</h3>
            <p>Total Products: 120</p>
            <p>Total Orders: 450</p>
            <p>Total Customers: 280</p>
            <p>Total Revenue: ₹85,500</p>`
    },

    settings: {
        title: "Settings",
        description: "Manage your admin account settings.",
        content: `
            <h3>Admin Settings</h3>
            <p>Admin Name: FreshFruit Admin</p>
            <p>Email: admin@freshfruit.com</p>
            <button class="view-btn" onclick="alert('Settings form can be connected here.')">Edit Settings</button>`
    }
};

function openPage(page) {
    const data = pageData[page];

    if (!data) return;

    pageTitle.textContent = data.title;
    sectionTitle.textContent = data.title;
    sectionDescription.textContent = data.description;
    sectionContent.innerHTML = data.content;

    if (page === "dashboard") {
        dashboardPage.style.display = "block";
        otherPage.style.display = "none";
    } else {
        dashboardPage.style.display = "none";
        otherPage.style.display = "block";
    }

    menuItems.forEach(item => {
        item.classList.toggle("active", item.dataset.page === page);
    });

    sidebar.classList.remove("show");
}

menuItems.forEach(item => {
    item.addEventListener("click", function () {
        openPage(this.dataset.page);
    });
});

document.querySelectorAll(".view-btn[data-page]").forEach(button => {
    button.addEventListener("click", function () {
        openPage(this.dataset.page);
    });
});

document.getElementById("globalSearch").addEventListener("input", function () {
    const searchValue = this.value.toLowerCase();

    document.querySelectorAll("#ordersTable tr").forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(searchValue)
            ? ""
            : "none";
    });
});

document.getElementById("logoutBtn").addEventListener("click", function () {
    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        window.location.href = "home.html";
    }
});

const salesCanvas = document.getElementById("salesChart");

if (salesCanvas && typeof Chart !== "undefined") {
    new Chart(salesCanvas, {
        type: "line",
        data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            datasets: [{
                label: "Revenue",
                data: [12000, 18000, 15000, 25000, 22000, 30000, 28000, 35000, 32000, 40000, 38000, 45000],
                borderColor: "#55a84b",
                backgroundColor: "rgba(85,168,75,0.12)",
                fill: true,
                tension: 0.4,
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    new Chart(document.getElementById("orderChart"), {
        type: "doughnut",
        data: {
            labels: ["Delivered", "Pending", "Cancelled"],
            datasets: [{
                data: [280, 110, 60],
                backgroundColor: ["#55a84b", "#f2ad43", "#e65d5d"],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}
