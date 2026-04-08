const map = L.map('map').setView([0, 0], 4);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

const marker = L.marker([0, 0]).addTo(map);

function recupererPosition() {
    fetch('http://api.open-notify.org/iss-now.json')
        .then(response => response.json())
        .then(data => {
            const lat = data.iss_position.latitude;
            const lon = data.iss_position.longitude;

            document.getElementById('lat').innerText = lat;
            document.getElementById('lon').innerText = lon;

            // Mise à jour de la carte Leaflet
            marker.setLatLng([lat, lon]); // Déplace le point
            map.setView([lat, lon]);      // Déplace la vue de la carte

        })
        // En cas d'erreur (pas d'internet, API en panne...)
        .catch(error => console.error("Erreur :", error));
}

recupererPosition();

// On demande à JS de relancer la fonction toutes les 2000 millisecondes (2s)
setInterval(recupererPosition, 1000);