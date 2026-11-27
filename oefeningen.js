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

//Een klant koopt voor een bepaald bedrag.
//  Als het bedrag hoger is dan 50 euro, 
// krijgt de klant 10% korting.
//  Bereken en toon de uiteindelijke prijs die de klant moet betalen.
console.log("--oefening 4---");

let bedrag = 23;

if (bedrag) {
    
}