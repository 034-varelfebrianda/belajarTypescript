"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function tambah(x, y) {
    return x + y;
}
console.log(tambah(1, 2));
function nama() {
    console.log('varel');
}
nama();
let anonim = function () {
    console.log('ini anonim function');
};
anonim();
let tambah2 = function (a, b, c) {
    return a + b + c;
};
console.log(tambah2(1, 2, 3));
function test(greet, nama) {
    console.log(`${greet} ${nama}`);
}
test('halo', 'alex');
function test2(greet, nama) {
    console.log(`${greet} ${nama}`);
}
test2('halo'); //jika ditentuin tipe nya dengan  '?:' berarti opsional
function diskon(price, discount = 0.1) {
    return price * (1 - discount);
}
console.log(diskon(100));
console.log(diskon(100, 0.5));
function add(a, b, c, d) {
    console.log(`${a} adalah nomor ${c} dan ${b} adalah nomor ${d}`);
}
add(1, 2, 'ganjil', 'genap');
let tambah3 = (x, y) => x + y;
console.log(tambah3(3, 3));
//# sourceMappingURL=function.js.map