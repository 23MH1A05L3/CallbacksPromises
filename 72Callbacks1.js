function fun1(id){
  console.log("fun 1 : ",id);
  // fun2("23MH1A05L3");
  return new Promise((resolve,reject) => {
      resolve("23MH1A05L3")
  })
}
function fun2(roll){
  
  
  // fun3(["en-1","en-2","en-3"]);
  return new Promise((resolve,reject)=>{
    console.log("fun 2 is called");
    resolve("Sub-1");
  })
}
function fun3(subId){
  console.log("fun 3 : The sujects of the student are :" ,subId);
}

// fun1("123",fun2(roll,fun3(subId)));
// fun1("123",function(roll){
//   fun2(roll,function(subId){
//     fun3(subId);
//   })
// });
// fun1("123")

const prom = new Promise((resolve,reject) => {
  if(false){
    resolve("API success");
  }
  else{
    reject("API failed")
  }
})
prom.then((resolve) => console.log(resolve))
    .catch((reject) => console.log(reject))