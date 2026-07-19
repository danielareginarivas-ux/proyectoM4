// =============================
// CONTROL DE STOCK - 3DLabStore
// Aplicación de consola - Módulo 4
// =============================

// Array que almacena todos los productos registrados.
// Cada producto es un objeto con: nombre, cantidad y precio.
let productos = [];
let opcion;

// -----------------------------
// Registra un nuevo producto en el array "productos".
// Valida que el nombre no esté vacío y que la cantidad y el precio sean números válidos y no negativos.
// -----------------------------
function agregarProducto() {

    let nombre = prompt("Nombre del producto:");

    if (!nombre || nombre.trim() === "") {
        console.log("Error: nombre no válido. Registro cancelado.");
        return;
    }

    let cantidad = Number(prompt("Cantidad:"));

    if (isNaN(cantidad) || cantidad < 0) {
        console.log("Error: cantidad no válida. Registro cancelado.");
        return;
    }

    let precio = Number(prompt("Precio:"));

    if (isNaN(precio) || precio < 0) {
        console.log("Error: precio no válido. Registro cancelado.");
        return;
    }

    productos.push({
        nombre: nombre.trim(),
        cantidad: cantidad,
        precio: precio
    });

    console.log("¡Producto registrado con éxito!");
}

// -----------------------------
// Lista todos los productos registrados, mostrando nombre, cantidad y precio.
// -----------------------------
function listarProductos() {

    console.log("====== INVENTARIO ======");

    if (productos.length === 0) {
        console.log("No hay productos registrados.");
        return;
    }

    for (let i = 0; i < productos.length; i++) {

        console.log(
            (i + 1) +
            " - " +
            productos[i].nombre +
            " | Cantidad: " +
            productos[i].cantidad +
            " | R$ " +
            productos[i].precio.toFixed(2)
        );

    }

}

// -----------------------------
// Busca un producto por nombre (sin distinguir entre mayúsculas y minúsculas) y muestra su información.
// -----------------------------
function buscarProducto() {

    let busca = prompt("Ingrese el nombre:");

    if (!busca || busca.trim() === "") {
        console.log("Error: nombre de búsqueda no válido.");
        return;
    }

    let encontrado = false;

    for (let producto of productos) {

        if (producto.nombre.toLowerCase() === busca.toLowerCase()) {

            console.log(producto);

            encontrado = true;

        }

    }

    if (!encontrado) {
        console.log("Producto no encontrado.");
    }

}

// -----------------------------
// Procesa la venta de un producto, reduciendo su cantidad en stock.
// Valida la cantidad vendida y verifica si hay suficiente stock.
// -----------------------------
function venderProducto() {

    let nombre = prompt("Producto vendido:");

    if (!nombre || nombre.trim() === "") {
        console.log("Error: nombre no válido.");
        return;
    }

    let cantidad = Number(prompt("Cantidad vendida:"));

    if (isNaN(cantidad) || cantidad <= 0) {
        console.log("Error: cantidad no válida.");
        return;
    }

    let encontrado = false;

    for (let producto of productos) {

        if (producto.nombre.toLowerCase() === nombre.toLowerCase()) {

            encontrado = true;

            if (producto.cantidad >= cantidad) {

                producto.cantidad -= cantidad;

                console.log("¡Venta completada!");

            } else {

                console.log("Existencias insuficientes.");

            }

        }

    }

    if (!encontrado) {

        console.log("Producto no encontrado.");

    }

}

// -----------------------------
// Bucle principal: muestra el menú repetidamente hasta que el usuario elige "Salir" (opción 5)
// -----------------------------
do {

    opcion = Number(prompt(
        `
======== MENÚ ========

1-Agregar producto
2-Listar productos
3-Buscar producto
4-Vender producto
5-Salir

Elección:
`
    ));

    switch (opcion) {

        case 1:
            agregarProducto();
            break;

        case 2:
            listarProductos();
            break;

        case 3:
            buscarProducto();
            break;

        case 4:
            venderProducto();
            break;

        case 5:
            console.log("Sistema apagado.");
            break;

        default:
            console.log("Opción no válida.");

    }

} while (opcion != 5);