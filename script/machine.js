
// machine id > input value
function getValueFromInput(id){
  const input = document.getElementById(id);
  const value = input.value;
  console.log(id,value)
  return value;
}

// machine > balance
function getBalance(){
  const balanceElement = document.getElementById('balance')
    const balance = balanceElement.innerText;
    console.log('current balance', Number(balance));
    return Number(balance);
}

// machine value > set balance
function setBalance(value){ 
  const balanceElement = document.getElementById('balance');
  balanceElement.innerText = value;
}

// machine id > hide all > show id
function showOnly(id){
  const addMoney = document.getElementById('add-money')
  const cashout = document.getElementById('cashout')
  const history = document.getElementById('history')
  // console.log(`add money - ${addMoney} , cashout - ${cashout}`)
  // 1 - sobai ke hide kore dau
  addMoney.classList.add('hidden')
  cashout.classList.add('hidden')
  history.classList.add('hidden')

  // id wala element ke tumi show koro
  const selected = document.getElementById(id)
  selected.classList.remove('hidden')
}