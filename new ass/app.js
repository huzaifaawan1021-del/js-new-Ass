// Math Method 
// 1.
// var int = +prompt("enter any positive integar")
// console.log("number" , int);
// console.log("round off value" ,  Math.round(int));
// console.log("floor value is", Math.floor(int) );
// console.log("ceil value is", Math.ceil(int));

// 2.
// var neg = +prompt("enter any negative floating point number")
// console.log('number', neg);
// console.log('round off value', Math.round(neg));
// console.log('floor value', Math.floor(neg));
// console.log('ceil value', Math.ceil(neg));

// 3.
// var abs = +prompt("enter any number")
// console.log("absolute value of " , abs , "is" , Math.abs(abs));

// 4.
// var ran = Math.floor(Math.random()*10)+1
// console.log(ran);

// 4.
// var num = Math.floor(Math.random()*100)+1
// console.log(num);

// 5.
// let a = Math.floor(Math.random()*2)+1
// if(a === 1){
//     console.log("Random Dice Value Head");

// }else{
//     console.log("Random Dice Value Tails");

// }

// Q6
// let val = Math.floor(Math.random()*6)+1
// console.log(`Random Dice Value ${val}`);

// Q7
// var num = Math.floor(Math.random() * 10) + 1
// var num2 = +prompt("Enter the Number From 1 to 10")
// if (num == num2) {
//     alert("Congratulation")
// } else {
//     alert(`Try Again`)
// }

// Q8
// var user = prompt("enter your weigth")
// var usr = parseFloat(user)
// console.log(user ,"kg");




// Date Methods
// 1.
// var date = new Date()
// console.log(date);

// 2.
// var month = new Date().getMonth()+1
// console.log(month);
// 2.
// var month = ["January ","Feburary","March","April ","May","June","July ","August","September","October ","November","Dcember",]
// var mon = new Date().getMonth()   // 11
// console.log(month[mon]);
//  console.log(month[11]);

// // 3.
// var days = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"]
// var day = new Date().getDay() 
// console.log(days[day].slice(0,3));


// 4.
// let a = new Date().getDay();  // 0 6
// if (a === 6 && a === 0) {
//     alert(`It's Funday`)
// } else {
//     alert(`It's Working Day`)
// }

// 5.
// let n = new Date().getDate()
// if (n <= 15) {
//     alert(`Fist Fifteen Days of Month`)
// } else if (n >= 16) {
//     alert(`Last Days of Month`)
// }

// 13.
// let u = +prompt("enter your age")
// let n = new Date().getFullYear()
// console.log("Your age is ", u);
// console.log("Your birth year is", n-u);

// 7.
// let d = new Date().getHours()
// if(d>=12){
//     alert(`It's Pm`)
// }else{
//     alert(`It's Am`)
// }

// 6.
// let a = new Date()
// let d = new Date().getTime()  // MilliSeconds
// let s = Math.floor(d/(1000*60))  // Minutes
// console.log("Current Date :", a);
// console.log("Elapsed miliseconds since January 1 ,1970:",d);
// console.log("Elapsed minutes since January 1 ,1970:",s);

// 7.
// let currDate = new Date()  
// // console.log(currDate);

// let hunYear = currDate.getFullYear() // 2025
// currDate.setFullYear(hunYear-100)

// console.log(`Current Date: ${new Date()}`);
// console.log(`100 Years Back: ${currDate}`);

// let laterDate = new Date("Thu Dec 31 2020 00:00:00")
// console.log(laterDate);
// 
// let d = new Date()
// let a = new Date("Thu Feb 1 2026 10:14:22")
// let c = a-d
// console.log(`${Math.floor(c/(1000*60*60*24))} days have passed since 1st Ramdan,2026`);

// let n = new Date("17 Dec 2025").getTime()
// let a = new Date("15 feb 2015").getTime()
// // console.log((a-n)/1000);
// console.log(`On Refernce Date ${new Date("17 Dec 2025")} ${(n-a)/1000} seconds has passed since beginning 2015`);


// let dt = new Date()
// dt.setHours(dt.getHours()-1)

// console.log(`Current Date ${new Date()}`);
// console.log(`1 Hour Ago Date ${dt}`);

// let n = new Date()
// n.setFullYear(n.getFullYear()-100)

// console.log(`Current Year : ${new Date()}`);
// console.log(`100 Years Back : ${n}`);


// let cName = prompt("Enter your Name")
// let mName = prompt("Enter Month")
// let units = +prompt("Enter Units")
// let charges = 16;
// let surCharge = 350
// console.log(`
//     Customer Name : ${cName}
//     Month : ${mName}
//     Number of Units : ${units}
//     Charges Per Unit : ${charges}
//     Net Amount Payable (within Due Date ) : ${units * charges}
//     Late Payment Surcharge :  ${surCharge}   
//     Gross Amount Payable (after Due Date) : ${units * charges + surCharge}
//     `);















// let days =



// let laterDate = new Date().getMonth()
// console.log();






