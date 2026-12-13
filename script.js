// ==========================================
// 1. CONFIGURATION
// ==========================================
const FIREBASE_DB_URL = "https://tecpro-web-default-rtdb.asia-southeast1.firebasedatabase.app";
const ADMIN_PASSWORD = "gloom2026"; // Change your admin password here

const CATEGORY_LABELS = {
    hair: "Hair Care",
    nail: "Nail Care",
    skin: "Skincare",
    leg: "Legs & Body",
    lip: "Lips",
    intimate: "Underarms & Intimate",
    perfume: "Perfumes & Mist",
    makeup: "Makeup & Tools"
};

// Initialize Firebase
let db = null;
if (typeof firebase !== "undefined") {
    firebase.initializeApp({ databaseURL: FIREBASE_DB_URL });
    db = firebase.database();
}

let allProducts = [];
let activeCategory = "all";

// ==========================================
// 2. PRODUCT DETAIL MODAL (POPUP)
// ==========================================
function ensureProductModal() {
    if (document.getElementById("productModal")) return;
    const modalHTML = `
        <div id="productModal" class="prod-modal-overlay" onclick="if(event.target === this) closeProductModal()">
            <div class="prod-modal-box">
                <button class="modal-close-btn" onclick="closeProductModal()" title="Close">✕</button>
                <div class="modal-content-grid">
                    <div class="modal-img-wrap">
                        <span id="modalCatTag" class="cat-tag">Beauty</span>
                        <img id="modalImg" src="" alt="">
                    </div>
                    <div class="modal-info">
                        <h2 id="modalTitle"></h2>
                        <div id="modalPrice" class="modal-price"></div>
                        <div id="modalShades" class="shades-row"></div>
                        <div class="modal-desc-wrap">
                            <p id="modalDesc"></p>
                        </div>
                        <div class="modal-actions">
                            <button onclick="closeProductModal()" class="btn-modal-back">← Back</button>
                            <a id="modalBuyLink" href="#" target="_blank" class="btn-modal-buy">Buy on Daraz →</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHTML);
}

function openProductModal(index) {
    ensureProductModal();
    const item = allProducts[index];
    if (!item) return;

    document.getElementById("modalCatTag").innerText = item.tag || CATEGORY_LABELS[item.category] || "Beauty";
    document.getElementById("modalImg").src = item.image;
    document.getElementById("modalImg").alt = item.name;
    document.getElementById("modalTitle").innerText = item.name;
    document.getElementById("modalPrice").innerText = item.price;
    document.getElementById("modalDesc").innerText = item.desc;
    document.getElementById("modalBuyLink").href = item.link;

    const shadesEl = document.getElementById("modalShades");
    if (item.shades && item.shades.length > 0) {
        const dots = item.shades.map(color => `<span class="shade-dot" style="background:${color};"></span>`).join("");
        shadesEl.innerHTML = `<span class="shades-label">Available Shades:</span> ${dots}`;
        shadesEl.style.display = "flex";
    } else {
        shadesEl.style.display = "none";
    }

    document.getElementById("productModal").classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeProductModal() {
    const modal = document.getElementById("productModal");
    if (modal) modal.classList.remove("open");
    document.body.style.overflow = "";
}

// ==========================================
// 3. MAIN STOREFRONT LOGIC (index.html)
// ==========================================
function renderProducts(list) {
    const grid = document.getElementById("productGrid");
    if (!grid) return;
    grid.innerHTML = "";

    if (list.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #6b5375; padding: 40px 20px; font-size: 0.95rem;">No products added yet. Log in to the <strong>Admin Panel</strong> to publish your first beauty item! ✨</p>`;
        return;
    }

    list.forEach(item => {
        const originalIndex = allProducts.indexOf(item);
        let shadesHTML = "";
        if (item.shades && item.shades.length > 0) {
            const dots = item.shades.map(color => `<span class="shade-dot" style="background:${color};"></span>`).join("");
            shadesHTML = `
                <div class="shades-row">
                    <span class="shades-label">Shades:</span>
                    ${dots}
                </div>
            `;
        }

        const card = `
            <div class="product-card" onclick="openProductModal(${originalIndex})">
                <div class="img-wrap">
                    <span class="cat-tag">${item.tag || CATEGORY_LABELS[item.category] || "Beauty"}</span>
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="card-body">
                    <div>
                        <h3>${item.name}</h3>
                        <p class="card-desc desc-clamp">${item.desc}</p>
                        ${shadesHTML}
                    </div>
                    <div class="card-footer">
                        <span class="price">${item.price}</span>
                        <a href="${item.link}" target="_blank" class="btn-buy" onclick="event.stopPropagation()">Buy on Daraz →</a>
                    </div>
                </div>
            </div>
        `;
        grid.insertAdjacentHTML("beforeend", card);
    });
}

function filterProducts(category, btn) {
    activeCategory = category;
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");

    if (category === "all") {
        renderProducts(allProducts);
    } else {
        renderProducts(allProducts.filter(p => p.category === category));
    }
}

// Listen to Firebase for live added products
if (document.getElementById("productGrid")) {
    if (db) {
        db.ref("gloom_products").on("value", (snapshot) => {
            const customItems = [];
            snapshot.forEach((child) => {
                customItems.push(child.val());
            });
            allProducts = customItems.reverse();
            if (activeCategory === "all") {
                renderProducts(allProducts);
            } else {
                renderProducts(allProducts.filter(p => p.category === activeCategory));
            }
        });
    } else {
        renderProducts([]);
    }
}

// ==========================================
// 4. AUTO PROMO BANNER SLIDER
// ==========================================
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
    if (slides.length === 0) return;
    slides.forEach((s, i) => s.classList.toggle("active", i === index));
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
    currentSlide = index;
}

function goToSlide(index) {
    showSlide(index);
}

if (slides.length > 0) {
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 4000);
}

// ==========================================
// 5. ADMIN PANEL LOGIC (admin.html)
// ==========================================
function checkGloomLogin() {
    const pass = document.getElementById("adminPass").value;
    if (pass === ADMIN_PASSWORD) {
        sessionStorage.setItem("gloom_admin", "true");
        showGloomDashboard();
    } else {
        document.getElementById("loginError").innerText = "Incorrect password! Try again.";
    }
}

function logoutGloom() {
    sessionStorage.removeItem("gloom_admin");
    location.reload();
}

function showGloomDashboard() {
    const loginScreen = document.getElementById("loginScreen");
    const dashboard = document.getElementById("adminDashboard");
    if (loginScreen && dashboard) {
        loginScreen.style.display = "none";
        dashboard.style.display = "block";
        loadGloomAdminList();
    }
}

if (document.getElementById("adminDashboard") && sessionStorage.getItem("gloom_admin") === "true") {
    showGloomDashboard();
}

function loadGloomAdminList() {
    const listEl = document.getElementById("adminProductList");
    const countBadge = document.getElementById("prodCountBadge");
    if (!listEl || !db) return;

    db.ref("gloom_products").on("value", (snapshot) => {
        listEl.innerHTML = "";
        let count = 0;
        const items = [];

        snapshot.forEach((child) => {
            count++;
            items.push({ key: child.key, ...child.val() });
        });

        countBadge.innerText = `${count} Items`;

        if (count === 0) {
            listEl.innerHTML = `<p style="color: #7e6688; font-size: 0.9rem;">No products added yet. Use the form on the left to add your first item!</p>`;
            return;
        }

        items.reverse().forEach((prod) => {
            listEl.insertAdjacentHTML("beforeend", `
                <div class="admin-prod-item">
                    <div class="admin-prod-info">
                        <img src="${prod.image}" alt="${prod.name}">
                        <div>
                            <h4>${prod.name}</h4>
                            <p>${prod.tag} • ${prod.price}</p>
                        </div>
                    </div>
                    <button onclick="deleteGloomProduct('${prod.key}')" class="btn-del">Delete</button>
                </div>
            `);
        });
    });
}

const gloomForm = document.getElementById("gloomProductForm");
if (gloomForm && db) {
    gloomForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const btn = document.getElementById("saveProdBtn");
        btn.innerText = "Publishing...";
        btn.disabled = true;

        const category = document.getElementById("pCategory").value;
        const shadesRaw = document.getElementById("pShades").value.trim();
        const shades = shadesRaw ? shadesRaw.split(",").map(s => s.trim()).filter(Boolean) : [];

        db.ref("gloom_products").push({
            category: category,
            tag: CATEGORY_LABELS[category],
            name: document.getElementById("pName").value.trim(),
            price: document.getElementById("pPrice").value.trim(),
            desc: document.getElementById("pDesc").value.trim(),
            image: document.getElementById("pImage").value.trim(),
            link: document.getElementById("pLink").value.trim(),
            shades: shades
        }).then(() => {
            alert("Product published to Gloom website! ✨");
            gloomForm.reset();
            btn.innerText = "Publish to Gloom ✨";
            btn.disabled = false;
        }).catch((err) => {
            alert("Error: " + err.message);
            btn.innerText = "Publish to Gloom ✨";
            btn.disabled = false;
        });
    });
}

function deleteGloomProduct(key) {
    if (confirm("Are you sure you want to delete this product?")) {
        db.ref("gloom_products/" + key).remove();
    }
}