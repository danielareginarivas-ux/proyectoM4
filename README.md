# Gestión de Inventario - 3DLabStore

Proyecto de evaluación para el Módulo 4 (Fundamentos de Programación en JavaScript) - Alkemy.

## Funcionalidad

Una aplicación de consola que se ejecuta en el navegador (consola de DevTools) y permite
gestionar un inventario de productos sencillo mediante un menú interactivo.

El menú ofrece las siguientes opciones:

1. **Agregar producto** - registra un nuevo producto (nombre, cantidad y precio), con
   validación para asegurar que el nombre no esté vacío y que los valores numéricos no sean negativos.
2. **Listar productos** - muestra todos los productos registrados, incluyendo cantidad y
   precio formateado.
3. **Buscar producto** - busca un producto por nombre (sin distinguir entre mayúsculas y minúsculas) y
   muestra sus detalles.
4. **Vender producto** - descuenta la cantidad de un producto vendido, validando que la
   cantidad sea válida y que exista stock suficiente.
5. **Salir** - finaliza el programa.

## Estructura del código

- `produtos`: un array de objetos, donde cada objeto representa un producto con las
  propiedades `nome` (nombre), `quantidade` (cantidad) y `preco` (precio).
- Cada operación del menú está separada en su propia función (`adicionarProduto`,
  `listarProdutos`, `buscarProduto`, `venderProduto`), siguiendo el principio de
  modularización.
- El bucle principal utiliza `do...while` combinado con `switch` para mostrar el menú
  repetidamente hasta que se selecciona la opción "Salir".
- Se utilizan bucles `for` y `for...of` para recorrer el array de productos.
- Se han añadido validaciones de entrada (`isNaN`, comprobaciones de valores vacíos o negativos)
  en todas las funciones que reciben datos del usuario para evitar errores en tiempo de ejecución.

## Cómo ejecutarlo

1. Abre `index.html` en el navegador.
2. Abre la consola del navegador (F12 o Ctrl+Shift+I).
3. Interactúa con el menú utilizando las ventanas `prompt`.
