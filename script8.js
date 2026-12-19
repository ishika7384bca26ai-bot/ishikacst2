
let menu = [
    { id: 1, name: "Pizza", price: 250, available: true },
    { id: 2, name: "Burger", price: 120, available: true },
    { id: 3, name: "Pasta", price: 180, available: true },
    { id: 4, name: "Biryani", price: 220, available: true },
    { id: 5, name: "Sandwich", price: 90, available: false }
];


let myNumber = 100;              
let myString = "Food Store";     
let myBoolean = true;            
let myNull = null;               
let myUndefined;                
let myObject = { name: "Ishika" }; 
let myArray = ["Pizza", "Burger"]; 


let customerName = prompt("Enter Your Name:");
let itemId = Number(prompt("Enter Item ID (1 to 5):\n1-Pizza Rs.250\n2-Burger Rs.120\n3-Pasta Rs.180\n4-Biryani Rs.220\n5-Sandwich Rs.90"));
let quantity = Number(prompt("Enter Quantity:"));


let isRegistered = confirm("Are you a Registered Member?");


let selectedItem = menu.find(function(item) {
    return item.id == itemId;
});
console.log("Selected Item:", selectedItem);


let itemNames = menu.map(function(item) {
    return item.name;
});
console.log("All Item Names:", itemNames);


let cheapItems = menu.filter(function(item) {
    return item.price < 200;
});
console.log("Items Below Rs.200:", cheapItems);


console.log("Menu List:");
menu.forEach(function(item) {
    console.log(item.name + " - Rs." + item.price);
});


let totalMenuValue = menu.reduce(function(total, item) {
    return total + item.price;
}, 0);
console.log("Total Menu Value:", totalMenuValue);


let totalAmount = selectedItem.price * quantity;
let bill = 0;
bill += totalAmount; 


let isEligible = bill >= 500;
let isMemberEligible = isRegistered && isEligible;


// Registered + 500+ = 15%, Non-Registered + 500+ = 5%, warna 0%
let discountPercent = isMemberEligible ? 15 : (isEligible ? 5 : 0);
let discount = bill * discountPercent / 100;

let finalAmount = bill - discount;


let status = isRegistered ? "Registered Member" : "Non-Registered";


alert("--- ORDER SUMMARY ---\n" +
"Customer: " + customerName + "\n" +
"Item: " + selectedItem.name + "\n" +
"Quantity: " + quantity + "\n" +
"Total Amount: Rs." + bill + "\n" +
"Membership: " + status + "\n" +
"Discount: Rs." + discount + " (" + discountPercent + "%)\n" +
"Final Payable: Rs." + finalAmount);


console.log("Discount:", discount);
console.log("Final Amount:", finalAmount);