export declare class Account {
    private _id;
    private _name;
    private _balance;
    constructor(id: number, name: string, balance: number);
    get balance(): number;
    set balance(value: number);
    get name(): string;
    set name(value: string);
    get id(): number;
    set id(value: number);
    deposit(tambah: number): void;
}
//# sourceMappingURL=oopAccount.d.ts.map