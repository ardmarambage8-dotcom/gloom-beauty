const products = [
    // HAIR CARE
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
        category: "hair",
        tag: "Hair Care",
        name: "Keratin Repair Hair Mask",
        desc: "Deep conditioning mask for dry and damaged hair with long-lasting softness.",
        price: "LKR 2,200",
        shades: [],
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },

    // NAIL CARE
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
        category: "nail",
        tag: "Nail Care",
        name: "Cuticle Care & Nail Oil",
        desc: "Nourishes dry cuticles and helps nails grow stronger and healthier.",
        price: "LKR 780",
        shades: [],
        image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },

    // SKIN CARE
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
        category: "skin",
        tag: "Skincare",
        name: "Vitamin C Brightening Serum",
        desc: "Helps reduce dullness and leaves skin glowing with a smooth texture.",
        price: "LKR 2,400",
        shades: [],
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },

    // LEGS & BODY CARE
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
        category: "leg",
        tag: "Legs & Body",
        name: "Exfoliating Sugar Body Scrub",
        desc: "Gently buffs away dead skin cells for soft, radiant legs and arms.",
        price: "LKR 1,350",
        shades: [],
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },

    // LIP CARE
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
        category: "lip",
        tag: "Lips",
        name: "Hydrating Lip Gloss",
        desc: "High-shine plumping lip gloss enriched with Vitamin E for soft lips.",
        price: "LKR 850",
        shades: ["#f472b6", "#fb7185", "#fca5a5"],
        image: "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },

    // UNDERARMS & INTIMATE CARE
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
        category: "intimate",
        tag: "Underarms & Intimate",
        name: "pH-Balanced Intimate Hygiene Wash",
        desc: "Soap-free, mild daily wash formulated with lactic acid for all-day freshness.",
        price: "LKR 1,750",
        shades: [],
        image: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },
    {
        category: "intimate",
        tag: "Underarms & Intimate",
        name: "Sensitive Hair Removal Cream",
        desc: "Painless and gentle hair removal enriched with Aloe Vera for smooth sensitive areas.",
        price: "LKR 1,250",
        shades: [],
        image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },

    // PERFUMES & BODY MIST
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
        category: "perfume",
        tag: "Perfumes & Mist",
        name: "Alcohol-Free Roll-On Deodorant",
        desc: "48-hour odor protection with a gentle powdery scent that keeps skin soft.",
        price: "LKR 690",
        shades: [],
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },

    // MAKEUP & TOOLS
    {
        category: "makeup",
        tag: "Makeup & Tools",
        name: "Soft Glow BB Cream SPF 30",
        desc: "Lightweight natural coverage that evens skin tone and protects from sun.",
        price: "LKR 1,600",
        shades: ["#f3d2b3", "#e0b68b", "#c69265"],
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    },
    {
        category: "makeup",
        tag: "Makeup & Tools",
        name: "Pro Makeup Brush Set (12 Pcs)",
        desc: "Ultra-soft synthetic brushes for foundation, blush, eyeshadow, and blending.",
        price: "LKR 1,450",
        shades: [],
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
        link: "https://www.daraz.lk/"
    }
];

function renderProducts(list) {
    const grid = document.getElementById("productGrid");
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
                    <span class="cat-tag">${item.tag}</span>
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
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    if (category === "all") {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// Initial Load
renderProducts(products);

// ==========================================
// AUTO PROMO BANNER SLIDER
// ==========================================
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
    if (slides.length === 0) return;
    slides.forEach((s, i) => {
        s.classList.toggle("active", i === index);
    });
    dots.forEach((d, i) => {
        d.classList.toggle("active", i === index);
    });
    currentSlide = index;
}

function goToSlide(index) {
    showSlide(index);
}

// Auto switch every 4 seconds
setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}, 4000);