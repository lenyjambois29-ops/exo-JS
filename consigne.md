consigne créer let nomEquipement = "Switch Cisco 2960"
let nombrePort = 24;
let estActif = true;
let adresseIP = "192.168.1.254"
let debit = 1000.5; // en Mbps

console.log("Nom de l'equipement : " + nomEquipement)
console.log("Nombre de port : " + nombrePort)
let motDePasse ="La"
let longueur = motDePasse.length

console.log(longueur)  

if (longueur < 6){ 
    console.log("Securité faible, car la longueur est de : " +longueur );;
}


let vitesse = 510

if (vitesse < 10) {
    console.log("Connexion lentes ,VERIFIER LE CABLE" )
}else if (vitesse < 100) {
    console.log("Connexion correct-? Debit standart ")}

    else if (vitesse < 1000) {
    console.log("Connexion rapide ,BON Debit")
}else if (vitesse <= 1000) {
    console.log("Connexion tres rapide ,Fibre optique" )
}



