var firebaseConfig = {
  apiKey: "AIzaSyBPjfOipMeAkTADs8ztbGoo73_NxM1qhIY",
  authDomain: "todo-app-6a152.firebaseapp.com",
  projectId: "todo-app-6a152",
  storageBucket: "todo-app-6a152.firebasestorage.app",
  messagingSenderId: "930287226869",
  appId: "1:930287226869:web:b899dbd05dc20088775abc",
  measurementId: "G-KRRLM8EVQC"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);

var db = firebase.database();
var auth = firebase.auth();
console.log(app);
console.log(auth);
console.log(db)

var email = document.getElementById('email');
var password = document.getElementById('password');
var fullname = document.getElementById('fullname');
var username = document.getElementById('username');
var loader = document.getElementById('loader');

function signup(){

  console.log(email.value, password.value)

  try{
    auth.createUserWithEmailAndPassword(email.value, password.value)
    .then(function(response){

      var userId = response.user.uid

      var user_obj = {
        user_fullname: fullname.value,
        user_email: email.value,
        user_username: username.value
      }

      firebase.database().ref('allUsers/'+ userId).set(user_obj);

      response.user.sendEmailVerification()
        .then(function(response){
          Swal.fire({
                title:'Congratulations',
                text: "Please Check your Email For Verification",
                icon: "success",
                showConfirmButton: false
            });
        })
        .catch(function(error){
        });

      setTimeout(function(){
        fullname.value = '';
      username.value ='';
      email.value = '';
      password.value = '';
        window.location.href = 'login.html'
      }, 3000)
    })
    .catch(function(error){
      Swal.fire({
        text: error.message,
        icon: "error"
    });
    })
  }catch(error){

  }
}

function login(){
  
  try{
    auth.signInWithEmailAndPassword(email.value, password.value)
    .then(function(response){
      
       var userId = response.user.uid;
      Swal.fire({
        text: "Loading",
        showConfirmButton:false,
        // icon: "error"
    });
       firebase
        .database()
        .ref("allUsers/" + userId)
        .on("value", function (data) {
          var userDetail = data.val();
          console.log(data.val(), 'sasas');
          var userData = {
            user_id:userId,
            user_fullname: userDetail.user_fullname,
            user_username: userDetail.user_username,
          }
            localStorage.setItem("userData", JSON.stringify(userData));


            // localStorage.setItem('user_fullname', userDetail.user_fullname);
            // localStorage.setItem('user_username', userDetail.user_username);
        });

      var emailVerification = response.user.emailVerified
      if(emailVerification){
        setTimeout(function(){
          window.location.href = 'index.html'
        }, 3000)
      } else{
        Swal.fire({
        text: 'Email Not Verified Yet!',
        icon: "error"
    });
      }
      
    })
    .catch(function(error){
      Swal.fire({
        text: error.message,
        icon: "error"
    });
      console.log(error)
    })

  }catch(error){
    // console.log(error)
  }
}

function home(){


var userInput = document.getElementById("todoInput");
var ullist = document.getElementById("list");
var deleteAllBtn = document.getElementById('deleteAllBtn')



function checkListLength(){
  if(ullist.children.length > 0){
        deleteAllBtn.style.display = 'block';
  } else{
      deleteAllBtn.style.display = 'none'
  }
}

// var get_userData = localStorage.getItem('userData');

var asd = localStorage.getItem("userData");
var convert = JSON.parse(asd)
var get_user_id = convert && convert.user_id;
var get_userName = convert && convert.user_fullname;



var nameElement = document.getElementById('getUserName');
nameElement.innerHTML  = get_userName;

firebase.database().ref('allUsers/' + get_user_id + '/Todos/').on('child_added', function(data){
      // console.log(data.val())
      var item = data.val();

    var todoList = document.getElementById("list");
    var liElement = document.createElement("li");
    var liText = document.createTextNode(item.todoItem);
    

    todoList.style.borderRadius = '20px';
    todoList.style.overflow = 'hidden';
    todoList.style.padding = '0';
    
    liElement.style.listStyle = 'none';
    liElement.style.display = 'flex';
    liElement.style.justifyContent = 'space-between';
    liElement.style.alignItems = 'center';
    liElement.style.color = '#fff';
    liElement.style.textTransform = 'capitalize'
    liElement.style.backgroundColor = '#00579D'
    liElement.style.padding = '20px 0 20px 15px'

    liElement.appendChild(liText);
    todoList.appendChild(liElement);

    var divInsideLi = document.createElement('div');
    liElement.appendChild(divInsideLi);

    // delete button
    var delBtnElement = document.createElement("button");
    var delBtnText = document.createTextNode("Delete");

    delBtnElement.appendChild(delBtnText);
    delBtnElement.setAttribute("onclick", "deleteSingleItem(this)");
    delBtnElement.setAttribute("id", item.itemId);
    divInsideLi.appendChild(delBtnElement);

    delBtnElement.style.backgroundColor = "#ff0000";
    delBtnElement.style.color = "#fff";
    delBtnElement.style.borderRadius = "50px";
    delBtnElement.style.border = "none";
    delBtnElement.style.padding = '10px 20px';
    delBtnElement.style.fontSize = '16px';
    delBtnElement.style.marginRight = '20px';

    // Edit button
    var editBtnElement = document.createElement("button");
    var editBtnText = document.createTextNode("Edit");
    editBtnElement.appendChild(editBtnText);
    editBtnElement.setAttribute("onclick", "editSingleItem(this)");
    editBtnElement.setAttribute("id", item.itemId);

    editBtnElement.style.backgroundColor = "#eeac1f";
    editBtnElement.style.color = '#fff';
    editBtnElement.style.borderRadius = "50px";
    editBtnElement.style.border = "none";
    editBtnElement.style.padding = '10px 20px';
    editBtnElement.style.fontSize = '16px';
    editBtnElement.style.marginRight = '20px'

    divInsideLi.appendChild(editBtnElement);

    checkListLength()

});

function addTodo() {
  if (userInput.value === "") {
    Swal.fire({
        title: 'Empty Input!',
        text: 'Please fill the field to add in the list',
        icon: 'error',
        confirmButtonText: 'Ok'
    })
  } else {
   
    var itemId = Math.round(Math.random() * 1093855);
    // console.log(itemId)
    var todo_obj = {
      itemId: itemId,
      todoItem:userInput.value
    }

    firebase.database().ref('allUsers/' + get_user_id + '/Todos/' + itemId).set(todo_obj);
    userInput.value = "";
  }
}

function deleteAll() {
  Swal.fire({
        title: 'Are You Sure?',
        text: 'Are You Sure you want to delete All items?',
        icon: 'error',
        confirmButtonText: 'Yes'
    }).then((result) => {
      if (result.isConfirmed) {
        firebase.database().ref('allUsers/' + get_user_id + '/Todos/').remove();
        Swal.fire({
          title: "Deleted!",
          text: "All Items are deleted.",
          icon: "success",
          timer: 1000,
          showConfirmButton: false
        });
        setTimeout(function(){
          var list = document.getElementById("list");
          list.innerHTML = "";
          checkListLength();
        }, 1000)
      }
    });
}

function deleteSingleItem(btn) {
  
    Swal.fire({
        title: 'Are You Sure?',
        text: 'Are You Sure you want to delete this item?',
        icon: 'error',
        confirmButtonText: 'Ok'
    }).then((result) => {
  if (result.isConfirmed) {
    firebase.database().ref('allUsers/' + get_user_id + '/Todos/' + btn.id).remove();
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success",
      timer: 1000,
      showConfirmButton: false
    });
    setTimeout(function(){
      btn.parentNode.parentNode.remove();
      checkListLength()
    }, 1000)
  }
});
    

    
}

function editSingleItem(btn) {
  var old_value = btn.parentNode.parentNode.childNodes[0].data;
  var updatedValue = prompt("enter updated Value", old_value);

  if(updatedValue === '' || updatedValue === null){
    return
  }

  Swal.fire({
      title: "Hurray!",
      text: "Item Updated Successfully",
      icon: "success",
      timer: 1000,
      showConfirmButton: false
    });

  var updated_obj = {
      itemId: btn.id,
      todoItem:updatedValue
    }

    firebase.database().ref('allUsers/' + get_user_id + '/Todos/' + btn.id).set(updated_obj);

    btn.parentNode.parentNode.childNodes[0].data = updatedValue
  // console.log(btn.parentNode.parentNode.childNodes[0].data = updatedValue);
}

function signout() {
  localStorage.clear();
  window.location.href = "./login.html";
}

window.addTodo = addTodo;
window.deleteAll = deleteAll;
window.deleteSingleItem = deleteSingleItem;
window.editSingleItem = editSingleItem;
window.signout = signout;

}
