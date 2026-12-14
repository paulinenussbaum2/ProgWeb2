// exercie 1 
function nombreMax(a, b, c) {
    return Math.max(a, b, c);
}

console.log(nombreMax(5,10,22));

function getMax(a, b, c,){
    if (a > b && a > c ) return a;
    if ( b > c && b > a ) return b; 
    return c;
}
const max = getMax(1,5,2);

console.log(max);

// exercie 2
function getRandomInt(min, max){
   return (Math.random() + min) * (max -min);
}

for (let i=0; i<10; i++){
    console.log(getRandomInt(1,6));
}

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

for (let i = 0; i < 10; i++) {
  console.log(getRandomInt(1, 6));
}

// exercie 3
function compareA(a,b){
    if (a== b){
        return true;

    }
return false; }

function compareB(a,b){
    if (a=== b){
        return true;

    }
return false; }

console.log(compareA(4, '4'));

console.log(compareB(8, '8'));

// exercice 4 
function numberPair(n){
    for(let i=0; i<=n; i++){
        if (i%2===0){
            console.log(i)
        }
    }
}

function numberPairandSeven(n){
         for(let i=0; i<=n; i++){
        if (i%2===0 && i%7===0){
console.log(i);
        }
    }}

function numberPairandThree(n){
         for(let i=0; i<=n; i++){
        if ((i%2===0 && i%3==0) || i % 7 === 0 ){
console.log(i);
        }
    }}

    function numberPairandThreeSeven(n){
         for(let i=0; i<=n; i++){
        if (i%2===0 && i%3===0 && i % 7 !==0 ) {
console.log(i);
        }
    }}

    // tout en une seule fonctions 
function afficherNombres(n) {
  console.log(`--- 1. Pairs entre 0 et ${n} ---`);
  for (let i = 0; i <= n; i++) {
    if (i % 2 === 0) {
      console.log(i);
    }
  }

  console.log(`--- 2. Pairs et multiples de 7 entre 0 et ${n} ---`);
  for (let i = 0; i <= n; i++) {
    if (i % 2 === 0 && i % 7 === 0) {
      console.log(i);
    }
  }

  console.log(`--- 3. (Pairs et multiples de 3) ou multiples de 7 entre 0 et ${n} ---`);
  for (let i = 0; i <= n; i++) {
    if ((i % 2 === 0 && i % 3 === 0) || i % 7 === 0) {
      console.log(i);
    }
  }

  console.log(`--- 4. Pairs et multiples de 3, non multiples de 7 entre 0 et ${n} ---`);
  for (let i = 0; i <= n; i++) {
    if (i % 2 === 0 && i % 3 === 0 && i % 7 !== 0) {
      console.log(i);
    }
  }
}

// Appel de la fonction :
afficherNombres(30);


// exercice 5 
function compterPiles(n) {
  let nbPiles = 0;

  for (let i = 0; i < n; i++) {
    
    if (Math.random() < 0.5) {
      nbPiles++;
    }
  }

  return nbPiles;
}

// Exemple : simuler 100 lancers
const lancers = 100;
const resultat = compterPiles(lancers);
console.log('nombre de lancers : ' + lancers + " nombre de piles : " + resultat);

function comptePileandFace(n) {
  let nbPile = 0;
  let nbFaces = 0;

  for (let i = 0; i < n; i++) {
    if (Math.random() < 0.5) {
      nbPile++;
    } else {
      nbFaces++;
    }
  }

  return {
    piles: nbPile,
    faces: nbFaces
  };
}
 const result = comptePileandFace(lancers);

 console.log("Piles : " + result.piles + " Faces : " + result.faces);

 // ex5 code du prof 

 function rollNTimes (min, max, times) {
  // TODO manage input error 
  const rolls = [];
  for (let i = 0; i<times; i++){
    rolls.push(getRandomInt(min, max)); 
  }
  return rolls ; 
 }

 function count(n, values) {
  let count = 0; 
  for (const v of values) {
    if (v === n) count++;
  }
  return count; 
 }

 const TAIL = 0;
 const FACE = 1; 
 const rolls = rollNTimes(TAIL, FACE, 10);
 const nbtails = count(TAIL, rolls);
 console.log("rolls: " + rolls);

 // exercice 6
 function nombrePremier (n) {
  if (n<= 1) return false;
  if (n<= 3) return true;

  if (n % 2 == 0 || n % 3 == 0) return false;

 const limite = Math.floor(Math.sqrt(n));
 let i = 5;

 while (i<= limite) {
  if ( n % i === 0 || n % (i+2) === 0) {
    return false;
  }
  i+=6;
 }
 return true;

 }

 console.log(nombrePremier(0));
 console.log(nombrePremier(1));
 console.log(nombrePremier(2));
 console.log(nombrePremier(3));
 console.log(nombrePremier(4));
console.log(nombrePremier(9));
 console.log(nombrePremier(11));
 console.log(nombrePremier(26));
 console.log(nombrePremier(87178291197));
 console.log(nombrePremier(87178291199));

 // exercice 6 v2

 function isPrime(n) {
  if (n<2){
    return false 
  }
for (let divider = 2; divider <= (Math.sqrt(n)); divider++) {
  if (n % divider === 0){
    return false
  }
}
return true 

 }



 // exercice 7

 function cl (...datas){
  for (let data of datas){
console.log(data);
  }
 }
cl(1, 2, "a", [3.1, 4, 159]);

// exercice 8 

function numberDouble (n) {
  return n+n;
}

function numberSquare (n){
  return n * n; 
}

console.log(numberDouble(2));
console.log(numberSquare(4));

function transform (n, f) {
return f(n);

}
console.log(transform(5, numberDouble));

// exercice 9 

function repeatTransform (n, f, nr) {
  let result = n; 
for ( let i = 0 ; i < nr; i++){
 result = f(result); 
}
return result
}
console.log("Exercice 9");
console.log( repeatTransform(2, numberDouble, 3)); 
console.log( repeatTransform(2, numberSquare, 2));

// exercice 10 

function createGreeting(g) {
  return function (name) {
    return `${g} ${name} !`;
  }
}

const sayHello = createGreeting('Hello');
const sayWelcome = createGreeting('Welcome');

console.log(sayHello('Ada')); 
console.log(sayWelcome('Linus'));