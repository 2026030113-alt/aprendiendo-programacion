const productos = [
    {
        id: 1,
        nombre: "Laptop",
        precio: 150000,
        stock: 7,
        categoria: "Tecnologia"
    },
    {
        id: 2,
        nombre: "Mouse",
        precio: 450,
        stock: 15,
        categoria: "Accesorios"
    },
    {
        id: 3,
        nombre: "Teclado",
        precio: 850,
        stock: 10,
        categoria: "Accesorios"
    },
    {
        id: 4,
        nombre: "Monitor",
        precio: 4500,
        stock: 7,
        categoria: "Tecnologia"
    },
    {
        id: 5,
        nombre: "Audifonos",
        precio: 1200,
        stock: 12,
        categoria: "Audio"
    }
];

let carrito = [];
let ventas = [];
let dineroCaja = 0;


// ==
function mostrarProductos(lista = productos) {

    console.log("\n========== PRODUCTOS ==========");

    if (lista.length === 0) {
        console.log("No hay productos para mostrar.");
        return;
    }

    lista.forEach(producto => {

        console.log(
            `ID: ${producto.id} | ` +
            `${producto.nombre} | ` +
            `$${producto.precio} | ` +
            `Stock: ${producto.stock} | ` +
            `Categoria: ${producto.categoria}`
        );

    });
}


// ==========================================
// BUSCAR PRODUCTO
// ==========================================

function buscarProducto(id) {

    const producto = productos.find(producto => producto.id === id);

    return producto;
}


// ==========================================
// AGREGAR AL CARRITO
// ==========================================

function agregarAlCarrito(id, cantidad) {

    const producto = buscarProducto(id);

    if (!producto) {
        console.log("El producto no existe.");
        return;
    }

    if (cantidad <= 0) {
        console.log("La cantidad debe ser mayor que cero.");
        return;
    }

    if (producto.stock < cantidad) {
        console.log("No hay suficiente stock.");
        return;
    }

    const productoCarrito = carrito.find(item => item.id === id);

    if (productoCarrito) {

        productoCarrito.cantidad += cantidad;

    } else {

        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: cantidad
        });

    }

    console.log(
        `${cantidad} ${producto.nombre}(s) agregado(s) al carrito.`
    );
}


// ==========================================
// MOSTRAR CARRITO
// ==========================================

function mostrarCarrito() {

    console.log("\n========== CARRITO ==========");

    if (carrito.length === 0) {
        console.log("El carrito esta vacio.");
        return;
    }

    let total = 0;

    carrito.forEach(item => {

        const subtotal = item.precio * item.cantidad;

        total += subtotal;

        console.log(
            `${item.nombre} x${item.cantidad} = $${subtotal}`
        );
    });

    console.log("------------------------------");
    console.log(`TOTAL: $${total}`);
}


// ==========================================
// CALCULAR TOTAL
// ==========================================

function calcularTotal() {

    return carrito.reduce(
        (total, item) => total + item.precio * item.cantidad,
        0
    );
}


// ==========================================
// APLICAR DESCUENTO
// ==========================================

function calcularDescuento(total) {

    let descuento = 0;

    if (total >= 20000) {

        descuento = total * 0.15;

    } else if (total >= 10000) {

        descuento = total * 0.10;

    } else if (total >= 5000) {

        descuento = total * 0.05;

    }

    return descuento;
}


// ==========================================
// FINALIZAR COMPRA
// ==========================================

function finalizarCompra() {

    if (carrito.length === 0) {

        console.log("No puedes finalizar una compra vacia.");
        return;

    }

    const subtotal = calcularTotal();
    const descuento = calcularDescuento(subtotal);
    const total = subtotal - descuento;

    console.log("\n========== RESUMEN ==========");
    console.log(`Subtotal: $${subtotal}`);
    console.log(`Descuento: $${descuento}`);
    console.log(`Total a pagar: $${total}`);

    carrito.forEach(item => {

        const producto = buscarProducto(item.id);

        producto.stock -= item.cantidad;

    });

    ventas.push({
        fecha: new Date(),
        productos: [...carrito],
        subtotal: subtotal,
        descuento: descuento,
        total: total
    });

    dineroCaja += total;

    carrito = [];

    console.log("Compra realizada correctamente.");
}


// ==========================================
// BUSCAR POR CATEGORIA
// ==========================================

function buscarPorCategoria(categoria) {

    const resultado = productos.filter(
        producto =>
            producto.categoria.toLowerCase() ===
            categoria.toLowerCase()
    );

    mostrarProductos(resultado);
}


// ==========================================
// BUSCAR POR NOMBRE
// ==========================================

function buscarPorNombre(texto) {

    const resultado = productos.filter(producto =>
        producto.nombre
            .toLowerCase()
            .includes(texto.toLowerCase())
    );

    mostrarProductos(resultado);
}


// ==========================================
// PRODUCTOS CON POCO STOCK
// ==========================================

function productosPocoStock(limite = 5) {

    const resultado = productos.filter(
        producto => producto.stock <= limite
    );

    console.log("\n===== PRODUCTOS CON POCO STOCK =====");

    mostrarProductos(resultado);
}


// ==========================================
// PRODUCTO MAS CARO
// ==========================================

function productoMasCaro() {

    if (productos.length === 0) {
        return null;
    }

    return productos.reduce((productoActual, productoSiguiente) => {

        if (productoSiguiente.precio > productoActual.precio) {
            return productoSiguiente;
        }

        return productoActual;

    });
}


// ==========================================
// PRODUCTO MAS BARATO
// ==========================================

function productoMasBarato() {

    if (productos.length === 0) {
        return null;
    }

    return productos.reduce((productoActual, productoSiguiente) => {

        if (productoSiguiente.precio < productoActual.precio) {
            return productoSiguiente;
        }

        return productoActual;

    });
}


// ==========================================
// ESTADISTICAS
// ==========================================

function mostrarEstadisticas() {

    console.log("\n========== ESTADISTICAS ==========");

    const masCaro = productoMasCaro();
    const masBarato = productoMasBarato();

    console.log(
        `Productos registrados: ${productos.length}`
    );

    console.log(
        `Ventas realizadas: ${ventas.length}`
    );

    console.log(
        `Dinero en caja: $${dineroCaja}`
    );

    if (masCaro) {
        console.log(
            `Producto mas caro: ${masCaro.nombre} - $${masCaro.precio}`
        );
    }

    if (masBarato) {
        console.log(
            `Producto mas barato: ${masBarato.nombre} - $${masBarato.precio}`
        );
    }

    const totalProductosStock = productos.reduce(
        (total, producto) => total + producto.stock,
        0
    );

    console.log(
        `Productos disponibles en stock: ${totalProductosStock}`
    );
}


// ==========================================
// AGREGAR NUEVO PRODUCTO
// ==========================================

function agregarProducto(nombre, precio, stock, categoria) {

    const existe = productos.some(
        producto =>
            producto.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (existe) {
        console.log("Ese producto ya existe.");
        return;
    }

    const nuevoProducto = {

        id: productos.length > 0
            ? productos[productos.length - 1].id + 1
            : 1,

        nombre: nombre,
        precio: precio,
        stock: stock,
        categoria: categoria
    };

    productos.push(nuevoProducto);

    console.log(
        `Producto "${nombre}" agregado correctamente.`
    );
}


// ==========================================
// ELIMINAR PRODUCTO
// ==========================================

function eliminarProducto(id) {

    const posicion = productos.findIndex(
        producto => producto.id === id
    );

    if (posicion === -1) {

        console.log("Producto no encontrado.");
        return;
    }

    const eliminado = productos.splice(posicion, 1);

    console.log(
        `Producto "${eliminado[0].nombre}" eliminado.`
    );
}


// ==========================================
// ORDENAR POR PRECIO
// ==========================================

function ordenarPorPrecio(mayorAMenor = false) {

    const copia = [...productos];

    copia.sort((a, b) => {

        if (mayorAMenor) {
            return b.precio - a.precio;
        }

        return a.precio - b.precio;
    });

    mostrarProductos(copia);
}


// ==========================================
// SIMULACION
// ==========================================

console.log("================================");
console.log("   SISTEMA DE TIENDA ONLINE");
console.log("================================");


// Mostrar todos
mostrarProductos();


// Buscar producto
console.log("\nBuscando producto con ID 3...");

const productoEncontrado = buscarProducto(3);

if (productoEncontrado) {
    console.log(productoEncontrado);
}


// Agregar productos al carrito
agregarAlCarrito(1, 1);
agregarAlCarrito(2, 2);
agregarAlCarrito(5, 1);


// Mostrar carrito
mostrarCarrito();


// Finalizar compra
finalizarCompra();


// Mostrar productos después de la venta
console.log("\nStock despues de la compra:");

mostrarProductos();


// Buscar por categoria
console.log("\nProductos de categoria Accesorios:");

buscarPorCategoria("Accesorios");


// Buscar por nombre
console.log("\nBuscando productos que contengan 'o':");

buscarPorNombre("o");


// Poco stock
productosPocoStock(5);


// Estadisticas
mostrarEstadisticas();


// Producto más caro
console.log("\nProducto mas caro:");

console.log(productoMasCaro());


// Producto más barato
console.log("\nProducto mas barato:");

console.log(productoMasBarato());


// Ordenar
console.log("\nProductos ordenados de menor a mayor precio:");

ordenarPorPrecio(false);


// Agregar producto
agregarProducto(
    "Webcam",
    1800,
    8,
    "Accesorios"
);


// Mostrar nuevamente
console.log("\nLista actualizada:");

mostrarProductos();


// Eliminar producto
eliminarProducto(2);


// Mostrar lista final
console.log("\nLista despues de eliminar:");

mostrarProductos();


// Estadisticas finales
mostrarEstadisticas();
