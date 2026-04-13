console.log("Script started");

function processForm(event) {
    console.log("click");
    event.preventDefault(); //prevent page from reloading

    let fNameInput = document.getElementById("firstname");
    console.log(fNameInput.value);

    let lNameInput = document.getElementById("lastname");
    console.log(lNameInput.value);

     let emailInput = document.getElementById("email");
    console.log(emailInput.value);

    let dateInput = document.getElementById("birthdate");
    console.log(dateInput.value);


}