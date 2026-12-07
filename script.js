// @ts-nocheck
// LAUNDRY MANAGEMENT SYSTEM

let orders = JSON.parse(localStorage.getItem("laundryOrders")) || [];

let services = [
    { name: "Wash and Dry", price: 50 },
    { name: "Wash, Dry and Fold", price: 70 },
    { name: "Dry Cleaning", price: 120 },
    { name: "Ironing", price: 40 }
];

let customers = JSON.parse(localStorage.getItem("laundryCustomers")) || [];

// SAVE DATA
function saveData() {
    localStorage.setItem("laundryOrders", JSON.stringify(orders));
    localStorage.setItem("laundryCustomers", JSON.stringify(customers));
}

// ADD CUSTOMER
function addCustomer(name, phone) {
    if (!name || !phone) {
        alert("Please enter customer name and phone number.");
        return;
    }

    customers.push({
        id: Date.now(),
        name: name,
        phone: phone
    });

    saveData();
    alert("Customer added successfully!");
    displayCustomers();
}

// DISPLAY CUSTOMERS
function displayCustomers() {
    const table = document.getElementById("customerList");

    if (!table) return;

    table.innerHTML = "";

    customers.forEach(customer => {
        table.innerHTML += `
            <tr>
                <td>${customer.name}</td>
                <td>${customer.phone}</td>
            </tr>
        `;
    });
}

// ADD LAUNDRY ORDER
function addOrder(customerName, serviceName, kilos) {
    const service = services.find(s => s.name === serviceName);

    if (!customerName || !service || kilos <= 0) {
        alert("Please enter valid order information.");
        return;
    }

    const total = service.price * kilos;

    const order = {
        id: Date.now(),
        customer: customerName,
        service: serviceName,
        kilos: Number(kilos),
        total: total,
        paid: 0,
        status: "Received",
        date: new Date().toLocaleDateString()
    };

    orders.push(order);

    saveData();
    alert("Laundry order added successfully!");
    displayOrders();
}

// DISPLAY ORDERS
function displayOrders() {
    const table = document.getElementById("orderList");

    if (!table) return;

    table.innerHTML = "";

    orders.forEach(order => {
        table.innerHTML += `
            <tr>
                <td>${order.id}</td>
                <td>${order.customer}</td>
                <td>${order.service}</td>
                <td>${order.kilos} kg</td>
                <td>₱${order.total.toFixed(2)}</td>
                <td>${order.status}</td>
                <td>
                    <button onclick="updateStatus(${order.id})">
                        Update Status
                    </button>
                </td>
            </tr>
        `;
    });
}

// UPDATE ORDER STATUS
function updateStatus(id) {
    const order = orders.find(o => o.id === id);

    if (!order) return;

    const statuses = [
        "Received",
        "Washing",
        "Drying",
        "Ready",
        "Claimed"
    ];

    const currentIndex = statuses.indexOf(order.status);
    const nextIndex = (currentIndex + 1) % statuses.length;

    if (statuses[nextIndex] === "Claimed" && order.paid < order.total) {
        alert("Please complete payment before claiming the laundry.");
        return;
    }

    order.status = statuses[nextIndex];

    saveData();
    displayOrders();
}

// RECORD PAYMENT
function recordPayment(id, amount) {
    const order = orders.find(o => o.id === id);

    if (!order) return;

    amount = Number(amount);

    if (amount <= 0 || !Number.isFinite(amount)) {
        alert("Enter a valid payment amount.");
        return;
    }

    if (order.paid + amount > order.total) {
        alert("Payment cannot exceed the remaining balance.");
        return;
    }

    order.paid += amount;

    saveData();
    displayOrders();

    alert("Payment recorded successfully!");
}

// DISPLAY SALES
function displaySales() {
    const totalSales = orders.reduce(
        (sum, order) => sum + order.paid,
        0
    );

    const salesElement = document.getElementById("totalSales");

    if (salesElement) {
        salesElement.textContent = "₱" + totalSales.toFixed(2);
    }
}

// DELETE ORDER
function deleteOrder(id) {
    if (!confirm("Are you sure you want to delete this order?")) {
        return;
    }

    orders = orders.filter(order => order.id !== id);

    saveData();
    displayOrders();
    displaySales();
}

// INITIALIZE SYSTEM
document.addEventListener("DOMContentLoaded", function () {
    displayCustomers();
    displayOrders();
    displaySales();
});