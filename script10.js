
alert("Welcome to Student Academic Performance Dashboard!");
let wantToCalculate = confirm("Do you want to calculate your academic performance?");

let promptName = prompt("Enter your name:");
if (promptName) {
    document.getElementById("name").value = promptName;
}

function calculateResult() {
    let name = document.getElementById("name").value;
    let sid = document.getElementById("sid").value;
    let course = document.getElementById("course").value;
    let m1 = Number(document.getElementById("m1").value);
    let m2 = Number(document.getElementById("m2").value);
    let m3 = Number(document.getElementById("m3").value);

    let resultBox = document.getElementById("result");
    resultBox.style.display = "block";


    if (m1 < 0 || m1 > 100 || m2 < 0 || m2 > 100 || m3 < 0 || m3 > 100) {
        resultBox.innerHTML = "Error: Please enter marks between 0 and 100";
        resultBox.style.color = "red";
        return;
    }

    
    let total = m1 + m2 + m3;
    let average = total / 3;

    
    let passedAll = m1 >= 40 && m2 >= 40 && m3 >= 40;

    
    let grade = "";
    if (average >= 90) {
        grade = "A+";
    }
    else if (average >= 80) {
        grade = "A";
    }
    else if (average >= 70) {
        grade = "B";
    }
    else if (average >= 60) {
        grade = "C";
    }
    else if (average >= 40) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }

    
    let eligible = (passedAll && average >= 40) ? "Yes - Eligible for Next Semester" : "No - Not Eligible";
    let passResult = passedAll ? "Pass" : "Fail";

    
    resultBox.style.color = "black";
    resultBox.innerHTML =
        "Name: " + name + "<br>" +
        "Student ID: " + sid + "<br>" +
        "Course: " + course + "<br>" +
        "Total Marks: " + total + " / 300<br>" +
        "Average Marks: " + average.toFixed(2) + "<br>" +
        "Grade: " + grade + "<br>" +
        "Result: " + passResult + "<br>" +
        "Next Semester: " + eligible;
}