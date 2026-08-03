// const powerResult = Math.pow(2, 100);
// console.log("2^100 =", powerResult);

// const circleArea = Math.PI * Math.pow(1000, 2);
// console.log("Area of Circle (r=1000) =", circleArea);



// function random(min, max) {
//     const intMin = min;
//     const intMax = max;

//     const range = (intMax - intMin) + 1;
//     const randomInt = Math.floor(Math.random() * range) + intMin;
//     return randomInt / multiplier;
// }

// console.log("Random :", random(-1, 2));

// function RandomNumMath() {
//     return (Math.random() * 3) - 1;
// }
// console.log(RandomNumMath());

function findHighValue() {
    let attempts = 0;
    let result = 0;

    while (result !== -1) {
        result = random(-1, 2, 1);
        attempts++;
    }

    console.log(`Found : ${result}`);
    console.log(`Random count: ${attempts} time`);
}

findHighValue();