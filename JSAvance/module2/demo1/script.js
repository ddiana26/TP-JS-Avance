const flower = {
    name : "Tulipe",
    color : "Rouge",
    variety : "Tulipe du Nord",
    description : function () {
        return `${this.name} est une fleur de couleur ${this.color} appartenant à la variété ${this.variety}.`;
    }

}
console.log(flower.name);
flower.name = "Rose";
flower.epines = 15;
console.log(flower.epines);
console.log(flower.description());