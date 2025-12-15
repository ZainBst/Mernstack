/* variables vs constants
let allows updation "username="asha"
const doesnt ie: site="mysite" returns error */
let username="rahul";                                  
const site ="MyApp";

console.log("user:",username);
console.log("website:",site);
/* arrow functions */
const greet = (name) => {
    return `Hello, ${name}`;
};
console.log(greet(username));
/* template literals */
let age = 25;
let message = `User ${username} is ${age} years old.`;
console.log(message);
/* object destructuring */
const student = {
    roll: 101,
    course: "MERN",
    city:"Hyderabad"
};

const {roll, course} = student;
console.log("Roll: ",roll);
console.log("Course: ",course);

const colors=["red","green","blue"];
const[firstColor]=colors;
console.log("primary color:",firstColor);

/* spread operator */
const backend=["NodeJS","MongoDB"];
const frontend=["HTML","CSS","ReactJS"];
const fullstack=[...frontend,...backend];
console.log("Fullstack tools:",fullstack);
const calculateTotal=(...prices)=>{
    const total=prices.reduce((sum,value)=>sum+value);
    return total;};
console.log("total amount:",calculateTotal(100,200,150));    

function loadpage(callback){
    console.log("Loading page...");
    callback();
}
loadpage(()=>{
    console.log("page loaded!");
});


/* promises */
const payment = new Promise((resolve,reject)=>{
    let success=true;
    if(success){
        resolve("Payment successful");
    }else{
        reject("Payment failed");
    }
});
payment
  .then((res) => { console.log(res); })
  .catch((err) => { console.log(err); });

/* async await */

async function fetchData(){
    try{
        let response = await new fetch('https://jsonplaceholder.typicode.com/posts/1');
        let users=await response.json();
        console.log("User data:",users);
    }
    catch(error){
        console.log("Error:",error);                    
    }
}
fetchData();

/* event handling  */
document.getElementById("btn").addEventListener("click",()=>{
    alert("Button clicked!");
});

const order = {
    id: 1,
    item: "Laptop"};
const jsonString = JSON.stringify(order);
const parsed = JSON.parse(jsonString);
console.log("JSON String:",jsonString);
console.log("Parsed Object:",parsed);   
