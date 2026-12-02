//Uppgift 2
console.log("Information about my animal");
{
  let name = "Maja";
  const age = 8;
  var type = "dog";

  console.log(name);
  console.log(age);
  console.log(type);
}
console.log(type);
//console.log(name);
//console.log(age);

/* Reflektion uppgift 2: 
var har function scope, det innebär att variabeln är åtkomlig inom hela funktionen, alltså
att den ej är begränsad till ett enskilt block. const och let har block-scope
och det innebär att de endast är åtkomliga inom blocket där de deklareras.

const kan inte bli tilldelad ett nytt värde vilket let och var kan. var kan deklareras
flera gånger inom samma scope vilket let och const inte kan.

Hoisting är en skillnad i exekveringen. Det betyder att JavaScript tar hand om
deklarationerna innan koden körs. const och let kan inte användas innan
deklarationsraden körts vilket är en period som kallas The Dead Zone. Men var kan 
användas före sin deklarationsrad och tilldelas värdet undefined

I min kod fungerar name och age endast inne i blocket eftersom de har block-scope.
Type fungerar även utanför blocket eftersom var har function scope.*/

//Uppgift 3 och 4
const add = (num1, num2) => {
  console.log(num1 == 0);
  console.log(num2 === "0");
  console.log(num2 === 0);
  console.log(num1 == NaN);

  console.log(num1 ? "truthy" : "falsy");
  if (
    !(num1 === null || num1 === undefined) &&
    !(num2 === null || num2 === undefined) &&
    typeof num1 === "number" &&
    typeof num2 === "number" &&
    !Number.isNaN(num1) &&
    !Number.isNaN(num2)
  ) {
    return num1 + num2;
  }
};

/* Reflektion uppgift 3: 
Om jag hade skapat variabeln med nyckelordet let istället
så hade det fortfarande fungerat, men det som skiljer let från const är att let gör
det möjligt för variabeln att få ett nytt värde. Om jag hade använt en funktionsdeklaration istället
så hade det sett ut så här:

function add(num1, num2) {
  console.log(num1 == 0);
  console.log(num2 === "0");
  console.log(num2 === 0);
  console.log(num1 == NaN);

  console.log(num1 ? "truthy" : "falsy");
  if (
    !(num1 === null || num1 === undefined) &&
    !(num2 === null || num2 === undefined) &&
    typeof num1 === "number" &&
    typeof num2 === "number" &&
    !Number.isNaN(num1) &&
    !Number.isNaN(num2)
  ) {
    return num1 + num2;
  }
};

När en funktion returnerar något (return) så betyder det att den skickar tillbaka ett resultat.
 I detta fall så skickar funktionen tillbaka summan av num1 och num2. */

/* Reflektion uppgift 4:
En ternary operator är en kortare/ mer kompakt variation av en if-else-sats,
det vill säga en villkorlig operator, en if-else-sat är ett längre sätt att kolla vilkor.
Allternativ väljs med hjälp av ? och : men en ternary operator.

Skillnaden mellan att anvönda två och tre likhetstecken (== och ===) 
är att två likhetstecken gör en typkonvertering medans tre likhetestecken gör en
strikt jämförelse. 

Jag löste if-satsens villkor för att kontrollera att parameterna inte är null eller undefined
genom att använda logiska operatorer (&& och ||) för att granska flera villkor.

En kontroll som jag missaade var att kontrollera om värdena är NaN. Anledningen är
att typeof NaN faktiskt returnerar "number" i JavaScript. Det innebär att min tidigare
kontroll kunde godkänna NaN trots att det inte är ett giltigt tal att addera.
För att lösa detta har jag lagt till !Number.isNaN() för båda parametrarna.
Det kontrollerar att värdena inte är NaN.*/

//Uppgift 5
const num1 = 0;
let arg1;
let sum = false;

//Test 1
console.log(add(sum, 1));
//Test 2
console.log(add("0", 3));
//Test 3
console.log(add(3, "num1"));
//Test 4
console.log(add(-5, num1));
//Test 5
console.log(add(arg1, 7));
//Test 6
console.log(add());

console.log(num1);
console.log(sum);

/* Reflektion uppgift 5:
Skillnaden mellan en parameter, en variabel och ett argument är att en parameter
är namnet på variabeln i funktionens definition. Medans en variabel är själva platsen
där värdet lagras och ett argument är de värde som skickas när funktionen anropas.

Den output som jag får allra sist (värdet i num1) är 0. Eftersom num1 är en variabel
skapad med const som fick värdet 0. Parametern (num1) som är inuti funtionen skuggar inte 
den variabeln som ligger utanför funktionen, de två är olika saker.

Det som händer när funktion anropas (test 4: (add(-5, num1)) är att parametern num1 får värdet -5
och parametern num2 får värdet 0 eftersom variabeln num1 utanför funktionen har värdet 0.
Jämförelserna blir följande:
num1 == 0, false eftersom -5 är inte 0.
num2 === "0" , false då 0 är ett tal, "0" är en text.
num2 === 0, true då 0 är 0,
num1 == NaN, false då man ej kan jämföra med NaN på ett vanligt sätt.

Med ternary operatorn så kontrolleras värdet i num1 och returnerar "truthy" för test 4.
If-satsen kontrollerar sedan att värderna inte är null eller undefined och att de är rätt typ
(number). Då villkoren uppfylls så går funktionen in i if-satsen.
det som returneras av funktionen är -5 + 0 alltså -5.

För resterande tester blir det:
Test 1: Returnerar undefined, false är inget tal.
Test 2: Returnerar undefined, "0" är inget tal det är text.
Test 3: Returnerar undefined, "num1" är inget tal det är text.
Test 5: Returnerar undefined, arg1 har inget värde och är undefined.
Test 6: Returnerar undefined, inga argument har skickats.

Den nya kontrollen påverkar inte resultatet av mina 6 ursprungliga tester eftersom
inget av dem innehåller NaN. Däremot skulle ett anrop med NaN tidigare kunna
godkännas av if-satsen och returnera NaN. Med den nya kontrollen avvisas
värdet istället och funktionen returnerar undefined.*/
