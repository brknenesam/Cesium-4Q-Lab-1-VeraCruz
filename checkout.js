const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);


function processData() {

    let user = PARAMS.get("user");
    document.getElementById("greetings").innerText = `Hello, ${user}!`;

    let banana = PARAMS.get("banana");
    document.getElementById("banana").innerText = `The number of bananas is ${banana}`;

    let apple = PARAMS.get("apple");
    document.getElementById("apple").innerText = `The number of apples is ${apple}`;

    let payment = PARAMS.get("yourPayment");
    document.getElementById("yourPayment").innerText = `Your payment is ${payment}`; 

    let totalAmount = ((20) * banana) + ((15) * apple);
    if (totalAmount > payment){
        document.getElementById("result").innerText = "You don't have enough money";
    } else {
        let result = payment - totalAmount;
        document.getElementById("result").innerText = `Your change is ${result}`;
    }
    
}