//JSON.stringify--->string me convert karne ke liye


function getdata(){
    let frmdata = {
        name: document.querySelector('#name').value,
        contact: document.querySelector('#contact').value,
        email: document.querySelector('#email').value,
        password: document.querySelector('#pass').value
    }
    localStorage.setItem('userdata',JSON.stringify(frmdata))
   
    }
  
    //login
let localobject = JSON.parse(localStorage.getItem('userdata'))

function logindata(){
    let loginfrm = {
        loginemail : document.querySelector('#loginemail').value,
        loginpassword : document.querySelector('#loginpassword').value
    }
   
     if (localobject.email !== loginfrm.loginemail || localobject.password !== loginfrm.loginpassword) {
    Swal.fire({
    icon: "error",
    title: "User not found",
    text: "Email or Password is incorrect!",
    });
    return false;
  }
  Swal.fire({
    position: "center",
    icon: "success",
    title: "Login Successful!",
    showConfirmButton: false,
    timer: 1500
  });

  return false; 
}



function dataform(){
        let name = document.querySelector('#name').value
        let email = document.querySelector('#email').value
        let password = document.querySelector('#password').value

        if(name==""){
            alert('enter your name')
            document.querySelector('#name').focus()
            return false
        }
         else if(email==""){
            alert('enter your email')
            document.querySelector('#email').focus()
            return false
        }
         else if(!(email.includes('@gmail.com'))){
            alert('enter your @gmail.com')
            document.querySelector('#email').focus()
            return false
        }
         else if(password==""){
            alert(' please enter your password')
            document.querySelector('#password').focus()
            return false
        }
        else if(!(password.match(/[@&%]/))){
             alert('please enter special character')
             document.querySelector('#password').focus()
            return false
        }

    }




 