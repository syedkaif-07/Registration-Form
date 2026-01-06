
    // Nolaod

    document.getElementById('submit').addEventListener('click', (e) => {
        e.preventDefault();
    })

    // function Catch() {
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
        let name = document.getElementById('Name').value;
        let Email = document.getElementById('Email').value;
        let number = document.getElementById('Contact').value;
        let password = document.getElementById('password').value;
        let selectbox = document.getElementById('selectbox').value;
        let RadioMale = document.getElementById('Male')
        let Countrycode = document.getElementById('Countrycode').value
        let RadioBtnfemale = document.getElementById('female')
        let RadioBtnOther = document.getElementById('other')
        let checkbox = document.getElementById('checkbox')
        let checkbox1 = document.getElementById('checkbox1')

        let imageInput = document.getElementById("image");
        let imagefile = imageInput.files[0] 
        console.log(imagefile);
        // console.log(imagefile.name);


         if (RadioMale.checked) {
            console.log(RadioMale.value);

        }
        else if (RadioBtnfemale.checked) {
            console.log(RadioBtnfemale.value);

        }
        else if (RadioBtnOther.checked) {
            console.log(RadioBtnOther.value);
        }
        else{
            console.log('Not Choosing a Category');
            
        }

        if(checkbox.checked){
            console.log(checkbox.value);
            
        }
        else if(checkbox1.checked){
             console.log(checkbox1.value);
        }
        
        if (name && number && password && selectbox ) {
            console.log(`Name:`+ name + "\n" + "Email:" + Email + "\n" + "Contact:"  + Countrycode +  number +   "\n" + "Password:" +  password +  "\n"  + "Occupation:"  +  selectbox );
        }

         document.getElementById('Name').value = "";
         document.getElementById('Email').value = "";
        document.getElementById('Contact').value = "";
       document.getElementById('password').value = "";
        document.getElementById('selectbox').value ="";
         document.getElementById('Male').checked=''
        document.getElementById('female').checked=''
        document.getElementById('other').checked=''
        document.getElementById('checkbox').checked=''
        document.getElementById('checkbox1').checked=''
         document.getElementById("image")
         imageInput.files['']
    }

