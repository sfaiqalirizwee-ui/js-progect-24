

var userInput = +prompt("Enter User Input");
if (isNaN(userInput) || userInput == "") {
  alert("Enter Correct Data ");
} else {
  document.writeln(`<table class="table table-dark">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Student Roll</th>
      <th scope="col">Std name</th>
      <th scope="col">age</th>
    </tr>
  </thead>
  <tbody></tbody>`);
  for (var i = 0; i < userInput; i++) {
    StudentData(i+1);
  }

  document.writeln(`  </tbody>
</table>`);
}

function StudentData(indexNo) {
  var stdName = prompt("Enter Stduent Name ");
  var stdRollNo = +prompt("Enter Stduent roll no ");
  var stdAge = +prompt("Enter Stduent age ");

  document.writeln(
    ` 
    <tr>
      <th scope="row">${indexNo}</th>
      <td>${stdRollNo}</td>
      <td>${stdName}</td>
      <td>${stdAge}</td>
    </tr>
    `
  );
  //   document.writeln("Stduent data is :" + stdName);
}
