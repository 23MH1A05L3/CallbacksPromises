function fun1(id,fun2){
  console.log("fun 1 : ",id);
  fun2("23MH1A05L3");
}
function fun2(roll,fun3){
  console.log("fun 2 : The roll number is ",roll);
  
  fun3(["en-1","en-2","en-3"]);
}
function fun3(subId){
  console.log("fun 3 : The sujects of the student are :" ,subId);
}

// fun1("123",fun2(roll,fun3(subId)));
fun1("123",function(roll){
  fun2(roll,function(subId){
    fun3(subId);
  })
});


