"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
function tambah(a, b) {
    return a + b;
}
console.log(tambah(1, 7));
let biodata = {
    nama: 'varel',
    umur: 17,
    pacar: false,
};
console.log(biodata);
function contoh() {
    return function (target, propertyKey, descriptor) {
        console.log('contoh dijalankan');
    };
}
class Example {
    method() { }
}
__decorate([
    contoh()
], Example.prototype, "method", null);
new Example().method();
//# sourceMappingURL=typeDanAnotation.js.map