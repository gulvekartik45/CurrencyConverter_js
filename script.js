
window.onload = function() {
  var loanAmount = document.getElementById("loanAmount");
  var interestRate = document.getElementById("interestRate");
  var loanTenure = document.getElementById("loanTenure");
  var calculateBtn = document.getElementById("calculateBtn");

  var emiResult = document.getElementById("emiResult");
  var totalInterest = document.getElementById("totalInterest");
  var totalPayment = document.getElementById("totalPayment");

  function calculateEMI() {
    var principal = parseFloat(loanAmount.value);
    var rate = parseFloat(interestRate.value);
    var years = parseFloat(loanTenure.value);

    if (isNaN(principal) || isNaN(rate) || isNaN(years) || principal <= 0 || rate <= 0 || years <= 0) {
      alert(" Please enter valid numbers in all fields.");
      return;
    }

    var monthlyRate = rate / 12 / 100; 
    var months = years * 12;           

    
    var emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
              (Math.pow(1 + monthlyRate, months) - 1);

    var totalPaymentValue = emi * months;
    var totalInterestValue = totalPaymentValue - principal;

    emiResult.textContent = "Monthly EMI: ₹ " + emi.toFixed(2);
    totalInterest.textContent = "Total Interest: ₹ " + totalInterestValue.toFixed(2);
    totalPayment.textContent = "Total Payment: ₹ " + totalPaymentValue.toFixed(2);
  }

  calculateBtn.addEventListener("click", function() {
    calculateEMI();
  });
};
