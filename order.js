let orders = [];

function placeOrder(customerName, items, total) {
    const order = {
        id: orders.length + 1,
        customer: customerName,
        items: items,
        total: total,
        status: "Pending"
    };

    orders.push(order);

    console.log("Order placed successfully!");
    console.log(order);
}

function displayOrders() {
    console.log("----- Order List -----");

    orders.forEach(order => {
        console.log(
            "Order ID: " + order.id +
            ", Customer: " + order.customer +
            ", Total: ₹" + order.total +
            ", Status: " + order.status
        );
    });
}

function updateOrderStatus(orderId, newStatus) {
    const order = orders.find(order => order.id === orderId);

    if (order) {
        order.status = newStatus;
        console.log("Order status updated!");
    } else {
        console.log("Order not found!");
    }
}