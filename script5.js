let eleves = [
  {
    image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  }, {
    image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  },
    {
      image : "https://images.pexels.com/photos/9425183/pexels-photo-9425183.jpeg",
    nom:"Jean",
    age:"23",
    ville:"STE"
  }
]

eleves.forEach(eleve => {
    document.getElementById("section1").innerHTML +=
    `
    <div class="card">

<img src="${eleve.image}" class="card-img">

<h2> l'élève s'appelle ${eleve.nom} </h2>
<p> ${eleve.age} </p>
<p> ${eleve.ville}</p>

    </div>   
    
    
    `
    
})


    let texte = `<h2> l'élève s'appelle ${eleves.nom} </h2>`
`<p> ${eleves.age} </p>`
`<p> ${eleves.ville}</p>`
    document.getElementById("sortie").innerHTML = texte;