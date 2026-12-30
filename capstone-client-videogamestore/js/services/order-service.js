let orderService;

class OrderService {

    loadOrders()
    {
        axios.get(`${config.baseUrl}/orders`)
            .then(response => {
                this.displayOrders(response.data);
            })
            .catch(error => {
                console.error("Failed to load orders:", error);
                alert("Could not load your order history.");
            });
    }

    displayOrders(orders)
    {
        const main = document.getElementById("main");
        main.innerHTML = "";

        const container = document.createElement("div");
        container.classList.add("order-history");

        const title = document.createElement("h1");
        title.innerText = "My Orders";
        container.appendChild(title);

        if (orders.length === 0) {
            const message = document.createElement("p");
            message.innerText = "You haven't placed any orders yet.";
            container.appendChild(message);
        }

        orders.forEach(order => {
            const orderDiv = document.createElement("div");
            orderDiv.classList.add("order-history-item");

            const heading = document.createElement("h3");
            heading.innerText = `Order #${order.orderId}`;

            const date = document.createElement("p");
            date.innerText = new Date(order.date).toLocaleString();

            const button = document.createElement("button");
            button.classList.add("btn", "btn-primary");
            button.innerText = "View Details";

            button.addEventListener("click", () => {
                cartService.showOrderConfirmation(order.orderId);
            });

            orderDiv.appendChild(heading);
            orderDiv.appendChild(date);
            orderDiv.appendChild(button);

            container.appendChild(orderDiv);
        });

        main.appendChild(container);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    orderService = new OrderService();
});