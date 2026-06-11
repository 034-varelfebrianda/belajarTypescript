import { Account } from "./oopAccount";
import {Hero} from "./oopHero"

const suyou = new Hero ('suyou','assasin', 'immortal')
suyou.run();

class Lane extends Hero{
    lane : string

    constructor(nama: string, role : string, rank : string, lane : string){
        super(nama,role,rank)
        this.lane = lane
    }run(){
        super.run()
        console.log(`lane hero ini adalah ${this.lane}`)
    }
}

const zhuxin = new  Lane ('zhuxin', 'mage','glory','mid lane')
zhuxin.run();

let accunt = new Account (1000, 'varel',10000)
accunt.deposit(5000)
console.log(accunt)