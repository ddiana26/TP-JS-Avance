function Flower(name, color = "vert", variety = null) {
    this.name = name;
    this.color = color;
    this.variety = variety;
    this.description = function () {
        return `${this.name} est une fleur de couleur ${this.color} appartenant à la variété ${this.variety}.`;
    };
}

const flower = new Flower("Tulipe", "beige", "Tulipa gesneriana");
const flower2 = new Flower("Marguerite");
console.log(flower.name);
flower.name = "Rose";
flower.epines = 15;

Flower.prototype.epines = 89;

console.log(flower.epines);
console.log(flower.description());

console.log(flower2.description());
console.log('-------------------');
console.log(flower);
console.log(flower2);