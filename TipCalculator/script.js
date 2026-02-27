
let billInput = document.getElementById("bill");
let tipBtns = document.querySelectorAll(".tip-btn");
let customBtn = document.getElementById("custBtn");
let customTipInput = document.getElementById("customTipInput");
let tipPerPerson = document.getElementById("tipPerPerson");
let totalPerPerson = document.getElementById("totalPerPerson");
let resetBtn = document.getElementById("reset");
let errorMsg = document.getElementById("errorMsg");
let increaseBtn = document.getElementById("increase");
let decreaseBtn = document.getElementById("decrease");
let peopleCount = document.getElementById("peopleCount");

let selectedTip = 0;

console.log(increaseBtn);
console.log(decreaseBtn);
console.log(peopleCount);

//  Calculate Function
function calculateTip() {

  let bill = parseFloat(billInput.value);
  let people = parseInt(peopleCount.innerText);

  if (!bill || bill <= 0) {
    errorMsg.innerText = "Please enter a valid bill amount";
    return;
  }

  if (!people || people <= 0) {
    errorMsg.innerText = "Number of people must be at least 1";
    return;
  }

  errorMsg.innerText = "";

  let tipAmount = (bill * selectedTip) / 100;
  let totalAmount = bill + tipAmount;

  let tipEach = tipAmount / people;
  let totalEach = totalAmount / people;

  tipPerPerson.innerText = tipEach.toFixed(2);
  totalPerPerson.innerText = totalEach.toFixed(2);
}


// Increase People
increaseBtn.addEventListener("click", function() {
  let people = parseInt(peopleCount.innerText);
  people++;
  peopleCount.innerText = people;
  calculateTip();
});


//  Decrease People
decreaseBtn.addEventListener("click", function() {
  let people = parseInt(peopleCount.innerText);

  if (people > 1) {
    people--;
    peopleCount.innerText = people;
    calculateTip();
  }
});


//  Preset Tip Buttons
tipBtns.forEach(function(button) {
  button.addEventListener("click", function() {

    tipBtns.forEach(function(btn) {
      btn.classList.remove("active");
    });

    customBtn.classList.remove("active");

    this.classList.add("active");

    customTipInput.style.display = "none";
    customTipInput.value = "";

    selectedTip = parseFloat(this.dataset.tip);

    calculateTip();
  });
});


//  Custom Button Click
customBtn.addEventListener("click", function() {

  tipBtns.forEach(function(btn) {
    btn.classList.remove("active");
  });

  this.classList.add("active");

  customTipInput.style.display = "block";
  customTipInput.focus();
});


//  Custom Tip Input
customTipInput.addEventListener("input", function() {

  selectedTip = parseFloat(this.value);

  if (!selectedTip || selectedTip <= 0) return;

  calculateTip();
});


//  Bill Input Auto Update
billInput.addEventListener("input", calculateTip);


//  Reset Button
resetBtn.addEventListener("click", function() {

  billInput.value = "";
  peopleCount.innerText = 1;
  selectedTip = 0;

  tipPerPerson.innerText = "0";
  totalPerPerson.innerText = "0";
  errorMsg.innerText = "";

  tipBtns.forEach(function(btn) {
    btn.classList.remove("active");
  });

  customBtn.classList.remove("active");
  customTipInput.style.display = "none";
  customTipInput.value = "";
});


//  Auto Focus on Load
window.addEventListener("load", function() {
  billInput.focus();
});
