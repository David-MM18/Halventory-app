const API_BASE_URL = 'http://127.0.0.1:8000/api/readList'; 

const getCSRFToken = () => {
    const name = 'csrftoken';
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            let cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
};

// 1. OBTENER LISTA DE PROVEEDORES
export const fetchProveedores = async () => {
    const url = `${API_BASE_URL}/suppliers/list/`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Error al cargar proveedores.');
    const data = await response.json();
    
    return data.map(item => ({
        id: item.id,
        nombre: item.supplier,
        email: item.email,
        telefono: item.phone_number,
        descripcion: item.description,
        address: item.address,
    }));
};

// 2. OBTENER PRODUCTOS/PRECIOS DE UN PROVEEDOR ESPECÍFICO
export const fetchPreciosProveedor = async (supplierId) => {
    const url = `${API_BASE_URL}/suppliers/${supplierId}/products/`;
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error('No se pudo obtener la lista de precios.');
    }
    
    const data = await response.json();
    // Retorna los productos mapeados (nombre y precio)
    return data.map(product => ({
        id: product.id,
        nombre: product.product_name,
        precio: product.price,
        categoria: product.id_category
    }));
};

// 3. ACTUALIZAR DATOS BÁSICOS (PATCH)
export const updateProveedor = async (id, formData) => {
    const url = `${API_BASE_URL}/suppliers/${id}/`; 
    const csrfToken = getCSRFToken(); 

    const payload = {
        supplier: formData.nombre,
        phone_number: formData.telefono,
        email: formData.email,
        description: formData.descripcion,
    };
    
    const response = await fetch(url, {
        method: 'PATCH', 
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': csrfToken, 
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const errorDetail = await response.json();
        throw new Error(errorDetail.detail || "Error al actualizar datos.");
    }
    return response.json();
};

// 4. SUBIR/ACTUALIZAR ARCHIVO DE PRECIOS (POST)
export const uploadPriceList = async (id, file) => {
    const url = `${API_BASE_URL}/suppliers/${id}/update-prices/`;
    const csrfToken = getCSRFToken();

    const data = new FormData();
    data.append('file', file);

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'X-CSRFToken': csrfToken,
        },
        body: data,
    });

    if (!response.ok) {
        const errorDetail = await response.json();
        throw new Error(errorDetail.error || "Error al procesar el archivo de precios.");
    }
    return response.json();
};