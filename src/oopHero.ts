export class Hero {
    nama : string
    role : string
    rank : string

    constructor(nama: string, role : string, rank : string){
        this.nama = nama
        this.role = role
        this.rank = rank
    }run(){
        console.log(`hero ${this.nama} memiliki role ${this.role} dan hero ini biasa nya muncul di rank ${this.rank}`)
    }
}