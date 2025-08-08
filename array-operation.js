// * Object: write a function to give me the sum of all numbers in an array
// * step1: declare a function
// * step2: call check whether the function is called properly
// * step3: set a parameter(s)
// * step4: pass the parameter (s), check whether parameter is passed in a proper format
// * step5: do the function tasks (step b y step)


function sumOfNumbers(numbers) {
    let sum = 0;
    for (const number of numbers) {
        console.log(number);
        sum = sum + number;
    }
    return sum;
}
const numbs = [54, 62, 12, 6];
const sum = sumOfNumbers(numbs);
console.log('Sum of numbers is', sum);