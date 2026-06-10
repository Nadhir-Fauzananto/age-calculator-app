const calculateButton = document.getElementById('calculate-btn');
const birthDayInput = document.getElementById('day-birth');
const birthMonthInput = document.getElementById('month-birth');
const birthYearInput = document.getElementById('year-birth');
const dayErrorMessage = document.querySelector('.day-error-message');
const monthErrorMessage = document.querySelector('.month-error-message');
const yearErrorMessage = document.querySelector('.year-error-message');
const yearsOutput = document.querySelector('.years');
const monthsOutput = document.querySelector('.months');
const daysOutput = document.querySelector('.days');
const inputLabels = document.querySelectorAll('.input-label');
birthYearInput.max = new Date().getFullYear();

function clearErrors() {
    [birthDayInput, birthMonthInput, birthYearInput].forEach(input => input.classList.remove('error'));
    [dayErrorMessage, monthErrorMessage, yearErrorMessage].forEach(message => message.textContent = '');
    birthDayInput.setAttribute('aria-invalid', 'false')
    birthMonthInput.setAttribute('aria-invalid', 'false')
    birthYearInput.setAttribute('aria-invalid', 'false')
    inputLabels.forEach(label => label.classList.remove('error-message'));
}

function calculateAge(event) {
    event.preventDefault();
    clearErrors();

    const today = new Date();
    if (birthDayInput.value === "" || birthMonthInput.value === "" || birthYearInput.value === "") {
        dayErrorMessage.textContent = birthDayInput.value === "" ? "This field is required" : "";
        monthErrorMessage.textContent = birthMonthInput.value === "" ? "This field is required" : "";
        yearErrorMessage.textContent = birthYearInput.value === "" ? "This field is required" : "";
        if (birthDayInput.value === "") {
            birthDayInput.classList.add('error');
            birthDayInput.setAttribute('aria-invalid', 'true');
        }
        if (birthMonthInput.value === "") {
            birthMonthInput.classList.add('error');
            birthMonthInput.setAttribute('aria-invalid', 'true');
        }
        if (birthYearInput.value === "") {
            birthYearInput.classList.add('error');
            birthYearInput.setAttribute('aria-invalid', 'true');
        }
        inputLabels.forEach(label => label.classList.add('error-message'));
        return;
    }

    const birthday = new Date(birthYearInput.value, birthMonthInput.value - 1, birthDayInput.value);
    
    // Javascript will automatically adjust the date if the date is invalid, e.g. inputted 31 April 
    // would become 1 May in the created birthday Date object.
    // Check if the inputted birthMonthInput and birthDayInput are the same as the ones in the created 
    // birthday Date object after the inputs are converted. If not then the date is invalid.
    // This way will also account for leap year.
    const isInvalidDate = 
        birthday.getDate() !== Number(birthDayInput.value) || 
        birthday.getMonth() !== Number(birthMonthInput.value) - 1;

    if (isInvalidDate) {
        dayErrorMessage.textContent = "Must be a valid date";
        monthErrorMessage.textContent = "Must be a valid month";
        yearErrorMessage.textContent = "Must be a valid year";
        birthDayInput.classList.add('error');
        birthDayInput.setAttribute('aria-invalid', 'true');
        birthMonthInput.classList.add('error');
        birthMonthInput.setAttribute('aria-invalid', 'true');
        birthYearInput.classList.add('error');
        birthYearInput.setAttribute('aria-invalid', 'true');
        inputLabels.forEach(label => label.classList.add('error-message'));
        return;
    }
    if (Number(birthYearInput.value) < 1900) {
        yearErrorMessage.textContent = "Must be greater than 1900";
        birthYearInput.classList.add('error');
        birthYearInput.setAttribute('aria-invalid', 'true');
        inputLabels.forEach(label => label.classList.add('error-message'));
        return;
    }
    if (birthday > today) {
        yearErrorMessage.textContent = "Must be in the past";
        birthYearInput.classList.add('error');
        birthYearInput.setAttribute('aria-invalid', 'true');
        inputLabels.forEach(label => label.classList.add('error-message'));
        return;
    } 

    let ageYears = today.getFullYear() - birthday.getFullYear();
    let ageMonths = today.getMonth() - birthday.getMonth();
    let ageDays = today.getDate() - birthday.getDate();

    if (ageDays < 0) {
        ageMonths--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0)
        ageDays += prevMonth.getDate();
    }

    if (ageMonths < 0) {
        ageYears--;
        ageMonths += 12;
    }

    yearsOutput.textContent = ageYears;
    monthsOutput.textContent = ageMonths;
    daysOutput.textContent = ageDays;
}

calculateButton.addEventListener('click', calculateAge);