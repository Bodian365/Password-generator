const upperCaseLetters = [...Array(26)].map((val, i) =>
  String.fromCharCode(i + 65)
);

const lowerCaseLetters = upperCaseLetters.map((letter) => letter.toLowerCase());

const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

const symbols = [
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "=",
  "(",
  ")",
  "[",
  "]",
  "{",
  "}",
  "/",
  "?",
  "|",
];

const arrOfSymbols = [upperCaseLetters, lowerCaseLetters, numbers, symbols];

const passwordArea = document.querySelector(".password-area");

const range = document.querySelector(".range");
const lengthNumEl = document.querySelector(".length-num");

const includeUpperCase = document.querySelector(".include_uppercase");
const includeLowerCase = document.querySelector(".include_lowercase");
const includeNumbers = document.querySelector(".include_numbers");
const includeSymbols = document.querySelector(".include_symbols");
const btn = document.querySelector(".btn-form");
const btnCopy = document.querySelector(".copy-btn");

const messageWindow = document.querySelector(".show-message");

function showMessage(message) {
  messageWindow.textContent = message;
  messageWindow.classList.add("show");

  setTimeout(() => {
    messageWindow.classList.remove("show");
  }, 2000);
}

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min) + min);
}

let lengthNum = 16;
range.addEventListener("input", () => {
  lengthNum = lengthNumEl.textContent = range.value;
});

btnCopy.addEventListener("click", (e) => {
  e.preventDefault();
  passwordArea.select();
  passwordArea.setSelectionRange(0, 99999);

  navigator.clipboard
    .writeText(passwordArea.value)
    .then(() => {
      showMessage("Password was coppied");
    })
    .catch((err) => {
      showMessage(`Something went wrong! ${err}`);
    });
});

btn.addEventListener("click", function (e) {
  e.preventDefault();
  const setOfSymb = new Set();
  if (
    !includeUpperCase.checked &&
    !includeLowerCase.checked &&
    !includeNumbers.checked &&
    !includeSymbols.checked
  ) {
    showMessage("Choose at least one setting");
    return;
  }

  if (includeUpperCase.checked) setOfSymb.add(upperCaseLetters);
  if (includeLowerCase.checked) setOfSymb.add(lowerCaseLetters);
  if (includeNumbers.checked) setOfSymb.add(numbers);
  if (includeSymbols.checked) setOfSymb.add(symbols);

  const includedArrays = Array.from(setOfSymb);

  const password = [];
  for (let i = 1; i <= lengthNum; i++) {
    const randomType = getRandomInt(0, includedArrays.length);
    const curArr = includedArrays[randomType];
    password.push(curArr.at(getRandomInt(0, curArr.length)));
  }
  passwordArea.value = password.join("");
  showMessage("Password was generated");
});
