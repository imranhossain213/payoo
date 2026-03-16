document.getElementById('cashout-btn').addEventListener('click',function(){
 const cashoutNumber = getValueFromInput('cashout-number');
 if (cashoutNumber.length !==11){
   alert('Invalid Number')
   return;
 }
 // 2- get the amount ,validate, convart to number
  const cashoutAmount = getValueFromInput('cashout-amount')
// 3- get the cureent balance ,validate ,convart to number
const cureentBalance = getBalance()
// 4- calculate new balance
const newBalance = cureentBalance - Number(cashoutAmount)
console.log(newBalance)
if (newBalance < 0){
  alert('Invalid Amount')
  return;
}
const pin = getValueFromInput('cashout-pin')
if (pin === '1234'){
  alert('Cashout successfull')
  setBalance(newBalance);
  // 1 - history-container ke dhore niye asbo
  const history = document.getElementById('history-container')
  // 2- new dev creat korbo
  const newHistory = document.createElement('div')
  // 3- new div innerHTML add korbo
  newHistory.innerHTML = `
   <div class="transaction-card p-5 bg-base-100">
     Cashout ${cashoutAmount} Taka Success to ${cashoutNumber}, at ${new Date()}
   </div>
  `
  // 4- history-container e new div append korbo
  history.append(newHistory)
}else{
  alert('Invalid pin')
}
})


// document.getElementById('cashout-btn').addEventListener('click',function(){
// // 1 -get the agent number & validate
// const cashoutNumberInput = document.getElementById('cashout-number');
// const cashoutNumber = cashoutNumberInput.value ;

// if (cashoutNumber.length !==11){
//   alert('Invalid agent number')
//   return;
// }
// console.log(cashoutNumber)

// // 2- get the amount ,validate, convart to number
//  const cashoutAmountInput = document.getElementById('cashout-amount');
//  const cahsoutAmount = cashoutAmountInput.value ;

// // 3- get the cureent balance ,validate ,convart to number
// const balanceElement = document.getElementById('balance')
// const balance = balanceElement.innerText;
// console.log(balance)
// // 4- calculate new balance
// const newBalance = Number(balance) - Number(cahsoutAmount)
// if (newBalance < 0){
//   alert('Invalid amount')
//   return;
// }


// // 5- get the pin & verify
//     const cashoutPinInput = document.getElementById('cashout-pin')
//     const pin = cashoutPinInput.value ;
//     if ( pin === '1234'){
//     // 5.1 - true:: show an alert > set the balance
//    alert('Cashout successfull')
//     console.log('new balance',newBalance)
//     balanceElement.innerText = newBalance;
//     }else{
//     // 5.2 - flase :: show an error alert > return
//     alert('Invalid pin')
//     return;
//     }
// })