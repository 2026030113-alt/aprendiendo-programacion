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
// ==========================================
// STUDENTFLOW - APP COMPLETA EN JS
// ==========================================

// 1. DATOS INICIALES - Si no hay nada guardado, empezamos con esto
let tareas = JSON.parse(localStorage.getItem("tareasStudentFlow")) || [
    { id: 1, titulo: "Estudiar para examen de mate", materia: "Matemáticas", prioridad: "alta", fecha: "2026-12-22", completada: false },
    { id: 2, titulo: "Hacer ensayo de historia", materia: "Historia", prioridad: "media", fecha: "2026-12-23", completada: false },
    { id: 3, titulo: "Programar proyecto StudentFlow", materia: "Programación", prioridad: "alta", fecha: "2026-12-20", completada: true },
];

let filtroActual = "todas";
let busquedaActual = "";
let materiaActual = "todas";

// 2. SELECCIONAR ELEMENTOS DEL HTML
const formTarea = document.getElementById("form-tarea");
const inputTitulo = document.getElementById("input-titulo");
const selectMateria = document.getElementById("select-materia");
const selectPrioridad = document.getElementById("select-prioridad");
const inputFecha = document.getElementById("input-fecha");
const listaTareasDOM = document.getElementById("lista-tareas");
const inputBusqueda = document.getElementById("input-busqueda");
const contadorTotal = document.getElementById("contador-total");
const contadorCompletadas = document.getElementById("contador-completadas");
const contadorPendientes = document.getElementById("contador-pendientes");
const barraProgreso = document.getElementById("barra-progreso");
const textoProgreso = document.getElementById("texto-progreso");
const mensajeVacio = document.getElementById("mensaje-vacio");
const botonesFiltro = document.querySelectorAll(".btn-filtro");

// 3. FUNCIONES DE GUARDADO - LocalStorage
function guardarEnLocalStorage() {
    localStorage.setItem("tareasStudentFlow", JSON.stringify(tareas));
}

function generarId() {
    if (tareas.length === 0) return 1;
    let maxId = 0;
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].id > maxId) {
            maxId = tareas[i].id;
        }
    }
    return maxId + 1;
}

// 4. VALIDACIONES - Aquí entra la ciberseguridad básica
function validarTitulo(titulo) {
    if (!titulo || titulo.trim() === "") {
        alert("Ey, tienes que escribir una tarea");
        return false;
    }
    if (titulo.length > 100) {
        alert("La tarea es muy larga, máximo 100 caracteres");
        return false;
    }
    if (titulo.includes("<") || titulo.includes(">") || titulo.includes("script")) {
        alert("No puedes usar < > o script, eso es intento de hackeo");
        return false;
    }
    return true;
}

function validarFecha(fecha) {
    if (!fecha) {
        alert("Elige una fecha");
        return false;
    }
    return true;
}

function tareaYaExiste(titulo) {
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].titulo.toLowerCase() === titulo.toLowerCase().trim()) {
            return true;
        }
    }
    return false;
}

// 5. AGREGAR TAREA
function agregarTarea(evento) {
    evento.preventDefault();

    let titulo = inputTitulo.value.trim();
    let materia = selectMateria.value;
    let prioridad = selectPrioridad.value;
    let fecha = inputFecha.value;

    if (!validarTitulo(titulo)) return;
    if (!validarFecha(fecha)) return;

    if (tareaYaExiste(titulo)) {
        alert("Esa tarea ya existe, wey");
        return;
    }

    let nuevaTarea = {
        id: generarId(),
        titulo: titulo,
        materia: materia,
        prioridad: prioridad,
        fecha: fecha,
        completada: false,
        creadaEn: new Date().toISOString()
    };

    tareas.push(nuevaTarea);
    guardarEnLocalStorage();
    renderizarTareas();
    actualizarEstadisticas();
    formTarea.reset();
    inputTitulo.focus();
}

// 6. ELIMINAR TAREA
function eliminarTarea(id) {
    let confirmacion = confirm("¿Seguro que quieres borrar esta tarea?");
    if (!confirmacion) return;

    let nuevasTareas = [];
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].id !== id) {
            nuevasTareas.push(tareas[i]);
        }
    }
    tareas = nuevasTareas;
    guardarEnLocalStorage();
    renderizarTareas();
    actualizarEstadisticas();
}

// 7. MARCAR COMO COMPLETADA
function toggleCompletada(id) {
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].id === id) {
            tareas[i].completada = !tareas[i].completada;
            break;
        }
    }
    guardarEnLocalStorage();
    renderizarTareas();
    actualizarEstadisticas();

    let tareasCompletas = contarCompletadas();
    if (tareasCompletas === tareas.length && tareas.length > 0) {
        setTimeout(() => {
            alert("¡Buen trabajo! Terminaste todas tus tareas 🎉");
        }, 300);
    }
}

// 8. EDITAR TAREA
function editarTarea(id) {
    let tareaEncontrada = null;
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].id === id) {
            tareaEncontrada = tareas[i];
            break;
        }
    }
    if (!tareaEncontrada) return;

    let nuevoTitulo = prompt("Edita tu tarea:", tareaEncontrada.titulo);
    if (nuevoTitulo === null) return;
    if (!validarTitulo(nuevoTitulo)) return;

    tareaEncontrada.titulo = nuevoTitulo.trim();
    guardarEnLocalStorage();
    renderizarTareas();
}

// 9. BUSCAR TAREA - El ejercicio que acabas de hacer
function buscarTarea(lista, nombreBuscado) {
    let encontrada = false;
    for (let i = 0; i < lista.length; i++) {
        if (lista[i].titulo === nombreBuscado) {
            encontrada = true;
            break;
        }
    }
    return encontrada;
}

// 10. FILTRAR TAREAS
function filtrarTareas() {
    let resultado = [];

    for (let i = 0; i < tareas.length; i++) {
        let tarea = tareas[i];
        let pasaFiltro = true;

        // Filtro por estado
        if (filtroActual === "pendientes" && tarea.completada === true) {
            pasaFiltro = false;
        }
        if (filtroActual === "completadas" && tarea.completada === false) {
            pasaFiltro = false;
        }

        // Filtro por búsqueda
        if (busquedaActual !== "") {
            let tituloMinus = tarea.titulo.toLowerCase();
            let busquedaMinus = busquedaActual.toLowerCase();
            if (!tituloMinus.includes(busquedaMinus)) {
                pasaFiltro = false;
            }
        }

        // Filtro por materia
        if (materiaActual !== "todas" && tarea.materia !== materiaActual) {
            pasaFiltro = false;
        }

        if (pasaFiltro) {
            resultado.push(tarea);
        }
    }
    return resultado;
}

// 11. CONTADORES Y ESTADÍSTICAS
function contarCompletadas() {
    let contador = 0;
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].completada === true) {
            contador++;
        }
    }
    return contador;
}

function actualizarEstadisticas() {
    let total = tareas.length;
    let completadas = contarCompletadas();
    let pendientes = total - completadas;
    let porcentaje = 0;

    if (total > 0) {
        porcentaje = Math.round((completadas / total) * 100);
    }

    contadorTotal.textContent = total;
    contadorCompletadas.textContent = completadas;
    contadorPendientes.textContent = pendientes;
    barraProgreso.style.width = porcentaje + "%";
    textoProgreso.textContent = porcentaje + "% completado";

    if (porcentaje === 100 && total > 0) {
        barraProgreso.style.backgroundColor = "#22c55e";
    } else if (porcentaje >= 50) {
        barraProgreso.style.backgroundColor = "#f59e0b";
    } else {
        barraProgreso.style.backgroundColor = "#3b82f6";
    }
}

// 12. RENDERIZAR - Crear el HTML desde JS
function crearHTMLTarea(tarea) {
    let claseCompletada = tarea.completada ? "completada" : "";
    let clasePrioridad = "prioridad-" + tarea.prioridad;
    let iconoPrioridad = "";
    let textoBoton = "";

    if (tarea.prioridad === "alta") iconoPrioridad = "🔴";
    if (tarea.prioridad === "media") iconoPrioridad = "🟡";
    if (tarea.prioridad === "baja") iconoPrioridad = "🟢";

    if (tarea.completada) textoBoton = "↩️ Desmarcar";
    else textoBoton = "✅ Completar";

    let fechaFormateada = new Date(tarea.fecha + "T00:00:00").toLocaleDateString("es-MX", {
        weekday: "short",
        day: "numeric",
        month: "short"
    });

    let estaVencida = false;
    let hoy = new Date().toISOString().split("T")[0];
    if (tarea.fecha < hoy && !tarea.completada) {
        estaVencida = true;
    }
    let claseVencida = estaVencida ? "vencida" : "";

    return `
        <div class="tarjeta-tarea ${claseCompletada} ${claseVencida}" data-id="${tarea.id}">
            <div class="tarea-header">
                <span class="materia">${tarea.materia}</span>
                <span class="prioridad ${clasePrioridad}">${iconoPrioridad} ${tarea.prioridad}</span>
            </div>
            <h3>${tarea.titulo}</h3>
            <p class="fecha">📅 ${fechaFormateada} ${estaVencida ? "⚠️ VENCIDA" : ""}</p>
            <div class="acciones">
                <button onclick="toggleCompletada(${tarea.id})">${textoBoton}</button>
                <button onclick="editarTarea(${tarea.id})">✏️ Editar</button>
                <button onclick="eliminarTarea(${tarea.id})" class="btn-eliminar">🗑️ Borrar</button>
            </div>
        </div>
    `;
}

function renderizarTareas() {
    let tareasFiltradas = filtrarTareas();
    listaTareasDOM.innerHTML = "";

    if (tareasFiltradas.length === 0) {
        mensajeVacio.style.display = "block";
        if (tareas.length === 0) {
            mensajeVacio.textContent = "No tienes tareas. ¡Agrega tu primera tarea! 🚀";
        } else {
            mensajeVacio.textContent = "No hay tareas con ese filtro 🔍";
        }
        return;
    }

    mensajeVacio.style.display = "none";

    // Ordenar: primero pendientes, luego completadas, luego por fecha
    tareasFiltradas.sort((a, b) => {
        if (a.completada !== b.completada) {
            return a.completada ? 1 : -1;
        }
        return new Date(a.fecha) - new Date(b.fecha);
    });

    for (let i = 0; i < tareasFiltradas.length; i++) {
        listaTareasDOM.innerHTML += crearHTMLTarea(tareasFiltradas[i]);
    }
}

// 13. EVENTOS
formTarea.addEventListener("submit", agregarTarea);

inputBusqueda.addEventListener("input", (e) => {
    busquedaActual = e.target.value;
    renderizarTareas();
});

for (let i = 0; i < botonesFiltro.length; i++) {
    botonesFiltro[i].addEventListener("click", (e) => {
        for (let j = 0; j < botonesFiltro.length; j++) {
            botonesFiltro[j].classList.remove("activo");
        }
        e.target.classList.add("activo");
        filtroActual = e.target.dataset.filtro;
        renderizarTareas();
    });
}

// 14. BORRAR TODO
function borrarTodas() {
    if (tareas.length === 0) {
        alert("No hay nada que borrar");
        return;
    }
    let confirmar = confirm(`¿Borrar las ${tareas.length} tareas?`);
    if (confirmar) {
        tareas = [];
        guardarEnLocalStorage();
        renderizarTareas();
        actualizarEstadisticas();
    }
}

// 15. INICIO DE LA APP
function iniciarApp() {
    console.log("StudentFlow iniciado ✅");
    console.log("Tienes " + tareas.length + " tareas guardadas");
    renderizarTareas();
    actualizarEstadisticas();
}

iniciarApp();