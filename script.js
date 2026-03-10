// Mock Data
const products = [
    { id: 1, name: 'Premium Office Chair', sku: 'PRM-78320-OFF', category: 'Furniture', price: 249.99, image: 'https://images.unsplash.com/photo-1505797149-43b007664976?w=400&h=300&fit=crop', stock: 75, status: 'In Stock' },
    { id: 2, name: 'Ergonomic Desk', sku: 'ERG-55662-DSK', category: 'Furniture', price: 599.99, image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=300&fit=crop', stock: 12, status: 'Low Stock' },
    { id: 3, name: 'LED Monitor 27"', sku: 'LED-33912-MON', category: 'Electronics', price: 349.99, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop', stock: 8, status: 'Low Stock' },
    { id: 4, name: 'Wireless Keyboard', sku: 'WIR-81772-KEY', category: 'Electronics', price: 89.99, image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=300&fit=crop', stock: 156, status: 'In Stock' },
    { id: 5, name: 'Office Lamp', sku: 'LMP-12497-LIT', category: 'Lighting', price: 49.99, image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=400&h=300&fit=crop', stock: 45, status: 'In Stock' },
    { id: 6, name: 'Storage Cabinet', sku: 'CAB-91287-STR', category: 'Furniture', price: 199.99, image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=300&fit=crop', stock: 3, status: 'Out of Stock' }
];

const orders = [
    { id: 'ORD-2024-001', date: 'Jan 12, 2024', customer: 'Global Office Solutions', items: 12, total: 4587.50, status: 'Delivered' },
    { id: 'ORD-2024-002', date: 'Jan 18, 2024', customer: 'Nexus Systems Ltd', items: 5, total: 1250.20, status: 'In Transit' },
    { id: 'ORD-2024-003', date: 'Jan 22, 2024', customer: 'Innovate Workspace Inc', items: 8, total: 2750.40, status: 'Processing' },
    { id: 'ORD-2024-004', date: 'Jan 25, 2024', customer: 'Premier Business Co', items: 3, total: 899.99, status: 'Pending' }
];

let cart = [
    { ...products[0], quantity: 10 },
    { ...products[1], quantity: 5 },
    { ...products[2], quantity: 3 }
];

// Navigation
function navigateTo(section) {
    // Hide all sections
    document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
    
    // Show target section
    const target = document.getElementById(`${section}-section`);
    if (target) {
        target.classList.remove('hidden');
    }

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const navLink = document.getElementById(`nav-${section}`);
    if (navLink) navLink.classList.add('active');

    // Special case for app shell visibility
    const loginSection = document.getElementById('login-section');
    const appShell = document.getElementById('app-shell');
    
    if (section === 'login') {
        loginSection.classList.remove('hidden');
        appShell.classList.add('hidden');
    } else {
        loginSection.classList.add('hidden');
        appShell.classList.remove('hidden');
    }

    // Refresh icons
    lucide.createIcons();

    // Re-render data if needed
    if (section === 'catalog') renderCatalog();
    if (section === 'inventory') renderInventory();
    if (section === 'orders') renderOrders();
    if (section === 'cart') renderCart();
    if (section === 'checkout') renderCheckout();
}

// Rendering Functions
function renderCatalog() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = products.map(p => `
        <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
            <div class="h-48 overflow-hidden bg-gray-100">
                <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
            </div>
            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <div>
                        <h3 class="font-bold text-lg">${p.name}</h3>
                        <p class="text-xs text-gray-500">${p.sku}</p>
                    </div>
                    <span class="px-2 py-1 rounded text-[10px] font-bold uppercase ${p.status === 'In Stock' ? 'bg-green-100 text-green-700' : p.status === 'Low Stock' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}">
                        ${p.status}
                    </span>
                </div>
                <div class="flex items-center justify-between mt-6">
                    <span class="text-xl font-bold text-purple-600">$${p.price.toFixed(2)}</span>
                    <button class="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderInventory() {
    const tbody = document.getElementById('inventory-table-body');
    tbody.innerHTML = products.map(p => `
        <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <td class="px-6 py-4 font-medium">${p.name}</td>
            <td class="px-6 py-4 text-gray-500 text-sm">${p.sku}</td>
            <td class="px-6 py-4 text-gray-500 text-sm">${p.category}</td>
            <td class="px-6 py-4 font-semibold">$${p.price.toFixed(2)}</td>
            <td class="px-6 py-4">${p.stock + 15}</td>
            <td class="px-6 py-4 text-green-600 font-bold">${p.stock}</td>
            <td class="px-6 py-4">
                <span class="px-2 py-1 rounded text-[10px] font-bold uppercase ${p.status === 'In Stock' ? 'bg-green-100 text-green-700' : p.status === 'Low Stock' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}">
                    ${p.status}
                </span>
            </td>
            <td class="px-6 py-4 text-right">
                <button class="text-purple-600 hover:underline text-sm font-semibold">Update</button>
            </td>
        </tr>
    `).join('');
}

function renderOrders() {
    const list = document.getElementById('order-list');
    list.innerHTML = orders.map(o => `
        <div class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div class="grid grid-cols-2 md:grid-cols-4 flex-grow gap-4">
                <div>
                    <h4 class="text-sm font-bold">${o.id} <span class="ml-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${o.status === 'Delivered' ? 'bg-green-100 text-green-700' : o.status === 'In Transit' ? 'bg-blue-100 text-blue-700' : o.status === 'Processing' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-700'}">${o.status}</span></h4>
                    <p class="text-xs text-gray-500 mt-1">Order Date: ${o.date}</p>
                </div>
                <div>
                    <p class="text-[10px] font-semibold text-gray-400 uppercase">Customer</p>
                    <p class="text-sm font-medium">${o.customer}</p>
                </div>
                <div>
                    <p class="text-[10px] font-semibold text-gray-400 uppercase">Items</p>
                    <p class="text-sm font-medium">${o.items} products</p>
                </div>
                <div>
                    <p class="text-[10px] font-semibold text-gray-400 uppercase">Total Amount</p>
                    <p class="text-sm font-bold text-purple-600">$${o.total.toLocaleString()}</p>
                </div>
            </div>
            <div class="flex gap-2">
                <button class="px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold hover:bg-gray-50">View Details</button>
                <button class="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700">Track Order</button>
            </div>
        </div>
    `).join('');
}

function renderCart() {
    const itemsContainer = document.getElementById('cart-items');
    itemsContainer.innerHTML = cart.map(item => `
        <div class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex gap-4">
            <img src="${item.image}" alt="${item.name}" class="w-24 h-24 rounded-lg object-cover">
            <div class="flex-grow">
                <div class="flex justify-between mb-1">
                    <h3 class="font-bold">${item.name}</h3>
                    <span class="font-bold text-purple-600">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                <p class="text-xs text-gray-500 mb-4">SKU: ${item.sku}</p>
                <div class="flex items-center justify-between">
                    <div class="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                        <button class="px-2 py-1 hover:bg-gray-50"><i data-lucide="minus" class="w-4 h-4"></i></button>
                        <span class="px-4 py-1 text-sm font-semibold">${item.quantity}</span>
                        <button class="px-2 py-1 hover:bg-gray-50"><i data-lucide="plus" class="w-4 h-4"></i></button>
                    </div>
                    <button class="text-red-500 text-xs font-semibold flex items-center hover:underline">
                        <i data-lucide="trash-2" class="w-3 h-3 mr-1"></i> Remove
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = 50.00;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    document.getElementById('cart-subtotal').textContent = `$${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    document.getElementById('cart-tax').textContent = `$${tax.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    document.getElementById('cart-total').textContent = `$${total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    document.querySelector('#nav-cart').innerHTML = `<i data-lucide="shopping-cart" class="w-4 h-4 mr-2"></i>Cart (${cart.length})`;
    
    lucide.createIcons();
}

function renderCheckout() {
    const summaryContainer = document.getElementById('checkout-summary-items');
    summaryContainer.innerHTML = cart.map(item => `
        <div class="flex justify-between text-sm">
            <div class="flex gap-3">
                <span class="text-gray-500 font-medium">${item.quantity}x</span>
                <span class="font-medium">${item.name}</span>
            </div>
            <span class="font-semibold">$${(item.price * item.quantity).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
        </div>
    `).join('');

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = 50.00;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    document.getElementById('checkout-subtotal').textContent = `$${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    document.getElementById('checkout-tax').textContent = `$${tax.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    document.getElementById('checkout-total').textContent = `$${total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
}

// Event Listeners
document.getElementById('login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    navigateTo('catalog');
});

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    navigateTo('login');
    lucide.createIcons();
});
