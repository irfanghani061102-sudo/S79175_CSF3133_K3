
/*
Error 1 (grade.html, Line 9): Missing return before checkMark().
Error 2 (grade.html, Line 17): Function name showtable() has wrong capitalization.
Error 3 (grade.html, Line 19): Wrong JavaScript filename (grades.js).
Error 4 (grade.js, Line 5): Used assignment = instead of comparison ===.
Error 5 (grade.js, Line 9): isNan should be isNaN.
Error 6 (grade.js, Line 14): Used && instead of ||.
Error 7 (grade.js, Line 28): getElementByID should be getElementById.
Error 8 (grade.js, Line 30): colour should be color.
Error 9 (grade.js, Line 38): Loop starts at 1 instead of 0.
Error 10 (grade.js, Line 42): innerHtml should be innerHTML.
*/

// Function to check student name and mark
function checkMark() {

    let name = document.forms["gradeForm"]["name"].value;
    let mark = document.forms["gradeForm"]["mark"].value;

    // Check if name is empty
    if (name.trim() === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Check if mark is empty
    if (mark.trim() === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Check if mark is a valid number
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    mark = parseInt(mark);

    // Check if mark is between 0 and 100
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    let grade;

    if (mark >= 80) {
        grade = "A";
    } else if (mark >= 65) {
        grade = "B";
    } else if (mark >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }

    // Display student result
    document.getElementById("result").innerHTML =
        name + " got grade " + grade;

    // Change result colour according to grade
    if (grade === "A" || grade === "B") {
        document.getElementById("result").style.color = "green";
    } else if (grade === "C") {
        document.getElementById("result").style.color = "orange";
    } else {
        document.getElementById("result").style.color = "red";
    }

    // Display date and time
    document.getElementById("dateTime").innerHTML =
        "Checked on: " + Date();

    return false;
}


// Function to display the grade table
function showTable() {

    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table>";
    tableHTML += "<tr><th>Grade</th><th>Mark range</th></tr>";

    // Loop through all grades
    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] +
            "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";

    // Display grade table
    document.getElementById("tableContainer").innerHTML = tableHTML;
}


// Function to generate a random mark
function randomMark() {

    // Generate random whole number from 0 to 100
    let random = Math.floor(Math.random() * 101);

    // Put random mark into mark input
    document.getElementById("mark").value = random;
}
