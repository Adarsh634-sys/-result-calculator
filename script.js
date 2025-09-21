function calculateResult() {
    // Get student details
    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    
    // Get marks and convert to numbers
    const math = parseInt(document.getElementById("math").value) || 0;
    const science = parseInt(document.getElementById("science").value) || 0;
    const english = parseInt(document.getElementById("english").value) || 0;

    // Validate inputs
    if (name === "" || roll === "") {
        alert("Please enter student name and roll number.");
        return;
    }
    if (math < 0 || math > 100 || science < 0 || science > 100 || english < 0 || english > 100) {
        alert("Marks must be between 0 and 100.");
        return;
    }

    // Calculate total and percentage
    const total = math + science + english;
    const percentage = (total / 300) * 100;

    // Determine grade
    let grade = "";
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 75) grade = "A";
    else if (percentage >= 60) grade = "B";
    else if (percentage >= 45) grade = "C";
    else grade = "Fail";

    // Display result
    document.getElementById("output").innerHTML = `
        <h3>Result of ${name} (Roll No: ${roll})</h3>
        <p><b>Total Marks:</b> ${total}/300</p>
        <p><b>Percentage:</b> ${percentage.toFixed(2)}%</p>
        <p><b>Grade:</b> ${grade}</p>
    `;
}
