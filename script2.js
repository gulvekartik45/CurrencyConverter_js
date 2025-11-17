 
// function createValidator() {

//   function validateUsername(username) {
//     if (username.length >= 5) {
//       return true;
//     } else {
//       return false;
//     }
//   }

// document.getElementById("myForm").addEventListener("submit", function(event) {
//   event.preventDefault();

//   let username = document.getElementById("username").value;
//   let mail = document.getElementById("email").value;
//   let password = document.getElementById("password").value;
//   let result = document.getElementById("result");

//   let regex1 = /^[a-zA-Z0-9]+$/; 

//   if (regex1.test(username)) {
//     result.textContent = "Valid Username";
//   } else {
//     result.textContent = "Invalid Username";
//     return; 
//   }

//   let regex2 = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

//   if (regex2.test(mail)) {
//     result.textContent = "Valid Email Address";
//   } else {
//     result.textContent = "Invalid Email Address";
//     return;
//   }

//   let regex3 = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[^a-zA-Z\d]).*$/;


//   if (regex3.test(password)) {
//     result.textContent = "Valid Password";
//   } else {
//     result.textContent = "Invalid Password";
//     return;
//   }

//   result.textContent = "All fields are valid ";
//   result.style.color = "green";
// });


//   return {
//     validateUsername: validateUsername,
//     validateEmail: validateEmail
//   };
// }

// function validateFormAsync(username, email) {
//   var validators = createValidator();

//   return new Promise(function(resolve, reject) {
//     setTimeout(function() {
//       if (!validators.validateUsername(username)) {
//         reject(" Username must be at least 5 characters long");
//       } else if (!validators.validateEmail(email)) {
//         reject(" Email must contain '@' and '.'");
//       } else {
//         resolve(" Validation successful!");
//       }
//     }, 1000);
//   });
// }

// async function handleFormValidation(event) {
//   event.preventDefault(); 

//   var username = document.getElementById("username").value;
//   var email = document.getElementById("email").value;
//   var result = document.getElementById("result");

//   try {
//     var message = await validateFormAsync(username, email);
//     result.style.color = "green";
//     result.textContent = message;
//   } catch (error) {
//     result.style.color = "red";
//     result.textContent = error;
//   }
// }

// document.getElementById("myForm").addEventListener("submit", handleFormValidation);



// const people = [
//   {fname : "alice", age:25},
//   {fname : "blice", age:35}, 
//   {fname : "clice", age:45}
// ];

// const NewPeople = people.map(function(people){

// return people.fname;
// })
// console.log( NewPeople);

// const cart = [
//   { id: 1, name: 'Laptop', quantity: 1 },
//   { id: 2, name: 'Phone', quantity: 2 },
//   { id: 3, name: 'Tablet', quantity: 1 }
// ];

// function updateQuantity(cart, productId, newQuantity) {
//   return cart.map(function(item) {
//     if (item.id === productId) {
      
//       return Object.assign({}, item, { quantity: newQuantity });
//     } else {
    
//       return item;
//     }
//   });
// }

// const updatedCart = updateQuantity(cart, 2, 5);

// console.log("Original cart:", cart);
// console.log("Updated cart:", updatedCart);


const numbers = [1, 2, 3, 4, 5];

function incrementNumbers(arr) {
  return arr.map(function(num) {
    return num + 1;
  });
}

const newNumbers = incrementNumbers(numbers);

console.log("Original array:", numbers); 
console.log("New array:", newNumbers);   

