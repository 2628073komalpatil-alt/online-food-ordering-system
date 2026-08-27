let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push(name);
    total += price;

    document.getElementById("cart").innerHTML =
        cart.join("<br>");

    document.getElementById("total").innerText =
        "Total: ₹" + total;
}