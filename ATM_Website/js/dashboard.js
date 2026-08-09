// =========================
// ATM DATA
// =========================

let balance = Number(localStorage.getItem("balance")) || 10000;

let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];


// =========================
// ELEMENTS
// =========================

const balanceElement = document.getElementById("balance");
const transactionTable = document.getElementById("transactionTable");

const modal = document.getElementById("transactionModal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");

const amountInput = document.getElementById("transactionAmount");
const receiverInput = document.getElementById("receiverAccount");
const receiverField = document.getElementById("receiverField");

const confirmBtn = document.getElementById("confirmBtn");
const cancelBtn = document.getElementById("cancelBtn");
const closeModalBtn = document.getElementById("closeModal");

const withdrawBtn = document.getElementById("withdrawBtn");
const depositBtn = document.getElementById("depositBtn");
const transferBtn = document.getElementById("transferBtn");
const balanceBtn = document.getElementById("balanceBtn");
const transactionBtn = document.getElementById("transactionBtn");
const logoutBtn = document.getElementById("logoutBtn");


// =========================
// CURRENT TRANSACTION
// =========================

let currentTransaction = "";


// =========================
// UPDATE BALANCE
// =========================

function updateBalance() {

    balanceElement.textContent = "₹" + balance;

    localStorage.setItem(
        "balance",
        balance
    );
}


// =========================
// ADD TRANSACTION
// =========================

function addTransaction(type, amount) {

    const transaction = {

        date: new Date().toLocaleString(),

        type: type,

        amount: amount,

        balance: balance

    };

    transactions.push(transaction);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    displayTransactions();
}


// =========================
// DISPLAY TRANSACTIONS
// =========================

function displayTransactions() {

    transactionTable.innerHTML = "";

    transactions.forEach(function(transaction) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${transaction.date}</td>
            <td>${transaction.type}</td>
            <td>₹${transaction.amount}</td>
            <td>₹${transaction.balance}</td>
        `;

        transactionTable.appendChild(row);

    });
}


// =========================
// OPEN MODAL
// =========================

function openModal(type) {

    currentTransaction = type;

    amountInput.value = "";
    receiverInput.value = "";
    modalMessage.textContent = "";

    receiverField.classList.add("hidden");


    if (type === "withdraw") {

        modalTitle.textContent = "Withdraw Money";

    }

    else if (type === "deposit") {

        modalTitle.textContent = "Deposit Money";

    }

    else if (type === "transfer") {

        modalTitle.textContent = "Transfer Money";

        receiverField.classList.remove("hidden");

    }


    modal.style.display = "flex";

    amountInput.focus();
}


// =========================
// CLOSE MODAL
// =========================

function closeModalWindow() {

    modal.style.display = "none";

    amountInput.value = "";

    receiverInput.value = "";

    modalMessage.textContent = "";
}


// =========================
// WITHDRAW
// =========================

withdrawBtn.addEventListener("click", function() {

    openModal("withdraw");

});


// =========================
// DEPOSIT
// =========================

depositBtn.addEventListener("click", function() {

    openModal("deposit");

});


// =========================
// TRANSFER
// =========================

transferBtn.addEventListener("click", function() {

    openModal("transfer");

});


// =========================
// CONFIRM TRANSACTION
// =========================

confirmBtn.addEventListener("click", function() {

    const amount = Number(amountInput.value);


    // Validate amount

    if (!amount || amount <= 0) {

        modalMessage.textContent =
            "Please enter a valid amount.";

        return;

    }


    // =========================
    // WITHDRAW
    // =========================

    if (currentTransaction === "withdraw") {

        if (amount > balance) {

            modalMessage.textContent =
                "Insufficient balance.";

            return;

        }


        balance -= amount;

        updateBalance();

        addTransaction(
            "Withdrawal",
            amount
        );

        closeModalWindow();

        alert(
            "₹" + amount +
            " withdrawn successfully."
        );

    }


    // =========================
    // DEPOSIT
    // =========================

    else if (currentTransaction === "deposit") {

        balance += amount;

        updateBalance();

        addTransaction(
            "Deposit",
            amount
        );

        closeModalWindow();

        alert(
            "₹" + amount +
            " deposited successfully."
        );

    }


    // =========================
    // TRANSFER
    // =========================

    else if (currentTransaction === "transfer") {

        const receiver =
            receiverInput.value.trim();


        if (!receiver) {

            modalMessage.textContent =
                "Please enter receiver account number.";

            return;

        }


        if (receiver === "123456789") {

            modalMessage.textContent =
                "You cannot transfer money to your own account.";

            return;

        }


        if (amount > balance) {

            modalMessage.textContent =
                "Insufficient balance.";

            return;

        }


        balance -= amount;

        updateBalance();

        addTransaction(
            "Transfer to " + receiver,
            amount
        );

        closeModalWindow();

        alert(
            "₹" + amount +
            " transferred successfully."
        );

    }

});


// =========================
// CANCEL
// =========================

cancelBtn.addEventListener(
    "click",
    closeModalWindow
);


// =========================
// X BUTTON
// =========================

closeModalBtn.addEventListener(
    "click",
    closeModalWindow
);


// =========================
// CLICK OUTSIDE MODAL
// =========================

window.addEventListener(
    "click",
    function(event) {

        if (event.target === modal) {

            closeModalWindow();

        }

    }
);


// =========================
// CHECK BALANCE
// =========================

balanceBtn.addEventListener(
    "click",
    function() {

        alert(
            "Your current balance is ₹" +
            balance
        );

    }
);


// =========================
// TRANSACTION BUTTON
// =========================

transactionBtn.addEventListener(
    "click",
    function() {

        document
            .querySelector(".transaction-section")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);


// =========================
// LOGOUT
// =========================

logoutBtn.addEventListener(
    "click",
    function() {

        window.location.href = "index.html";

    }
);


// =========================
// INITIALIZE
// =========================

updateBalance();

displayTransactions();

const loggedAccount =
    localStorage.getItem("loggedInAccount");

if (loggedAccount) {

    document.getElementById("loggedAccount")
        .textContent = loggedAccount;

}