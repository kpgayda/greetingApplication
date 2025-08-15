//Selection of HTML elements

const formButton = document.querySelector(".form_button");
const exitButton = document.querySelector(".exit_button");
const submitButton = document.querySelector(".submit_button");
const form = document.querySelector(".form");
const confirmation = document.querySelector(".confirmation");
const firstName = document.querySelector("#first_name");
const lastName = document.querySelector("#last_name");

//Browser event that makes the form visible when the form button is clicked
formButton.addEventListener("click", function () {
  form.classList.add("form_visible"); //Manipulating CSS Classes Method
});
//Browser event that closes the from when the exit button is clicked
exitButton.addEventListener("click", function () {
  form.classList.remove("form_visible"); //Manipulating CSS Classes Method
});
//Browser event that submits the form and creates a greeting message when the submit button is clicked
form.addEventListener("submit", function (evt) {
  evt.preventDefault();
  confirmation.classList.add("confirmation_visible");
  form.classList.remove("form_visible");
  const formInputValues = {
    f_Name: firstName.value,
    l_Name: lastName.value,
  };
  confirmation.textContent = getFormInputValues(formInputValues);
  form.reset(); //form.reset() ensures that the input for first name will be blank for the next person who wishes to use it following the previous person.
  function getFormInputValues(values) {
    return `Hello ${values.f_Name} ${values.l_Name}! It's a pleasure to make your acquaintance.`;
  }
});
