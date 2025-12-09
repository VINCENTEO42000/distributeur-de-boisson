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





console.log ("boissons disponibles")
boissons.forEach(boisson => {
    if (boisson.disponible === true) {
        console.log(`disponible ${boisson.nom} ${boisson.prix}`)
    }

    else if (boisson.disponible === false)
        {console.log(`indisponible ${boisson.nom} ${boisson.prix}`)}
    
});