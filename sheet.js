function calculate() {
    let sub1 = Number(document.getElementById('sub1').value);
    let sub2 = Number(document.getElementById('sub2').value);
    let sub3 = Number(document.getElementById('sub3').value);
    let sub4 = Number(document.getElementById('sub4').value);
    let sub5 = Number(document.getElementById('sub5').value);

    if (sub1 > 100 || sub2 > 100 || sub3 > 100 || sub4 > 100 || sub5 > 100 || sub1 < 0 || sub2 < 0 || sub3 < 0 || sub4 < 0 || sub5 < 0) {
        alert("Marks should be between 0 and 100 only");
        return;
    }
    
    let total = sub1 + sub2 + sub3 + sub4 + sub5;
    let percentage = (total / 500) * 100;
    let grade = "";
    
    if (percentage >= 80) {
        grade = "A+";
    } else if (percentage >= 70) {
        grade = "A";
    } else if (percentage >= 60) {
        grade = "B";
    } else if (percentage >= 50) {
        grade = "C";
    } else {
        grade = "Fail";
    }
    
    document.getElementById('totalMarks').innerHTML = total;
    document.getElementById('percentage').innerHTML = percentage.toFixed(2);
    document.getElementById('grade').innerHTML = grade;
}