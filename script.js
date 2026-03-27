// Codigo do mapa leaflet
// setview cordenadas de Angola (Latitude & Longitude)
var map = L.map('map').setView([-11.2135241 , 17.8770032], 6);
// Atribuição do openStreetmap 
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors' //comentario/link do OSM
}).addTo(map);


// Ícone das províncias
var provinciaIcon = L.icon({
    iconUrl: 'img/location.png',
    iconSize: [30, 30],
    iconAnchor: [20, 40],
    popupAnchor: [0, 30]
});


// Lista de províncias
var provincias = [
{
    nome: "Luanda", 
    coords: [-8.839, 13.289],
    description: "A metrópole vibrante, capital de Angola, onde a história colonial encontra a modernidade africana.",
    ethnicGroups: ["Ambundu", "Múltiplas"],
    culture: "Berço do Semba, Kizomba e Kuduro.",
    traditions: "Carnaval da Marginal e o ritual à sereia Kianda na Ilha.",
    touristSpots: ["Fortaleza de São Miguel", "Miradouro da Lua", "Ilha do Mussulo", "Mausoléu de Agostinho Neto"],
    imageUrl: "img/luandaN.jpg"
},

{   nome: "Huambo",
    coords: [-12.776, 15.739],
    capital: "Huambo",
    description: "A 'Cidade Estufa', centro intelectual e agrícola de Angola no Planalto Central.",
    ethnicGroups: ["Ovimbundu"],
    culture: "Berço da literatura oral Umbundu e provérbios ancestrais.",
    traditions: "Rituais de coroação do Soma (rei local) e festas da cidade.",
    touristSpots: ["Morro do Moco", "Barragem do Gove", "Igreja da Sé do Huambo"],
    imageUrl: "img/Morro.jpg"

},
    
    
{
    nome: "Benguela",
    coords: [-12.578, 13.407],
    capital: "Benguela",
    description: "A 'Cidade das Acácias' é um dos principais destinos turísticos de Angola, famosa pelas suas praias de águas cristalinas.",
    ethnicGroups: ["Ovimbundu", "Mundombe"],
    culture: "Arquitetura colonial preservada e praias vibrantes como a Baía Azul.",
    traditions: "O Carnaval de Benguela é considerado um dos mais autênticos do país.",
    touristSpots: ["Praia da Baía Azul", "Faro da Ponta da Sombreiro", "Restinga da Lobito", "Dombe Grande"],
    imageUrl:""
    
    
},
{
    nome: "Bié", 
    coords: [-12.383, 16.939],
    capital: "Benguela",
    description: "A 'Cidade das Acácias' é um dos principais destinos turísticos de Angola, famosa pelas suas praias de águas cristalinas.",
    ethnicGroups: ["Ovimbundu", "Mundombe"],
    culture: "Arquitetura colonial preservada e praias vibrantes como a Baía Azul.",
    traditions: "O Carnaval de Benguela é considerado um dos mais autênticos do país.",
    touristSpots: ["Praia da Baía Azul", "Faro da Ponta da Sombreiro", "Restinga da Lobito", "Dombe Grande"],
    imageUrl:""

},
{
    nome: "Cabinda",
    coords: [-5.561, 12.188],
    capital: "Cabinda",
    description: "Um enclave tropical ao norte, lar da densa floresta do Maiombe e de vastas reservas de petróleo.",
    ethnicGroups: ["Bakongo", "Fiote"],
    culture: "Escultura em madeira e os Bakama (máscaras rituais de proteção).",
    traditions: "A dança Mayeye e rituais ancestrais na Floresta do Maiombe.",
    touristSpots: ["Floresta do Maiombe", "Cemitério de M'Buco-M'Buco", "Foz do Rio Chiloango"],
    imageUrl:""
    
},
{
    nome: "Cuando Cubango", 
    coords: [-16.418, 18.068],
    capital: "Menongue",
    description: "Conhecida como as 'Terras do Fim do Mundo', é o novo santuário de vida selvagem de Angola.",
    ethnicGroups: ["Nganguela", "Khoisan"],
    culture: "Música Nganguela e artesanato de sobrevivência.",
    traditions: "Tradições de caça sustentável e rituais de ligação à natureza.",
    touristSpots: ["Rio Cuando", "Memorial de Menongue", "Reserva Parcial de Luiana"],
    imageUrl:""
},
{
    nome: "Cuanza Norte",
     coords: [-9.297, 14.911],

},
{
    nome: "Cuanza Sul", 
    coords: [-10.702, 14.237]

},
{
    nome: "Cunene", 
    coords: [-16.280, 15.200]

},
{nome: "Huíla", coords: [-14.917, 13.492]},
{nome: "Lunda Norte", coords: [-8.417, 20.750]},
{nome: "Lunda Sul", coords: [-9.66078, 20.39155]},
{nome: "Malanje", coords: [-9.540, 16.341]},
{nome: "Moxico", coords: [-11.7918, 19.9062]},
{nome: "Namibe", coords: [-15.196, 12.152]},
{nome: "Uíge", coords: [-7.608, 15.061]},
{nome: "Zaire", coords: [-6.26703, 14.2401]},
{nome: "Bengo", coords: [-8.489, 13.676]}
];


// Criar markers
provincias.forEach(function(provincia){

    var marker = L.marker(provincia.coords, {icon: provinciaIcon})
        .addTo(map)
        .bindPopup(provincia.nome);

marker.on("click", function(){

    map.flyTo(provincia.coords, 9);

    document.getElementById("nomeProvincia").innerHTML = provincia.nome;

    document.getElementById("descricaoProvincia").innerHTML = provincia.description || "";

    document.getElementById("imagemProvincia").src = provincia.imageUrl || "";

    // Cultura
    document.getElementById("culturaProvincia").innerHTML = 
    "🎵 " + (provincia.culture || "Sem informação");


    // Locais turísticos
    var lista = document.getElementById("turismoProvincia");

    lista.innerHTML = "";

    if(provincia.touristSpots){

        provincia.touristSpots.forEach(function(local){

            var li = document.createElement("li");

            li.innerHTML = " " + local;

            lista.appendChild(li);

        });

    }

})
});


