const test = require('node:test');
const assert = require('node:assert/strict');
const Google = require('../google-data.js');

test('embedded form preserves existing parameters and safely prefills guest information', () => {
  const result = new URL(Google.formUrl('https://docs.google.com/forms/d/e/test-form/viewform?usp=pp_url&entry.1=old#section', {
    'entry.1': 'Chị Vân & Anh', 'entry.2': 'Nhà gái', wrong: 'ignored',
  }, true));
  assert.equal(result.searchParams.get('embedded'), 'true');
  assert.equal(result.searchParams.get('entry.1'), 'Chị Vân & Anh');
  assert.equal(result.searchParams.get('entry.2'), 'Nhà gái');
  assert.equal(result.searchParams.has('wrong'), false);
  assert.equal(result.hash, '');
  assert.equal(new URL(Google.formUrl(result.href, {}, false)).searchParams.has('embedded'), false);
});

test('rejects edit links and untrusted form URLs', () => {
  for (const url of ['', 'javascript:alert(1)', 'http://docs.google.com/forms/d/e/test/viewform',
    'https://docs.google.com.evil.test/forms/d/e/test/viewform',
    'https://name:password@docs.google.com/forms/d/e/test/viewform', 'https://docs.google.com/forms/d/test/edit']) {
    assert.throws(() => Google.formUrl(url));
  }
});

test('only a published spreadsheet tab CSV is accepted', () => {
  const result = new URL(Google.csvUrl('https://docs.google.com/spreadsheets/d/e/published-id/pub?gid=123&single=true&output=csv'));
  assert.equal(result.searchParams.get('gid'), '123');
  assert.equal(result.searchParams.get('output'), 'csv');
  assert.ok(result.searchParams.has('_'));
  for (const url of ['https://example.com/pub?gid=1&output=csv',
    'https://docs.google.com/spreadsheets/d/private/edit',
    'https://docs.google.com/spreadsheets/d/e/test/pub?output=csv']) assert.throws(() => Google.csvUrl(url));
});

test('handles BOM, commas, quotes, multiline wishes, and reordered columns', () => {
  assert.deepEqual(Google.wishesFromCsv('\ufeffLời chúc,Khác,Tên\r\n"Chúc vui, thật vui!",x,An\r\n"Mãi bên nhau\n""Hạnh phúc""",y,Bình\r\n'), [
    { ten: 'Bình', loiChuc: 'Mãi bên nhau\n"Hạnh phúc"' }, { ten: 'An', loiChuc: 'Chúc vui, thật vui!' },
  ]);
});

test('supports renamed public columns without relying on column positions', () => {
  assert.deepEqual(Google.wishesFromCsv('Nội dung,Người gửi\nChúc mừng,Khánh', { ten: 'Người gửi', loiChuc: 'Nội dung' }), [
    { ten: 'Khánh', loiChuc: 'Chúc mừng' },
  ]);
});

test('empty responses never produce samples; updated data replaces deleted responses', () => {
  assert.deepEqual(Google.wishesFromCsv('Tên,Lời chúc\n'), []);
  assert.deepEqual(Google.wishesFromCsv('Tên,Lời chúc\nAn,Lời sửa mới'), [{ ten: 'An', loiChuc: 'Lời sửa mới' }]);
  assert.deepEqual(Google.wishesFromCsv('Tên,Lời chúc\n,\n'), []);
  assert.deepEqual(Google.wishesFromCsv(''), []);
});

test('rejects sign-in HTML, missing columns, and incomplete quoted records', () => {
  for (const csv of ['<!doctype html><title>Sign in</title>', 'Tên,Xác nhận\nAn,Có', 'Tên,Lời chúc\nAn,"unfinished']) {
    assert.throws(() => Google.wishesFromCsv(csv));
  }
});

test('does not interpret HTML in user wishes', () => {
  assert.deepEqual(Google.wishesFromCsv('Tên,Lời chúc\nAn,<img src=x onerror=alert(1)>'), [
    { ten: 'An', loiChuc: '<img src=x onerror=alert(1)>' },
  ]);
});

test("responseUrl đổi viewform sang formResponse và bỏ tham số", () => {
  const { responseUrl } = require("../google-data.js");
  assert.equal(
    responseUrl("https://docs.google.com/forms/d/e/ABC_123/viewform?usp=sf_link&entry.1=x"),
    "https://docs.google.com/forms/d/e/ABC_123/formResponse"
  );
  assert.throws(() => responseUrl("https://evil.example/forms/d/e/ABC/viewform"));
});

test("formBody chỉ gửi các mã entry hợp lệ", () => {
  const { formBody } = require("../google-data.js");
  const body = formBody({ ten: "entry.11", loiChuc: "entry.22", xau: "abc" }, { ten: "Lan", loiChuc: "Chúc mừng", xau: "x" });
  assert.equal(body.toString(), "entry.11=Lan&entry.22=Ch%C3%BAc+m%E1%BB%ABng");
});
