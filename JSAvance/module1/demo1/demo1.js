//declarations
const compositor = 'Bach';
let symphony = 9;

let notes = ['do', 're', 'fa', 'sol', 'sib'];

console.group("Musique");

console.log(compositor);
console.log(symphony);
console.log(notes);
console.log(typeof symphony);
console.table(notes);
console.groupEnd();
console.log('-----------------------------');

// structure de codes
for (let i = 0; i < notes.length; i++) {
    console.log(notes[i]);
}
console.log('-----------------------------');

for(const note of notes){ // for in - pour les objets, for of - pour les tableaux
    console.log(note);
}
console.log('-----------------------------');

notes.forEach(function (value, index){
    console.log(`Valeur : ${value} - Index : ${index}`);
})
console.log('-----------------------------');


notes.forEach((value, index) =>{
    console.log(`Valeur : ${value} - Index : ${index}`);
})

notes.forEach((value, index) => console.log(`Valeur : ${value} - Index : ${index}`))
console.log('-----------------------------');

function getNote(index){
    return notes[index];
}
console.log(getNote(2));

const getNote2 = function (index){
    return notes[index];
}
console.log(getNote2);
console.log(getNote(4));
console.log('-------------------------');

