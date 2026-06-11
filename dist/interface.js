"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class data {
    constructor(nama, umur, hobby) {
        this.nama = nama;
        this.umur = umur;
        this.hobby = hobby;
    }
    run() {
        console.log(`nama saya adalah ${this.nama}, umur saya adalah ${this.umur}, dan hobby saya adalah ${this.hobby} `);
    }
}
const owen = new data('owen', 17, 'coding');
owen.run();
let varel = { nama: 'varel', ranking: 10, totalSiswa: 35 };
console.log(`siswa bernama ${varel.nama} mendapatkan ranking ${varel.ranking} dari ${varel.totalSiswa} siswa`);
let hello = (dunia) => {
    return 'hello' + dunia;
};
console.log(hello(' worlds'));
let array = [1, 2, 3];
console.log(array);
// function design (config : squareconfig):{color:string, area:number}{
//     let default = {color: 'merah', area:100};
//     if (config.color){
//         default.color = config.color;
//     }if (config.area){
//         default.area = config.area;
//     }
// return default;
// }
// let myDesign = design({color: 'hitam'})
// console.log(myDesign)
//# sourceMappingURL=interface.js.map