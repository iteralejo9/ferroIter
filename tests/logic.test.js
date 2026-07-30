/**
 * FerroIter - Pruebas unitarias
 * Ejecutar con: node --test tests/logic.test.js
 */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calcularTotalVenta, validarStock } = require("../src/logic.js");

// ---------- CP-01: calcularTotalVenta con datos válidos ----------
test("CP-01 - calcula correctamente el total de una venta con IVA y sin descuento", () => {
  const carrito = [
    { precio: 10, cantidad: 2 }, // 20
    { precio: 5, cantidad: 4 },  // 20
  ];
  const resultado = calcularTotalVenta(carrito, 0);

  assert.equal(resultado.subtotal, 40);
  assert.equal(resultado.descuento, 0);
  assert.equal(resultado.iva, 6); // 15% de 40
  assert.equal(resultado.total, 46);
});

// ---------- CP-02: calcularTotalVenta con descuento aplicado ----------
test("CP-02 - calcula correctamente el total aplicando un descuento del 10%", () => {
  const carrito = [{ precio: 100, cantidad: 1 }];
  const resultado = calcularTotalVenta(carrito, 10);

  assert.equal(resultado.subtotal, 100);
  assert.equal(resultado.descuento, 10);
  assert.equal(resultado.iva, 13.5); // 15% de 90
  assert.equal(resultado.total, 103.5);
});

// ---------- CP-03: validarStock con stock suficiente ----------
test("CP-03 - permite la venta cuando hay stock suficiente", () => {
  const producto = { id: "P001", stock: 15 };
  const resultado = validarStock(producto, 5);

  assert.equal(resultado.valido, true);
  assert.equal(resultado.mensaje, "Stock disponible");
});

// ---------- CP-04: validarStock con stock insuficiente ----------
test("CP-04 - rechaza la venta cuando la cantidad solicitada supera el stock", () => {
  const producto = { id: "P002", stock: 3 };
  const resultado = validarStock(producto, 10);

  assert.equal(resultado.valido, false);
  assert.match(resultado.mensaje, /Stock insuficiente/);
});