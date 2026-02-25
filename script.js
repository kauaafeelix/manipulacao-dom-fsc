const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const submitButton = document.querySelector('#submit-button');

const msgError = document.querySelector('.msg');

const items = document.querySelector('.items');

submitButton.addEventListener('click', (e)=>{
    e.preventDefault()

    const nomeValue = nameInput.value;
    const emailValue = emailInput.value;

    if(nomeValue === '' || emailValue === ''){

        msgError.textContent = "Nome ou Email não podem ser vazios.";
        msgError.classList = 'error'
        
        setTimeout(() =>{
            msgError.textContent = "";
            msgError.classList = ""; 
        }, 3000);
        return;
    }

    const li = document.createElement('li');
    li.classList = 'item';
    li.innerHTML = `<strong>Nome:</strong> ${nomeValue} <br> <strong>Email:</strong> ${emailValue}`

    items.appendChild(li);

    nameInput.value = "";
    emailInput.value = "";

})