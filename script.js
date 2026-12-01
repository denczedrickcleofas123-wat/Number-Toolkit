document.getElementById("num")
.addEventListener("input", function() {

    let number = document.getElementById("num").value;

    document.getElementById("type").innerHTML =
    "You typed: " + number;
});

function checkNumber() {

let oddEven = [
    {
        odd:" is odd",
        even:" is even"
    }
];

let num = Number (document.getElementById("num").value);

if ( num % 2 === 0) {
document.getElementById("Result").innerHTML =
num + oddEven[0].even;
}
else {
document.getElementById("Result").innerHTML =
num + oddEven[0].odd;
}

let total = 0;
for (let count = 1; count<=num; count++) {
total = total += count;
}

document.getElementById("sum").innerHTML =
"Sum from 1 to " + num + " = " + total;

let output = "";

for (let count = 1; count<= 10; count++) {
    output += num + " x " + count + " = " + (num * count) + "<br>";

}

document.getElementById("table").innerHTML = 
output;


};


function clearAll() {
    document.getElementById("num").value = "";
     document.getElementById("type").innerHTML =
    "You typed";
     document.getElementById("Result").innerHTML = "";
     document.getElementById("sum").innerHTML = "";
     document.getElementById("table").innerHTML = "";
     
}
