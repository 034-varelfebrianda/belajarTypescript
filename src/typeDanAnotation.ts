function tambah (a:number , b:number){
    return a+b
}
console.log(tambah(1,7))

let biodata : {nama : string, umur: number, pacar: boolean} = {
    nama : 'varel',
    umur : 17,
    pacar : false,
}
console.log(biodata)

function contoh(){
    return function (target: any, propertyKey:string, descriptor:PropertyDescriptor){
        console.log('contoh dijalankan')
    }
}

class Example{
    @contoh()
    method(){}
}
new Example().method()