const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);
const costofipads = 10;
const costofiphone = 5;

function processData() {
let username = PARAMS.get("username");
document.getElementById("greetings").innerText = `Hello! Thank you for buying in our grocery, ${username}!`;

    let amountofipads = PARAMS.get("amountofipads");
    let amountofiphones = PARAMS.get("amountofiphones");
    let payment = PARAMS.get("payment");

    document.getElementById("amountofipads").innerText = `Ipads purchased: ${amountofipads}`;
    document.getElementById("amountofiphones").innerText = `Iphones purchased: ${amountofiphones}`;

    let totalcost = (costofipads * amountofipads) + (costofiphone * amountofiphones);
    document.getElementById("totalcost").innerText = `Your total cost is ${totalcost}`;

    let result;

    if (payment < totalcost) {
        result = "Oh no! You don't have enough money!";

    } else {
        result = payment - totalcost;
    }

    document.getElementById("result").innerText = `Your change is ${result}`;
}