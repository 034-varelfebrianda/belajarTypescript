"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Hero = void 0;
class Hero {
    constructor(nama, role, rank) {
        this.nama = nama;
        this.role = role;
        this.rank = rank;
    }
    run() {
        console.log(`hero ${this.nama} memiliki role ${this.role} dan hero ini biasa nya muncul di rank ${this.rank}`);
    }
}
exports.Hero = Hero;
//# sourceMappingURL=oopHero.js.map