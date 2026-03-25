// ==================== DATA ==================== //
const PRODUCTS = [
	{
		id: 1,
		name: "FYK Essential Tee",
		category: "Tops",
		price: 299,
		image: "tshirt.jpg",
		badge: "Bestseller",
		badgeClass: "",
		description:
			"Soft and breathable cotton t-shirt designed for everyday comfort and casual style. Available in four neutral colorways: Black, White, Brown, and Grey.",
		featured: true,
		stock: 80,
		colors: ["Black", "White", "Brown", "Grey"],
	},
	{
		id: 2,
		name: "FYK Street Hoodie",
		category: "Tops",
		price: 899,
		image: "hoodie.jpg",
		badge: "Popular",
		badgeClass: "",
		description:
			"Trendy oversized hoodie made with warm fabric, perfect for streetwear fashion and daily wear. Relaxed fit with front kangaroo pocket.",
		featured: true,
		stock: 45,
		colors: ["Black", "White", "Brown", "Grey"],
	},
	{
		id: 3,
		name: "FYK Denim Jacket",
		category: "Outerwear",
		price: 1299,
		image: "jacket.jpg",
		badge: "New",
		badgeClass: "gold",
		description:
			"Classic denim jacket with a modern fit, ideal for stylish layering in any season. Features FYK branding on the back.",
		featured: true,
		stock: 8,
		colors: ["Black", "White", "Brown", "Grey"],
	},
	{
		id: 4,
		name: "FYK Cargo Pants",
		category: "Bottoms",
		price: 799,
		image: "pants.jpg",
		badge: null,
		badgeClass: "",
		description:
			"Durable and comfortable cargo pants with multiple pockets, perfect for both style and utility. Relaxed taper fit.",
		featured: true,
		stock: 35,
		colors: ["Black", "White", "Brown", "Grey"],
	},
	{
		id: 5,
		name: "FYK Cap",
		category: "Accessories",
		price: 199,
		image: "cap.jpg",
		badge: null,
		badgeClass: "",
		description:
			"Minimalist cap designed for casual outfits, providing both comfort and a clean streetwear look. Adjustable strap at back.",
		featured: false,
		stock: 60,
		colors: ["Black", "White", "Brown", "Grey"],
	},
];

const REVIEWS_DATA = [
	{
		name: "Mark R.",
		product: "FYK Essential Tee",
		rating: 5,
		text: "Super clean tee. Fits perfectly and the fabric is really comfortable. The black colorway is fire.",
	},
	{
		name: "Abby S.",
		product: "FYK Street Hoodie",
		rating: 5,
		text: "Obsessed with this hoodie. The oversized fit is exactly what I wanted. Gets compliments every time.",
	},
	{
		name: "Jake M.",
		product: "FYK Denim Jacket",
		rating: 5,
		text: "Quality is way beyond what I expected for the price. The FYK branding on the back is a subtle flex.",
	},
	{
		name: "Carla P.",
		product: "FYK Cargo Pants",
		rating: 4,
		text: "Love the fit and all the pockets. Goes with everything in my wardrobe. Highly recommend the brown.",
	},
	{
		name: "Nico T.",
		product: "FYK Cap",
		rating: 5,
		text: "Clean minimal cap. Pairs perfectly with the tee and hoodie. FYK definitely knows what they're doing.",
	},
	{
		name: "Sofia G.",
		product: "FYK Essential Tee",
		rating: 4,
		text: "Perfect basics brand. White tee washed multiple times and still holds up great. Will be buying more.",
	},
];

const ORDERS_DATA = [
	{
		id: "FYK-2025-001",
		customer: "Mark Reyes",
		items: "Essential Tee x2",
		total: "₱598",
		status: "Delivered",
		date: "Mar 18, 2025",
	},
	{
		id: "FYK-2025-002",
		customer: "Abby Santos",
		items: "Street Hoodie x1",
		total: "₱899",
		status: "Shipped",
		date: "Mar 20, 2025",
	},
	{
		id: "FYK-2025-003",
		customer: "Jake Mendoza",
		items: "Denim Jacket x1",
		total: "₱1,299",
		status: "Processing",
		date: "Mar 23, 2025",
	},
	{
		id: "FYK-2025-004",
		customer: "Carla Perez",
		items: "Cargo Pants x1, Cap x1",
		total: "₱998",
		status: "Delivered",
		date: "Mar 16, 2025",
	},
	{
		id: "FYK-2025-005",
		customer: "Nico Torres",
		items: "Street Hoodie x1, Tee x1",
		total: "₱1,198",
		status: "Shipped",
		date: "Mar 21, 2025",
	},
	{
		id: "FYK-2025-006",
		customer: "Sofia Garcia",
		items: "Essential Tee x3",
		total: "₱897",
		status: "Delivered",
		date: "Mar 15, 2025",
	},
];

const SUPPLIERS_DATA = [
	{
		name: "UrbanWeave PH",
		materials: "Premium Cotton Jersey",
		location: "Cebu, PH",
		cert: "OEKO-TEX®",
		leadDays: 7,
		status: "Active",
	},
	{
		name: "StreetFab Solutions",
		materials: "French Terry / Fleece",
		location: "Manila, PH",
		cert: "GOTS",
		leadDays: 9,
		status: "Active",
	},
	{
		name: "DenimCraft Davao",
		materials: "12oz Selvedge Denim",
		location: "Davao, PH",
		cert: "SGS Verified",
		leadDays: 14,
		status: "Active",
	},
	{
		name: "CargoTex Corp.",
		materials: "Ripstop Nylon / Cotton Twill",
		location: "Batangas, PH",
		cert: "ISO 9001",
		leadDays: 10,
		status: "Active",
	},
	{
		name: "HeadGear PH",
		materials: "Structured Canvas / Twill",
		location: "Quezon City, PH",
		cert: "SGS Verified",
		leadDays: 5,
		status: "Active",
	},
];

const USERS_DATA = [
	{
		name: "Mark Reyes",
		email: "mark@email.com",
		role: "Customer",
		orders: 2,
		joined: "Jan 2025",
		status: "Active",
	},
	{
		name: "Abby Santos",
		email: "abby@email.com",
		role: "Customer",
		orders: 1,
		joined: "Feb 2025",
		status: "Active",
	},
	{
		name: "Jake Mendoza",
		email: "jake@email.com",
		role: "Customer",
		orders: 1,
		joined: "Mar 2025",
		status: "Active",
	},
	{
		name: "Carla Perez",
		email: "carla@email.com",
		role: "Customer",
		orders: 3,
		joined: "Jan 2025",
		status: "Active",
	},
	{
		name: "Admin FYK",
		email: "admin@fyk.ph",
		role: "Admin",
		orders: 0,
		joined: "Jan 2025",
		status: "Active",
	},
];

const ACCOUNTS = [
	{
		email: "admin@fyk.ph",
		password: "admin123",
		role: "admin",
		name: "Admin FYK",
	},
	{
		email: "user@fyk.ph",
		password: "user123",
		role: "user",
		name: "Mark Reyes",
	},
];

// ==================== STATE ==================== //
let cart = JSON.parse(localStorage.getItem("fyk_cart") || "[]");
let currentFilter = "All";
let currentRating = 0;
let reviews = [...REVIEWS_DATA];
let currentUser = JSON.parse(localStorage.getItem("fyk_user") || "null");
let detailQty = 1;
let currentDetailProduct = null;
let registeredUsers = JSON.parse(localStorage.getItem("fyk_users") || "[]");

// ==================== INIT ==================== //
document.addEventListener("DOMContentLoaded", () => {
	renderFeatured();
	renderProductsPage();
	renderReviews();
	updateCartCount();
	updateAccountMenu();
	updateCheckoutSummary();
});

// ==================== PAGE NAV ==================== //
function showPage(page) {
	document
		.querySelectorAll(".page")
		.forEach((p) => p.classList.remove("active"));
	const el = document.getElementById("page-" + page);
	if (el) el.classList.add("active");
	window.scrollTo({ top: 0, behavior: "smooth" });
	document.querySelectorAll(".nav-links a").forEach((a) => {
		a.classList.toggle("active", a.dataset.page === page);
	});
	if (page === "products") renderProductsPage();
	if (page === "admin") renderAdminOverview();
	if (page === "dashboard") renderDashboard();
	if (page === "checkout") updateCheckoutSummary();
	closeAccountMenu();
}

function filterAndShow(cat) {
	currentFilter = cat;
	showPage("products");
	renderProductsPage();
	document.querySelectorAll(".filter-btn").forEach((btn) => {
		btn.classList.toggle("active", btn.textContent.trim() === cat);
	});
}

// ==================== PRODUCTS ==================== //
function renderFeatured() {
	const grid = document.getElementById("featuredGrid");
	if (!grid) return;
	const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);
	grid.innerHTML = featured.map((p) => productCardHTML(p)).join("");
}

function renderProductsPage() {
	const grid = document.getElementById("productsGrid");
	if (!grid) return;
	let filtered =
		currentFilter === "All"
			? PRODUCTS
			: PRODUCTS.filter((p) => p.category === currentFilter);
	const sort = document.getElementById("sortSelect")?.value;
	if (sort === "price-asc")
		filtered = [...filtered].sort((a, b) => a.price - b.price);
	else if (sort === "price-desc")
		filtered = [...filtered].sort((a, b) => b.price - a.price);
	else if (sort === "name")
		filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
	grid.innerHTML = filtered.map((p) => productCardHTML(p)).join("");
}

function productCardHTML(p) {
	const imgSrc = p.image || "";
	return `
    <div class="product-card" onclick="showProductDetail(${p.id})">
      <div class="product-card-img">
        <img src="${imgSrc}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'" />
        ${p.badge ? `<span class="product-badge ${p.badgeClass}">${p.badge}</span>` : ""}
      </div>
      <div class="product-card-body">
        <p class="product-category">${p.category}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.description}</p>
        <div class="product-footer">
          <span class="product-price">&#8369;${p.price.toLocaleString()}</span>
          <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${p.id})">+</button>
        </div>
      </div>
    </div>`;
}

function setFilter(cat, btn) {
	currentFilter = cat;
	document
		.querySelectorAll(".filter-btn")
		.forEach((b) => b.classList.remove("active"));
	if (btn) btn.classList.add("active");
	renderProductsPage();
}

function applySort() {
	renderProductsPage();
}

function showProductDetail(id) {
	const p = PRODUCTS.find((x) => x.id === id);
	if (!p) return;
	currentDetailProduct = p;
	detailQty = 1;
	const container = document.getElementById("productDetailContent");
	container.innerHTML = `
    <div class="product-detail">
      <div class="product-detail-breadcrumb">
        <span onclick="showPage('products')">Shop</span>
        <span style="color:var(--text-3)">/</span>
        <span style="color:var(--text-2)">${p.name}</span>
      </div>
      <div class="product-detail-grid">
        <div class="product-detail-img">
          <img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'" />
        </div>
        <div class="product-detail-info">
          <p class="product-detail-category">${p.category}</p>
          <h1 class="product-detail-name">${p.name}</h1>
          <p class="product-detail-price">&#8369;${p.price.toLocaleString()}</p>
          <p class="product-detail-desc">${p.description}</p>
          <div style="margin-bottom:20px">
            <p style="font-family:var(--font-condensed);font-size:0.68rem;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--text-3);margin-bottom:10px">Colors</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${(p.colors || []).map((c) => `<span style="padding:5px 14px;border:1px solid var(--border-2);border-radius:var(--radius);font-family:var(--font-condensed);font-size:0.72rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-2);cursor:pointer;transition:var(--transition)" onmouseover="this.style.borderColor='var(--accent)';this.style.color='var(--accent)'" onmouseout="this.style.borderColor='var(--border-2)';this.style.color='var(--text-2)'">${c}</span>`).join("")}
            </div>
          </div>
          <div class="product-detail-actions">
            <div class="qty-control">
              <button class="qty-ctrl-btn" onclick="changeDetailQty(-1)">&#x2212;</button>
              <span class="qty-display" id="detailQty">1</span>
              <button class="qty-ctrl-btn" onclick="changeDetailQty(1)">+</button>
            </div>
            <button class="btn-primary" onclick="addToCartDetail()">Add to Cart</button>
          </div>
          <p style="font-size:0.78rem;color:var(--text-3);font-family:var(--font-condensed);letter-spacing:0.08em">${p.stock > 10 ? `&#10003; In Stock (${p.stock} available)` : p.stock > 0 ? `&#9888; Low Stock — only ${p.stock} left` : "&#x2715; Out of Stock"}</p>
        </div>
      </div>
    </div>`;
	showPage("product-detail");
}

function changeDetailQty(d) {
	detailQty = Math.max(1, detailQty + d);
	const el = document.getElementById("detailQty");
	if (el) el.textContent = detailQty;
}

function addToCartDetail() {
	if (!currentDetailProduct) return;
	for (let i = 0; i < detailQty; i++) addToCart(currentDetailProduct.id);
}

// ==================== CART ==================== //
function addToCart(id) {
	const p = PRODUCTS.find((x) => x.id === id);
	if (!p) return;
	const existing = cart.find((c) => c.id === id);
	if (existing) existing.qty++;
	else
		cart.push({
			id: p.id,
			name: p.name,
			price: p.price,
			image: p.image,
			qty: 1,
		});
	saveCart();
	showToast(`${p.name} added to cart`);
}

function saveCart() {
	localStorage.setItem("fyk_cart", JSON.stringify(cart));
	updateCartCount();
	renderCartItems();
	updateCheckoutSummary();
}

function updateCartCount() {
	const total = cart.reduce((s, c) => s + c.qty, 0);
	const el = document.getElementById("cartCount");
	if (el) el.textContent = total;
}

function toggleCart() {
	const sidebar = document.getElementById("cartSidebar");
	const overlay = document.getElementById("cartOverlay");
	sidebar.classList.toggle("open");
	overlay.classList.toggle("active");
	if (sidebar.classList.contains("open")) renderCartItems();
}

function closeCartSidebar() {
	document.getElementById("cartSidebar")?.classList.remove("open");
	document.getElementById("cartOverlay")?.classList.remove("active");
}

function renderCartItems() {
	const el = document.getElementById("cartItems");
	const totalEl = document.getElementById("cartTotal");
	if (!el) return;
	if (cart.length === 0) {
		el.innerHTML = `<div class="cart-empty"><p>Your cart is empty.</p></div>`;
		if (totalEl) totalEl.textContent = "₱0";
		return;
	}
	el.innerHTML = cart
		.map(
			(item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'" />
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">&#8369;${item.price.toLocaleString()}</p>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">&#x2212;</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
        </div>
        <p class="cart-remove" onclick="removeFromCart(${item.id})">Remove</p>
      </div>
    </div>`,
		)
		.join("");
	const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
	if (totalEl) totalEl.textContent = `₱${total.toLocaleString()}`;
}

function updateCartQty(id, d) {
	const item = cart.find((c) => c.id === id);
	if (!item) return;
	item.qty += d;
	if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
	saveCart();
}

function removeFromCart(id) {
	cart = cart.filter((c) => c.id !== id);
	saveCart();
}

function checkout() {
	closeCartSidebar();
	showPage("checkout");
}

function updateCheckoutSummary() {
	const el = document.getElementById("checkoutItems");
	const sub = document.getElementById("coSubtotal");
	const tot = document.getElementById("coTotal");
	if (!el) return;
	el.innerHTML = cart
		.map(
			(i) => `
    <div class="checkout-item">
      <img src="${i.image}" alt="${i.name}" onerror="this.style.display='none'" />
      <div class="checkout-item-info">
        <p class="ci-name">${i.name} x${i.qty}</p>
        <p class="ci-price">&#8369;${(i.price * i.qty).toLocaleString()}</p>
      </div>
    </div>`,
		)
		.join("");
	const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
	if (sub) sub.textContent = `₱${subtotal.toLocaleString()}`;
	if (tot) tot.textContent = `₱${(subtotal + 150).toLocaleString()}`;
}

function placeOrder() {
	if (cart.length === 0) {
		showToast("Your cart is empty!");
		return;
	}

	// Get checkout form fields
	const firstName = document.getElementById("co-first");
	const lastName = document.getElementById("co-last");
	const email = document.getElementById("co-email");
	const phone = document.getElementById("co-phone");
	const address = document.getElementById("co-address");
	const city = document.getElementById("co-city");
	const province = document.getElementById("co-province");

	// Clear previous error styles
	const allFields = [
		firstName,
		lastName,
		email,
		phone,
		address,
		city,
		province,
	];
	allFields.forEach((field) => {
		if (field) {
			field.classList.remove("error");
			const parent = field.closest(".form-group");
			if (parent) {
				const existingError = parent.querySelector(".error-message");
				if (existingError) existingError.remove();
			}
		}
	});

	// Validation
	let isValid = true;
	let errorMessage = "";

	if (!firstName || !firstName.value.trim()) {
		isValid = false;
		errorMessage = "First name is required";
		if (firstName) {
			firstName.classList.add("error");
			const parent = firstName.closest(".form-group");
			if (parent && !parent.querySelector(".error-message")) {
				const errorSpan = document.createElement("span");
				errorSpan.className = "error-message";
				errorSpan.textContent = "First name is required";
				parent.appendChild(errorSpan);
			}
		}
	} else if (!lastName || !lastName.value.trim()) {
		isValid = false;
		errorMessage = "Last name is required";
		if (lastName) {
			lastName.classList.add("error");
			const parent = lastName.closest(".form-group");
			if (parent && !parent.querySelector(".error-message")) {
				const errorSpan = document.createElement("span");
				errorSpan.className = "error-message";
				errorSpan.textContent = "Last name is required";
				parent.appendChild(errorSpan);
			}
		}
	} else if (!email || !email.value.trim()) {
		isValid = false;
		errorMessage = "Email address is required";
		if (email) {
			email.classList.add("error");
			const parent = email.closest(".form-group");
			if (parent && !parent.querySelector(".error-message")) {
				const errorSpan = document.createElement("span");
				errorSpan.className = "error-message";
				errorSpan.textContent = "Email address is required";
				parent.appendChild(errorSpan);
			}
		}
	} else if (!email.value.includes("@") || !email.value.includes(".")) {
		isValid = false;
		errorMessage = "Please enter a valid email address";
		if (email) {
			email.classList.add("error");
			const parent = email.closest(".form-group");
			if (parent && !parent.querySelector(".error-message")) {
				const errorSpan = document.createElement("span");
				errorSpan.className = "error-message";
				errorSpan.textContent =
					"Valid email address required (e.g., name@example.com)";
				parent.appendChild(errorSpan);
			}
		}
	} else if (!phone || !phone.value.trim()) {
		isValid = false;
		errorMessage = "Phone number is required";
		if (phone) {
			phone.classList.add("error");
			const parent = phone.closest(".form-group");
			if (parent && !parent.querySelector(".error-message")) {
				const errorSpan = document.createElement("span");
				errorSpan.className = "error-message";
				errorSpan.textContent = "Phone number is required";
				parent.appendChild(errorSpan);
			}
		}
	} else if (phone.value.trim().length < 10) {
		isValid = false;
		errorMessage = "Please enter a valid phone number";
		if (phone) {
			phone.classList.add("error");
			const parent = phone.closest(".form-group");
			if (parent && !parent.querySelector(".error-message")) {
				const errorSpan = document.createElement("span");
				errorSpan.className = "error-message";
				errorSpan.textContent = "Phone number must be at least 10 digits";
				parent.appendChild(errorSpan);
			}
		}
	} else if (!address || !address.value.trim()) {
		isValid = false;
		errorMessage = "Address is required";
		if (address) {
			address.classList.add("error");
			const parent = address.closest(".form-group");
			if (parent && !parent.querySelector(".error-message")) {
				const errorSpan = document.createElement("span");
				errorSpan.className = "error-message";
				errorSpan.textContent = "Street address is required";
				parent.appendChild(errorSpan);
			}
		}
	} else if (!city || !city.value.trim()) {
		isValid = false;
		errorMessage = "City is required";
		if (city) {
			city.classList.add("error");
			const parent = city.closest(".form-group");
			if (parent && !parent.querySelector(".error-message")) {
				const errorSpan = document.createElement("span");
				errorSpan.className = "error-message";
				errorSpan.textContent = "City is required";
				parent.appendChild(errorSpan);
			}
		}
	} else if (!province || !province.value.trim()) {
		isValid = false;
		errorMessage = "Province is required";
		if (province) {
			province.classList.add("error");
			const parent = province.closest(".form-group");
			if (parent && !parent.querySelector(".error-message")) {
				const errorSpan = document.createElement("span");
				errorSpan.className = "error-message";
				errorSpan.textContent = "Province is required";
				parent.appendChild(errorSpan);
			}
		}
	}

	if (!isValid) {
		showToast(`⚠ ${errorMessage}`);
		return;
	}


	const orderNumber =
		"FYK-" +
		new Date().getFullYear() +
		"-" +
		String(Math.floor(Math.random() * 900) + 100);
	const today = new Date();
	const formattedDate = today.toLocaleDateString("en-PH", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});


	const selectedPay = document.querySelector('input[name="payment"]:checked');
	const paymentMethod = selectedPay
		? selectedPay.value === "gcash"
			? "GCash"
			: selectedPay.value === "cod"
				? "Cash on Delivery"
				: "Card"
		: "GCash";


	const orderItems = cart.map((item) => `${item.name} x${item.qty}`).join(", ");
	const orderTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
	const subtotal = orderTotal;
	const shipping = 150;
	const total = subtotal + shipping;


	const customerName = `${firstName.value.trim()} ${lastName.value.trim()}`;


	ORDERS_DATA.unshift({
		id: orderNumber,
		customer: customerName,
		items: orderItems,
		total: `₱${total.toLocaleString()}`,
		status: "Processing",
		date: formattedDate,
	});


	if (currentUser) {
		const userOrders = JSON.parse(
			localStorage.getItem("fyk_user_orders") || "[]",
		);
		userOrders.unshift({
			id: orderNumber,
			date: formattedDate,
			items: orderItems,
			total: `₱${total.toLocaleString()}`,
			status: "Processing",
		});
		localStorage.setItem("fyk_user_orders", JSON.stringify(userOrders));
	}


	cart = [];
	saveCart();


	closeCartSidebar();

	const successDiv = document.createElement("div");
	successDiv.className = "order-success-message";
	successDiv.innerHTML = `
		<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
			<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
			<polyline points="22 4 12 14.01 9 11.01" />
		</svg>
		<h3>Order Placed!</h3>
		<p>Thank you, ${customerName}!</p>
		<div class="order-id">${orderNumber}</div>
		<p style="font-size: 0.75rem; color: var(--text-3);">
			📦 Est. Delivery: ${new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString("en-PH", { month: "long", day: "numeric", year: "numeric" })}<br>
			💳 ${paymentMethod}
		</p>
		<button class="btn-primary" id="trackOrderBtn" style="font-size: 0.8rem; padding: 0.6rem 1.2rem;">Track Order →</button>
	`;
	document.body.appendChild(successDiv);

	const trackBtn = document.getElementById("trackOrderBtn");
	if (trackBtn) {
		trackBtn.addEventListener("click", () => {
			successDiv.remove();
			showPage("tracking");
			setTimeout(() => {
				const input = document.getElementById("trackingInput");
				if (input) input.value = orderNumber;
				trackOrder();
			}, 100);
		});
	}

	setTimeout(() => {
		if (successDiv && successDiv.parentNode) {
			successDiv.style.opacity = "0";
			setTimeout(() => successDiv.remove(), 300);
		}
	}, 8000);

	showToast(`🎉 Order ${orderNumber} placed! You can track it now.`);

	if (firstName) firstName.value = "";
	if (lastName) lastName.value = "";
	if (email) email.value = "";
	if (phone) phone.value = "";
	if (address) address.value = "";
	if (city) city.value = "";
	if (province) province.value = "";

	setTimeout(() => {
		showPage("home");
	}, 2000);
}

// ==================== SEARCH ==================== //
function toggleSearch() {
	const bar = document.getElementById("searchBar");
	bar.classList.toggle("hidden");
	if (!bar.classList.contains("hidden")) bar.querySelector("input").focus();
}

function handleSearch(val) {
	const dropdown = document.getElementById("searchDropdown");
	if (!val.trim()) {
		dropdown.classList.add("hidden");
		return;
	}
	const results = PRODUCTS.filter(
		(p) =>
			p.name.toLowerCase().includes(val.toLowerCase()) ||
			p.category.toLowerCase().includes(val.toLowerCase()),
	);
	if (results.length === 0) {
		dropdown.innerHTML = `<div style="padding:16px;font-size:0.8rem;color:var(--text-3);font-family:var(--font-condensed);letter-spacing:0.1em;text-transform:uppercase">No results found</div>`;
	} else {
		dropdown.innerHTML = results
			.map(
				(p) => `
      <div class="search-result-item" onclick="toggleSearch(); showProductDetail(${p.id})">
        <img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'" />
        <div><p class="sri-name">${p.name}</p><p class="sri-price">&#8369;${p.price.toLocaleString()}</p></div>
      </div>`,
			)
			.join("");
	}
	dropdown.classList.remove("hidden");
}

document.addEventListener("click", (e) => {
	if (!e.target.closest(".nav-search-wrap")) {
		document.getElementById("searchDropdown")?.classList.add("hidden");
	}
	if (!e.target.closest(".account-btn") && !e.target.closest(".account-menu"))
		closeAccountMenu();
});

// ==================== REVIEWS ==================== //
function renderReviews() {
	const el = document.getElementById("reviewsGrid");
	if (!el) return;
	el.innerHTML = reviews
		.map(
			(r) => `
    <div class="review-card">
      <div class="review-stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
      <p class="review-text">"${r.text}"</p>
      <p class="review-author">${r.name}</p>
      <p class="review-product">${r.product}</p>
    </div>`,
		)
		.join("");
}

function openReviewModal() {
	document.getElementById("reviewModal").classList.remove("hidden");
}
function closeReviewModal() {
	document.getElementById("reviewModal").classList.add("hidden");
}

function setRating(n) {
	currentRating = n;
	document
		.querySelectorAll(".star")
		.forEach((s, i) => s.classList.toggle("active", i < n));
}

function submitReview() {
	const name = document.getElementById("revName")?.value.trim();
	const product = document.getElementById("revProduct")?.value;
	const text = document.getElementById("revText")?.value.trim();
	if (!name || !text || currentRating === 0) {
		showToast("Please fill in all fields and select a rating.");
		return;
	}
	reviews.unshift({ name, product, rating: currentRating, text });
	renderReviews();
	closeReviewModal();
	showToast("Review submitted. Thanks!");
	document.getElementById("revName").value = "";
	document.getElementById("revText").value = "";
	currentRating = 0;
	document
		.querySelectorAll(".star")
		.forEach((s) => s.classList.remove("active"));
}

// ==================== AUTH ==================== //
function toggleAccountMenu() {
	document.getElementById("accountMenu").classList.toggle("hidden");
}
function closeAccountMenu() {
	document.getElementById("accountMenu")?.classList.add("hidden");
}

function updateAccountMenu() {
	const el = document.getElementById("accountMenuContent");
	if (!el) return;
	if (!currentUser) {
		el.innerHTML = `
      <a onclick="closeAccountMenu(); showPage('auth')">Sign In</a>
      <a onclick="closeAccountMenu(); switchAuth('register'); showPage('auth')">Register</a>
      <a onclick="closeAccountMenu(); showPage('tracking')">Track Order</a>`;
	} else if (currentUser.role === "admin") {
		el.innerHTML = `
      <div style="padding:10px 18px;font-family:var(--font-condensed);font-size:0.65rem;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:var(--text-3)">Admin</div>
      <a onclick="closeAccountMenu(); showPage('admin')">Admin Dashboard</a>
      <button onclick="doLogout()">Sign Out</button>`;
	} else {
		el.innerHTML = `
      <div style="padding:10px 18px;font-family:var(--font-condensed);font-size:0.65rem;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:var(--text-3)">${currentUser.name}</div>
      <a onclick="closeAccountMenu(); showPage('dashboard')">My Account</a>
      <a onclick="closeAccountMenu(); showPage('tracking')">Track Order</a>
      <button onclick="doLogout()">Sign Out</button>`;
	}
}

function switchAuth(mode) {
	const login = document.getElementById("authLogin");
	const reg = document.getElementById("authRegister");
	const tabs = document.querySelectorAll(".auth-tab");
	if (mode === "login") {
		login.classList.remove("hidden");
		reg.classList.add("hidden");
		tabs[0].classList.add("active");
		tabs[1].classList.remove("active");
	} else {
		login.classList.add("hidden");
		reg.classList.remove("hidden");
		tabs[0].classList.remove("active");
		tabs[1].classList.add("active");
	}
}

function doLogin() {
	const email = document.getElementById("loginEmail")?.value.trim();
	const pass = document.getElementById("loginPass")?.value;
	const found = [...ACCOUNTS, ...registeredUsers].find(
		(a) => a.email === email && a.password === pass,
	);
	if (!found) {
		showToast("Invalid email or password.");
		return;
	}
	currentUser = { email: found.email, name: found.name, role: found.role };
	localStorage.setItem("fyk_user", JSON.stringify(currentUser));
	updateAccountMenu();
	showToast(`Welcome back, ${found.name}!`);
	if (found.role === "admin") showPage("admin");
	else showPage("dashboard");
}

function doRegister() {
	const first = document.getElementById("regFirst")?.value.trim();
	const last = document.getElementById("regLast")?.value.trim();
	const email = document.getElementById("regEmail")?.value.trim();
	const pass = document.getElementById("regPass")?.value;
	if (!first || !last || !email || !pass) {
		showToast("Please fill in all fields.");
		return;
	}
	if ([...ACCOUNTS, ...registeredUsers].find((a) => a.email === email)) {
		showToast("Email already registered.");
		return;
	}
	const newUser = {
		email,
		password: pass,
		role: "user",
		name: first + " " + last,
	};
	registeredUsers.push(newUser);
	localStorage.setItem("fyk_users", JSON.stringify(registeredUsers));
	currentUser = { email: newUser.email, name: newUser.name, role: "user" };
	localStorage.setItem("fyk_user", JSON.stringify(currentUser));
	updateAccountMenu();
	showToast(`Account created! Welcome, ${first}!`);
	showPage("dashboard");
}

function doLogout() {
	currentUser = null;
	localStorage.removeItem("fyk_user");
	updateAccountMenu();
	showToast("Signed out. See you!");
	showPage("home");
}

// ==================== DASHBOARD ==================== //
function renderDashboard() {
	if (!currentUser) {
		showPage("auth");
		return;
	}
	const el = document.getElementById("dashWelcome");
	if (el) el.textContent = `Welcome back, ${currentUser.name}!`;
	renderUserOrders();
	renderUserProfile();
}

function switchDash(tab) {
	document
		.querySelectorAll("[id^=dash-]")
		.forEach((el) => el.classList.add("hidden"));
	document.getElementById("dash-" + tab)?.classList.remove("hidden");
	document
		.querySelectorAll(".dash-nav-btn")
		.forEach((b) => b.classList.remove("active"));
	event.target.classList.add("active");
}

function renderUserOrders() {
	const el = document.getElementById("ordersList");
	if (!el) return;
	el.innerHTML = `
    <div class="order-row header"><span>Order ID</span><span>Items</span><span>Total</span><span>Status</span></div>
    ${ORDERS_DATA.slice(0, 3)
			.map(
				(o) => `
      <div class="order-row">
        <span style="color:var(--accent);font-family:var(--font-condensed);font-weight:700;letter-spacing:0.08em">${o.id}</span>
        <span>${o.items}</span>
        <span>${o.total}</span>
        <span><span class="order-status status-${o.status.toLowerCase()}">${o.status}</span></span>
      </div>`,
			)
			.join("")}`;
}

function renderUserProfile() {
	const el = document.getElementById("profileContent");
	if (!el || !currentUser) return;
	el.innerHTML = `
    <div style="max-width:400px;display:flex;flex-direction:column;gap:14px">
      <div class="form-group"><label>Name</label><input type="text" value="${currentUser.name}" /></div>
      <div class="form-group"><label>Email</label><input type="email" value="${currentUser.email}" /></div>
      <div class="form-group"><label>New Password</label><input type="password" placeholder="Leave blank to keep current" /></div>
      <button class="btn-primary" onclick="showToast('Profile updated!')">Save Changes</button>
    </div>`;
}

// ==================== ADMIN ==================== //
function renderAdminOverview() {
	renderAdminRecentOrders();
	renderInventoryTable();
	renderAdminOrdersTable();
	renderSuppliersTable();
	renderUsersTable();
	renderSalesChart();
}

function switchAdmin(panel) {
	document
		.querySelectorAll(".admin-panel")
		.forEach((p) => p.classList.add("hidden"));
	document.getElementById("admin-" + panel)?.classList.remove("hidden");
	document
		.querySelectorAll(".admin-nav-btn")
		.forEach((b) => b.classList.remove("active"));
	event.target.classList.add("active");
}

function renderAdminRecentOrders() {
	const el = document.getElementById("adminRecentOrders");
	if (!el) return;
	el.innerHTML = `
    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
        <tbody>
          ${ORDERS_DATA.slice(0, 5)
						.map(
							(o) => `
            <tr>
              <td style="color:var(--accent);font-family:var(--font-condensed);font-weight:700;letter-spacing:0.08em">${o.id}</td>
              <td>${o.customer}</td><td>${o.items}</td><td>${o.total}</td>
              <td><span class="order-status status-${o.status.toLowerCase()}">${o.status}</span></td>
              <td>${o.date}</td>
            </tr>`,
						)
						.join("")}
        </tbody>
      </table>
    </div>`;
}

function renderInventoryTable() {
	const el = document.getElementById("inventoryTable");
	if (!el) return;
	el.innerHTML = `
    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th></tr></thead>
        <tbody>
          ${PRODUCTS.map((p) => {
						const sc =
							p.stock === 0
								? "stock-out"
								: p.stock <= 10
									? "stock-low"
									: "stock-ok";
						const sl =
							p.stock === 0
								? "Out of Stock"
								: p.stock <= 10
									? "Low Stock"
									: "In Stock";
						return `<tr>
              <td style="font-weight:600;color:var(--text)">${p.name}</td>
              <td>${p.category}</td>
              <td>₱${p.price.toLocaleString()}</td>
              <td class="${sc}">${p.stock} units</td>
              <td><span class="order-status status-${p.stock === 0 ? "processing" : p.stock <= 10 ? "shipped" : "delivered"}">${sl}</span></td>
            </tr>`;
					}).join("")}
        </tbody>
      </table>
    </div>`;
}

function renderAdminOrdersTable() {
	const el = document.getElementById("adminOrdersTable");
	if (!el) return;
	el.innerHTML = `
    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th><th>Action</th></tr></thead>
        <tbody>
          ${ORDERS_DATA.map(
						(o) => `
            <tr>
              <td style="color:var(--accent);font-family:var(--font-condensed);font-weight:700;letter-spacing:0.08em">${o.id}</td>
              <td>${o.customer}</td><td>${o.items}</td><td>${o.total}</td>
              <td><span class="order-status status-${o.status.toLowerCase()}">${o.status}</span></td>
              <td>${o.date}</td>
              <td><button class="btn-outline sm" onclick="showToast('Status updated!')">Update</button></td>
            </tr>`,
					).join("")}
        </tbody>
      </table>
    </div>`;
}

function renderSuppliersTable() {
	const el = document.getElementById("suppliersTable");
	if (!el) return;
	el.innerHTML = `
    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead><tr><th>Supplier</th><th>Materials</th><th>Location</th><th>Certification</th><th>Lead Time</th><th>Status</th></tr></thead>
        <tbody>
          ${SUPPLIERS_DATA.map(
						(s) => `
            <tr>
              <td style="font-weight:600;color:var(--text)">${s.name}</td>
              <td>${s.materials}</td><td>${s.location}</td><td>${s.cert}</td>
              <td>${s.leadDays} days</td>
              <td><span class="order-status status-delivered">${s.status}</span></td>
            </tr>`,
					).join("")}
        </tbody>
      </table>
    </div>`;
}

function renderUsersTable() {
	const el = document.getElementById("usersTable");
	if (!el) return;
	const allUsers = [
		...USERS_DATA,
		...registeredUsers
			.filter((u) => u.role !== "admin")
			.map((u) => ({
				name: u.name,
				email: u.email,
				role: "Customer",
				orders: 0,
				joined: "2025",
				status: "Active",
			})),
	];
	el.innerHTML = `
    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Orders</th><th>Joined</th><th>Status</th></tr></thead>
        <tbody>
          ${allUsers
						.map(
							(u) => `
            <tr>
              <td style="font-weight:600;color:var(--text)">${u.name}</td>
              <td>${u.email}</td>
              <td style="font-family:var(--font-condensed);font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:${u.role === "Admin" ? "var(--accent)" : "var(--text-3)"}">${u.role}</td>
              <td>${u.orders}</td><td>${u.joined}</td>
              <td><span class="order-status status-delivered">${u.status}</span></td>
            </tr>`,
						)
						.join("")}
        </tbody>
      </table>
    </div>`;
}

function renderSalesChart() {
	const el = document.getElementById("salesChart");
	if (!el) return;
	const data = [
		{ name: "FYK Street Hoodie", amount: 28768, pct: 100 },
		{ name: "FYK Denim Jacket", amount: 23382, pct: 81 },
		{ name: "FYK Cargo Pants", amount: 18380, pct: 64 },
		{ name: "FYK Essential Tee", amount: 10166, pct: 35 },
		{ name: "FYK Cap", amount: 3554, pct: 12 },
	];
	el.innerHTML = data
		.map(
			(s) => `
    <div class="sales-bar-row">
      <span class="sales-bar-label">${s.name}</span>
      <div class="sales-bar-track">
        <div class="sales-bar-fill" style="width:${s.pct}%">&#8369;${s.amount.toLocaleString()}</div>
      </div>
    </div>`,
		)
		.join("");
}

// ==================== CONTACT ==================== //
function submitContact(e) {
	e.preventDefault();
	showToast("Message sent! We'll reply within 24hrs.");
	e.target.reset();
}

// ==================== TRACKING ==================== //
function trackOrder() {
	const input = document.getElementById("trackingInput")?.value.trim();
	const resultEl = document.getElementById("trackingResult");
	if (!input) {
		resultEl.innerHTML = `<p class="muted">Please enter an order ID.</p>`;
		return;
	}
	const order = ORDERS_DATA.find(
		(o) => o.id.toLowerCase() === input.toLowerCase(),
	);
	if (!order) {
		resultEl.innerHTML = `<div style="margin-top:20px;padding:24px;background:var(--bg-2);border:1px solid var(--border)"><p style="color:var(--text-2)">No order found for <strong style="color:var(--text)">${input}</strong>. Please check the order ID.</p></div>`;
		return;
	}
	const steps = [
		{ label: "Order Placed", sub: order.date, state: "done" },
		{
			label: "Processing",
			sub: "Preparing your items",
			state:
				order.status === "Processing"
					? "current"
					: order.status !== "Shipped" && order.status !== "Delivered"
						? "pending"
						: "done",
		},
		{
			label: "Shipped",
			sub: "On its way to you",
			state:
				order.status === "Shipped"
					? "current"
					: order.status === "Delivered"
						? "done"
						: "pending",
		},
		{
			label: "Delivered",
			sub: "Enjoy your FYK gear!",
			state: order.status === "Delivered" ? "done" : "pending",
		},
	];
	resultEl.innerHTML = `
    <div style="margin-top:30px;padding:28px;background:var(--bg-2);border:1px solid var(--border-2)">
      <div style="display:flex;justify-content:space-between;margin-bottom:24px;flex-wrap:wrap;gap:12px">
        <div><p style="font-family:var(--font-condensed);font-size:0.62rem;font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:var(--text-3);margin-bottom:4px">Order ID</p><p style="font-family:var(--font-condensed);font-weight:700;font-size:1rem;color:var(--accent)">${order.id}</p></div>
        <div><p style="font-family:var(--font-condensed);font-size:0.62rem;font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:var(--text-3);margin-bottom:4px">Customer</p><p style="font-size:0.88rem;color:var(--text-2)">${order.customer}</p></div>
        <div><p style="font-family:var(--font-condensed);font-size:0.62rem;font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:var(--text-3);margin-bottom:4px">Total</p><p style="font-family:var(--font-display);font-size:1.4rem;color:var(--text)">${order.total}</p></div>
      </div>
      <div class="tracking-steps">
        ${steps
					.map(
						(s) => `
          <div class="tracking-step">
            <div class="step-dot ${s.state}">${s.state === "done" ? "&#x2713;" : s.state === "current" ? "&#x25CF;" : "&bull;"}</div>
            <div class="step-info"><h4>${s.label}</h4><p>${s.sub}</p></div>
          </div>`,
					)
					.join("")}
      </div>
    </div>`;
}

// ==================== MOBILE NAV ==================== //
function toggleMobileNav() {
	document.getElementById("mobileDrawer").classList.toggle("hidden");
	document.getElementById("mobileOverlay").classList.toggle("hidden");
}

// ==================== TOAST ==================== //
function showToast(msg) {
	const toast = document.getElementById("toast");
	toast.textContent = msg;
	toast.classList.add("show");
	setTimeout(() => toast.classList.remove("show"), 3200);
}

// ==================== SCROLL ==================== //
window.addEventListener("scroll", () => {
	const nb = document.getElementById("navbar");
	if (nb)
		nb.style.boxShadow =
			window.scrollY > 10 ? "0 2px 30px rgba(0,0,0,0.5)" : "none";
});
