function showData() {
  let name = document.getElementById('name').value;
  let email = document.getElementById('email').value;
  let age = document.getElementById('age').value;

  document.getElementById('show').innerHTML +=
    "Name: " + name + "<br>" +
    "Email: " + email + "<br>" +
    "Age: " + age + "<br><br>";

  document.getElementById('myForm').reset();
}