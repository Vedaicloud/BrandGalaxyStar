let products = [];

// LocalStorage se saved products load karna
if (localStorage.getItem('galaxy_star_products')) {
    products = JSON.parse(localStorage.getItem('galaxy_star_products'));
}

const grid = document.getElementById('products-grid');
const adminListContainer = document.getElementById('admin-product-list');

// 1. Render Homepage Shop
function renderShop() {
    if (products.length === 0) {
        grid.innerHTML = `<p style="color: #555; text-align: center; grid-column: 1/-1; font-size: 18px; margin-top: 50px;">🌌 GalaxyStar is ready. Click the top-right shape icon to add your first affiliate product!</p>`;
        return;
    }

    grid.innerHTML = '';
    products.forEach(product => {
        grid.innerHTML += `
            <a href="${product.link}" target="_blank" class="card-anchor">
                <div class="product-card">
                    <div class="img-container">
                        <img src="${product.image}" class="product-img" alt="${product.name}">
                    </div>
                    <h3 class="product-title">${product.name}</h3>
                </div>
            </a>
        `;
    });
    apply3DEngine(); 
}

// 2. Render Admin Control List (With Delete Buttons)
function renderAdminList() {
    if (products.length === 0) {
        adminListContainer.innerHTML = `<p style="color: #666; font-size: 13px;">No products uploaded yet.</p>`;
        return;
    }

    adminListContainer.innerHTML = '';
    products.forEach(product => {
        adminListContainer.innerHTML += `
            <div class="admin-item">
                <span>${product.name}</span>
                <button class="delete-btn" onclick="deleteProduct(${product.id})" title="Delete Product">🗑️</button>
            </div>
        `;
    });
}

// 3. Delete Product Logic
function deleteProduct(productId) {
    if (confirm("Are you sure you want to delete this product from GalaxyStar?")) {
        products = products.filter(p => p.id !== productId);
        localStorage.setItem('galaxy_star_products', JSON.stringify(products));
        
        // Dono UI views ko refresh karna
        renderShop();
        renderAdminList();
    }
}

// 4. 3D Engine Perspective Matrix
function apply3DEngine() {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width/2;
            const y = e.clientY - rect.top - rect.height/2;
            const degX = -(y / rect.height) * 20;
            const degY = (x / rect.width) * 20;
            card.style.transform = `rotateX(${degX}deg) rotateY(${degY}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });
    });
}

// 5. Admin Panel Modal Controls
function openAdminModal() {
    document.getElementById('adminModal').style.display = 'flex';
}

function closeAdminModal() {
    document.getElementById('adminModal').style.display = 'none';
    document.getElementById('login-section').style.display = 'block';
    document.getElementById('upload-section').style.display = 'none';
    document.getElementById('admin-password').value = '';
}

function verifyAdmin() {
    const passInput = document.getElementById('admin-password').value;
    const masterPassword = "GalaxyStar2026"; // Password

    if (passInput === masterPassword) {
        document.getElementById('login-section').style.display = 'none';
        document.getElementById('upload-section').style.display = 'block';
        renderAdminList(); // Admin panel load hote hi list render hogi
    } else {
        alert("❌ Access Denied!");
    }
}

// 6. Add New Product Logic
function addNewProduct() {
    const name = document.getElementById('prod-name').value;
    const img = document.getElementById('prod-img').value;
    const link = document.getElementById('prod-link').value;

    if (!name || !img || !link) {
        alert("⚠️ Please fill out all fields!");
        return;
    }

    const newProduct = { id: Date.now(), name: name, image: img, link: link };
    products.push(newProduct);
    localStorage.setItem('galaxy_star_products', JSON.stringify(products));
    
    renderShop();
    renderAdminList(); // Admin management list automatically update hogi
    
    // Form fields reset karna
    document.getElementById('prod-name').value = '';
    document.getElementById('prod-img').value = '';
    document.getElementById('prod-link').value = '';
    alert("🚀 Product Added Successfully!");
}

// Engine Init
renderShop();