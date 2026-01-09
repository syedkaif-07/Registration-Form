
// Nolaod

document.getElementById('submit').addEventListener('click', (e) => {
    e.preventDefault();
})

// function Catch() {

//    let name = document.getElementById('Name')
//     let Email = document.getElementById('Email')
//     let number = document.getElementById('Contact')
//     let password = document.getElementById('password')
//     let name = document.getElementById('Name').value;
//     let Email = document.getElementById('Email').value;
//     let number = document.getElementById('Contact').value;
//     let password = document.getElementById('password').value;
//     let selectbox = document.getElementById('selectbox').value;
//     // let RadioMale= document.getElementById('Male').value;
//     // let RadioBtnfemale= document.getElementById('female').value;
//     // let RadioBtnOther= document.getElementById('other').value;
//     console.log(name + "\n" + Email + "\n" + number + "\n" + password + "\n" + selectbox);
// }


function Submit() {

    let inputName = document.getElementById("Name");
    // pehle check karo error already hai ya nahi
    let parent = inputName.parentElement;
    let oldError = parent.querySelector(".name-error");
    console.log(`Old Error ${oldError}`);

    if (inputName.value.length === 0) {

        if (!oldError) {
            let p = document.createElement("p");
            p.innerText = "Name is required..";
            p.classList.add("name-error");
            p.style.color = "#e61010ff";
            p.style.fontSize = '13px'
            inputName.parentElement.appendChild(p);
        }
    }

    else if (inputName.value.length < 15) {
        if (!oldError) {
            let p = document.createElement("p");
            p.innerText = "Please enter a name with at least 15 characters.";
            p.classList.add("name-error");
            p.style.fontSize = '13px'
            p.style.color = "#ee4343ff";
            parent.appendChild(p);
        }
    }
    else if (inputName.value.length > 16) {
        let p = document.createElement("p");
        p.innerText = "Incorrect.....";
        p.classList.add("name-error");
        p.style.color = "#ee4343ff";
        p.style.fontSize = '13px'
        parent.appendChild(p);
    }


    let Email = document.getElementById('Email');
    let parent2 = Email.parentElement;
    let oldError2 = parent2.querySelector('name.error2');
    console.log(`Old Error2 ${oldError2}`);

    if (Email.value.includes("@")) {
        console.log('Valid Email : ' + Email);
    }
    else if (Email.value.length == 0) {
        if (!oldError) {
            let p = document.createElement("p");
            p.innerText = 'Please Enter the Email..'
            p.style.color = '#f62222ff';
            p.classList.add('name-error')
            p.style.fontSize = '13px'
            parent2.insertAdjacentElement("afterend", p);
        }
    }



    let Countrycode = document.getElementById('Countrycode');
    let number = document.getElementById('Contact');
    let NumConatiner = document.getElementById('NumberConatiner');
    let parent3 = NumConatiner.parentElement;
    let oldError3 = parent3.querySelector('.name-error3');
    console.log(`oldError3 ${oldError3}`)

    if (Countrycode.value == number.value.length < 18) {
        console.log('Contact Number : ' + Countrycode + " " + number);
    }

    else if (number.value.length === 0) {
        if (!oldError) {
            let p = document.createElement("p");
            p.innerText = 'Please Enter the Number...'
            p.style.color = '#f62222ff';
            p.style.fontSize = '13px';
            p.classList.add('name-error3');
            parent3.insertAdjacentElement("afterEnd", p);
        }
    }

    let pass = "admin123";
    let password = document.getElementById('password');
    let passwordparent = document.getElementById('PasswordRow');
    let parent4 = passwordparent.parentElement;
    let oldError4 = parent4.parentElement.querySelector('.name-error4')
    console.log("Old Error4 " + oldError4);

    if (password.value == pass) {
        console.log('Correct Password : ' + password);
    }

    else if (password.value.length === 0) {
        if (!oldError4) {
            let p = document.createElement('p');
            p.style.color = '#f62222ff';
            p.innerText = 'Please Enter the Password...';
            p.style.fontSize = '13px';
            p.classList.add('name-error4')
            parent4.insertAdjacentElement("afterend", p)
        }
    }

    else if (password === "12345") {
        if (!oldError4) {
            let p = document.createElement('p');
            p.style.color = '#f62222ff';
            p.innerText = 'Weak Password Please enter the Strong Password..';
            p.style.fontSize = '13px';
            p.classList.add('name-error4')
            parent4.insertAdjacentElement("afterend", p)
        }
    }

    else {
        if (!oldError4) {
            let p = document.createElement('p');
            p.style.color = '#f62222ff';
            p.innerText = ' Please enter the Correct Password..';
            p.style.fontSize = '13px';
            p.classList.add('.name-error4')
            parent4.insertAdjacentElement("afterend", p)
        }
    }

    let ConfirmPassword = document.getElementById('ConfirmPassword').value;
    if (ConfirmPassword == pass) {
        console.log("✔" + " " + ConfirmPassword);
    }
    else {
        // alert('Please Enter the Same password');

    }

    let RadioMale = document.getElementById('Male');
    let RadioBtnfemale = document.getElementById('female')
    let RadioBtnOther = document.getElementById('other')

    if (RadioMale.checked) {
        console.log(RadioMale.value);

    }
    else if (RadioBtnfemale.checked) {
        console.log(RadioBtnfemale.value);

    }
    else if (RadioBtnOther.checked) {
        console.log(RadioBtnOther.value);
    }

    else {
        console.log('Please Select a one CheckBox');
    }


    let checkbox = document.getElementById('checkbox')
    let checkbox1 = document.getElementById('checkbox1')

    if (checkbox.checked) {
        console.log(checkbox.value);

    }
    else if (checkbox1.checked) {
        console.log(checkbox1.value);

    }
    else {
        // alert('Please Select a one CheckBox');

    }

    let selectbox = document.getElementById('selectbox').value;
    if (selectbox == selectbox) {
        console.log("Select Occupation :" + selectbox);

    }
    else {
        alert('Please select the Category');

    }



    // let name = document.getElementById('Name').value;
    // let Email = document.getElementById('Email').value;
    // let number = document.getElementById('Contact').value;
    // let password = document.getElementById('password').value;
    // let RadioMale = document.getElementById('Male')
    // let RadioBtnfemale = document.getElementById('female')
    // let RadioBtnOther = document.getElementById('other')
    // let checkbox = document.getElementById('checkbox')
    // let checkbox1 = document.getElementById('checkbox1')


    // let imagefile = imageInput.files[0] 
    // console.log(imagefile.name);


    // if (RadioMale.checked) {
    //     console.log(RadioMale.value);

    // }

    // else if (RadioBtnfemale.checked) {
    //     console.log(RadioBtnfemale.value);

    // }
    // else if (RadioBtnOther.checked) {
    //     console.log(RadioBtnOther.value);
    // }
    // else {
    //     console.log('Not Choosing a Category');

    // }

    // if (checkbox.checked) {
    //     console.log(checkbox.value);

    // }
    // else if (checkbox1.checked) {
    //     console.log(checkbox1.value);
    // }

    document.getElementById('Name').value = "";
    document.getElementById('Email').value = "";
    document.getElementById('Contact').value = "";
    document.getElementById('password').value = "";
    document.getElementById('selectbox').value = "";
    document.getElementById('Male').checked = ''
    document.getElementById('female').checked = ''
    document.getElementById('other').checked = ''
    document.getElementById('checkbox').checked = ''
    document.getElementById('checkbox1').checked = ''
    document.getElementById('ConfirmPassword').value = ''
    let imageInput = document.getElementById('imageinput');
    let imageobj = imageInput.files[0];

    let ImgInp = document.getElementById('imageinput');
    ImgInp.value = "";
    let preview = document.getElementById('preview');
    preview.src = '';
    console.log(imageobj);

}


let imageInput = document.getElementById("imageinput");
let preview = document.getElementById('preview');

imageInput.addEventListener('change', function (e) {
    console.log("this:", this);       // element return
    console.log("e.target:", e.target.files);
})

imageInput.addEventListener('change', function () {
    let file = this.files[0]; // firts file select
    if (file) {
        let reader = new FileReader();
        reader.onload = function (e) {
            preview.src = e.target.result
        }
        reader.readAsDataURL(file)

    }
});




let Password = document.getElementById('ShowPassword');
let PasswordField = document.getElementById('password');
Password.addEventListener("click", function () {
    this.classList.toggle('fa-eye-slash');
    const type = PasswordField.getAttribute('type') === 'password' ? "text" : "password";
    PasswordField.setAttribute("type", type)

});

let Showpassword2 = document.getElementById('Password2');
let PasswordField2 = document.getElementById('ConfirmPassword');

Showpassword2.addEventListener('click', function () {
    this.classList.toggle('fa-eye-slash');
    const type2 = PasswordField2.getAttribute('type') === 'password' ? "text" : "password";
    PasswordField2.setAttribute('type', type2)
});


let Resetbtn = document.getElementById('reset');
let preview1 = document.getElementById('preview');
let name = document.getElementById('Name')
let Email = document.getElementById('Email')
let number = document.getElementById('Contact')
let password = document.getElementById('password')
Resetbtn.addEventListener('click', function () {
    preview1.src = ''


})