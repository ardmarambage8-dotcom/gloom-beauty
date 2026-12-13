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

// ==========================================
// 2. DEFAULT SAMPLE PRODUCTS
// ==========================================
const defaultProducts = [
    {
        category: "hair",
        tag: "Hair Care",
        name: "Argan Oil Hair Serum",
        desc: "Smooths frizz, adds silky shine, and protects hair from heat styling.",
        price: "LKR 1,850",
        shades: [],
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },
    {
        category: "nail",
        tag: "Nail Care",
        name: "Glossy Gel Nail Polish Set",
        desc: "Chip-resistant, fast-drying salon finish nail polish in trendy pastel & bold colors.",
        price: "LKR 950",
        shades: ["#ff4d6d", "#f4a261", "#a855f7", "#fbcfe8"],
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },
    {
        category: "skin",
        tag: "Skincare",
        name: "Gentle Foaming Face Wash",
        desc: "Removes oil and impurities gently while keeping skin fresh and hydrated.",
        price: "LKR 1,450",
        shades: [],
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },
    {
        category: "leg",
        tag: "Legs & Body",
        name: "Shea Butter Body Lotion",
        desc: "Rich moisturizing lotion for silky smooth legs and glowing skin all day.",
        price: "LKR 1,650",
        shades: [],
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },
    {
        category: "lip",
        tag: "Lips",
        name: "Velvet Matte Lip Color",
        desc: "Long-lasting, non-drying matte finish available in flattering everyday shades.",
        price: "LKR 1,100",
        shades: ["#b91c1c", "#db2777", "#e11d48", "#c2410c"],
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },
    {
        category: "intimate",
        tag: "Underarms & Intimate",
        name: "Gentle Underarm Brightening Cream",
        desc: "Helps soothe and even out dark underarms and inner thighs with gentle Vitamin B3.",
        price: "LKR 1,550",
        shades: [],
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },
    {
        category: "perfume",
        tag: "Perfumes & Mist",
        name: "Floral Vanilla Body Mist",
        desc: "Light, sweet, and long-lasting everyday fragrance mist perfect for tropical weather.",
        price: "LKR 2,100",
        shades: [],
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },
    {
        category: "makeup",
        tag: "Makeup & Tools",
        name: "Soft Glow BB Cream SPF 30",
        desc: "Lightweight natural coverage that evens skin tone and protects from sun.",
        price: "LKR 1,600",
        shades: ["#f3d2b3", "#e0b68b", "#c69265"],
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    }
];

let allProducts = [...defaultProducts];
let activeCategory = "all";

// ==========================================
// 3. MAIN STOREFRONT LOGIC (index.html)
// ==========================================
function renderProducts(list) {
    const grid = document.getElementById("productGrid");
    if (!grid) return;
    grid.innerHTML = "";

    list.forEach(item => {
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
            <div class="product-card">
                <div class="img-wrap">
                    <span class="cat-tag">${item.tag || CATEGORY_LABELS[item.category] || "Beauty"}</span>
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="card-body">
                    <div>
                        <h3>${item.name}</h3>
                        <p class="card-desc">${item.desc}</p>
                        ${shadesHTML}
                    </div>
                    <div class="card-footer">
                        <span class="price">${item.price}</span>
                        <a href="${item.link}" target="_blank" class="btn-buy">Buy on Daraz →</a>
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
    renderProducts(allProducts);

    if (db) {
        db.ref("gloom_products").on("value", (snapshot) => {
            const customItems = [];
            snapshot.forEach((child) => {
                customItems.push(child.val());
            });
            // Show newest custom items first, followed by defaults
            allProducts = [...customItems.reverse(), ...defaultProducts];
            if (activeCategory === "all") {
                renderProducts(allProducts);
            } else {
                renderProducts(allProducts.filter(p => p.category === activeCategory));
            }
        });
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
            listEl.innerHTML = `<p style="color: #7e6688; font-size: 0.9rem;">No custom products added yet. Use the form on the left to add your first item!</p>`;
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