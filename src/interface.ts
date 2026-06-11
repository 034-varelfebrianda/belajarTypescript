interface biodata{
    nama : string;
    umur : number;
    hobby : string
}

class data implements biodata{
    nama : string;
    umur : number;
    hobby : string;

    constructor(nama : string, umur:number, hobby:string){
        this.nama = nama
        this.umur = umur
        this.hobby = hobby
    } run(){
        console.log (`nama saya adalah ${this.nama}, umur saya adalah ${this.umur}, dan hobby saya adalah ${this.hobby} `)
    }
}

const owen = new data('owen',17,'coding')
owen.run()

interface keren{
    nama : string;
    ranking : number;
    totalSiswa : number
}

let varel : keren  = {nama: 'varel',ranking : 10, totalSiswa:35}
console.log(`siswa bernama ${varel.nama} mendapatkan ranking ${varel.ranking} dari ${varel.totalSiswa} siswa`)

interface greeting {
    (dunia : string): string;
}

let hello : greeting = (dunia:string) => {
    return 'hello' + dunia
};

console.log(hello(' worlds'))

interface numberArray {
    [index : number] :number;
}

let array : numberArray = [1,2,3]
console.log (array)

interface squareconfig {
    color ?:string
    area ?:number
}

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