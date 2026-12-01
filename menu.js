const sections = {
    entrees: document.getElementById("entrees"),
    plats: document.getElementById("plats"),
    desserts: document.getElementById("desserts")
};

function afficherSeulement(nom) {
    sections.entrees.style.display = "none";
    sections.plats.style.display = "none";
    sections.desserts.style.display = "none";

    sections[nom].style.display = "block";
}

document.getElementById("btn-entrees").addEventListener("click", function () {
    afficherSeulement("entrees");
});

document.getElementById("btn-plats").addEventListener("click", function () {
    afficherSeulement("plats");
});

document.getElementById("btn-desserts").addEventListener("click", function () {
    afficherSeulement("desserts");
});
document.getElementById("btn-tout").addEventListener("click", function () {
    sections.entrees.style.display = "block";
    sections.plats.style.display = "block";
    sections.desserts.style.display = "block";
});
const listePanier = document.getElementById("liste-panier");
const totalAffiche = document.getElementById("total");
const panier = {};

function afficherPanier() {
    listePanier.innerHTML = "";
    let total = 0;

    for (const nom in panier) {
        const article = panier[nom];
        total = total + article.prix * article.quantite;

        const ligne = document.createElement("li");
        ligne.textContent = nom + " x" + article.quantite + " - " + article.prix * article.quantite + " FCFA ";

        const boutonRetirer = document.createElement("button");
        boutonRetirer.textContent = "Retirer";
        boutonRetirer.addEventListener("click", function () {
            article.quantite = article.quantite - 1;
            if (article.quantite === 0) {
                delete panier[nom];
            }
            afficherPanier();
        });

        ligne.appendChild(boutonRetirer);
        listePanier.appendChild(ligne);
    }

    totalAffiche.textContent = total;
}

document.querySelectorAll(".btn-ajouter").forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        const carte = bouton.parentElement;
        const nom = carte.dataset.nom;
        const prix = Number(carte.dataset.prix);

        if (panier[nom]) {
            panier[nom].quantite = panier[nom].quantite + 1;
        } else {
            panier[nom] = { prix: prix, quantite: 1 };
        }
        afficherPanier();
    });
});

document.getElementById("btn-vider").addEventListener("click", function () {
    for (const nom in panier) {
        delete panier[nom];
    }
    afficherPanier();
});