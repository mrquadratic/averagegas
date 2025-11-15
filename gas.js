// Jake Zamarripa 11/14/25

let entryCount = 0;
let total = 0;
let weeklyGas = 0;

let username = prompt("Enter your name:");
weeklyGas = parseFloat(prompt("Enter your first week's gas total. Enter -1 when you are done."));

function calcGasAvg() {
  let averageGas = 0;

  while (weeklyGas !== -1) {
    total += weeklyGas;
    entryCount++;
    weeklyGas = parseFloat(prompt("Enter your next week's gas total. Enter -1 when you are done."));
  }

  if (entryCount > 0) {
    averageGas = total / entryCount;
  } else {
    averageGas = 0;
  }

  return averageGas;
}

let gas = calcGasAvg();

confirm(username + "'s average weekly gas bill is $" + gas.toFixed(2));

if (entryCount === 0) {
  confirm("No gas totals were entered.");
} else if (entryCount === 1) {
  confirm("You entered 1 gas total.");
} else {
  confirm(`You entered ${entryCount} gas totals.`);
}