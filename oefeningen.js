//oefening 1 
// Maak een variabele leeftijd.
// Als de leeftijd 18 of ouder is, toon je "Toegang toegestaan".
// Anders toon je "Toegang geweigerd".
console.log("--oefening 1---");

const leeftijd= 16;
if(leeftijd >=18){
    console.log("Toegang toegestaan");
}else{
    console.log("Toegang geweigerd");  
}

//Oefening 2
//Maak een variabele getal.
//  Controleer met if / else if / else of het getal positief, 
// negatief of exact 0 is, en log het resultaat in de console. 
console.log("--oefening 2---");

const getal = 3;

if(getal > 0){
    console.log(`${getal} is positief`);   
} else if (getal == 0){
    console.log(`${getal} is 0`);   
} else{
    console.log(`${getal} is negatief`);    
}
//oefening 3
//Schrijf een programma dat controleert of een opgegeven getal even of oneven is.
//(Tip: gebruik de modulo-operator %)

console.log("--oefening 3---");

if (getal %2 === 0) {
    console.log(`${getal} is even`);
}else{
    console.log(`${getal} is oneven`);    
}
//oefening 4
//Een klant koopt voor een bepaald bedrag.
//  Als het bedrag hoger is dan 50 euro, 
// krijgt de klant 10% korting.
//  Bereken en toon de uiteindelijke prijs die de klant moet betalen.
console.log("--oefening 4---");

let bedrag = 63;
const korting = bedrag /100 *10
if (bedrag>50) {
    console.log(bedrag - korting);   
}else{
    console.log(bedrag);    
}

//oefening 5
//Zet een score op 20 (score) om naar een beoordeling:
//Minder dan 10: "Onvoldoende"
//Van 10 tot en met 13: "Voldoende"
//Van 14 tot en met 17: "Onderscheiding"
//18 of meer: "Grote onderscheiding"
console.log("--oefening 5---");
let score = 19;

if(score<10){
    console.log("Onvoldoende");  
} else if(score >=10 && score <=13){
    console.log("Voldoende"); 
}else if(score >=14 && score <=17){
    console.log("Onderscheiding");  
}else{
    console.log("Grote onderscheiding");
}

//oefening 6
//Gebruik een for-lus om de getallen van 1 tot en met 10 onder elkaar in de console te printen.
console.log("--oefening 6---");

for(let i=1; i<=10; i++){
    console.log(i);   
}

//oefening 7
// Print de getallen van 10 naar 1 in de console en eindig na de lus met de tekst "Lancering!".
console.log("--oefening 7---");

for (let i = 10; i >=1; i--) {
    console.log(i);
}
console.log("Lancering!");

//oefening 8
//Kies een getal (bijv. 7) en print de volledige tafel van vermenigvuldiging 
// van 1 tot en met 10 (bijv. 1 x 7 = 7, 2 x 7 = 14, ...).
console.log("--oefening 8---");

for(let i = 1; i<=10; i++){
    const tafel = i*7
    console.log(`${i} x 7 = ${tafel}`);   
}