class Flower{
    #name
    _color
    variety

    constructor(name, color, variety = "Plante") {
        this.#name = name;
        this.variety = variety;
        this._color = color;
    }
     description() {
         return `${this.#name} est une fleur de couleur ${this._color} appartenant à la variété ${this.variety}.`;
     }


    get name() {
        return this.#name;
    }

    set name(value) {
        this.#name = value;
    }

    get color() {
        return this._color;
    }

    set color(value) {
        this._color = value;
    }
}

const flower = new Flower("Tulipe", "beige", "Tulipa gesneriana");
const flower2 = new Flower("Marguerite");

flower.name = "Accacia";
flower2.color = "Pennsylvania";

console.log(flower.description());
console.log(flower2.description());

console.log('-------------------');

console.log(flower);
console.log(flower2);

let tab1 = [1, 2, 3, 4];
let tab2 = [5, 6, 7, 8];

tab1.push(...tab2);
console.log(tab1);

function test(...args) {
    console.log(args);
}

test(1, 2, 3, 4, 5, "coucou");