fetch( "https://rickandmortyapi.com/api/character")
.then( response => response.json() )
.then( ( data ) => {

    for (let character of data.results) {
        const p = document.createElement("p");
        const img = document.createElement("img");
        p.innerText = character.name;
        img.src = character.image;
        document.body.appendChild(p);
        document.body.appendChild(img);
    }
})