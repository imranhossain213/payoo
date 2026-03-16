document.getElementById('login-btn').addEventListener('click',function(){
  // 1- get the mobile number input
const numberInput = document.getElementById('input-number');
const contactNumber = numberInput.value;
console.log(contactNumber);

// 2- get the pin input
const pinNumber = document.getElementById('input-pin');
const pin = pinNumber.value;
console.log(pin);

// 3- match pin && mobile number
if (contactNumber === '01315082213' && pin === '1234') {
  alert('Login Success');
  window.location.assign("./home.html")
} else {
  alert('Login Failed');
}
});