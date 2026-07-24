{ console.log("A1");

    var x = 10;
    if(x===10){
            var y = 100;
            console.log(y);
    }
    console.log(y);
}
{ console.log("\nA2");

    var x = 10;
    if(x === 10){
            var y = 100;
            console.log(y);
    }
    console.log(y);
}
{ console.log("\nA3");

    var x = 10;
    let y= 100;
    if(x === 10){
            console.log(y);
    }
    console.log(y);
}
{ console.log("\nB1");

    let myArray = [1, 2, 3];
    myArray.forEach(element => {
        console.log(element);
    });
}
{ console.log("\nB2");

    let myArray = [1, 2, 3];
    for (const iterator of myArray) {
        console.log(iterator);
    }
}
{ console.log("\nB3");

let dog = {
    name: "Yoyo",
    color: "black",
    age: 2,
}
for (const k in dog) {
    console.log(k);
}
}
{ console.log("\nC1");

    const numberOne = [1, 2, 3];
    const numberTwo = [4, 5, numberOne];
    console.log(numberTwo);
}
{ console.log("\nC2");

    const numberOne = [1, 2, 3];
    const numberTwo = [4, 5, ...numberOne];
    console.log(numberTwo);
}


console.log("\n Q.4 funtion 1+2+3+4")