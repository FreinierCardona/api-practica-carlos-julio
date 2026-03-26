// page/js_view/products.js

// 1. CONSULTAR (GET)
async function getAllProducts(){
    const products = await queue(urlProducts, get);
    const container = document.getElementById("tableBody");
    loadData(container, products);
}

async function searchProducts() {
    const query = document.getElementById("searchQuery").value.trim();
    const container = document.getElementById("tableBody");
    
    if (query === "") {
        return getAllProducts();
    }

    // Detectar si es número (ID) o texto (Title)
    const isId = !isNaN(query);
    let url = isId ? `${urlProducts}/${query}` : `${urlProducts}?title=${query}`;

    try {
        let result = await queue(url, get);
        // JSON server devuelve un objeto para el ID, pero un array para las queries (?title=)
        if (!Array.isArray(result) && !result.id) {
            clearTable(container); // No se encontró
            return;
        }
        loadData(container, result);
    } catch (error) {
        clearTable(container);
        console.error("No se encontró el producto", error);
    }
}

// 2. CREAR (POST)
async function createProduct(){
    const title = document.getElementById("createTitle").value;
    const price = document.getElementById("createPrice").value;

    if(!title || !price) return alert("Por favor llena todos los campos");

    const product = { title, price: parseFloat(price) };
    // JSON Server crea el ID automáticamente
    await queue(urlProducts, post, product);
    
    // Limpiar campos y refrescar
    document.getElementById("createTitle").value = "";
    document.getElementById("createPrice").value = "";
    getAllProducts();
    alert("Producto creado con éxito");
}

// 3. ACTUALIZAR (PUT)
let currentUpdateId = null;

async function loadProductForUpdate() {
    const id = document.getElementById("updateSearchId").value.trim();
    if(!id) return alert("Ingresa un ID");

    try {
        const product = await queue(`${urlProducts}/${id}`, get);
        if(product.id) {
            currentUpdateId = product.id;
            document.getElementById("updateTitle").value = product.title || "";
            document.getElementById("updatePrice").value = product.price || "";
            document.getElementById("updateFormSection").style.display = "flex";
        } else {
            alert("Producto no encontrado");
        }
    } catch (e) {
        alert("Error al buscar el producto");
    }
}

async function updateProduct(){
    if(!currentUpdateId) return;

    const updatedProduct = {
        title: document.getElementById("updateTitle").value,
        price: parseFloat(document.getElementById("updatePrice").value)
    };

    await queue(`${urlProducts}/${currentUpdateId}`, put, updatedProduct);
    
    document.getElementById("updateFormSection").style.display = "none";
    document.getElementById("updateSearchId").value = "";
    getAllProducts();
    alert("Producto actualizado");
}

// 4. ELIMINAR (DELETE)
async function deleteProduct(){
    const query = document.getElementById("deleteQuery").value.trim();
    if(!query) return alert("Ingresa un ID o Título");

    const isId = !isNaN(query);
    let idToDelete = null;

    if (isId) {
        idToDelete = query;
    } else {
        // Si es título, primero debemos buscar su ID
        const result = await queue(`${urlProducts}?title=${query}`, get);
        if(result.length > 0) {
            idToDelete = result[0].id;
        }
    }

    if (idToDelete) {
        const confirmDelete = confirm("¿Estás seguro de eliminar este producto?");
        if(confirmDelete) {
            await queue(`${urlProducts}/${idToDelete}`, deletes);
            document.getElementById("deleteQuery").value = "";
            getAllProducts();
        }
    } else {
        alert("No se encontró un producto con ese ID o Título para eliminar.");
    }
}

// Cargar datos al iniciar
document.addEventListener("DOMContentLoaded", () => {
    getAllProducts();
});