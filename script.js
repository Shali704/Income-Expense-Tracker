
let transactions = [];

let form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("description").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;

    let transaction = {
        name: name,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    displayData();

    form.reset();

});

function displayData() {

    let list = document.getElementById("list");

    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(function(t, index) {

        let li = document.createElement("li");

        li.innerHTML = t.name + " - ₹" + t.amount +
        " - " + t.type +
        " <button onclick='deleteData(" + index + ")'>Delete</button>";

        list.appendChild(li);

        if (t.type == "income") {
            income = income + t.amount;
        }
        else {
            expense = expense + t.amount;
        }

    });

    document.getElementById("income").innerText = "₹" + income;

    document.getElementById("expense").innerText = "₹" + expense;

    document.getElementById("balance").innerText =
        "₹" + (income - expense);

}

function deleteData(index) {

    transactions.splice(index, 1);

    displayData();

}