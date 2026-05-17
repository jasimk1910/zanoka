// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close menu on link click
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
});

// Change navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Reveal elements on scroll (intersection observer for premium feel)
const revealElements = document.querySelectorAll('.service-card, .category, .feature-list li, .gallery-item, .review-card, .essential-card');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
};

const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    revealObserver.observe(el);
});

// Interactive Menu Logic
const fallbackMenuData = [
    {
        category: "Welcome Drinks",
        items: [
            { name: "Seasonal Milk Juices", type: "Drinks" },
            { name: "Brue Coffee", type: "Drinks" },
            { name: "Fresh Juices (Live)", type: "Drinks" },
            { name: "Grape Ball", type: "Drinks" },
            { name: "Hot Badam", type: "Drinks" },
            { name: "Mocktails", type: "Drinks" },
            { name: "Mojitos (Live)", type: "Drinks" },
            { name: "Special Pumpkin Juice", type: "Drinks" },
            { name: "Tender Coconut Shake", type: "Drinks" }
        ]
    },
    {
        category: "Starters",
        items: [
            { name: "Chicken Honey Stick", type: "Non-Veg" },
            { name: "Kofta", type: "Non-Veg" },
            { name: "Lollypop", type: "Non-Veg" },
            { name: "Nuggets", type: "Non-Veg" },
            { name: "Pops", type: "Non-Veg" },
            { name: "Crab Claw", type: "Non-Veg" },
            { name: "Dragon Chicken", type: "Non-Veg" },
            { name: "Fish Fingers", type: "Non-Veg" },
            { name: "Prawns Stick", type: "Non-Veg" },
            { name: "Sweet Corn Chicken Soup", type: "Non-Veg" },
            { name: "Sweet Corn Veg Soup", type: "Veg" }
        ]
    },
    {
        category: "Bread Station",
        items: [
            { name: "Appam", type: "Veg" },
            { name: "Battora", type: "Veg" },
            { name: "Kann Vecha Pathiri", type: "Veg" },
            { name: "Kuboos", type: "Veg" },
            { name: "Butter/Garlic Naan", type: "Veg" },
            { name: "Chappathi", type: "Veg" },
            { name: "Coin Porotta", type: "Veg" },
            { name: "Mutta Surka", type: "Non-Veg" },
            { name: "Nice Pathiri", type: "Veg" },
            { name: "Dosa Counter", type: "Veg" },
            { name: "Ghee Pathal", type: "Veg" },
            { name: "Puttu Counter", type: "Veg" },
            { name: "Rumali/Tandoori Rotti", type: "Veg" },
            { name: "Idiyappam", type: "Veg" }
        ]
    },
    {
        category: "Rice Items",
        items: [
            { name: "Beef Hyderabadi Biriyani", type: "Non-Veg" },
            { name: "Chicken Hyderabadi Biriyani", type: "Non-Veg" },
            { name: "Beef Dum Biriyani", type: "Non-Veg" },
            { name: "Chemmeen Biriyani", type: "Non-Veg" },
            { name: "Chicken Lagon Dum Biriyani", type: "Non-Veg" },
            { name: "Fish Biriyani", type: "Non-Veg" },
            { name: "Mutton Hyderabadi Biriyani", type: "Non-Veg" },
            { name: "Chicken Fried Rice", type: "Non-Veg" },
            { name: "Veg Fried Rice", type: "Veg" },
            { name: "Egg Fried Rice", type: "Non-Veg" },
            { name: "Mixed Fried Rice", type: "Non-Veg" },
            { name: "Chicken Kabili Rice", type: "Non-Veg" },
            { name: "Beef Kabili Rice", type: "Non-Veg" },
            { name: "Mutton Kabili Rice", type: "Non-Veg" },
            { name: "Ghee Rice", type: "Veg" },
            { name: "Ishthambul Special Rice", type: "Non-Veg" },
            { name: "Kabab Rice", type: "Non-Veg" },
            { name: "Kabsa", type: "Non-Veg" },
            { name: "Kashmiri Pulav", type: "Veg" },
            { name: "Majboos", type: "Non-Veg" },
            { name: "Mandhi", type: "Non-Veg" },
            { name: "Seafood Special Rice", type: "Non-Veg" },
            { name: "Tikka Special Rice", type: "Non-Veg" },
            { name: "Zurbiyani", type: "Non-Veg" },
            { name: "Zaika Special Rice", type: "Non-Veg" }
        ]
    },
    {
        category: "Gravy & Semi-Gravy",
        items: [
            { name: "Butter Chicken", type: "Non-Veg" },
            { name: "Chettinadu Chicken", type: "Non-Veg" },
            { name: "Kanthari Chicken", type: "Non-Veg" },
            { name: "Malabari Chicken", type: "Non-Veg" },
            { name: "Chicken Stew", type: "Non-Veg" },
            { name: "Chilly Chicken", type: "Non-Veg" },
            { name: "Pepper Chicken", type: "Non-Veg" },
            { name: "Fish Moly", type: "Non-Veg" },
            { name: "Mango Fish Curry", type: "Non-Veg" },
            { name: "Mutton Chaps", type: "Non-Veg" },
            { name: "Mutton Stew", type: "Non-Veg" },
            { name: "Beef Roast", type: "Non-Veg" },
            { name: "Beef Ularthiyathu", type: "Non-Veg" },
            { name: "Chilly Gobi", type: "Veg" },
            { name: "Veg Kuruma", type: "Veg" },
            { name: "Mushroom Masala", type: "Veg" }
        ]
    },
    {
        category: "Dry Items",
        items: [
            { name: "Alfaham", type: "Non-Veg" },
            { name: "Beef Chilly", type: "Non-Veg" },
            { name: "Beef Kondattom", type: "Non-Veg" },
            { name: "Broasted Chicken", type: "Non-Veg" },
            { name: "Chicken Tikka", type: "Non-Veg" },
            { name: "Fish Fry", type: "Non-Veg" },
            { name: "Grilled Fish", type: "Non-Veg" },
            { name: "Kethal Chicken", type: "Non-Veg" },
            { name: "Steamed Mutton", type: "Non-Veg" }
        ]
    },
    {
        category: "Traditional Sadya",
        items: [
            { name: "Rice", type: "Veg" },
            { name: "Achar", type: "Veg" },
            { name: "Aviyal", type: "Veg" },
            { name: "Kichadi", type: "Veg" },
            { name: "Thoran", type: "Veg" },
            { name: "Sambar", type: "Veg" },
            { name: "Payasam", type: "Veg" },
            { name: "Other Sadya Items", type: "Veg" }
        ]
    },
    {
        category: "Pasta & Spaghetti",
        items: [
            { name: "Chicken Red/White Sauce Pasta", type: "Non-Veg" },
            { name: "Veg Red/White Sauce Pasta", type: "Veg" },
            { name: "Schezwan Noodles", type: "Veg" },
            { name: "Prawns Noodles", type: "Non-Veg" },
            { name: "Mixed Noodles", type: "Non-Veg" }
        ]
    },
    {
        category: "Salad Bar",
        items: [
            { name: "Chicken Apple Salad", type: "Non-Veg" },
            { name: "Russian Salad", type: "Veg" },
            { name: "Dates Pickle", type: "Veg" },
            { name: "Sweet Chilly Pickle", type: "Veg" },
            { name: "Macaroni Salad", type: "Veg" },
            { name: "Pineapple Chat", type: "Veg" }
        ]
    },
    {
        category: "Desserts & Accompaniments",
        items: [
            { name: "Brownie", type: "Veg" },
            { name: "Baklawa", type: "Veg" },
            { name: "Kunafa", type: "Veg" },
            { name: "Carrot Halwa", type: "Veg" },
            { name: "Gulab Jamun", type: "Veg" },
            { name: "Stone Ice Cream", type: "Veg" },
            { name: "Tres Leches", type: "Veg" },
            { name: "Cotton Candy", type: "Veg" },
            { name: "Popcorn", type: "Veg" },
            { name: "Sulimanies (Live)", type: "Drinks" }
        ]
    }
];

let menuData = [];

async function loadSupabaseMenu(activeFilter, searchQuery) {
    try {
        if (!window.supabaseClient) {
            console.error("Supabase client not initialized.");
            menuData = fallbackMenuData;
            renderMenu(activeFilter, searchQuery);
            return;
        }

        const { data, error } = await window.supabaseClient
            .from('menu')
            .select('*');

        console.log("Fetched menu data from Supabase:", data);

        if (error) throw error;
        
        // Always initialize data with fallback items so old elements don't suddenly vanish
        const grouped = {};
        fallbackMenuData.forEach(catData => {
            const catName = catData.category;
            grouped[catName] = { category: catName, items: [...catData.items] };
        });

        if (data && data.length > 0) {
            // Push new items fetched from Supabase
            data.forEach(item => {
                let cat = item.category;
                if (!cat || String(cat).trim() === "null" || String(cat).trim() === "") {
                    cat = "Other Items";
                }

                if(!grouped[cat]) {
                    grouped[cat] = { category: cat, items: [] };
                }
                grouped[cat].items.push(item);
            });
        }
        
        // Map the result to an array
        menuData = Object.values(grouped);
        
        // Trigger initial render
        renderMenu(activeFilter, searchQuery);

    } catch (e) {
        console.error("Failed to load menu from Supabase, using local fallback:", e);
        menuData = fallbackMenuData;
        renderMenu(activeFilter, searchQuery);
    }
}

const getTypeIcon = (type) => {
    if (!type || String(type).trim() === "null") return '';
    const t = String(type).toLowerCase();
    switch(t) {
        case 'veg': return '<span class="type-icon" style="color: #4ade80;">🌱</span>';
        case 'non-veg': return '<span class="type-icon" style="color: #f87171;">🍗</span>';
        case 'drinks': return '<span class="type-icon" style="color: #60a5fa;">🥤</span>';
        default: return '';
    }
};

const renderMenu = (filterType, searchQuery) => {
    const container = document.getElementById('menu-accordion');
    if (!container) return;
    container.innerHTML = '';

    menuData.forEach(categoryData => {
        // Filter items within the category
        const filteredItems = categoryData.items.filter(item => {
            let matchesType = false;
            if (filterType === 'All') {
                matchesType = true;
            } else if (item.type && String(item.type).trim() !== "null") {
                matchesType = String(item.type).toLowerCase() === filterType.toLowerCase();
            }

            const itemName = item.name || '';
            const matchesSearch = itemName.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesType && matchesSearch;
        });

        // Skip category if it has no items matching the filters
        if (filteredItems.length === 0) return;

        // Create elements
        const accordionItem = document.createElement('div');
        accordionItem.className = 'accordion-item';

        const header = document.createElement('button');
        header.className = 'accordion-header';
        header.innerHTML = `${categoryData.category} <span class="accordion-icon">▼</span>`;

        const content = document.createElement('div');
        content.className = 'accordion-content';

        const list = document.createElement('ul');
        list.className = 'menu-item-list';

        filteredItems.forEach(item => {
            const li = document.createElement('li');
            li.className = 'menu-item';
            li.style.display = 'flex';
            li.style.alignItems = 'center';
            li.style.justifyContent = 'space-between';
            li.style.width = '100%';
            li.style.padding = '0.8rem 0';
            
            let leftContent = `<div style="display: flex; align-items: center; gap: 15px;">`;
            if (item.image_url) {
                leftContent += `<img src="${item.image_url}" alt="${item.name || 'Menu item'}" style="width: 50px; height: 50px; border-radius: 8px; object-fit: cover; flex-shrink: 0;">`;
            }
            leftContent += `<div>
                <div style="font-weight: 500; font-size: 1.05rem; color: var(--text-light); display: flex; align-items: center; gap: 8px;">
                    ${getTypeIcon(item.type)} 
                    <span>${item.name || 'Unnamed Item'}</span>
                </div>
            </div></div>`;
            
            let rightContent = ``;
            if (item.price) {
                rightContent = `<div style="color: var(--gold); font-weight: 600; white-space: nowrap; margin-left: 15px;">₹${item.price}</div>`;
            }
            
            li.innerHTML = leftContent + rightContent;
            list.appendChild(li);
        });

        content.appendChild(list);
        accordionItem.appendChild(header);
        accordionItem.appendChild(content);

        // Accordion Toggle Event
        header.addEventListener('click', () => {
            const isOpen = accordionItem.classList.contains('active');
            
            // Close all accordions first (accordion style: only one open at a time)
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
                const itemContent = item.querySelector('.accordion-content');
                if (itemContent) itemContent.style.maxHeight = null;
            });
            
            // Toggle current
            if (!isOpen) {
                accordionItem.classList.add('active');
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });

        container.appendChild(accordionItem);
    });
};

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('menu-search');
    const filterBtns = document.querySelectorAll('.filter-btn');

    if(searchInput) {
        let activeFilter = 'All';

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeFilter = btn.getAttribute('data-filter');
                renderMenu(activeFilter, searchInput.value);
            });
        });

        searchInput.addEventListener('input', (e) => {
            renderMenu(activeFilter, e.target.value);
        });

        // Initial menu generation via Supabase
        loadSupabaseMenu('All', '');
    }
});

// Swiper Lightbox & Supabase Gallery Logic
async function loadSupabaseGallery() {
    const swiperLightbox = document.getElementById('swiper-lightbox');
    const swiperWrapper = document.getElementById('swiper-wrapper-lightbox');
    const closeBtn = document.getElementById('swiper-lightbox-close');
    const gridContainer = document.getElementById('dynamic-gallery-grid');
    
    if (!gridContainer || !window.supabaseClient) return;

    try {
        const { data, error } = await window.supabaseClient
            .from('gallery')
            .select('id, image_url, created_at');
            
        console.log("Gallery data:", data);
        console.log("Gallery error:", error);

        if (error) throw error;
        
        gridContainer.innerHTML = '';
        
        let galleryData = [];
        
        // Define fallback old files
        const fallbackGalleryData = [
            { image_url: "wed.jpg" },
            { image_url: "zan2.JPG" },
            { image_url: "zan3.jpg" },
            { image_url: "zan4.jpg" },
            { image_url: "zan5.jpg" },
            { image_url: "zan6.jpg" },
            { image_url: "zan7.jpg" },
            { image_url: "zan8.jpg" },
            { image_url: "zan9.jpg" },
            { image_url: "zan10.jpg" },
            { image_url: "zan11.jpg" },
            { image_url: "zan12.jpg" },
            { image_url: "zan13.jpg" }
        ];

        // Hydrate from fetch
        if (data && data.length > 0) {
            galleryData = [...fallbackGalleryData, ...data];
        } else {
            galleryData = [...fallbackGalleryData];
        }
        
        if (galleryData.length === 0) {
            gridContainer.innerHTML = '<div style="color: var(--gold); padding: 2rem; width: 100%; text-align: center;">No gallery images found.</div>';
            return;
        }

        if (swiperLightbox && swiperWrapper && closeBtn && typeof Swiper !== 'undefined') {
            swiperWrapper.innerHTML = ''; // reset swiper
            
            galleryData.forEach((item, index) => {
                // Add to visible grid on page
                const gridItem = document.createElement('div');
                gridItem.className = 'gallery-item';
                gridItem.innerHTML = `<img src="${item.image_url}" alt="Gallery image" style="cursor: pointer;">`;
                gridContainer.appendChild(gridItem);
                
                // Add to lightbox slider
                const slide = document.createElement('div');
                slide.className = 'swiper-slide';
                slide.innerHTML = `<img src="${item.image_url}" alt="Gallery image">`;
                swiperWrapper.appendChild(slide);
                
                // Connect grid click to lightbox modal
                const img = gridItem.querySelector('img');
                img.addEventListener('click', () => {
                    swiperLightbox.classList.add('active');
                    if (window.lightboxSwiper) {
                        window.lightboxSwiper.update();
                        window.lightboxSwiper.slideTo(index, 0);
                    }
                });
            });

            // Re-initialize or Create Swiper
            if (window.lightboxSwiper) {
                 window.lightboxSwiper.destroy(true, true);
            }
            window.lightboxSwiper = new Swiper(".mySwiperLightbox", {
                navigation: {
                    nextEl: ".swiper-button-next",
                    prevEl: ".swiper-button-prev",
                },
                keyboard: { enabled: true },
                spaceBetween: 30,
                grabCursor: true,
            });

            const closeImageLightbox = () => swiperLightbox.classList.remove('active');
            closeBtn.addEventListener('click', closeImageLightbox);
            
            swiperLightbox.addEventListener('click', (e) => {
                if (e.target === swiperLightbox || e.target.classList.contains('swiper-slide')) {
                    closeImageLightbox();
                }
            });
        }
    } catch (err) {
        console.error("Gallery loading failed:", err);
        gridContainer.innerHTML = '<div style="color: #f87171; padding: 2rem; width: 100%; text-align: center;">Failed to load gallery images.</div>';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Attempt loading gallery logic after short delay so supabase client is completely ready
    setTimeout(() => {
        loadSupabaseGallery();
    }, 100);
});
