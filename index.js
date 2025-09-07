/*create a faulty calculator using js

this faulty calculator does following:
1. It takes two number as input from the user
2. It perform wrong operation as follows:

+ ---> -
* ---> +
- ---> /
/ ---> **

it perfom wrong operation 10% of the times

*/

const faultyCalculator = (a,b)=> {   // fixed name here
    console.log("a is " + a);
    console.log("b is " + b);

    let random = Math.random();
    let Addition = a + b;
    let Subtraction = a - b;
    let Multiplication = a * b;
    let Division = a / b;
    let Exponentiation = a ** b;

    if(random < 0.1){
        Addition = a - b;
        Subtraction = a / b;
        Multiplication = a + b;
        Division = a ** b;
    }

    console.log("Addition Result after faulty calculation: " + Addition);
    console.log("Subtraction Result after faulty calculation: " + Subtraction);
    console.log("Multiplication Result after faulty calculation: " + Multiplication);
    console.log("Division Result after faulty calculation: " + Division);
    console.log("Exponential Result after faulty calculation: " + Exponentiation);
};

for(let i = 0; i < 5; i++){
    faultyCalculator(10,5);   // better test case
}
