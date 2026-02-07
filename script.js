
// Nolaod

// let form = document.getElementById('Myform')
// form.addEventListener('submit', (e) => {
//     e.preventDefault();
// })

let submit = document.getElementById('submitbtn');
submit.addEventListener('click', function (e) {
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
    let ParentName = document.getElementById("ParentName");
    // let parent = inputName.parentElement;
    // console.log(ParentName);
    let oldError = ParentName.querySelector(".name-error");
    // console.log(`Old Error ${oldError}`);
    let regex = /^[A-Z][a-zA-Z ]{7,17}$/;

    let RegexUndefine = /^$/;
    if (RegexUndefine.test(inputName.value)) {

        if (oldError == null) {
            let p = document.createElement("p");
            p.innerText = "Name is required...";
            p.classList.add("name-error");
            p.style.color = "#ee4343ff";
            p.style.fontSize = '15px'
            ParentName.appendChild(p);
        }
    }


    else if (regex.test(inputName.value)) {
        console.log('Correct UserName: ' + inputName.value);
        // inputName.value = ''
    }

    else {
        if (oldError == null) {
            let p = document.createElement("p");
            p.innerText = "Please First Word Start with Capital letter and min 7 to max 17 char";
            p.classList.add("name-error");
            p.style.color = "#ee4343ff";
            p.style.fontSize = '12px'
            ParentName.appendChild(p);
        }
    }



    let Email = document.getElementById('Email');
    console.log(Email.value);



    let EmailParent = document.getElementById('EmailParent');
    let oldError2 = EmailParent.querySelector('.mail-error');
    let EmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

    if (EmailRegex.test(Email.value)) {
        console.log('Valid Email : ' + Email.value);
        // Email.value = ''
    }

    else if (RegexUndefine.test(Email.value)) {
        if (oldError2 == null) {
            let p = document.createElement("p");
            p.innerText = 'Please Enter the Email..'
            p.style.color = '#ee4343ff';
            p.classList.add('mail-error')
            // p.id = 'EName';
            p.style.fontSize = '15px'
            EmailParent.appendChild(p)
        }
    }

    else {
        let p = document.createElement("p");
        p.innerText = 'Please add the specail @ characters and last words minimum 2 letters .com '
        p.style.color = '#ee4343ff';
        p.classList.add('mail-error')
        // p.id = 'EName';
        p.style.fontSize = '13px'
        EmailParent.appendChild(p)
    }
    console.log(Email.value);

    // if(Email.value){
    //     window.location.href = 'Submition-Form.html'; // redirect
    // } 
    // else {
    //     console.log('Wrong');

    // }

    // let Countrycode = document.getElementById('Countrycode');
    let number = document.getElementById('Contact');
    let NumberParent = document.getElementById('NumberParent');
    // console.log(NumberParent);
    let oldError3 = NumberParent.querySelector('.name-error3');

    let NumberRegex = /[0-9]{10,11}/;
    if (NumberRegex.test(number.value)) {
        console.log('Contact Number : ' + Countrycode.value + " " + number.value);
        // number.value = ''
    }

    else if (RegexUndefine.test(number.value)) {
        if (oldError3 == null) {
            let p = document.createElement("p");
            p.innerText = 'Please Enter the Number...'
            p.style.color = '#ee4343ff';
            p.style.fontSize = '15px';
            // p.id = 'Num';
            p.classList.add('name-error3');
            NumberParent.appendChild(p);
        }
    }

    else {
        if (oldError3 == null) {
            let p = document.createElement("p");
            p.innerText = 'Please at least 11 Characters'
            p.style.color = '#ee4343ff';
            p.style.fontSize = '15px';
            // p.id = 'Num';
            p.classList.add('name-error3');
            NumberParent.appendChild(p);
        }
    }

    let CnicRegex = /^[0-9]{5}-[0-9]{7}-[0-9]{1}$/;
    let inp = document.getElementById('IdInput');
    let ID = document.getElementById('CnicCard');
    let oldError6 = ID.querySelector('.name-error6');
    // console.log("6",  oldError6);
    if (RegexUndefine.test(inp.value)) {
        if (oldError6 == null) {
            let p = document.createElement('p');
            p.innerText = 'Please Enter the Cnic...';
            p.classList.add('name-error6')
            p.style.color = '#ee4343ff';
            ID.appendChild(p)
        }
    }

    else if (CnicRegex.test(inp.value)) {
        console.log('Cnic:', inp.value);
        // inp.value = ''
    }

    else if (CnicRegex.test(!inp.value)) {
        if (!oldError6) {
            let p = document.createElement("p");
            p.innerText = "CNIC format: 42101-1234567-1";
            p.classList.add("name-error6");
            p.style.color = "#ee4343ff";
            p.style.fontSize = '15px'
            ID.appendChild(p);
        }
    }




    let PasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/
    let password = document.getElementById('password');
    // console.log(typeof password.value);

    let PasswordParent = document.getElementById('PasswordRow');
    let oldError4 = PasswordParent.parentElement.querySelector('.name-error4')
    // console.log("Old Error4" + oldError4);

    if (PasswordRegex.test(password.value)) {
        console.log('Correct Password : ' + password.value);
        // password.value=''
    }

    else if (RegexUndefine.test(password.value)) {
        if (oldError4 == null) {
            let p = document.createElement('p');
            p.style.color = '#ee4343ff';
            p.innerText = 'Please Enter the Password...';
            p.style.fontSize = '15px';
            p.className = 'PasswordName';
            p.classList.add('name-error4')
            PasswordParent.insertAdjacentElement("afterend", p)
        }
    }

    else if (password == "12345") {
        if (oldError4 == null) {
            let p = document.createElement('p');
            p.style.color = '#ee4343ff';
            p.innerText = 'Weak Password Please enter the Strong Password..';
            p.style.fontSize = '15px';
            // p.className = 'PasswordName';
            p.classList.add('name-error4')
            PasswordParent.insertAdjacentElement("afterend", p)
        }
    }



    else {
        if (oldError4 == null) {
            let p = document.createElement('p');
            p.style.color = '#ee4343ff';
            p.innerText = 'Atoz 8-15 digits & special Char ';
            p.style.fontSize = '15px';
            // p.className = 'PasswordName';
            p.classList.add('.name-error4')
            PasswordParent.insertAdjacentElement("afterend", p)
        }
    }

    let Cnic = document.getElementById('CnicCard');
    let ConfirmPassword = document.getElementById('ConfirmPassword');
    let OldError5 = Cnic.parentElement.querySelector('.name-error5');
    // console.log(Cnic);
    // console.log(OldError5 + " OldError5");

    if (RegexUndefine.test(ConfirmPassword.value)) {
        if (OldError5 == null) {
            let p = document.createElement('p');
            p.innerText = 'Please Enter the Password...'
            p.style.color = '#ee4343ff';
            p.classList.add('name-error5')
            p.style.fontSize = '15px';
            p.style.marginLeft = '285px'
            p.style.marginTop = '-38px'
            Cnic.insertAdjacentElement('beforeBegin', p)
        }
    }


    else if (password.value === ConfirmPassword.value) {
        console.log('Same Password ' + ConfirmPassword.value);
        // ConfirmPassword.value = ''
        // password.value = ''
    }

    else if (password.value !== ConfirmPassword.value) {
        if (OldError5 == null) {
            let p = document.createElement('p');
            p.innerText = 'Please Enter the Same Password'
            p.style.color = '#ee4343ff';
            p.classList.add('name-error5')
            p.style.marginLeft = '282px'
            p.style.marginTop = '-7px'
            p.style.fontSize = '15px';
            Cnic.insertAdjacentElement('afterBegin', p)
        }
    }

    else {
        console.log('error');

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
        console.log('Please Select a one CheckBox');
    }


    let selectbox = document.getElementById('selectbox');
    if (selectbox === selectbox) {
        console.log(selectbox.value);

    }







    //     // let name = document.getElementById('Name').value;
    //     // let Email = document.getElementById('Email').value;
    //     // let number = document.getElementById('Contact').value;
    //     // let password = document.getElementById('password').value;
    //     // let RadioMale = document.getElementById('Male')
    //     // let RadioBtnfemale = document.getElementById('female')
    //     // let RadioBtnOther = document.getElementById('other')
    //     // let checkbox = document.getElementById('checkbox')
    //     // let checkbox1 = document.getElementById('checkbox1')


    // let imagefile = imageInput.files[0]
    // console.log(imagefile.name);

    //     // document.getElementById('Name').value = "";
    //     // document.getElementById('Email').value = "";
    //     // document.getElementById('Contact').value = "";
    //     // document.getElementById('password').value = "";
    //     // document.getElementById('selectbox').value = "";
    //     document.getElementById('Male').checked = ''
    //     document.getElementById('female').checked = ''
    //     document.getElementById('other').checked = ''
    //     document.getElementById('checkbox').checked = ''
    //     document.getElementById('checkbox1').checked = ''
    //     // document.getElementById('ConfirmPassword').value = ''
    //     let imageInput = document.getElementById('imageinput');
    let imageobj = imageInput.files[0];
    let ImgInp = document.getElementById('imageinput');
    // ImgInp.value = "";
    // let preview = document.getElementById('preview');
    // preview.src = '';
    console.log(imageobj);

    // }                    
    if (regex.test(inputName.value) && EmailRegex.test(Email.value) && NumberRegex.test(number.value) && CnicRegex.test(inp.value)) {
        // console.log(inputName.value + Email.value + number.value + inp.value) ;
        if (password.value == ConfirmPassword.value) {
            // console.log(password.value + ConfirmPassword.value);
            if (RadioMale.checked || RadioBtnfemale.checked || RadioBtnOther.checked) {
                if (checkbox.checked || checkbox1.checked) {
                    if (selectbox.value && ImgInp.value) {
                        window.location.href = 'Submition-Form.html'; // redirect
                    }
                }
            }
        }

    }
    else {
        console.log('fills in inputs');

    }


    // if(inputName.value && Email.value){
    //     window.location.href = 'Submition-Form.html'; // redirect
    // } else {
    //     console.log('Wrong');
    // }

}

let imageInput = document.getElementById('imageinput');

imageInput.addEventListener('change', function (e) {
    console.log("this:", this);       // element return
    console.log("e.target:", e.target.files);
})

imageInput.addEventListener('change', function () {
    let file = this.files[0]; // firts file select
    console.log(obj);
    if (file) {
        let reader = new FileReader();
        console.log();
        
        reader.onload = function (e) {
            preview.src = e.target.result;
        }
        reader.readAsDataURL(file)
    }

});


// let inputName = document.getElementById("Name");
// let Email = document.getElementById('Email');
// console.log( "sdsd",inputName);
// console.log( "sdsd",Email);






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
Resetbtn.addEventListener('click', function () {
    preview1.src = ''

    let ParentName = document.getElementById("ParentName");
    let oldError = ParentName.querySelector(".name-error");
    if (oldError) {
        oldError.remove();
    }

    let EmailParent = document.getElementById('EmailParent');
    let oldError2 = EmailParent.querySelector('.mail-error');
    if (oldError2) {
        oldError2.remove()
    }

    let NumberParent = document.getElementById('NumberParent');
    let oldError3 = NumberParent.querySelector('.name-error3');
    if (oldError3) {
        oldError3.remove()
    }

    let PasswordParent = document.getElementById('PasswordRow');
    let oldError4 = PasswordParent.parentElement.querySelector('.name-error4')
    if (oldError4) {
        oldError4.remove()
    }
    let Cnic = document.getElementById('CnicCard');
    let OldError5 = Cnic.parentElement.querySelector('.name-error5');
    if (OldError5) {
        OldError5.remove()
    }

    let ID = document.getElementById('CnicCard');
    let oldError6 = ID.parentElement.querySelector('.name-error6');

    if (oldError6) {
        oldError6.remove()
    }

    // Fill in Inputs
    // let inputName = document.getElementById('Nm')
    // let selectbox = document.getElementById('selectbox').value;
    // let Countrycode = document.getElementById('Countrycode');
    // let imageInput = document.getElementById("imageinput");
    // let preview = document.getElementById('preview');


    // let PName = document.querySelectorAll('.PName');
    // PName.forEach(p => {
    //     p.innerText = ''
    // });
    // let Email = document.getElementById('EName');
    // Email.innerText = ''

    // let Number = document.getElementById('Num');
    // Number.innerText = ''

    // let password = document.querySelectorAll('.PasswordName');
    // password.forEach(p => {
    //     p.innerText = ''
    // })

    // console.log(Number);


})


// let isLoggedIn = false;

// if (!isLoggedIn) {
//     console.log("False tha Not Operator ne True hoagya ha");
// }
// else {
//     console.log('False hogaya ha')
// }