// selection des champs de saisis 

// les nombres 
const number1 = document.getElementById('champ1');
const number2 = document.getElementById('champ2');

// les operations
const operateur = document.getElementById('operateur');
const choix = document.getElementById('choisir')
const somme = document.getElementById('addition');
const reste = document.getElementById('soustraction');
const produit = document.getElementById('multiplication');
const quotient = document.getElementById('division');

// l'afficheur 
const bouton = document.getElementById('btn_result');
const result = document.getElementById('afficheur');

// le bouton de calcul 
bouton.addEventListener("click", ()  => {
    // empecher les champs vides
    if(number1.value === "" || number2.value === ""){
    result.innerHTML = "<h3>Veuillez remplir tous les champs</h3>"; 
    return;
    }
    // Choix de l'operateur
    if(operateur.value === choix.value) {
    result.innerHTML = `<h3>Veuillez choisir un Opérateur </h3>`;
    return;
    }

    // convertir les valeurs saisies en nombre 
    const valeur1 = Number(number1.value);
    const valeur2 = Number(number2.value);

    // additionner les nombres
    if(operateur.value === somme.value) {
    result.innerHTML = `<h2>Résultat = ${valeur1 + valeur2} </h2>`;
    }
    // soustraire les nombres
    else if(operateur.value === reste.value) {
    result.innerHTML = `<h2>Résultat = ${valeur1 - valeur2} </h2>`;
    }
    // multiplier les nombres
    else if(operateur.value === produit.value) {
    result.innerHTML = `<h2>Résultat = ${valeur1 * valeur2} </h2>`;
    }
    // Diviser les nombres
    else if(operateur.value === quotient.value) {
    // empecher la division par zero
    if(valeur2 === 0){
    result.innerHTML = `<h2>Impossible de diviser par Zéro</h2>`;
    return;
    }
    result.innerHTML = `<h2>Résultat = ${valeur1 / valeur2} </h2>`;
    }

});



