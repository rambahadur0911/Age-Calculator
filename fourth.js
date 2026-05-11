let age = document.querySelector('#dob');
let ageBtn = document.querySelector('#age-btn');
let ageResult = document.querySelector('#result');

ageBtn.addEventListener('click', function() {
    let DOB = age.value;
    let birthDate = new Date(DOB);
    let birthYear = birthDate.getFullYear();
    let birthMonth = birthDate.getMonth() + 1;
    let birthDay = birthDate.getDate();
    let currentYear = new Date().getFullYear();
    let currentMonth = new Date().getMonth() + 1;
    let currentDay = new Date().getDate();
    let year = currentYear - birthYear;
    let month = currentMonth - birthMonth;
    let day = currentDay - birthDay;
    if (month < 0 || (month === 0 && day < 0)) {
        year--;
    }
    
    ageResult.textContent = `Your age is: ${year}yrs, ${month} months, ${day} days`;
   
});