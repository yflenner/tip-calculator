document.addEventListener('DOMContentLoaded', () => {
    const billAmountInput = document.getElementById('billAmount');
    const numDinersInput = document.getElementById('numDiners');
    const tipPercentageSelect = document.getElementById('tipPercentage');
    const calculateBtn = document.getElementById('calculateBtn');
    const resultsDiv = document.getElementById('results');
    const tipAmountSpan = document.getElementById('tipAmount');
    const totalAmountSpan = document.getElementById('totalAmount');
    const perPersonSpan = document.getElementById('perPerson');

    calculateBtn.addEventListener('click', () => {
        const billAmount = parseFloat(billAmountInput.value);
        const numDiners = parseInt(numDinersInput.value);
        const tipPercentage = parseFloat(tipPercentageSelect.value);

        if (isNaN(billAmount) || billAmount <= 0) {
            alert('אנא הכנס סכום חשבון חוקי.');
            return;
        }

        if (isNaN(numDiners) || numDiners <= 0) {
            alert('אנא הכנס מספר סועדים חוקי.');
            return;
        }

        const tipAmount = billAmount * (tipPercentage / 100);
        const totalAmount = billAmount + tipAmount;
        const perPerson = totalAmount / numDiners;

        tipAmountSpan.textContent = `₪${tipAmount.toFixed(2)}`;
        totalAmountSpan.textContent = `₪${totalAmount.toFixed(2)}`;
        perPersonSpan.textContent = `₪${perPerson.toFixed(2)}`;

        resultsDiv.classList.remove('hidden');
    });
});