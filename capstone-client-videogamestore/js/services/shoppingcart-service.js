let cartService;

class ShoppingCartService {

    cart = {
        items:[],
        total:0
    };

    addToCart(productId)
    {
        const url = `${config.baseUrl}/cart/products/${productId}`;
        // const headers = userService.getHeaders();

        axios.post(url, {})// ,{headers})
            .then(response => {
                this.setCart(response.data)

                this.updateCartDisplay()

            })
            .catch(error => {

                const data = {
                    error: "Add to cart failed."
                };

                templateBuilder.append("error", data, "errors")
            })
    }

    setCart(data)
    {
        this.cart = {
            items: [],
            total: 0
        }

        this.cart.total = data.total;

        for (const [key, value] of Object.entries(data.items)) {
            this.cart.items.push(value);
        }
    }

    loadCart()
    {

        const url = `${config.baseUrl}/cart`;

        axios.get(url)
            .then(response => {
                this.setCart(response.data)

                this.updateCartDisplay()

            })
            .catch(error => {

                const data = {
                    error: "Load cart failed."
                };

                templateBuilder.append("error", data, "errors")
            })

    }

    loadCartPage()
    {
        // templateBuilder.build("cart", this.cart, "main");

        const main = document.getElementById("main")
        main.innerHTML = "";

        let div = document.createElement("div");
        div.classList="filter-box";
        main.appendChild(div);

        const contentDiv = document.createElement("div")
        contentDiv.id = "content";
        contentDiv.classList.add("content-form");

        const cartHeader = document.createElement("div")
        cartHeader.classList.add("cart-header")

        const h1 = document.createElement("h1")
        h1.innerText = "Cart";
        cartHeader.appendChild(h1);

        const button = document.createElement("button");
        button.classList.add("btn")
        button.classList.add("btn-danger")
        button.innerText = "Clear";
        button.addEventListener("click", () => this.clearCart());
        cartHeader.appendChild(button)

        contentDiv.appendChild(cartHeader)

        const checkoutButton = document.createElement("button");
        checkoutButton.classList.add("btn", "btn-success");
        checkoutButton.innerText = "Place Order";
        checkoutButton.disabled = this.cart.items.length === 0;
        checkoutButton.addEventListener("click", () => this.checkout());
        cartHeader.appendChild(checkoutButton);

        main.appendChild(contentDiv);

        // let parent = document.getElementById("cart-item-list");
        this.cart.items.forEach(item => {
            this.buildItem(item, contentDiv)
        });
    }

    buildItem(item, parent)
    {
        let outerDiv = document.createElement("div");
        outerDiv.classList.add("cart-item");

        let div = document.createElement("div");
        outerDiv.appendChild(div);
        let h4 = document.createElement("h4")
        h4.innerText = item.product.name;
        div.appendChild(h4);

        let photoDiv = document.createElement("div");
        photoDiv.classList.add("photo")
        let img = document.createElement("img");
        img.src = `./images/products/${item.product.imageUrl}`
        img.addEventListener("click", () => {
            showImageDetailForm(item.product.name, img.src)
        })
        photoDiv.appendChild(img)
        let priceH4 = document.createElement("h4");
        priceH4.classList.add("price");
        priceH4.innerText = `$${item.product.price}`;
        photoDiv.appendChild(priceH4);
        outerDiv.appendChild(photoDiv);

        let descriptionDiv = document.createElement("div");
        descriptionDiv.innerText = item.product.description;
        outerDiv.appendChild(descriptionDiv);

        let quantityDiv = document.createElement("div")
        quantityDiv.innerText = `Quantity: ${item.quantity}`;
        outerDiv.appendChild(quantityDiv)


        parent.appendChild(outerDiv);
    }

    clearCart()
    {

        const url = `${config.baseUrl}/cart`;

        axios.delete(url)
             .then(response => {
                 this.cart = {
                     items: [],
                     total: 0
                 }

                 this.cart.total = response.data.total;

                 for (const [key, value] of Object.entries(response.data.items)) {
                     this.cart.items.push(value);
                 }

                 this.updateCartDisplay()
                 this.loadCartPage()

             })
             .catch(error => {

                 const data = {
                     error: "Empty cart failed."
                 };

                 templateBuilder.append("error", data, "errors")
             })
    }

    updateCartDisplay()
    {
        try {
            const itemCount = this.cart.items.length;
            const cartControl = document.getElementById("cart-items")

            cartControl.innerText = itemCount;
        }
        catch (e) {

        }
    }


    checkout()
    {
        if (this.cart.items.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const url = `${config.baseUrl}/orders`;

        axios.post(url)
            .then(response => {

                const orderId = response.data.orderId;

                this.cart = {
                    items: [],
                    total: 0
                };

                this.updateCartDisplay();

                this.showOrderConfirmation(orderId);
            })
            .catch(error => {
                console.error("Checkout failed:", error);
                alert("Failed to place order.");
            });
    }



    async showOrderConfirmation(orderId)
    {
        try {
            const response = await axios.get(
                `${config.baseUrl}/orders/${orderId}`
            );

            const { order, items, total } = response.data;

            const products = await Promise.all(
                items.map(async item => {
                    const response = await axios.get(
                        `${config.baseUrl}/products/${item.productId}`
                    );

                    return {
                        ...item,
                        product: response.data
                    };
                })
            );

            const main = document.getElementById("main");
            main.innerHTML = "";

            const container = document.createElement("div");
            container.classList.add("order-confirmation");

            const title = document.createElement("h1");
            title.innerText = "Order Placed Successfully!";
            container.appendChild(title);

            const date = document.createElement("p");
            date.innerText =
                `Order #${order.orderId} | ${new Date(order.date).toLocaleString()}`;
            container.appendChild(date);

            products.forEach(item => {

                const itemDiv = document.createElement("div");
                itemDiv.classList.add("order-item");

                const image = document.createElement("img");
                image.src = `./images/products/${item.product.imageUrl}`;
                image.classList.add("order-product-image");

                const details = document.createElement("div");

                const name = document.createElement("h3");
                name.innerText = item.product.name;

                const quantity = document.createElement("p");
                quantity.innerText = `Quantity: ${item.quantity}`;

                const price = document.createElement("p");
                price.innerText = `Price: $${Number(item.salesPrice).toFixed(2)}`;

                details.appendChild(name);
                details.appendChild(quantity);
                details.appendChild(price);

                itemDiv.appendChild(image);
                itemDiv.appendChild(details);

                container.appendChild(itemDiv);
            });

            const totalElement = document.createElement("h2");
            totalElement.innerText = `Total: $${Number(total).toFixed(2)}`;
            container.appendChild(totalElement);

            const continueButton = document.createElement("button");
            continueButton.classList.add("btn", "btn-primary");
            continueButton.innerText = "Continue Shopping";

            continueButton.addEventListener("click", () => {
                window.location.reload();
            });

            container.appendChild(continueButton);
            main.appendChild(container);

        } catch (error) {
            console.error("Failed to load order confirmation:", error);
            alert("Order placed, but confirmation could not be loaded.");
        }
    }

}





document.addEventListener('DOMContentLoaded', () => {
    cartService = new ShoppingCartService();

    if(userService.isLoggedIn())
    {
        cartService.loadCart();
    }




}



);
