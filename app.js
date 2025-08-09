/* DOM : Document Objet Model
//Permet :d'etablir la liaiason avec notre html pour avoir des Evenements. et pour cela il faut appliquer des fonctions.
//Evenement : c-a-d => quand je click sa fait sa...
//Fonction : c-a-d => une boite qui excecute ce qu'on lui demande.
// le querySelector vas cibler le nom de la balise pour
//le querySelector permet egalement de selectioner une class grace au point (".classname")

*/

let bouton = document.querySelector(".dark")
let fond = document.querySelector("body")

function pop () {
    fond.style.backgroundColor = "black"
}
bouton.addEventListener("click",pop)

let bout = document.querySelector(".light")
let fondarrier = document.querySelector("body")

function display () {
    fondarrier.style.backgroundColor = "white"
}
bout.addEventListener("click",display)