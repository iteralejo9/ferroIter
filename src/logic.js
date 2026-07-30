/**
 * FerroIter - Módulo de lógica de negocio
 * Funciones puras, independientes de la interfaz, para poder probarlas
 * tanto en el navegador como con Node.js (pruebas unitarias).
 */

/**
 * Calcula el total de una venta a partir del carrito.
 * @param {Array<{precio:number, cantidad:number}>} carrito
 * @param {number} descuentoPorcentaje - 0 a 100
 */
function calcularTotalVenta(carrito, descuentoPorcentaje = 0) {
  if (!Array.isArray(carrito)) {
    throw new Error("El carrito debe ser un arreglo de productos");
  }
  if (descuentoPorcentaje < 0 || descuentoPorcentaje > 100) {
    throw new Error("El descuento debe estar entre 0 y 100");
  }

  const IVA = 0.15; // 15% IVA (Ecuador)

  const subtotal = carrito.reduce((acc, item) => {
    if (item.precio < 0 || item.cantidad < 0) {
      throw new Error("Precio y cantidad no pueden ser negativos");
    }
    return acc + item.precio * item.cantidad;
  }, 0);

  const descuento = subtotal * (descuentoPorcentaje / 100);
  const baseImponible = subtotal - descuento;
  const iva = baseImponible * IVA;
  const total = baseImponible + iva;

  return {
    subtotal: Number(subtotal.toFixed(2)),
    descuento: Number(descuento.toFixed(2)),
    iva: Number(iva.toFixed(2)),
    total: Number(total.toFixed(2)),
  };
}

/**
 * Valida si hay stock suficiente para vender la cantidad solicitada.
 */
function validarStock(producto, cantidadSolicitada) {
  if (!producto) {
    return { valido: false, mensaje: "Producto no encontrado" };
  }
  if (cantidadSolicitada <= 0) {
    return { valido: false, mensaje: "La cantidad debe ser mayor a cero" };
  }
  if (cantidadSolicitada > producto.stock) {
    return {
      valido: false,
      mensaje: `Stock insuficiente. Disponible: ${producto.stock}`,
    };
  }
  return { valido: true, mensaje: "Stock disponible" };
}

/**
 * Valida los datos de un producto nuevo antes de registrarlo en inventario.
 */
function validarProducto(producto) {
  const errores = [];
  if (!producto.nombre || producto.nombre.trim().length === 0) {
    errores.push("El nombre es obligatorio");
  }
  if (typeof producto.precio !== "number" || isNaN(producto.precio) || producto.precio <= 0) {
    errores.push("El precio debe ser mayor a 0");
  }
  if (typeof producto.stock !== "number" || isNaN(producto.stock) || producto.stock < 0) {
    errores.push("El stock no puede ser negativo");
  }
  if (!producto.categoria || producto.categoria.trim().length === 0) {
    errores.push("La categoría es obligatoria");
  }
  return { valido: errores.length === 0, errores };
}

// Exportar para Node.js (pruebas unitarias)
if (typeof module !== "undefined" && module.exports) {
  module.exports = { calcularTotalVenta, validarStock, validarProducto };
}