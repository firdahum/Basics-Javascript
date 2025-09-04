import test from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';
import readline from 'node:readline';

// NOTE:
// Jika ingin menjalankan Unit Test → bagian input manual ini dikomentari.
// Jika ingin mencoba input manual → bagian Unit Test yang dikomentari.

// Unit Test
test('menambahkan 2 + 3 menjadi 5', () => {
  assert.strictEqual(sum(2, 3), 5);
});

test('menambahkan -1 + 1 menjadi 0', () => {
  assert.strictEqual(sum(-1, 1), 0);
});

test('menambahkan 0 + 0 menjadi 0', () => {
  assert.strictEqual(sum(0, 0), 0);
});

// Input manual
if (process.argv[1].endsWith('index.test.js')) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
    rl.question('Masukkan angka pertama: ', (inputA) => {
    rl.question('Masukkan angka kedua: ', (inputB) => {
      const a = Number(inputA);
      const b = Number(inputB);
      console.log(`Hasil penjumlahan ${a} + ${b} = ${sum(a, b)}`);
      rl.close();
    });
  });
}