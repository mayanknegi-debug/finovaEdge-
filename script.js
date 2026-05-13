// =========================
// FINOVAEDGE  SCRIPT
// =========================

// TOTAL VALUES
let totalIncome = 0;
let totalExpense = 0;

// STREAK
let streak = 0;

// =========================
// LOAD SAVED DATA
// =========================

window.onload = function () {

  // LOAD INCOME
  totalIncome =
    Number(localStorage.getItem("income")) || 0;

  // LOAD EXPENSE
  totalExpense =
    Number(localStorage.getItem("expense")) || 0;

  // LOAD STREAK
  streak =
    Number(localStorage.getItem("savingStreak")) || 0;

  // UPDATE UI
  let incomeElement =
    document.getElementById("totalIncome");

  let expenseElement =
    document.getElementById("totalExpense");

  let balanceElement =
    document.getElementById("balance");

  let streakElement =
    document.getElementById("streakCount");

  // INCOME UI
  if (incomeElement) {

    incomeElement.innerText =
      totalIncome;

  }

  // EXPENSE UI
  if (expenseElement) {

    expenseElement.innerText =
      totalExpense;

  }

  // BALANCE UI
  if (balanceElement) {

    balanceElement.innerText =
      totalIncome - totalExpense;

  }

  // STREAK UI
  if (streakElement) {

    streakElement.innerText =
      streak;

  }

};

// =========================
// ADD INCOME
// =========================

function addIncome() {

  let incomeInput =
    document.getElementById("incomeInput");

  let income =
    Number(incomeInput.value);

  // VALIDATION
  if (!income || income <= 0) {

    return;

  }

  // ADD INCOME
  totalIncome += income;

  // SAVE INCOME
  localStorage.setItem(
    "income",
    totalIncome
  );

  // UPDATE UI
  document.getElementById(
    "totalIncome"
  ).innerText = totalIncome;

  // UPDATE BALANCE
  updateBalance();

  // CLEAR INPUT
  incomeInput.value = "";

  // =========================
  // AUTO SAVING STREAK
  // =========================

  let currentTime =
    Date.now();

  let lastSavedTime =
    Number(
      localStorage.getItem("lastSavedTime")
    ) || 0;

  // 24 HOURS
  let oneDay =
    24 * 60 * 60 * 1000;

  // ONLY INCREASE AFTER 24H
  if (
    currentTime - lastSavedTime >= oneDay
  ) {

    streak++;

    // SAVE STREAK
    localStorage.setItem(
      "savingStreak",
      streak
    );

    // SAVE TIME
    localStorage.setItem(
      "lastSavedTime",
      currentTime
    );

    // UPDATE UI
    document.getElementById(
      "streakCount"
    ).innerText = streak;

  }

}

// =========================
// ADD EXPENSE
// =========================

function addExpense() {

  let name =
    document.getElementById(
      "expenseName"
    ).value;

  let amount =
    Number(
      document.getElementById(
        "expenseAmount"
      ).value
    );

  // VALIDATION
  if (
    name === "" ||
    !amount ||
    amount <= 0
  ) {

    return;

  }

  // ADD EXPENSE
  totalExpense += amount;

  // SAVE EXPENSE
  localStorage.setItem(
    "expense",
    totalExpense
  );

  // UPDATE UI
  document.getElementById(
    "totalExpense"
  ).innerText = totalExpense;

  // CREATE LIST ITEM
  let li =
    document.createElement("li");

  li.innerText =
    name + " - ₹" + amount;

  document.getElementById(
    "expenseList"
  ).appendChild(li);

  // UPDATE BALANCE
  updateBalance();

  // CLEAR INPUTS
  document.getElementById(
    "expenseName"
  ).value = "";

  document.getElementById(
    "expenseAmount"
  ).value = "";

}

// =========================
// UPDATE BALANCE
// =========================

function updateBalance() {

  let balance =
    totalIncome - totalExpense;

  let balanceElement =
    document.getElementById("balance");

  if (balanceElement) {

    balanceElement.innerText =
      balance;

  }

}

// =========================
// RESET STREAK
// =========================

function resetStreak() {

  streak = 0;

  localStorage.setItem(
    "savingStreak",
    streak
  );

  localStorage.removeItem(
    "lastSavedTime"
  );

  document.getElementById(
    "streakCount"
  ).innerText = streak;

}

// =========================
// NEEDS VS WANTS TOOL
// =========================

function checkNeedOrWant() {

  let item =
    document
      .getElementById("itemInput")
      .value
      .toLowerCase();

  let price =
    Number(
      document.getElementById(
        "priceInput"
      ).value
    );

  let result =
    document.getElementById("result");

  // VALIDATION
  if (
    item === "" ||
    !price
  ) {

    result.innerText =
      "Please enter item and price.";

    return;

  }

  // =========================
  // PHONE LOGIC
  // =========================

  if (
    item.includes("phone") ||
    item.includes("mobile")
  ) {

    if (price <= 15000) {

      result.innerText =
        "✅ A phone can be an important need for students for study and communication.";

    }

    else if (price <= 50000) {

      result.innerText =
        "⚠️ Consider whether a lower-cost phone can fulfill the same purpose.";

    }

    else {

      result.innerText =
        "❌ This appears to be a luxury-level purchase for most students.";

    }

  }

  // =========================
  // LAPTOP LOGIC
  // =========================

  else if (
    item.includes("laptop") ||
    item.includes("computer")
  ) {

    if (price <= 40000) {

      result.innerText =
        "✅ A laptop can be a valuable educational need for students.";

    }

    else {

      result.innerText =
        "⚠️ Consider whether premium features are necessary for your current needs.";

    }

  }

  // =========================
  // ESSENTIAL ITEMS
  // =========================

  else if (

    item.includes("book") ||
    item.includes("food") ||
    item.includes("medicine") ||
    item.includes("toothbrush") ||
    item.includes("soap") ||
    item.includes("bag") ||
    item.includes("notebook") ||
    item.includes("pen") ||
    item.includes("school")

  ) {

    if (price <= 3000) {

      result.innerText =
        "✅ This looks like an essential need.";

    }

    else {

      result.innerText =
        "⚠️ This item may be necessary, but the price seems higher than usual.";

    }

  }

  // =========================
  // WANT ITEMS
  // =========================

  else if (

    item.includes("gaming") ||
    item.includes("console") ||
    item.includes("luxury") ||
    item.includes("iphone") ||
    item.includes("headphones")

  ) {

    result.innerText =
      "⚠️ This may be more of a WANT than a NEED. Think before spending.";

  }

  // =========================
  // GENERAL LOW PRICE
  // =========================

  else if (price <= 300) {

    result.innerText =
      "🤔 This seems like a small useful purchase. Make sure it is necessary.";

  }

  // =========================
  // GENERAL MID PRICE
  // =========================

  else if (price <= 3000) {

    result.innerText =
      "⚠️ Think carefully if this purchase is truly necessary.";

  }

  // =========================
  // GENERAL HIGH PRICE
  // =========================

  else {

    result.innerText =
      "❌ This is a high-value purchase. Consider cheaper alternatives before buying.";

  }

}