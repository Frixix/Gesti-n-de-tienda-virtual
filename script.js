// Base de datos de productos por categoría
const productos = {
    'Electrónica': [
        { nombre: 'Mouse', precio: 50000, stock: 20 },
        { nombre: 'Teclado', precio: 120000, stock: 15 },
        { nombre: 'Monitor', precio: 450000, stock: 8 },
        { nombre: 'Cable USB', precio: 25000, stock: 50 }
    ],
    'Ropa': [
        { nombre: 'Jean', precio: 85000, stock: 30 },
        { nombre: 'Camisa', precio: 65000, stock: 25 },
        { nombre: 'Interiores', precio: 45000, stock: 40 },
        { nombre: 'Pantalón', precio: 95000, stock: 20 }
    ],
    'Accesorios': [
        { nombre: 'Correa', precio: 35000, stock: 25 },
        { nombre: 'Gafas', precio: 120000, stock: 12 },
        { nombre: 'Bufanda', precio: 55000, stock: 18 },
        { nombre: 'Bolsa', precio: 180000, stock: 10 }
    ]
};

// Función para mostrar/ocultar secciones
function mostrarSeccion(id) {
    document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    
    // Cargar datos cuando se abre la sección de pedidos
    if (id === 'pedidos') {
        cargarClientesPedido();
        cargarProductosPedido();
    }
}

// Función para manejar cambio de categoría
function cargarProductos() {
    const categoriaSelect = document.getElementById('categoria');
    const productoSelect = document.getElementById('producto');
    const precioInput = document.getElementById('precio-auto');
    
    const categoriaMostrar = categoriaSelect.value;
    
    // Limpiar opciones anteriores
    productoSelect.innerHTML = '<option value="">Selecciona un producto</option>';
    precioInput.value = '';
    
    if (categoriaMostrar && productos[categoriaMostrar]) {
        productos[categoriaMostrar].forEach(prod => {
            const option = document.createElement('option');
            option.value = prod.nombre;
            option.textContent = `${prod.nombre} - $${prod.precio.toLocaleString()}`;
            option.dataset.precio = prod.precio;
            productoSelect.appendChild(option);
        });
    }
}

// Función para autocompletar precio cuando se selecciona un producto
function autocompletarPrecio() {
    const productoSelect = document.getElementById('producto');
    const precioInput = document.getElementById('precio-auto');
    
    const selectedOption = productoSelect.options[productoSelect.selectedIndex];
    if (selectedOption.dataset.precio) {
        precioInput.value = selectedOption.dataset.precio;
    } else {
        precioInput.value = '';
    }
}

// Función para validar email
function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Función para guardar cliente
function guardarCliente() {
    const nombreInput = document.getElementById('nombre-cliente');
    const telefonoInput = document.getElementById('telefono-cliente');
    const emailInput = document.getElementById('email-cliente');
    
    // Validar que los campos no estén vacíos
    if (!nombreInput.value.trim()) {
        alert('Por favor ingresa un nombre completo');
        nombreInput.focus();
        return;
    }
    
    // Validar que el teléfono sea un número válido
    if (!telefonoInput.value.trim() || !/^\d+$/.test(telefonoInput.value)) {
        alert('Por favor ingresa un teléfono válido (solo números)');
        telefonoInput.focus();
        return;
    }
    
    // Validar que el email sea válido
    if (!validarEmail(emailInput.value)) {
        alert('Por favor ingresa un correo electrónico válido (debe contener @)');
        emailInput.focus();
        return;
    }
    
    const tabla = document.querySelector('#tabla-clientes');
    const fila = tabla.insertRow();
    
    fila.innerHTML = `
        <td>${nombreInput.value}</td>
        <td>${telefonoInput.value}</td>
        <td>${emailInput.value}</td>
    `;
    
    // Limpiar formulario
    nombreInput.value = '';
    telefonoInput.value = '';
    emailInput.value = '';
    nombreInput.focus();
}

// Función para guardar producto
function guardarProducto() {
    const nombreInput = document.getElementById('producto');
    const precioInput = document.getElementById('precio-auto');
    const stockInput = document.getElementById('stock');
    const categoriaInput = document.getElementById('categoria');
    
    // Validar que los campos no estén vacíos
    if (!nombreInput.value) {
        alert('Por favor selecciona un producto');
        return;
    }
    
    if (!precioInput.value || precioInput.value <= 0) {
        alert('El precio es inválido');
        return;
    }
    
    if (!stockInput.value || stockInput.value <= 0 || !/^\d+$/.test(stockInput.value)) {
        alert('Por favor ingresa una cantidad válida (solo números positivos)');
        stockInput.focus();
        return;
    }
    
    if (!categoriaInput.value) {
        alert('Por favor selecciona una categoría');
        return;
    }
    
    const tabla = document.querySelector('#tabla-productos');
    const cantidadIngresada = parseInt(stockInput.value);
    let productoEncontrado = false;
    
    // Buscar si el producto ya existe en la tabla
    for (let i = 0; i < tabla.rows.length; i++) {
        if (tabla.rows[i].cells[0].textContent === nombreInput.value) {
            // Si existe, sumar la cantidad
            const cantidadActual = parseInt(tabla.rows[i].cells[2].textContent);
            tabla.rows[i].cells[2].textContent = cantidadActual + cantidadIngresada;
            productoEncontrado = true;
            break;
        }
    }
    
    // Si no existe, crear una nueva fila
    if (!productoEncontrado) {
        const fila = tabla.insertRow();
        fila.innerHTML = `
            <td>${nombreInput.value}</td>
            <td>$${parseInt(precioInput.value).toLocaleString()}</td>
            <td>${cantidadIngresada}</td>
        `;
    }
    
    // Limpiar formulario
    nombreInput.value = '';
    precioInput.value = '';
    stockInput.value = '';
    categoriaInput.value = '';
    document.getElementById('producto').innerHTML = '<option value="">Selecciona un producto</option>';
    categoriaInput.focus();
}

// Eventos cuando el documento está listo
document.addEventListener('DOMContentLoaded', function() {
    const categoriaSelect = document.getElementById('categoria');
    const productoSelect = document.getElementById('producto');
    const botonGuardarProducto = document.getElementById('btn-guardar-producto');
    const botonGuardarCliente = document.getElementById('btn-guardar-cliente');
    const botonAgregarProductoPedido = document.getElementById('btn-agregar-producto-pedido');
    const botonGuardarPedido = document.getElementById('btn-guardar-pedido');
    const clientePedidoSelect = document.getElementById('cliente-pedido');
    
    if (categoriaSelect) {
        categoriaSelect.addEventListener('change', cargarProductos);
    }
    
    if (productoSelect) {
        productoSelect.addEventListener('change', autocompletarPrecio);
    }
    
    if (botonGuardarProducto) {
        botonGuardarProducto.addEventListener('click', guardarProducto);
    }
    
    if (botonGuardarCliente) {
        botonGuardarCliente.addEventListener('click', guardarCliente);
    }
    
    if (botonAgregarProductoPedido) {
        botonAgregarProductoPedido.addEventListener('click', agregarProductoPedido);
    }
    
    if (botonGuardarPedido) {
        botonGuardarPedido.addEventListener('click', guardarPedido);
    }
    
    if (clientePedidoSelect) {
        clientePedidoSelect.addEventListener('change', seleccionarClientePedido);
    }
});

// Variables globales para pedidos
let productosPedidoTemporal = [];
let idPedidoActual = 1;

// Función para manejar selección de cliente en pedidos
function seleccionarClientePedido() {
    const clienteSelect = document.getElementById('cliente-pedido');
    const infoClienteDiv = document.getElementById('info-cliente-pedido');
    const productosPedidoDiv = document.getElementById('productos-pedido-temp');
    
    if (!clienteSelect.value) {
        infoClienteDiv.style.display = 'none';
        productosPedidoDiv.style.display = 'none';
        productosPedidoTemporal = [];
        return;
    }
    
    // Buscar cliente en la tabla
    const tablaClientes = document.querySelector('#tabla-clientes');
    let clienteEncontrado = false;
    
    for (let i = 0; i < tablaClientes.rows.length; i++) {
        if (tablaClientes.rows[i].cells[0].textContent === clienteSelect.value) {
            // Mostrar información del cliente
            document.getElementById('pedido-cliente-nombre').textContent = tablaClientes.rows[i].cells[0].textContent;
            document.getElementById('pedido-cliente-telefono').textContent = tablaClientes.rows[i].cells[1].textContent;
            document.getElementById('pedido-cliente-email').textContent = tablaClientes.rows[i].cells[2].textContent;
            infoClienteDiv.style.display = 'block';
            
            clienteEncontrado = true;
            break;
        }
    }
    
    // Cargar productos automáticamente
    if (clienteEncontrado) {
        cargarProductosPedido();
        // Generar ID automático del pedido
        document.getElementById('id-pedido-actual').textContent = 'PED-' + (idPedidoActual).toString().padStart(5, '0');
    }
}

// Función para cargar productos en el select de pedidos
function cargarProductosPedido() {
    const tablaProductos = document.querySelector('#tabla-productos');
    const selectProducto = document.getElementById('producto-pedido');
    selectProducto.innerHTML = '<option value="">Selecciona un producto</option>';
    
    for (let i = 0; i < tablaProductos.rows.length; i++) {
        const nombreProducto = tablaProductos.rows[i].cells[0].textContent;
        const precioProducto = tablaProductos.rows[i].cells[1].textContent;
        const option = document.createElement('option');
        option.value = nombreProducto;
        option.textContent = `${nombreProducto} - ${precioProducto}`;
        option.dataset.precio = precioProducto.replace(/[$,]/g, '');
        selectProducto.appendChild(option);
    }
}

// Función para agregar producto al pedido temporal
function agregarProductoPedido() {
    const selectProducto = document.getElementById('producto-pedido');
    const cantidadInput = document.getElementById('cantidad-pedido');
    const clienteSelect = document.getElementById('cliente-pedido');
    
    if (!clienteSelect.value) {
        alert('Por favor selecciona un cliente primero');
        return;
    }
    
    if (!selectProducto.value) {
        alert('Por favor selecciona un producto');
        return;
    }
    
    if (!cantidadInput.value || cantidadInput.value <= 0) {
        alert('Por favor ingresa una cantidad válida');
        return;
    }
    
    const tablaProductos = document.querySelector('#tabla-productos');
    let cantidadDisponible = 0;
    let precioProducto = 0;
    
    // Obtener cantidad disponible del producto
    for (let i = 0; i < tablaProductos.rows.length; i++) {
        if (tablaProductos.rows[i].cells[0].textContent === selectProducto.value) {
            cantidadDisponible = parseInt(tablaProductos.rows[i].cells[2].textContent);
            precioProducto = parseInt(tablaProductos.rows[i].cells[1].textContent.replace(/[$,]/g, ''));
            break;
        }
    }
    
    if (parseInt(cantidadInput.value) > cantidadDisponible) {
        alert(`Solo hay ${cantidadDisponible} unidades disponibles`);
        return;
    }
    
    // Agregar producto temporal
    productosPedidoTemporal.push({
        nombre: selectProducto.value,
        precio: precioProducto,
        cantidad: parseInt(cantidadInput.value)
    });
    
    mostrarProductosTemporales();
    
    // Limpiar campos
    selectProducto.value = '';
    cantidadInput.value = '';
}

// Función para mostrar productos temporales del pedido
function mostrarProductosTemporales() {
    const contenedor = document.getElementById('productos-pedido-temp');
    const tbody = document.getElementById('productos-temp-tbody');
    tbody.innerHTML = '';
    
    let total = 0;
    
    productosPedidoTemporal.forEach((producto, index) => {
        const subtotal = producto.precio * producto.cantidad;
        total += subtotal;
        
        const fila = tbody.insertRow();
        fila.innerHTML = `
            <td>${producto.nombre}</td>
            <td>$${producto.precio.toLocaleString()}</td>
            <td>${producto.cantidad}</td>
            <td>$${subtotal.toLocaleString()}</td>
            <td style="text-align: center;"><button type="button" class="btn-eliminar" onclick="eliminarProductoPedido(${index})" style="background: #e74c3c; color: white; border: none; padding: 0.3rem 0.6rem; border-radius: 4px; cursor: pointer;">Eliminar</button></td>
        `;
    });
    
    document.getElementById('total-pedido').textContent = total.toLocaleString();
    
    if (productosPedidoTemporal.length > 0) {
        contenedor.style.display = 'block';
    } else {
        contenedor.style.display = 'none';
    }
}

// Función para eliminar producto del pedido temporal
function eliminarProductoPedido(index) {
    productosPedidoTemporal.splice(index, 1);
    mostrarProductosTemporales();
}

// Función para guardar pedido
function guardarPedido() {
    const clienteSelect = document.getElementById('cliente-pedido');
    
    if (!clienteSelect.value) {
        alert('Por favor selecciona un cliente');
        return;
    }
    
    if (productosPedidoTemporal.length === 0) {
        alert('Por favor agrega al menos un producto al pedido');
        return;
    }
    
    const tabla = document.querySelector('#tabla-pedidos');
    const fila = tabla.insertRow();
    
    // Calcular total
    let total = 0;
    let productosTexto = '';
    
    productosPedidoTemporal.forEach((producto, index) => {
        total += producto.precio * producto.cantidad;
        productosTexto += `${producto.nombre} (${producto.cantidad}x)`;
        if (index < productosPedidoTemporal.length - 1) {
            productosTexto += ', ';
        }
    });
    
    fila.innerHTML = `
        <td>PED-${idPedidoActual.toString().padStart(5, '0')}</td>
        <td>${clienteSelect.value}</td>
        <td>${productosTexto}</td>
        <td>$${total.toLocaleString()}</td>
    `;
    
    // Resetear para nuevo pedido
    productosPedidoTemporal = [];
    idPedidoActual++;
    clienteSelect.value = '';
    document.getElementById('producto-pedido').value = '';
    document.getElementById('cantidad-pedido').value = '';
    document.getElementById('info-cliente-pedido').style.display = 'none';
    mostrarProductosTemporales();
    
    alert('Pedido guardado exitosamente');
}
