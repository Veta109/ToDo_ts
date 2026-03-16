let value: number = +"2862";
let val1: number = +true;
let val2: number | string = 5 + "dsa";

let turple: [string, number, boolean] = ["", 0, false]; //кортеж

//type - используется для указания типов данных, для создания примитивов
//string[] - массив из строк;
//number[] - массив из чисел;
type Txt = string | string[];

let word: Txt = ["abc", "bcd"];



type User = {
    id: number;
    name: string;
    age: number;
    city: string;
    work?: boolean;  //? - знак не обязательного ключа
};
type Pro = {
    skill: string[];
}

type ProUser = User & Pro;

const user: User = {
    id: 5,
    name: "Veta",
    age: 20,
    city: "Tashkent",
};
const user2: User & Pro = {
    id: 6,
    name: "Veta",
    age: 20,
    city: "Tashkent",
    skill: ["dream"],
};
const user3: ProUser = {
    id: 7,
    name: "Veta",
    age: 20,
    city: "Tashkent",
    skill: ["dsjl"]
};


//interface - создает интерфейс объекта, объекты лучше создавать через него
interface Product {
    id: number;
    title: string;
    price: number | string;
    desc: string;
    info?: () => void;
}

interface Disc {
    discount: number | string;
}

interface BestProduct extends Product, Disc {}

const apple: Product = {
    id: 8,
    title: "yabloko",
    price: "1000$",
    desc: "Золотое",
};

const apple2: BestProduct = {
    id: 8,
    title: "yabloko",
    price: 1000,
    desc: "Золотое",
    discount: 10,
};


//дженеринг 
const func = <T>(val: T): T[] => {
    return [val]
}; 

func<string>("string");
func<Product>({     
    id: 8,
    title: "yabloko",
    price: "1000$",
    desc: "Золотое",
})
func<BestProduct>(apple2);