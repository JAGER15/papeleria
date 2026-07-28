function openCheckout(title, price) {
    document.getElementById('productDetails').innerText = `Producto: ${title} (${price})`;
    document.getElementById('paymentSection').style.display = 'block';
    document.getElementById('successSection').style.display = 'none';
    document.getElementById('paymentForm').reset();
    document.getElementById('checkoutModal').style.display = 'flex';
}

function closeCheckout() {
    document.getElementById('checkoutModal').style.display = 'none';
}

function processPayment(event) {
    event.preventDefault();
    const days = Math.floor(Math.random() * 4) + 2; 
    document.getElementById('deliveryTime').innerText = `${days} días hábiles`;

    document.getElementById('paymentSection').style.display = 'none';
    document.getElementById('successSection').style.display = 'block';
}

window.onclick = function(event) {
    const modal = document.getElementById('checkoutModal');
    if (event.target === modal) {
        closeCheckout();
    }
}
