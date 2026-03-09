//4.1
const btn = document.querySelector('#btnToClick');

btn.addEventListener('click', (event) => {
    console.log(event);   
});

//4.2
const inputFocus = document.querySelector('.focus');

inputFocus.addEventListener('focus', (event) => {
    console.log(event.target.value);
});
//4.3
const inputValue = document.querySelector('.value');

inputValue.addEventListener('input', (event) => {
    console.log(event.target.value);
});