

let tousLesProjets = [];


// 1. Charger les projets depuis JSON
async function chargerProjets() {

    try {

        const reponse = await fetch("projets.json");

        if (!reponse.ok) {
            throw new Error("Impossible de charger projets.json");
        }

        tousLesProjets = await reponse.json();
        console.log("Projets chargés :", tousLesProjets);

        afficherProjets(tousLesProjets);

    } catch (erreur) {

        console.log("Erreur :", erreur);

    }

}


// 2. Afficher les projets
function afficherProjets(projets) {

    const zone = document.getElementById("liste-projets");

    zone.innerHTML = "";

    if (projets.length === 0) {

        zone.innerHTML = "<p>Aucun projet trouvé.</p>";

        return;

    }

    projets.forEach(function(projet) {

        const article = document.createElement("article");

        article.classList.add("projet");

        article.innerHTML = `
            <h3>${projet.nom}</h3>
            <p>${projet.langage}</p>
            <p>${projet.description}</p>
        `;

        zone.appendChild(article);

    });

}


// 3. Rechercher et filtrer les projets
function filtrerProjets() {

    const recherche = document
        .getElementById("recherche")
        .value.toLowerCase();

    const langage = document
        .getElementById("filtre-langage")
        .value;

    const resultats = tousLesProjets.filter(function(projet) {

        const correspondNom = projet.nom
            .toLowerCase()
            .includes(recherche);

        const correspondLangage =
            langage === "tous" ||
            projet.langage.includes(langage);

        return correspondNom && correspondLangage;

    });

    afficherProjets(resultats);

}


// 4. Détecter les actions de l'utilisateur
document.getElementById("recherche")
    .addEventListener("input", filtrerProjets);

document.getElementById("filtre-langage")
    .addEventListener("change", filtrerProjets);


// 5. Démarrer le programme
chargerProjets();
console.log("Projets chargés :", tousLesProjets);