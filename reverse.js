function reversing() {
    const input= document.getElementById("num").value;
    const resultDiv = document.getElementById("result");
    if (input.trim() === "" || isNaN(input)) {
        resultDiv.innerText = "Please enter a valid number.";
        resultDiv.style.color = "red";
        return;
    }
    let num = parseInt(input);
    let sign = num < 0 ? -1 : 1;
    let n = Math.abs(num);
    let rev = 0;
    while (n > 0) {
        let digit = n % 10;
        rev = rev * 10 + digit;
        n = Math.floor(n / 10);
    }
    rev = rev * sign; 
    resultDiv.textContent = `GET REVERSED NUMBER: ${rev}`;
    resultDiv.style.color = "black";
}