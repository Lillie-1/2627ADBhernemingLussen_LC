// je toont hier dat je voor het grootste deel begrijpt hoe het werkt.

//oefening 1  ok
// Maak een variabele leeftijd.
// Als de leeftijd 18 of ouder is, toon je "Toegang toegestaan".
// Anders toon je "Toegang geweigerd".
console.log("--oefening 1---");

const leeftijd = 16;
if (leeftijd >= 18) {
  console.log("Toegang toegestaan");
} else {
  console.log("Toegang geweigerd");
}

//Oefening 2 ok
//Maak een variabele getal.
//  Controleer met if / else if / else of het getal positief,
// negatief of exact 0 is, en log het resultaat in de console.
console.log("--oefening 2---");

const getal = 3;

if (getal > 0) {
  console.log(`${getal} is positief`);
} else if (getal == 0) {
  console.log(`${getal} is 0`);
} else {
  console.log(`${getal} is negatief`);
}
//oefening 3 ok
//Schrijf een programma dat controleert of een opgegeven getal even of oneven is.
//(Tip: gebruik de modulo-operator %)

console.log("--oefening 3---");

if (getal % 2 === 0) {
  console.log(`${getal} is even`);
} else {
  console.log(`${getal} is oneven`);
}
//oefening 4 ok
//Een klant koopt voor een bepaald bedrag.
//  Als het bedrag hoger is dan 50 euro,
// krijgt de klant 10% korting.
//  Bereken en toon de uiteindelijke prijs die de klant moet betalen.
console.log("--oefening 4---");

let bedrag = 63;
const korting = (bedrag / 100) * 10;
if (bedrag > 50) {
  console.log(bedrag - korting);
} else {
  console.log(bedrag);
}

//oefening 5 ok
//Zet een score op 20 (score) om naar een beoordeling:
//Minder dan 10: "Onvoldoende"
//Van 10 tot en met 13: "Voldoende"
//Van 14 tot en met 17: "Onderscheiding"
//18 of meer: "Grote onderscheiding"
console.log("--oefening 5---");
let score = 19;

if (score < 10) {
  console.log("Onvoldoende");
} else if (score >= 10 && score <= 13) {
  console.log("Voldoende");
} else if (score >= 14 && score <= 17) {
  console.log("Onderscheiding");
} else {
  console.log("Grote onderscheiding");
}

//oefening 6 ok
//Gebruik een for-lus om de getallen van 1 tot en met 10 onder elkaar in de console te printen.
console.log("--oefening 6---");

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

//oefening 7 ok
// Print de getallen van 10 naar 1 in de console en eindig na de lus met de tekst "Lancering!".
console.log("--oefening 7---");

for (let i = 10; i >= 1; i--) {
  console.log(i);
}
console.log("Lancering!");

//oefening 8 ok
//Kies een getal (bijv. 7) en print de volledige tafel van vermenigvuldiging
// van 1 tot en met 10 (bijv. 1 x 7 = 7, 2 x 7 = 14, ...).
console.log("--oefening 8---");

for (let i = 1; i <= 10; i++) {
  const tafel = i * 7;
  console.log(`${i} x 7 = ${tafel}`);
}

//oefening 9 ok
//Gebruik een for-lus om alle even getallen tussen 0 en 20 (inclusief) op het scherm te tonen.
console.log("--oefening 9---");

for (let i = 0; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

//oefening 10 niet ok
//Bereken met een for-lus de som van alle getallen van 1 tot en met 50 en
// toon alleen het eindresultaat.
console.log("--oefening 10---");

for (let i = 1; i <= 50; i++) {}

//oefening 11 ok
//Je hebt spaargeld = 0 en je spaart elke week 15 euro.
// Gebruik een while-lus om te berekenen hoeveel weken het duurt
// voordat je minstens 100 euro hebt gespaard.
console.log("--oefening 11---");

let spaargeld = 0;
let week = 0;
while (spaargeld < 100) {
  spaargeld += 15;
  week++;
  console.log(`${week}: ${spaargeld}`);
}

//oefening 12 niet ok
//Start met getal = 1. Blijf dit getal verdubbelen (getal = getal * 2)
//  zolang het kleiner is dan 1000. Print elke tussenstap.
console.log("--oefening 12---");

//oefening 13 niet volledig ok
//Maak een array met pogingen:
//Gebruik een while-lus om door de pogingen te gaan totdat het juiste wachtwoord ("geheim123")
// is gevonden.
console.log("--oefening 13---");

const pogingen = ["1234", "admin", "welkom", "geheim123", "test"];
let Wachtwoorden = pogingen[0];
while (Wachtwoorden < 3) {
  Wachtwoorden++;
  console.log(Wachtwoorden);
}
console.log("juist wachtwoord");

//oefening 14 ok
//Een smartphone heeft batterij = 20 procent.
// Zolang de batterij minder dan 100% is,
// laadt hij elke minuut met 15% op
// (zorg dat hij niet boven 100% uitkomt of stop zodra hij 100% bereikt).
// Toon het percentage per minuut.
console.log("--oefening 14---");

let batterij = 20;
let minuut = 0;
while (batterij <= 100) {
  batterij += 15;
  console.log(`minuut ${minuut++} = ${batterij}%`);
}

//oefening 15 ok
//Gebruik een while-lus om alle machten van 3 te tonen die kleiner zijn dan 500
console.log("--oefening 15---");
let macht = 3;
while (macht < 500) {
  let uitkomst = macht ** 2;
  console.log(uitkomst);
}
