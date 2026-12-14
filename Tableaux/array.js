const numbers = Object.freeze([3, 14, 15, 92 ,65, 35, 89, 79, 32, 38]);


numbers.forEach(number => console.log(number));

function double(n){
   return n*2;
}
const numbersDouble = numbers.map(double); 

console.log("Tableau initial " + numbers);
console.log("Tableau doublé " + numbersDouble); 

function impair(n) {
  if ( n % 2 != 0 ) return n; 
}

const numbersImpair = numbers.filter(impair); 

console.log("Tableau nombre impair " + numbersImpair); 

console.log("Tableau sans le premier élément "  + numbers.slice(1)); 
console.log("Tableau sans le dernier élément "  + numbers.slice(0, -1)); 

function accumulator (acc, val) {
    return acc + val; 
}

const sum = numbers.reduce(accumulator,0); 
console.log("Somme du tableau "  + sum); 


const bigger = Math.max(...numbers);

console.log("Le plus grand nombre est "  + bigger);

function multiplenine (n) {
    n % 9 == 0; 
}

const multinine = numbers.some(multiplenine); 

console.log(multinine);

const allPositive = (numbers) => numbers >=0;

console.log(numbers.every(allPositive));

function pair(n) {
  if ( n % 2 == 0 ) return n; 
}

const numberspair = numbers.filter(pair); 

const resultat = [...numberspair, ...numbersImpair];

console.log(resultat);

// EXERCICE PARTIE 2

const strings = Object.freeze(["Sator", "Arepo", "Tenet", "Opera", "Rotas"]);

function wordWithR (word) {
  const lowerCase = word.toLowerCase();

  const haveR = word.includes('r');

  return haveR;
}

const motAvecR = strings.filter(wordWithR);

console.log("Mots avec un R : " + motAvecR);

const min5Letter = (word) => word.length == 5;

console.log(strings.some(min5Letter));

let a = "Lorem";

const final = [a, ...strings];

console.log(final);


let b = "Ipsum";

const result = [...strings, b];

console.log(result);

const indexMiddle = Math.floor((strings.length - 1 )/2 );

const newArray = [...strings]; 

newArray[indexMiddle] = "radar"; 

console.log(newArray);

const bigWord = strings.join("");

console.log(bigWord);

const arraysort = strings.toSorted((a,b) => a.localeCompare(b));

const firstWord = arraysort[0]; 

console.log(firstWord);

const bigWordLower = bigWord.toLocaleLowerCase();

const wordInverse = bigWordLower.split("").reverse().join("");

const isPalindrome = (bigWordLower === wordInverse);

console.log("C'est un palindrome ? " + isPalindrome); 

// EXERCICE PARTIE 3

const JACK = 11;
const QUEEN = 12;
const KING = 13;
const ACE = 14;

const RANKS = [2, 3, 4, 5, 6, 7, 8, 9, 10, JACK, QUEEN, KING, ACE];
const SUITS = ['hearts', 'spades', 'clubs', 'diamonds'];

const carte = {

    
}