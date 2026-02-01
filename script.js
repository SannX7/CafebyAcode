const menus = [
    { id: 1, name: "Ice Coffee Gula Aren", price: 18000, category: "Coffee", img: "https://images.unsplash.com/photo-1551046710-30523d47412e?w=300" },
    { id: 2, name: "Creamy Matcha", price: 22000, category: "Non-Coffee", img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=300" },
    { id: 3, name: "Berry Smoothies", price: 25000, category: "Non-Coffee", img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=300" },
    { id: 4, name: "Croissant Almond", price: 15000, category: "Snacks", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300" }
];

let cart = [];

function renderMenu() {
    const grid = document.getElementById('menu-grid');
    grid.innerHTML = menus.map(m => `
        <div class="menu-card">
            <img src="${m.img}" alt="${m.name}">
            <div class="menu-info">
                <h4>${m.name}</h4>
                <p class="price">Rp ${m.price.toLocaleString()}</p>
            </div>
            <button class="add-btn" onclick="addToCart(${m.id})">+</button>
        </div>
    `).join('');
}

window.addToCart = (id) => {
    const item = menus.find(m => m.id === id);
    cart.push(item);
    document.getElementById('cart-count').innerText = cart.length;
    alert(`${item.name} ditambah!`);
};

window.toggleCart = () => {
    const modal = document.getElementById('cart-modal');
    const list = document.getElementById('cart-list');
    const total = document.getElementById('total-price');
    
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
    
    list.innerHTML = cart.map(i => `<p>• ${i.name} - Rp ${i.price.toLocaleString()}</p>`).join('');
    const sum = cart.reduce((a, b) => a + b.price, 0);
    total.innerText = `Rp ${sum.toLocaleString()}`;
};

renderMenu();
