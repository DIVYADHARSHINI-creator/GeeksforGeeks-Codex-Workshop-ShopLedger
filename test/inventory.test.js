'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const inventory = require('../lib/inventory');
const orders = require('../lib/orders');

test('CURRENT BEHAVIOUR: allows buying the last sellable unit', function () {
  const products = [{ id: 1, name: 'Rice', stock: 1, reserved: 0 }];
  assert.deepEqual(inventory.check(products, [{ id: 1, qty: 1 }]), { ok: true });
});

test('CURRENT BEHAVIOUR: rejects a quantity above sellable stock', function () {
  const products = [{ id: 1, name: 'Rice', stock: 1, reserved: 0 }];
  assert.deepEqual(inventory.check(products, [{ id: 1, qty: 2 }]), {
    ok: false,
    msg: 'Rice is out of stock (1 sellable available)'
  });
});

test('CURRENT BEHAVIOUR: accepts quantity zero when one unit is sellable', function () {
  const products = [{ id: 1, name: 'Rice', stock: 1, reserved: 0 }];
  assert.deepEqual(inventory.check(products, [{ id: 1, qty: 0 }]), { ok: true });
});

test('CURRENT BEHAVIOUR: reserved stock leaves its remaining sellable unit available', function () {
  const products = [{ id: 1, name: 'Rice', stock: 4, reserved: 3 }];
  assert.deepEqual(inventory.check(products, [{ id: 1, qty: 1 }]), { ok: true });
});

test('CURRENT BEHAVIOUR: cancelling a pending order restores stock exactly once', function () {
  const product = { id: 1, name: 'Rice', stock: 4, reserved: 3 };
  const item = {
    id: product.id,
    sku: 'RICE-1',
    name: product.name,
    hsn: '1006',
    price: 10,
    qty: 1
  };
  const db = {
    products: [product],
    orders: [{
      id: 1001,
      customer: 'Walk-in',
      paymentMode: 'cash',
      status: 'pending',
      items: [item],
      total: 10
    }]
  };

  const before = { stock: product.stock, reserved: product.reserved };
  inventory.reserve(db.products, [item]);
  const afterReserve = { stock: product.stock, reserved: product.reserved };
  const result = orders.cancel(db, 1001, 'Characterization test');
  const afterCancel = { stock: product.stock, reserved: product.reserved };
  const repeatedResult = orders.cancel(db, 1001, 'Repeated cancellation');
  const afterRepeatedCancel = { stock: product.stock, reserved: product.reserved };

  assert.equal(result.ok, true);
  assert.deepEqual(before, { stock: 4, reserved: 3 });
  assert.deepEqual(afterReserve, { stock: 3, reserved: 3 });
  assert.deepEqual(afterCancel, { stock: 4, reserved: 3 });
  assert.equal(result.order.status, 'cancelled');
  assert.equal(repeatedResult.ok, false);
  assert.deepEqual(afterRepeatedCancel, { stock: 4, reserved: 3 });
});

test('CORRECT BEHAVIOUR: allows exactly sellable stock but rejects more', function () {
  const products = [{ id: 1, name: 'Rice', stock: 4, reserved: 3 }];
  const atLimit = inventory.check(products, [{ id: 1, qty: 1 }]);
  const aboveLimit = inventory.check(products, [{ id: 1, qty: 2 }]);

  assert.deepEqual({ atLimit: atLimit.ok, aboveLimit: aboveLimit.ok }, {
    atLimit: true,
    aboveLimit: false
  });
});

test('CORRECT BEHAVIOUR: cancellation restores stock exactly once', function () {
  const product = { id: 1, name: 'Rice', stock: 4, reserved: 3 };
  const item = {
    id: product.id,
    sku: 'RICE-1',
    name: product.name,
    hsn: '1006',
    price: 10,
    qty: 1
  };
  const db = {
    products: [product],
    orders: [{
      id: 1002,
      customer: 'Walk-in',
      paymentMode: 'cash',
      status: 'pending',
      items: [item],
      total: 10
    }]
  };

  inventory.reserve(db.products, [item]);
  const beforeCancel = { stock: product.stock, reserved: product.reserved };
  const first = orders.cancel(db, 1002, 'Regression test');
  const afterFirstCancel = { stock: product.stock, reserved: product.reserved };
  const second = orders.cancel(db, 1002, 'Repeated cancellation');
  const afterSecondCancel = { stock: product.stock, reserved: product.reserved };

  assert.deepEqual(beforeCancel, { stock: 3, reserved: 3 });
  assert.equal(first.ok, true);
  assert.deepEqual(afterFirstCancel, { stock: 4, reserved: 3 });
  assert.equal(second.ok, false);
  assert.deepEqual(afterSecondCancel, { stock: 4, reserved: 3 });
});
