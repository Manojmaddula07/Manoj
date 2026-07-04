document.getElementById("heading1").innerHTML="DOM IS AWESOME";

let p=document.getElementById("paragraph1");
p.innerHTML="DOM IS EASY TO LEARN"

function addRow(){
    let table=document.getElementById("table1");

    let newRow=table.insertRow();

    let cell1=newRow.insertCell(0);
    let cell2=newRow.insertCell(1);
    let cell3=newRow.insertCell(2);

    cell1.innerHTML="4";
    cell2.innerHTML="raj";
    cell3.innerHTML="A";
}
addRow();
console.log(document)


let arr= [12,13,14,15,34,23,45,67,43,];
console.log(arr.length);
