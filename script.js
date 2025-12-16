const accounts = [];
let currentAccount = null;

function createAccount() {
  let name = prompt('Enter your name: ');
  let pin = prompt('Enter a password: ');
  const accountNumber = [];
  for (let i = 0; i < 5; i++) {
    accountNumber.push(Math.floor(1 + Math.random() * 10));
  }
  const acct = {
    accountNumber: Number(accountNumber.join('')),
    name: name,
    pin: pin,
    balance: 0,
    transactions: [],
  };

  accounts.push(acct);

  alert(
    `Account created successfully!\nName: ${acct.name}\nAccount Number: ${acct.accountNumber}\n`
  );
  console.log(acct);
}

function login() {
  let accountNumber = prompt('Enter your account number: ');
  let pin = prompt('Enter your pin: ');
  let tries = 3;

  while (tries > 0) {
    for (let i = 0; i < accounts.length; i++) {
      if (
        accounts[i].accountNumber === Number(accountNumber) &&
        accounts[i].pin === pin
      ) {
        alert('Welcome to your account: ' + accounts[i].name);
        currentAccount = accounts[i];
        return accounts[i];
      }
    }
    tries--;
    if (tries > 0) {
      alert('Invalid credentials. You have ' + tries + ' tries left.');
      accountNumber = prompt('Enter your account number: ');
      pin = prompt('Enter your pin: ');
    }
  }
  alert('You have exceeded the number of tries.');
  return null;
}

function checkBalance(account) {
  alert('Hi, ' + account.name + '\n\nCurrent Balance: $' + account.balance);
}

function deposit(account) {
  let amount = Number(prompt('Enter the amount you want to deposit:'));

  if (isNaN(amount) || amount <= 0) {
    alert('You have entered a wrong amount. Try again.');
    return;
  }

  let prevBalance = account.balance;
  account.balance += amount;

  account.transactions.push({
    amount: amount,
    type: 'deposit',
    prevBalance: prevBalance,
  });

  alert(
    'Successfully deposited: $' + amount + '\nNew balance: $' + account.balance
  );
}

function withdraw(account) {
  let amount = Number(prompt('Enter the amount you want to withdraw:'));

  if (isNaN(amount) || amount <= 0) {
    alert('You have entered a wrong amount. Try again.');
    return;
  }

  if (amount > account.balance) {
    alert('Insufficient balance. Your current balance is: $' + account.balance);
    return;
  }

  let prevBalance = account.balance;
  account.balance -= amount;

  account.transactions.push({
    amount: amount,
    type: 'withdraw',
    prevBalance: prevBalance,
  });

  alert(
    'Successfully withdrawn: $' + amount + '\nNew balance: $' + account.balance
  );
}

function viewTransactions(account) {
  if (account.transactions.length === 0) {
    alert('No transactions yet.');
    return;
  }

  let message = 'Your Transactions:\n\n';
  for (let i = 0; i < account.transactions.length; i++) {
    message +=
      account.transactions[i].type +
      ': $' +
      account.transactions[i].amount +
      '\n';
  }
  alert(message);
}

// HTML Button Functions
function showCreateAccountForm() {
  createAccount();
}

function showLoginForm() {
  let loggedIn = login();
  if (loggedIn) {
    document.getElementById('mainMenu').classList.remove('active');
    document.getElementById('accountMenu').classList.add('active');
    document.getElementById('accountName').textContent =
      'Welcome, ' + loggedIn.name;
  }
}

function showDeposit() {
  if (currentAccount) {
    deposit(currentAccount);
  }
}

function showWithdraw() {
  if (currentAccount) {
    withdraw(currentAccount);
  }
}

function showBalance() {
  if (currentAccount) {
    checkBalance(currentAccount);
  }
}

function showTransactions() {
  if (currentAccount) {
    viewTransactions(currentAccount);
  }
}

function logout() {
  currentAccount = null;
  document.getElementById('accountMenu').classList.remove('active');
  document.getElementById('mainMenu').classList.add('active');
  alert('You have logged out.');
}
