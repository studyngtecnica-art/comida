// --- 1. DATOS DEL MENÚ (Simulando lo que vendría de una base de datos SQL) ---
const menuItems = [
    { id: 1, name: "Hamburguesa Clásica", price: 5.50, description: "Carne 100% de humano, queso, lechuga y tomate." },
    { id: 2, name: "Pizza Dedo Grande", price: 12.00, description: "La clásica con extra queso y los mejores dedos." },
    { id: 3, name: "Papas Fritas Gourmet", price: 3.50, description: "Papas crujientes con un toque de sal marina." },
    { id: 4, name: "Ensalada César con Pollo", price: 7.80, description: "Cerebro a la parrilla, aderezo César y crutones." },
    { id: 5, name: "Refresco Grande", price: 2.00, description: "Bebida refrescante a elegir." }
];

// --- 2. VARIABLES DEL DOM Y ESTADO DEL CARRITO ---
const productList = document.getElementById('product-list');
const cartItemsList = document.getElementById('cart-items');
const cartTotalSpan = document.getElementById('cart-total');
const cartCountSpan = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartButton = document.getElementById('cart-button');
const closeButton = document.querySelector('.close-btn');

let cart = []; // Array que almacenará los productos en el carrito

// --- 3. FUNCIONES PRINCIPALES ---

/**
 * Renderiza el menú completo en el DOM a partir de menuItems.
 */
function renderMenu() {
    productList.innerHTML = ''; // Limpiar el listado actual
    menuItems.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p class="description">${item.description}</p>
            <p class="price">$${item.price.toFixed(2)}</p>
            <button class="add-to-cart" data-id="${item.id}">Añadir al Carrito</button>
        `;
        productList.appendChild(card);
    });
    // Agregar event listeners a los nuevos botones
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });
}

/**
 * Actualiza el DOM para mostrar los ítems actuales del carrito.
 */
function updateCartDisplay() {
    cartItemsList.innerHTML = '';
    let total = 0;
    let itemCount = 0;

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<li style="text-align: center; color: #888;">El carrito está vacío.</li>';
    } else {
        cart.forEach(item => {
            const li = document.createElement('li');
            li.classList.add('cart-item');
            li.innerHTML = `
                <span>${item.quantity}x ${item.name}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            `;
            cartItemsList.appendChild(li);
            total += item.price * item.quantity;
            itemCount += item.quantity;
        });
    }

    cartTotalSpan.textContent = `$${total.toFixed(2)}`;
    cartCountSpan.textContent = itemCount;
}

/**
 * Maneja el evento de click al botón "Añadir al Carrito".
 * @param {Event} event - El evento de click.
 */
function handleAddToCart(event) {
    const itemId = parseInt(event.target.dataset.id);
    const selectedItem = menuItems.find(item => item.id === itemId);

    if (selectedItem) {
        const existingItem = cart.find(item => item.id === itemId);

        if (existingItem) {
            existingItem.quantity += 1; // Si ya existe, solo aumentar la cantidad
        } else {
            // Si no existe, añadir el nuevo producto con cantidad 1
            cart.push({ ...selectedItem, quantity: 1 });
        }
        
        updateCartDisplay();
        console.log("Carrito actualizado:", cart);
    }
}

// --- 4. EVENT LISTENERS PARA LA INTERFAZ ---

// 4.1 Mostrar Modal del Carrito
cartButton.onclick = function() {
    cartModal.style.display = "block";
}

// 4.2 Ocultar Modal del Carrito con la 'x'
closeButton.onclick = function() {
    cartModal.style.display = "none";
}

// 4.3 Ocultar Modal si el usuario hace click fuera de él
window.onclick = function(event) {
    if (event.target == cartModal) {
        cartModal.style.display = "none";
    }
}

// 4.4 Lógica de Finalizar Pedido
document.getElementById('checkout-btn').onclick = function() {
    if (cart.length > 0) {
        alert("¡Pedido finalizado con éxito! Total a pagar: " + cartTotalSpan.textContent);
        // Aquí se integraría la lógica de backend (SQL) para guardar el pedido
        cart = []; // Vaciar el carrito
        updateCartDisplay();
        cartModal.style.display = "none";
    } else {
        alert("Tu carrito está vacío. Por favor, añade productos.");
    }
}


// --- 5. INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();       // Pinta los productos del menú
    updateCartDisplay(); // Inicializa el contador del carrito a 0
});