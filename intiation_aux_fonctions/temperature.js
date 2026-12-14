const temperatures = Object.freeze([-5, 12, 4, -2, 25, 18, 30, 0, -10, 15]);

function convertFahrenheit (temp){
return (temp * 9/5) +32
}

const fahrenheit = temperatures.map(convertFahrenheit);

console.log(`Temperature en Fahrenheit :  ${fahrenheit}`);

const negative = temperatures.filter(temp => temp < 0); 
console.log(`Temperature negative :  ${negative}`);

const up20 = temperatures.every(temp => temp > -20); 

console.log(`Toutes les températures sont supérieur à -20 ? :  ${up20}`);