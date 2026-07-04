function getGrade(marks) {
    if (marks >= 90) {
        return "A";
    } else if(marks >=75) {
        return "B";
    } else if (marks >= 50) {
        return "c";
    } else {
        return "Fail";
    }
}
let StudentMarks = 43;
let grade = getGrade(StudentMarks);
console.log("Marks: " + StudentMarks);
console.log("Grade: " + grade);
