/**
 * FerroIter - app.js
 * Conecta la interfaz (index.html) con las funciones de logic.js
 */

// Inventario inicial, ahora con categoría
let inventario = [
  { id: "P001", nombre: "Martillo de uña 16oz", categoria: "Herramientas", precio: 8.5, stock: 12 },
  { id: "P002", nombre: "Taladro percutor 1/2\"", categoria: "Herramientas", precio: 65.0, stock: 4 },
  { id: "P003", nombre: "Pintura látex blanco 1gal", categoria: "Pintura", precio: 22.0, stock: 20 },
  { id: "P004", nombre: "Tubo PVC 1/2\" x 3m", categoria: "Plomería", precio: 3.75, stock: 3 },
  { id: "P005", nombre: "Cable eléctrico #12 (m)", categoria: "Eléctrico", precio: 0.85, stock: 150 },
  { id: "P006", nombre: "Cemento gris 50kg", categoria: "Construcción", precio: 7.9, stock: 2 },
];

// ---------- Inventario ----------
function renderInventario() {
  const tbody = document.querySelector("#tabla-inventario tbody");
  const filtro = document.getElementById("filtro-categoria").value;
  tbody.innerHTML = "";

  const lista = filtro === "todas"
    ? inventario
    : inventario.filter((p) => p.categoria === filtro);

  lista.forEach((p) => {
    tbody.innerHTML += `<tr>
      <td>${p.id}</td>
      <td>${p.nombre}</td>
      <td>${p.categoria}</td>
      <td>$${p.precio.toFixed(2)}</td>
      <td>${p.stock}</td>
    </tr>`;
  });
}

document.getElementById("filtro-categoria").addEventListener("change", renderInventario);

// ---------- Registrar producto nuevo ----------
document.getElementById("btn-agregar-producto").addEventListener("click", () => {
  const nombre = document.getElementById("p-nombre").value.trim();
  const categoria = document.getElementById("p-categoria").value;
  const precio = parseFloat(document.getElementById("p-precio").value);
  const stock = parseInt(document.getElementById("p-stock").value, 10);

  const producto = { nombre, categoria, precio, stock };

  // Usamos validarProducto() de logic.js
  const validacion = validarProducto(producto);

  const msgDiv = document.getElementById("msg-inventario");
  if (!validacion.valido) {
    msgDiv.textContent = validacion.errores.join(" · ");
    msgDiv.className = "error";
    return;
  }

  const nuevoId = "P" + String(inventario.length + 1).padStart(3, "0");
  inventario.push({ id: nuevoId, ...producto });

  msgDiv.textContent = `Producto "${nombre}" agregado correctamente (${nuevoId})`;
  msgDiv.className = "ok";

  // Limpiar formulario
  document.getElementById("p-nombre").value = "";
  document.getElementById("p-precio").value = "";
  document.getElementById("p-stock").value = "";

  renderInventario();
  renderSelectProductos();
});

// ---------- Ventas ----------
function renderSelectProductos() {
  const select = document.getElementById("sel-producto");
  select.innerHTML = "";
  inventario.forEach((p) => {
    const option = document.createElement("option");
    option.value = p.id;
    option.textContent = `${p.nombre} (stock: ${p.stock})`;
    select.appendChild(option);
  });
}

function mostrarMensaje(texto, tipo) {
  const msg = document.getElementById("msg");
  msg.textContent = texto;
  msg.className = tipo; // "ok" o "error"
}

document.getElementById("btn-vender").addEventListener("click", () => {
  const idSeleccionado = document.getElementById("sel-producto").value;
  const cantidad = parseInt(document.getElementById("cantidad").value, 10);

  const producto = inventario.find((p) => p.id === idSeleccionado);

  const resultado = validarStock(producto, cantidad);

  if (!resultado.valido) {
    mostrarMensaje(resultado.mensaje, "error");
    return;
  }

  const carrito = [{ precio: producto.precio, cantidad }];
  const totales = calcularTotalVenta(carrito, 0);

  producto.stock -= cantidad;

  mostrarMensaje(
    `Venta registrada: ${cantidad} × ${producto.nombre} — Total: $${totales.total.toFixed(2)}`,
    "ok"
  );

  renderInventario();
  renderSelectProductos();
});

// Iniciar la vista
renderInventario();
renderSelectProductos();