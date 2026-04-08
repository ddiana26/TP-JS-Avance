const  musics = ['The Beatles', 'Queen', 'Led Zeppelin', 'Pink Floyd', 'The Rolling Stones'];

// recuperer l'obj select
const select = document.getElementById('music');
console.log(select);
//création d'un objet option pour chaque musique et ajout à l'obj select
for(const music of musics){
    const option = document.createElement('option');
    option.value = music.toLowerCase(); // val envoyé dans le formulaire

    //option.value = music.replaceAll(' ', '').toLowerCase();
    option.innerText = music;// val affiche utilisateur
    // ajouter l'option dans select
    select.append(option);
}

// a la selection d'une option j'affiche la val dans une balise p dans le dom
select.addEventListener('change', function(){
    const p = document.createElement('p');
    p.innerHTML = this.value;
    document.body.append(p);

})


