let modal = document.getElementById("modal");
let close = document.getElementById("close");
let confirm = document.getElementById("confirm");
let nameInput = document.getElementById("name");
let date = document.getElementById("date");
let result = document.getElementById("result");

// Booking buttons
let buttons = document.getElementsByClassName("book");
buttons[0].onclick = function () {
  modal.classList.add("open");
};
buttons[1].onclick = function () {
  modal.classList.add("open");
};
buttons[2].onclick = function () {
  modal.classList.add("open");
};
close.onclick = function () {
  modal.classList.remove("open");
};
confirm.onclick = function () {
  if (nameInput.value !== "" && date.value !== "") {
    result.innerHTML = "Booking details entered!";
  } else {
    result.innerHTML = "Enter your name and date.";
  }
};
let family = document.getElementById("family");
let special = document.getElementById("special");
let social = document.getElementById("social");
let title = document.getElementById("eventTitle");
let text = document.getElementById("eventText");
family.onclick = function () {
  family.classList.add("active");
  special.classList.remove("active");
  social.classList.remove("active");
  title.innerHTML = "Family Gathering";
  text.innerHTML =
    "Bring everyone along for a special meal with your loved ones.";
};
special.onclick = function () {
  special.classList.add("active");
  family.classList.remove("active");
  social.classList.remove("active");
  title.innerHTML = "Special Events";
  text.innerHTML = "Celebrate your special occasion with our seasonal menu.";
};
social.onclick = function () {
  social.classList.add("active");
  family.classList.remove("active");
  special.classList.remove("active");
  title.innerHTML = "Social Events";
  text.innerHTML = "Enjoy a memorable meal with friends.";
};
