const API = "http://localhost:3000/products";

const form = document.getElementById("productForm");
const productList = document.getElementById("productList");

/* LOAD PRODUCTS */

async function loadProducts() {

    try {

        const search =
            document.getElementById("search").value;

        const res = await fetch(
            `${API}?search=${search}`
        );

        const products = await res.json();

        productList.innerHTML = "";

        products.forEach(p => {

            let warning =
                p.quantity < 5
                ? "⚠ Low Stock"
                : "";

            const div = document.createElement("div");

            div.className = "card";

            div.innerHTML = `

            <h3>${p.name}</h3>

            Category: ${p.category} <br>

            Price: ₹${p.price} <br>

            Quantity: ${p.quantity} ${warning}

            <br><br>

            <button onclick="increase('${p._id}', ${p.quantity})">
            ➕
            </button>

            <button onclick="decrease('${p._id}', ${p.quantity})">
            ➖
            </button>

            <button onclick="deleteProduct('${p._id}')">
            🗑 Delete
            </button>

            <hr>

            `;

            productList.appendChild(div);

        });

    } catch (err) {

        console.log("Load Error:", err);

    }

}

/* ADD PRODUCT */

form.addEventListener("submit", async e => {

    e.preventDefault();

    const product = {

        name: document.getElementById("name").value,

        category:
            document.getElementById("category").value,

        price: Number(
            document.getElementById("price").value
        ),

        quantity: Number(
            document.getElementById("quantity").value
        )

    };

    console.log("Sending:", product);

    try {

        const res = await fetch(API, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(product)

        });

        if (!res.ok) {

            alert("Failed to add product");

            return;

        }

        form.reset();

        loadProducts();

    } catch (err) {

        console.log("Add Error:", err);

    }

});

/* INCREASE */

async function increase(id, qty) {

    try {

        await fetch(`${API}/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                quantity: qty + 1
            })

        });

        loadProducts();

    } catch (err) {

        console.log("Increase Error:", err);

    }

}

/* DECREASE */

async function decrease(id, qty) {

    if (qty === 0) return;

    try {

        await fetch(`${API}/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                quantity: qty - 1
            })

        });

        loadProducts();

    } catch (err) {

        console.log("Decrease Error:", err);

    }

}

/* DELETE */

async function deleteProduct(id) {

    try {

        await fetch(`${API}/${id}`, {

            method: "DELETE"

        });

        loadProducts();

    } catch (err) {

        console.log("Delete Error:", err);

    }

}

/* START */

loadProducts();