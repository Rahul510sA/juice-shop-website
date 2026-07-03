function sendOrder(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let juice = document.getElementById("juice").value;
    let size = document.getElementById("size").value;
    let quantity = document.getElementById("quantity").value;
    let address = document.getElementById("address").value;

    let message = `Hello Riya Juice Bar, I want to order:
Name: ${name}
Phone: ${phone}
Juice: ${juice}
Size: ${size}
Quantity: ${quantity}
Address: ${address}`;

    let whatsappNumber = "919876543210";
    let whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappLink, "_blank");
}