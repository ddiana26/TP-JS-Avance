import * as url from "node:url";

async function callApi(url){
    const httpResponse = await fetch(url)
    if (httpResponse.status === 200 && httpResponse.ok) {
        return httpResponse.json()
    }
}

async function displayData() {
    const data = await callApi("https://api.gouv.fr/documentation/api-geo/departements")
    if(data) {
        for (let character of data.results) {
            const p = document.createElement("p");
            p.innerText = character.name;
            document.body.appendChild(p);

        }
    }
}
displayData()