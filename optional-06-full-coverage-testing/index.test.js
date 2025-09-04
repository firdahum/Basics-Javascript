import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test.describe('Fungsi sum()', () => {
  test('menjumlahkan dua angka positif', () => {
    assert.strictEqual(sum(2, 3), 5);
    assert.strictEqual(sum(1000, 2000), 3000);
  });

  test('mengembalikan 0 jika salah satu negatif', () => {
    assert.strictEqual(sum(-1, 5), 0);
    assert.strictEqual(sum(-2, -3), 0);
  });

  test('mengembalikan 0 jika bukan number', () => {
    assert.strictEqual(sum("2", 3), 0);
    assert.strictEqual(sum("a", "b"), 0);
    assert.strictEqual(sum(null, 5), 0);
    assert.strictEqual(sum(5, undefined), 0);
  });

  test('mengembalikan 0 jika tanpa argumen', () => {
    assert.strictEqual(sum(), 0);
  });

  test('menghasilkan NaN jika salah satu argumen NaN', () => {
    assert.ok(Number.isNaN(sum(NaN, 5)));
  });

  test('tetap benar jika salah satu argumen 0', () => {
    assert.strictEqual(sum(0, 5), 5);
  });
});