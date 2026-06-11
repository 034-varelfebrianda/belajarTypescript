function tambah (x : number, y: number): number{
    return x+y
}
console.log (tambah (1,2))

function nama(){
    console.log('varel')
}
nama();

let anonim = function (){
    console.log('ini anonim function')
}
anonim();

let tambah2 = function (a : number, b : number, c: number) {
    return a+b+c
}
console.log(tambah2 (1,2,3));

function test (greet: string, nama:string){
    console.log(`${greet} ${nama}`)
}
test('halo','alex');

function test2 ( greet:string, nama?:string){
    console.log(`${greet} ${nama}`)
}
test2('halo') //jika ditentuin tipe nya dengan  '?:' berarti opsional

function diskon (price:number, discount : number = 0.1){
    return price * (1 - discount)
}
console.log(diskon (100))
console.log(diskon (100, 0.5))

function add (a: number , b:number , c:string , d:string) {
    console.log(`${a} adalah nomor ${c} dan ${b} adalah nomor ${d}`)
}
add(1,2,'ganjil','genap')

let tambah3 = (x:number, y:number)=> x+y;
console.log(tambah3 (3,3))