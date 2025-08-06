function toggleMenu() {
      document.getElementById('menu').classList.toggle('active');
    }

let slideIndex = 0;
let slides = document.querySelectorAll(".slider img");
let dots = document.querySelectorAll(".dot");

function showSlide(index) {
  if (index >= slides.length) slideIndex = 0;
  if (index < 0) slideIndex = slides.length - 1;

  document.querySelector(".slider").style.transform = `translateX(-${slideIndex * 100}%)`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[slideIndex].classList.add("active");
}

function moveSlide(step) {
  slideIndex += step;
  showSlide(slideIndex);
}

function currentSlide(index) {
  slideIndex = index;
  showSlide(slideIndex);
}

// Auto-slide
setInterval(() => {
  moveSlide(1);
}, 5000); // every 5 seconds

// Initialize
showSlide(slideIndex);
let testimonialIndex = 0;

function rotateTestimonials() {
  const slider = document.getElementById("testimonialSlider");
  const cards = slider.querySelectorAll(".testimonial-card");

  testimonialIndex++;
  if (testimonialIndex >= cards.length) {
    testimonialIndex = 0;
  }

  const offset = -testimonialIndex * 100;
  slider.style.transform = `translateX(${offset}%)`;
}

setInterval(rotateTestimonials, 5000); // Change every 5 seconds

  function calculateEMI() {
    const principal = parseFloat(document.getElementById("loanAmount").value);
    const months = parseInt(document.getElementById("months").value);
    const annualRate = parseFloat(document.getElementById("interestRate").value);

    const monthlyRate = annualRate / 12 / 100;

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
                (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    document.getElementById("monthlyEmi").innerText = emi.toFixed(2);
    document.getElementById("totalInterest").innerText = totalInterest.toFixed(2);
    document.getElementById("totalPayment").innerText = totalPayment.toFixed(2);
    document.getElementById("emiResult").style.display = "block";
  }

function calculateGST() {
    const amount = parseFloat(document.getElementById("amount").value);
    const rate = parseFloat(document.getElementById("gstRate").value);
    const type = document.getElementById("gstType").value;

    const gstAmount = (amount * rate) / 100;
    const total = amount + gstAmount;

    document.getElementById("gstAmount").textContent = gstAmount.toFixed(2);
    document.getElementById("totalAmount").textContent = total.toFixed(2);

    if (type === "intra") {
      const half = gstAmount / 2;
      document.getElementById("typeResult").textContent = "Intra-State (CGST + SGST)";
      document.getElementById("cgstRow").style.display = "block";
      document.getElementById("sgstRow").style.display = "block";
      document.getElementById("igstRow").style.display = "none";
      document.getElementById("cgstAmount").textContent = half.toFixed(2);
      document.getElementById("sgstAmount").textContent = half.toFixed(2);
    } else {
      document.getElementById("typeResult").textContent = "Inter-State (IGST)";
      document.getElementById("cgstRow").style.display = "none";
      document.getElementById("sgstRow").style.display = "none";
      document.getElementById("igstRow").style.display = "block";
      document.getElementById("igstAmount").textContent = gstAmount.toFixed(2);
    }

    document.getElementById("result").style.display = "block";
  }
  function setDefaultRate() {
    const section = document.getElementById("tdsSection").value;
    const rateInput = document.getElementById("tdsRate");

    switch (section) {
      case "194C":
        rateInput.value = 1;
        break;
      case "194J":
        rateInput.value = 10;
        break;
      case "194H":
        rateInput.value = 5;
        break;
      default:
        rateInput.value = "";
    }
  }

  function calculateTDS() {
    const amount = parseFloat(document.getElementById("paymentAmount").value);
    const rate = parseFloat(document.getElementById("tdsRate").value);

    if (!amount || !rate) {
      alert("Please enter valid values for amount and rate.");
      return;
    }

    const tds = (amount * rate) / 100;
    const net = amount - tds;

    document.getElementById("tdsAmount").textContent = tds.toFixed(2);
    document.getElementById("netPayable").textContent = net.toFixed(2);
    document.getElementById("result").style.display = "block";
  }
  function calculateRERAFee() {
    const completionDate = new Date(document.getElementById("completionDate").value);
    const registrationDate = new Date(document.getElementById("registrationDate").value);
    const projectCost = parseFloat(document.getElementById("projectCost").value);
    const penaltyRate = parseFloat(document.getElementById("penaltyRate").value) || 2;

    const resultDiv = document.getElementById("result");
    const errorDiv = document.getElementById("error");

    // Reset
    resultDiv.style.display = "none";
    errorDiv.textContent = "";

    if (!completionDate || !registrationDate || !projectCost || isNaN(projectCost)) {
      errorDiv.textContent = "Please enter all required fields correctly.";
      return;
    }

    if (registrationDate <= completionDate) {
      errorDiv.textContent = "Registration must be after project completion to apply late fee.";
      return;
    }

    // Calculate months difference
    const monthsDelayed = (registrationDate.getFullYear() - completionDate.getFullYear()) * 12 +
                          (registrationDate.getMonth() - completionDate.getMonth());

    const monthlyPenalty = (projectCost * penaltyRate) / 100;
    const totalPenalty = monthlyPenalty * monthsDelayed;

    resultDiv.innerHTML = `
      <strong>Delay Duration:</strong> ${monthsDelayed} month(s)<br>
      <strong>Monthly Penalty:</strong> ₹${monthlyPenalty.toFixed(2)}<br>
      <strong>Total Late Fee:</strong> ₹${totalPenalty.toFixed(2)}
    `;
    resultDiv.style.display = "block";
  }
  const loanTenureSlider = document.getElementById("loanTenure");
  const yearsDisplay = document.getElementById("yearsDisplay");

  loanTenureSlider.addEventListener("input", () => {
    yearsDisplay.textContent = loanTenureSlider.value;
  });

  function calculateHomeLoan() {
    const principal = parseFloat(document.getElementById("loanAmount").value);
    const annualRate = parseFloat(document.getElementById("interestRate").value);
    const years = parseInt(loanTenureSlider.value);

    if (!principal || !annualRate || !years) {
      alert("Please enter all values correctly.");
      return;
    }

    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    document.getElementById("emiOutput").textContent = emi.toFixed(2);
    document.getElementById("interestOutput").textContent = totalInterest.toFixed(2);
    document.getElementById("totalOutput").textContent = totalPayment.toFixed(2);
    document.getElementById("resultSection").style.display = "block";
  }
  const loanTenure = document.getElementById("loanTenure");
  const monthsDisplay = document.getElementById("monthsDisplay");

  loanTenure.addEventListener("input", () => {
    monthsDisplay.textContent = loanTenure.value;
  });

  function calculateEMI() {
    const principal = parseFloat(document.getElementById("loanAmount").value);
    const months = parseInt(loanTenure.value);
    const annualRate = parseFloat(document.getElementById("interestRate").value);

    if (!principal || !annualRate || !months) {
      alert("Please enter valid inputs.");
      return;
    }

    const monthlyRate = annualRate / 12 / 100;
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    document.getElementById("emiOutput").textContent = emi.toFixed(2);
    document.getElementById("interestOutput").textContent = totalInterest.toFixed(2);
    document.getElementById("totalOutput").textContent = totalPayment.toFixed(2);
    document.getElementById("resultSection").style.display = "block";
  }