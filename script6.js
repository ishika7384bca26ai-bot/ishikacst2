function calculateBill() {
    let name = document.getElementById("name").value;
    let amount = Number(document.getElementById("amount").value);
    let premium = document.getElementById("premium").checked;

    let discount = 0;

    if (premium == true && amount >= 2000) {
        discount = amount * 20 / 100;
    }
    else if (amount >= 2000) {
        discount = amount * 10 / 100;
    }
    else {
        discount = 0;
    }

    let final = amount - discount;
    let status = premium ? "Premium" : "Regular";

    let billBox = document.getElementById("bill");
    billBox.style.display = "block";
    billBox.innerHTML = "Name: " + name + "<br>Amount: Rs." + amount + "<br>Member: " + status + "<br>Discount: Rs." + discount + "<br><b>Final Amount: Rs." + final + "</b>";
}