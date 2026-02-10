const results = document.getElementById("results");
const empty = document.getElementById("empty");

function ClearAllFields() {
  results.style.display = "none";
  empty.style.display = "block";

  document.getElementById("amount").value = "";
  document.getElementById("years").value = "";
  document.getElementById("rate").value = "";

  document
    .querySelectorAll('input[name="type"]')
    .forEach((radio) => (radio.checked = false));

  clearErrors();
}

function CalculateMortage() {
  const radioselect = document.querySelector("input[name='type']:checked");
  const amt = document.getElementById("amount").value;
  const years = document.getElementById("years").value;
  const rate = document.getElementById("rate").value;

  clearErrors();
  let hasError = false;

  if (amt === "") {
    document.getElementById("Amterror").textContent = "Amount is required";
    hasError = true;
  }

  if (years === "") {
    document.getElementById("Yrerror").textContent = "Years is required";
    hasError = true;
  }

  if (rate === "") {
    document.getElementById("rateError").textContent = "Rate is required";
    hasError = true;
  }

  if (!radioselect) {
    document.getElementById("typeError").textContent =
      "Please select a payment type";
    hasError = true;
  }

  if (hasError) return;
  hasError = false;
  clearErrors();

  yearsNum = Number(years);
  amtNum = Number(years);
  rateNum = Number(rate);

  if (radioselect.value === "repayment") {
    monthlypayment = yearsNum * 12 * rateNum;
    totalpayment = (monthlypayment * amtNum) / 100;
    document.getElementById("monthText").textContent =
      "Your Monthly Repayment ";
  } else {
    monthlypayment = (yearsNum * rateNum * amtNum) / 1200;
    totalpayment = monthlypayment * yearsNum;
    document.getElementById("monthText").textContent = "Your Monthly Interest ";
  }

  document.getElementById("monthly").textContent =
    "£" + monthlypayment.toFixed(2);

  document.getElementById("total").textContent = "£" + totalpayment.toFixed(2);

  results.style.display = "block";
  empty.style.display = "none";
  targetErr.innerHTML += "";
}

function clearErrors() {
  document.getElementById("Amterror").textContent = "";
  document.getElementById("Yrerror").textContent = "";
  document.getElementById("rateError").textContent = "";
  document.getElementById("typeError").textContent = "";
}
