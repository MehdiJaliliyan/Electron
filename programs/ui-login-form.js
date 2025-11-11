const loginUsername = document.querySelector("#username");
const loginPassword = document.querySelector("#password");

const labelUsername = document.querySelector(".label-user");
const labelPassword = document.querySelector(".label-pass");

loginUsername.onkeyup = () => {
  if (loginUsername.value === "") {
    labelUsername.classList.remove("not-empty");
  } else {
    labelUsername.classList.add("not-empty");
  }
};

loginPassword.onkeyup = () => {
  if (loginPassword.value === "") {
    labelPassword.classList.remove("not-empty");
  } else {
    labelPassword.classList.add("not-empty");
  }
};
