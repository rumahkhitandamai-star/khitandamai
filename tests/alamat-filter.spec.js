const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

test('Verify filterAlamatRows_ returns all levels (provinsi/kabupaten/kecamatan/kelurahan) and getAlamat skips caching empty arrays', async () => {
  const codePath = path.resolve(__dirname, '../asset/Code.gs');
  const code = fs.readFileSync(codePath, 'utf8');

  // Validasi sintaks penuh asset/Code.gs dan ekstrak fungsi filterAlamatRows_
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: 'asset/Code.gs' });
  expect(typeof sandbox.filterAlamatRows_).toBe('function');

  const sampleRows = [
    ['Jawa Barat', 'Subang', 'Subang', 'Sukamelang'],
    ['Jawa Barat', 'Subang', 'Subang', 'Karanganyar'],
    ['Jawa Barat', 'Subang', 'Pagaden', 'Pagaden'],
    ['Jawa Barat', 'Bandung', 'Coblong', 'Dago'],
    ['jawa barat', 'Bandung', 'Coblong', 'Sekeloa'],
    ['DKI Jakarta', 'Jakarta Selatan', 'Tebet', 'Tebet Barat'],
    ['Banten', 'Tangerang', 'Cipondoh', 'Cipondoh']
  ];

  // 1. Level provinsi dengan provFilter kosong HARUS mengembalikan semua provinsi unik
  const provs = sandbox.filterAlamatRows_(sampleRows, 'provinsi', '', '', '');
  expect(provs).toEqual(['Banten', 'DKI Jakarta', 'Jawa Barat']);

  // 2. Level kabupaten
  const kabs = sandbox.filterAlamatRows_(sampleRows, 'kabupaten', 'jawa barat', '', '');
  expect(kabs).toEqual(['Bandung', 'Subang']);

  // 3. Level kecamatan
  const kecs = sandbox.filterAlamatRows_(sampleRows, 'kecamatan', 'jawa barat', 'subang', '');
  expect(kecs).toEqual(['Pagaden', 'Subang']);

  // 4. Level kelurahan
  const kels = sandbox.filterAlamatRows_(sampleRows, 'kelurahan', 'jawa barat', 'subang', 'subang');
  expect(kels).toEqual(['Karanganyar', 'Sukamelang']);

  // 5. Level tidak valid -> array kosong
  expect(sandbox.filterAlamatRows_(sampleRows, 'unknown', '', '', '')).toEqual([]);

  // 6. Pastikan guard tidak men-cache/mengembalikan cache kosong untuk getAlamat
  expect(code).toContain('if (cachedData && Array.isArray(cachedData) && cachedData.length > 0)');
  expect(code).toContain('if (Array.isArray(options) && options.length > 0)');
});
