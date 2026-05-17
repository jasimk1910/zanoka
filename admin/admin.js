let currentEditId = null;
let currentGalleryEditId = null;

// Tab Management
window.switchTab = (tab) => {
    document.getElementById('tab-menu').style.background = tab === 'menu' ? 'var(--gold)' : 'transparent';
    document.getElementById('tab-menu').style.color = tab === 'menu' ? 'var(--primary-bg)' : 'var(--gold)';
    
    document.getElementById('tab-gallery').style.background = tab === 'gallery' ? 'var(--gold)' : 'transparent';
    document.getElementById('tab-gallery').style.color = tab === 'gallery' ? 'var(--primary-bg)' : 'var(--gold)';

    document.getElementById('menu-container').style.display = tab === 'menu' ? 'block' : 'none';
    document.getElementById('gallery-dashboard').style.display = tab === 'gallery' ? 'block' : 'none';
};

// Auth Check on Load
document.addEventListener('DOMContentLoaded', async () => {
    // Wait slightly to ensure supabase client initializes
    setTimeout(async () => {
        if (!window.supabaseClient) {
            alert("Supabase is not configured properly.");
            return;
        }

        const { data: { session } } = await window.supabaseClient.auth.getSession();
        // TEMPORARILY DISABLED: if (!session) { window.location.href = 'index.html'; return; }

        fetchMenuItems();
        fetchGalleryItems();
    }, 100);
});

// Logout
document.getElementById('logout-btn').addEventListener('click', async () => {
    await window.supabaseClient.auth.signOut();
    window.location.href = 'index.html';
});

// Fetch & Render Menu
async function fetchMenuItems() {
    const { data, error } = await window.supabaseClient
        .from('menu')
        .select('*')
        .order('category', { ascending: true })
        .order('name', { ascending: true });

    if (error) {
        console.error("Error loading menu", error);
        return;
    }

    const tbody = document.getElementById('menu-table-body');
    tbody.innerHTML = '';

    // Check if table has records
    if (!data || data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No menu items found.</td></tr>';
        return;
    }

    data.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.name}</td>
            <td>${item.category}</td>
            <td>${item.type}</td>
            <td class="action-btns">
                <button class="btn-edit" onclick='editItem(${JSON.stringify(item).replace(/'/g, "&#39;")})'>Edit</button>
                <button class="btn-delete" onclick="deleteItem('${item.id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Add/Edit Submit
document.getElementById('menu-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const catInput = document.getElementById('category').value;
    const typeInput = document.getElementById('type').value;

    const itemData = {
        name: document.getElementById('name').value,
        category: (catInput && catInput.trim() !== "") ? catInput : "Other Items",
        type: (typeInput && typeInput.trim() !== "") ? typeInput : "all"
    };

    const submitBtn = document.getElementById('submit-btn');
    const originalText = submitBtn.innerText;
    submitBtn.innerText = "Saving...";
    submitBtn.disabled = true;

    try {
        if (currentEditId) {
            // Update
            const { error } = await window.supabaseClient
                .from('menu')
                .update(itemData)
                .eq('id', currentEditId);
            if (error) throw error;
        } else {
            // Insert
            const { error } = await window.supabaseClient
                .from('menu')
                .insert([itemData]);
            if (error) throw error;
        }

        resetForm();
        fetchMenuItems();
    } catch (error) {
        alert("Error saving: " + error.message);
    } finally {
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
    }
});

// Put Item into edit mode
window.editItem = (item) => {
    currentEditId = item.id;
    document.getElementById('name').value = item.name;
    document.getElementById('category').value = item.category === "Other Items" ? "" : item.category;
    document.getElementById('type').value = item.type;

    document.getElementById('form-title').innerText = "Edit Menu Item";
    document.getElementById('submit-btn').innerText = "Update Item";
    document.getElementById('cancel-btn').style.display = "inline-block";
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Cancel Edit Mode
document.getElementById('cancel-btn').addEventListener('click', resetForm);

function resetForm() {
    currentEditId = null;
    document.getElementById('menu-form').reset();
    document.getElementById('form-title').innerText = "Add New Menu Item";
    document.getElementById('submit-btn').innerText = "Save Item";
    document.getElementById('cancel-btn').style.display = "none";
}

// Delete Item
window.deleteItem = async (id) => {
    if (confirm("Are you sure you want to delete this menu item?")) {
        const { error } = await window.supabaseClient
            .from('menu')
            .delete()
            .eq('id', id);

        if (error) {
            alert("Error deleting: " + error.message);
        } else {
            fetchMenuItems();
        }
    }
};

// ------------------------------------
// Gallery Logic
// ------------------------------------

async function fetchGalleryItems() {
    const { data, error } = await window.supabaseClient
        .from('gallery')
        .select('*')
        .order("created_at", { ascending: false });

    console.log("Gallery data:", data);
    console.log("Gallery error:", error);

    if (error) {
        console.error("Error loading gallery", error);
        return;
    }

    const tbody = document.getElementById('gallery-table-body');
    tbody.innerHTML = '';

    if (!data || data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" style="text-align:center;">No gallery images found.</td></tr>';
        return;
    }

    data.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><img src="${item.image_url}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;" alt="Gallery Thumbnail"></td>
            <td style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${item.image_url}</td>
            <td class="action-btns">
                <button class="btn-edit" onclick='editGalleryItem(${JSON.stringify(item).replace(/'/g, "&#39;")})'>Edit</button>
                <button class="btn-delete" onclick="deleteGalleryItem('${item.id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

document.getElementById('gallery-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const inputElement = document.getElementById('gallery_image_url');
    let imageUrl = inputElement ? inputElement.value.trim() : "";

    if (!imageUrl || imageUrl === "") {
        alert("Image URL cannot be empty.");
        return;
    }

    // 1. Ensure imageUrl is a full URL starting with https://
    if (!imageUrl.startsWith("https://")) {
        alert("Image URL must be a valid string starting with https://");
        return;
    }

    const submitBtn = document.getElementById('gallery-submit-btn');
    const originalText = submitBtn.innerText;
    submitBtn.innerText = "Saving...";
    submitBtn.disabled = true;

    try {
        console.log("Using same supabase client as menu");
        console.log("Gallery imageUrl:", imageUrl);
        if (currentGalleryEditId) {
            const { error } = await window.supabaseClient
                .from('gallery')
                .update({ image_url: imageUrl })
                .eq('id', currentGalleryEditId);
            
            if (error) {
                console.log("Update error:", error);
                throw error;
            }
            alert("Gallery image updated successfully");
        } else {
            const { error } = await window.supabaseClient
                .from('gallery')
                .insert([{ image_url: imageUrl }]);
                
            if (error) {
                console.log("Gallery insert error:", error);
                throw error;
            }
            alert("Gallery image added successfully");
        }
        
        resetGalleryForm();
        fetchGalleryItems();
    } catch (error) {
        alert("Error saving: " + error.message);
    } finally {
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
    }
});

window.deleteGalleryItem = async (id) => {
    if (confirm("Are you sure you want to delete this image?")) {
        const { error } = await window.supabaseClient
            .from('gallery')
            .delete()
            .eq('id', id);

        if (error) {
            alert("Error deleting: " + error.message);
        } else {
            fetchGalleryItems();
        }
    }
};

window.editGalleryItem = (item) => {
    currentGalleryEditId = item.id;
    document.getElementById('gallery_image_url').value = item.image_url;

    document.getElementById('gallery-form-title').innerText = "Edit Gallery Image";
    document.getElementById('gallery-submit-btn').innerText = "Update Image";
    document.getElementById('gallery-cancel-btn').style.display = "inline-block";
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

document.getElementById('gallery-cancel-btn').addEventListener('click', resetGalleryForm);

function resetGalleryForm() {
    currentGalleryEditId = null;
    document.getElementById('gallery-form').reset();
    document.getElementById('gallery-form-title').innerText = "Add Gallery Image";
    document.getElementById('gallery-submit-btn').innerText = "Add Gallery Image";
    document.getElementById('gallery-cancel-btn').style.display = "none";
}
