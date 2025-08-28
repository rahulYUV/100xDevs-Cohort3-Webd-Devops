// // promise 
// // most of the time we consume 




//  // promise take callback inside and reduce hte callbackHell
// // const p3 = new Promise(function(resolve, reject) {
// //     setTimeout(function() {
// //         console.log("aync task");
// //         resolve();
// //     }, 1000);
// // });

// // p3.then(function() {
// //     console.log("promise consumed");
// // });

// // const p3 = new Promise(function(resolve, reject){
// //     setTimeout(()=>{
// //         console.log("this is a async code");
// //         resolve();
       
// //     },2000)
// // });
// // p3.then(function(){
// //     console.log("promised consumerd");
// // })



// // new Promise(function(resolve,reject){
// //     setTimeout(()=>{
// //         console.log("this is async code 2");
// //         resolve();
// //     },1000)
// // }).then((   )=>{
// //     console.log("promised 2 consumed ");
// // })

// // const thirdPromise = new Promise(function(resolve,reject){
// //     setTimeout(()=>{
// //         resolve({userName:"rahul",email:"rahul@123.com"});

// //     },1000)
// // })

// // thirdPromise.then((user)=>{
// //         console.log(user);
// //         console.log(user.userName)
// // })


// // new Promise(function(resolve,reject){
// //     setTimeout(()=>{
// //         console.log("we are in seTimeout");
// //         error = false;
// //         // error = true;
// //         if(!error){
// //             resolve({user:"rahulYUv"});
// //         }else{
// //             resolve("error occured");
// //         }

// //     })
// // }).then((obj)=>{
// //     console.log(obj);
// //     console.log(obj.user);
// //     return obj.user
// // })
// // .then((user)=>{
// // console.log(user);
// // })
// // .catch((error)=>{
// //     console.log(error)
// // })


// const promiseFive = new promise(function(resolve,reject){
//     setTimeout(()=>{
//             let error = false;
//             if(!error){
//                 resolve({username:"rahulYUv123"
//                 })
//             }else{
//                 reject("error: js went wrong");

//             }
//     },2000)
// });

// async function consume() {
//    let response =  await promiseFive
//    consume.log(response);
// }

// consume();


// shall we proceed
// express js 
