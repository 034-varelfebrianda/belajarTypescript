"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const oopAccount_1 = require("./oopAccount");
const oopHero_1 = require("./oopHero");
const suyou = new oopHero_1.Hero('suyou', 'assasin', 'immortal');
suyou.run();
class Lane extends oopHero_1.Hero {
    constructor(nama, role, rank, lane) {
        super(nama, role, rank);
        this.lane = lane;
    }
    run() {
        super.run();
        console.log(`lane hero ini adalah ${this.lane}`);
    }
}
const zhuxin = new Lane('zhuxin', 'mage', 'glory', 'mid lane');
zhuxin.run();
let accunt = new oopAccount_1.Account(1000, 'varel', 10000);
accunt.deposit(5000);
console.log(accunt);
//# sourceMappingURL=oop.js.map