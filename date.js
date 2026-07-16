// // let a = new Date(2003,8,28,10,20,20)
// // console.log(a);


// // let dob=prompt('Enter Your dob')

// // let age = new Date().getFullYear() - dob.getFullYear();
// // console.log(age);


// // let today=new Date() 
// // console.log(today.getDate());    
// // console.log(today.getMonth());   
// // console.log(today.getFullYear());
// // console.log(today.getHours());   
// // console.log(today.getMinutes()); 
// // console.log(today.getSeconds()); 


// let dob = new Date(prompt("Enter DOB (YYYY-MM-DD):"));
// let age = new Date() - dob;

// console.log(Math.floor(age / (1000 * 60 * 60 * 24 * 365.25)));



// let a =setTimeout(()=>{
//     console.log('hello');
    
// },4000);
// console.log(a);
// if (true) clearTimeout(a);

// let cout=5
// let b= setInterval(()=>{
//     console.log(count);
//     count--;
//     if (count--){
//         clearInterval(b)
//     }
// },1000);
// console.log(b);



// function cafeMaking(workflo){
//     console.log('cafeMaking');
//     setTimeout(() => {
//         console.log('workflo');
        
        
//     }, 1000);
    
// }
// function workflo(caf) {
//       console.log('preparing cof');
          
// }

// console.log(workflo);


async function data(params) {
    
try{

const a= await fetch ('https://jsonplaceholder.typicode.com/posts')
const response= await jdata.json()
console.log(response[0].title);

}catch (error){
 console.log(error);
}
}
data()



// Geolocation

// window.navigator.geolocation.getCurrentPosition((a)=>{
//     console.log(`latitude is ${a.coords.latitude} and longitude is ${a.coords.longitude}`);
    
// })

// local storage

localStorage.setItem('job','webdev')



