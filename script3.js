let boissons = [
  {
    nom: "Coca",
    prix: 1.50,
    disponible: true,
  },
  {
    nom: "Café",
    prix: 0.90,
    disponible: true,
  },
  {
    nom: "Thé",
    prix: 0.50,
    disponible: false,
  },
  {
    nom: "Jus d'orange",
    prix: 1,
    disponible: true,
  },
  {
    nom: "Matcha",
    prix: 1.30,
    disponible: false,
  }
]

// AFFICHER LES BOISSONS DISPONIBLES ET INDISPONIBLE
// PARAMETRE : true ou false

// utiliser un prompt pour taper disponible ou indiponible
// une condition pour disponible ou pas disponible




// solution 2
// variables pour ranger les boissons en fonction de leur disponibilité
let dispo = []
let pasDispo = []

 
boissons.forEach(b =>{
    if(b.disponible === true){
        dispo.push(b)
    }else{
        pasDispo.push(b)
    }
})

 
console.log("Boissons disponibles :")
dispo.forEach(d=>{
    console.log(`${d.nom} ${d.prix}€`)
})
 

console.log("Boissons indisponibles :")
pasDispo.forEach(i=>{
    console.log(`${i.nom} ${i.prix} €`)
})
 
 //AFFICHER TOUTES LES BOISSONS : CONSOLE LOG


 

 let reponse = prompt(`${}quelle boisson voulez-vous? `);

