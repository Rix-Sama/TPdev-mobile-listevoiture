//Afficher une liste de voiture ( un garage ) un tableau de voiture
// avoir la possibilité d'ajouter ou supprimer une voiture

const garage = [
    { marque: 'Toyota', modele: 'Corolla', annee: 2020 },
    { marque: 'Honda', modele: 'Civic', annee: 2019 },
    { marque: 'Ford', modele: 'Mustang', annee: 2021 }
];

// Fonction pour afficher la liste des voitures
function afficherGarage() {
    console.log("Garage:");
    garage.forEach((voiture, index) => {
        console.log(`${index + 1}. ${voiture.marque} ${voiture.modele} (${voiture.annee})`);
    });
}
// Fonction pour ajouter une voiture
function ajouterVoiture(marque, modele, annee) {
    garage.push({ marque, modele, annee });
    console.log(`Voiture ajoutée: ${marque} ${modele} (${annee})`);
}
// Fonction pour supprimer une voiture par son index
function supprimerVoiture(index) {
    if (index >= 0 && index < garage.length) {
        const voitureSupprimee = garage.splice(index, 1);
        console.log(`Voiture supprimée: ${voitureSupprimee[0].marque} ${voitureSupprimee[0].modele} (${voitureSupprimee[0].annee})`);
    } else {
        console.log("Index invalide. Aucune voiture supprimée.");
    }
}

// fonction pour rechercher une voiture par marque

function rechercherVoitureParMarque(marque) {
    const resultats = garage.filter(voiture => voiture.marque.toLowerCase() === marque.toLowerCase());
    if (resultats.length > 0) {
        console.log(`Voitures trouvées pour la marque "${marque}":`);
        resultats.forEach(voiture => {
            console.log(`- ${voiture.marque} ${voiture.modele} (${voiture.annee})`);
        });
    } else {
        console.log(`Aucune voiture trouvée pour la marque "${marque}".`);
    }
}

// Exemple d'utilisation des fonctions
afficherGarage();
ajouterVoiture('Chevrolet', 'Camaro', 2022);
afficherGarage();
supprimerVoiture(1);
afficherGarage();
rechercherVoitureParMarque('Toyota');
