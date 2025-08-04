

// 1.Swap Two Variables

function swapNum(){
    num1=document.getElementById("inp1");
    num2=document.getElementById("inp2");
    let num3=num1.value;
    num1.value=num2.value;
    num2.value=num3;}
    


//2.Check if a Number is Odd or Even
function EvenOdd( ){
   let  Ticketnum=document.getElementById("ticket Number");
   let num=parseInt(Ticketnum.value);
   section=""
    if (num %2===0){
        section="Your Ticket Num is even and Belong to  section A";
    }else{
        section= "Your Ticket Num is Odd and  Belong to  section B";

    }
    document.getElementById("result").textContent=section;

}



//3. Factorial of a Number

function factNum(){
   let  Number=document.getElementById("yourNumber");
   let Num=parseInt(Number.value);
   let factresult=1;


   if (Num <0){
       document.getElementById("fact").textContent="Invalid num";
       return;
   }
   if (Num===0 || Num===1){
      factresult=1;
   }
    for (let i=2; i<=Num;i++){
     factresult=factresult*i;
    }
   

   document.getElementById("fact").textContent=factresult;
}

//4.Palindrome Check

//TO DO



//5.Find the Largest of Three Numbers
//sol1: Math.max(num1, num2);
//sol2: by the next function
function largestNum(){
    let number11=document.getElementById("in1");
    let number1=parseInt(number11.value)

    let number22=document.getElementById("in2");
    let number2=parseInt(number22.value)

    let number33=document.getElementById("in3");
    let number3=parseInt(number33.value)
      if (isNaN(number1) || isNaN(number2) || isNaN(number3)) {
        document.getElementById("maxresult").textContent = " Please enter valid numbers in all fields.";
        return;
    }
    let maxresult='';

    let max;
    if(number1>= number2 && number1>=number3){
        max=number1;
        maxresult=`Max number is number1, which equals ${number1}`;

    }else if(number2>= number1 && number2>=number3 ){
        max=number2;

        maxresult=`Max number is number2, which equals ${number2}`;


    }else 
    {   max=number3;

        maxresult=`Max number is number3, which equals ${number3}`;
    }
    
    document.getElementById("maxresult").textContent=maxresult;
    return max;



}

//6.Fibonacci Sequence
function fibonacciSequence() {
    let length=document.getElementById("length");
    length=parseInt(length.value)
    message=''
    let numbers = [0,1];
    for (let i = 2; i <length; i++) {
    customerpurchaseID
        numbers.push(numbers[i-1]+ numbers[i-2])
    

  }
  message=`Your fibonacciSequence is:  ${numbers.join(", ")}`;
  document.getElementById("msg").textContent=message
}
//7. Rewards(Sum of digits)
function SumOfDigits(){
    let id=document.getElementById("customerpurchaseID");
    id=id.value.trim();
    let sum=0;
    let Arrayofdigits=id.split("").map(Number);
    for (let i=0;i< Arrayofdigits.length;i++){
        sum+=Arrayofdigits[i]
    }
    let msgresult=`Sum of your id is: ${sum}`
     document.getElementById("sum").textContent=msgresult
    }


//8. Prime number
function Isprime(){
  let min=parseInt(document.getElementById("minValue").value); 
  let max=parseInt(document.getElementById("maxValue").value); 
let  primeResult=''
  min = Math.ceil(min);
  max = Math.floor(max);
  let Mynumber =Math.floor(Math.random() * (max - min + 1)) + min;
  if (Mynumber<=1) {

   primeResult=` Generative Number ${Mynumber}is NotPrime`; //return false;
    }
  if(Mynumber<=3) {

   primeResult=` Generative Number ${Mynumber}is Prime`; //return false;
}
  if (Mynumber % 2 === 0 || Mynumber % 3 === 0)  {
    primeResult=` Generative Number ${Mynumber}is NotPrime`; //return false;
  }  else {
    let isPrime = true;
    for (let i = 5; i * i <= Mynumber; i += 6) {
      if (Mynumber % i === 0 || Mynumber % (i + 2) === 0) {
        isPrime = false;
        break;
      }
    }
    primeResult = `Generated Number ${Mynumber} is ${isPrime ? 'Prime' : 'Not Prime'}`;
  }

  document.getElementById("PrimReslut").textContent = primeResult;
}

//9. Reverse a String
function ReverseString(){
    let string = document.getElementById("GuessTheWord").value;
    let Reversedmessage =''
    reversedString=string.split("").reverse().join("");
    Reversedmessage =` Reversed word is: ${reversedString}`
    document.getElementById("Revmsg").textContent=Reversedmessage 

}

//10.Find the Factorial of a Number Using a Loop
//this exercise same as exercise 3


//11.Compute GCD
/*Euclidean Algorithm:
Divide: Divide the larger number (a) by the smaller number (b) and find the remainder (r).
Replace: If the remainder is 0, the GCD is the smaller number (b). If the remainder is not 0, 
replace the larger number (a) with the smaller number (b) and the smaller number (b) 
with the remainder (r).
Repeat: Repeat steps 1 and 2 until the remainder is 0. */

function GCD(){
    let lNumber=parseInt(document.getElementById("xNum").value);
    let sNumber=parseInt(document.getElementById("nNum").value);
    let divisionresult=''
    let reminder=0
    // finding maxnum
    let max=Math.max(lNumber, sNumber);
    let min=Math.min(lNumber, sNumber);
    /*if ( max%min===0){
        divisionresult=`  GCD is ${min}` 
    }*/
    while(min!=0){
        reminder=max%min
        max=min
        min=reminder

    }
    divisionresult=` GCD is ${max}` 
    document.getElementById("GCDD").textContent=divisionresult
}

//12. perfect number
function FindPerfect(){
    let fnumber = parseInt(document.getElementById("Fnum").value);
    let divs=[];
    let sum=0;
    //let senumber = parseInt(document.getElementById("senum").value);
    /*a.To compute the divisors of a number, follow these steps:
Iterate from 1 up to the square root of the number:
For a given number 'n', loop through integers 'i' starting from 1 up to
 and including the square root of 'n'.
Check for divisibility:
In each iteration, check if 'n' is perfectly divisible by 'i' (i.e., n % i == 0). 
Identify divisors:
If 'i' divides 'n' evenly, then 'i' is a divisor.
Additionally, 'n / i' is also a divisor.
Handle perfect squares:
If 'i * i' equals 'n' (meaning 'i' is the square root of 'n'), then 'i' and
 'n / i' are the same number, 
 so only add 'i' once to the list of divisors to avoid duplicates.*/

    let squareRoot = Math.floor(fnumber / 2);;
    for(let i=1; i<= squareRoot;i++){
            if (fnumber % i === 0) {
            divs.push(i);
            sum += i;
        }
    }

    let IsPerfect = '';
    if (sum === fnumber) {
        IsPerfect = `${fnumber} is a Perfect Number. Divisors: ${divs.join(", ")}`;
    } else {
        IsPerfect = ` ${fnumber} is NOT a Perfect Number. Divisors: ${divs.join(", ")}`;
    }

    document.getElementById("perf").textContent = IsPerfect;
}

//13.Find the LCM of Two Numbers
/*1. find LCD BY Euclidean Algorithm:
Divide the larger number by the smaller number and find the remainder. 
Replace the larger number with the smaller number, and the smaller number with the remainder. 
Repeat the process until the remainder is 0. 
The last non-zero remainder is the GCD. */
/*2. compute LCM==(max1 * min1) / GCD;
*/

function LCM(){
    let MNumber=parseInt(document.getElementById("MNum").value);
    let MMNumber=parseInt(document.getElementById("MMNum").value);
    let divisionresult1=''
    // Save original inputs before modifying
    let a = MNumber;
    let b = MMNumber;
   
    while(b!=0){
       let reminder=a%b
        a=b
        b=reminder

    }
    let GCD=a;
    let lcm=(MNumber * MMNumber) / GCD;
    document.getElementById("LCMresult").textContent = 
        `The buses will arrive together every ${lcm} minutes.`;

    //divisionresult1=` LCD is ${min1}` 
   // document.getElementById("GCDD").textContent=divisionresult1
}

//14. check duplicate number
function checkDuplicate(){
    let phoneNumber=document.getElementById("Phone").value;
    let pnums=phoneNumber.split(",").map(p => p.trim()).filter(p => p !== "");
    let uniqueN=[...new Set(pnums)];// Remove duplicates using Set
    
    document.getElementById("Dupresult").textContent = 
        `Cleaned list is: ${uniqueN.join(", ")}`;
}

//15. sum of items in array
let priceArray=[];
function SumOfItems(){
    
    let price1=parseFloat(document.getElementById("price1").value.trim());
    if (!isNaN(price1)){
        priceArray.push(price1)
    
    let total = priceArray.reduce((sum, current) => sum + current, 0);
    document.getElementById("Plist").textContent=`PriceArray: ${priceArray.join(", ")}`;
    document.getElementById("PSum").textContent=`Sum: ${total.toFixed(2)}`;
    }
}

//16. largest number in array

let array=[123, 50,400,23,4]
function MaxElement(){
    newNum=parseInt(document.getElementById("Newsteps").value);
    if(!isNaN(newNum)){
        array.push(newNum);
    
        let maxEle=Math.max(...array);
        document.getElementById("maxEl").textContent=`maxElement: ${maxEle}`;


    }
}
//17. Find the Minimum Number in an Array


let exparray=[123, 50,400,23,4]
function MinElement(){
    let newNum=parseInt(document.getElementById("Newexp").value);
    if(!isNaN(newNum)){
        exparray.push(newNum);
    
        let minEle=Math.min(...exparray);
        document.getElementById("minEl").textContent=`minElement: ${minEle}`;


    }
}

//18. Find the Common Elements Between Two Arrays
let watchList1 = [123, 434, 56, 6564, 456];
let watchList2 = [434, 560, 664, 46, 56];

function FindCommonNum() {
    let userInp = parseInt(document.getElementById("input1").value);
    let userInp2 = parseInt(document.getElementById("input2").value);

    if (!isNaN(userInp)) watchList1.push(userInp);
    if (!isNaN(userInp2)) watchList2.push(userInp2);

    let CommonArray = [];

    for (let it = 0; it < watchList1.length; it++) {
        for (let it2 = 0; it2 < watchList2.length; it2++) {
            if (watchList1[it] === watchList2[it2] && !CommonArray.includes(watchList1[it])) {
                CommonArray.push(watchList1[it]);
            }
        }
    }

    document.getElementById('Common').textContent = 
        `Common numbers are: ${CommonArray.join(", ")}`;
}

//19. Count the Occurrences of a Value in an Array

countArray=[453,3216,879,90,3216,879]
function countRecu(){
    let count=0;
    let userVal = parseInt(document.getElementById("inputVal").value);

    for( let ix=0;ix<countArray.length;ix++ ){
        if (countArray[ix]===userVal){
            count++;
        }
    }
    document.getElementById('Count').textContent = 
        `The number ${userVal} appears: ${count}`;
}


//20. Find the Index of an Element in an Array
songsList=['hakl','gSSls','aGS','Sa','JO']
function FindIndex(){
    let searchInput=document.getElementById("SongName").value.trim();
    //for (let is=0; is<songsList.length;is++){

    const index = songsList.indexOf(searchInput);
     if (index !== -1) {//if the song is not found (index = -1).
        document.getElementById("indx").textContent = `Index of the song is: ${index}`;
    } else {
        document.getElementById("indx").textContent = `Song not found.`;
    }
}
//21.Sort an Array in Ascending Order

let asaaray = [80, 90, 30, 20, 10, 100, 120];

function ascendingOrder() {
    asaaray = asaaray.sort((a, b) => a - b);
    document.getElementById("asc").textContent = `Array after ascending order is ${asaaray.join(",")}`;
}

//22.convert string into array

function StringToArray(){
    let MyInput=document.getElementById("MyWord").value;
     let words = MyInput.split(",").map(word => word.trim()); // لإزالة الفراغات الزائدة
    document.getElementById("st").textContent = `Array of strings is: [${words.join(", ")}]`;
}


//23. convertr array of char into string
let char=['M','y','n','a','m','e']

function charToString(){
    MyString=char.join('');
    document.getElementById("ch").textContent = `Array of strings is: ${MyString}`;


}

//24. Find the Length of a String
function lengthOfString(){
        let biostring=document.getElementById("Mybio").value;
        let l=biostring.length;
        document.getElementById("bi").textContent = `length of bio is: ${l}`;

}
//25. convert stringto uppercase
function UpperString(){
        let title=document.getElementById("title").value;
        let up=title.toUpperCase();
        document.getElementById("show").textContent = `string after converting to uppercase is ${up}`;

}
//26. convert String into lowercase
function lowerString(){
         let productName=document.getElementById("pro").value;
        let low=productName.toLowerCase();
        document.getElementById("showl").textContent = `string after converting to uppercase is ${low}`;

}
//27. check if post containd specific word
function searchInside() {
    let post = document.getElementById("po").value.toLowerCase(); // تحويل النص كله إلى lowercase
    let search = post.includes("religious"); // البحث عن الكلمة بعد تصغير الحروف

    let msg;
    if (search) {
        msg = "I found the word 'Religious'.";
    } else {
        msg = "I can't find the word 'Religious'.";
    }

    document.getElementById("In").textContent = msg;
}

//28. Remove Whitespace from a String

function noSpaceString(){
        let usrName=document.getElementById("usrname").value;
        let nowhite=usrName.replace(/\s+/g, ""); // يزيل كل الفراغات;
        document.getElementById("w").textContent = `string after delete all white spaces ${nowhite}`;

}       

//29. Get the Character at a Specific Index in a String
function Getcharcter(){
    let txt=document.getElementById("txt").value;
    let retieve=txt.at(10); 
    document.getElementById("re").textContent = `charcter in the 11th index is ${retieve}`;


}
//30. Check if a String Starts with a Specific Substring
function lookingSubstring(){
    let fulltxt=document.getElementById("email").value;
    //let checkstart=fulltxt.startsWith("@"); 
    let show;
    if(fulltxt.includes("@") && fulltxt.indexOf("@") > 0)
        {
        show='This email start with correct charcters user@ '}
    else{ 
        show='This email doesnt start with correct charcters user@, please write correct email address '}
    document.getElementById("s").textContent = show;


}

//31. Check if a String Ends with a Specific Substring

function lookingSubstringEnd(){
    let filename=document.getElementById("name").value;
    let end='.jpg'
    let show1;
    if(filename.endsWith(end))
        {
        show1='This file name with correct end .jpg'}
    else{ 
        show1='This file name doesnt end with correct extension, please write like this:filename.jpg '}
    document.getElementById("s1").textContent = show1;


}
//32. Extract a Substring from a String
function subStr() {
    let messagetxt = document.getElementById("ms").value.trim();
    let start = messagetxt.substr(0, 3);
        document.getElementById("sst").textContent = `The first 3 characters are: "${start}"`;
}

//33. Create a Countdown Timer
const startingminates=10;
let time=startingminates*60;
setInterval(Countdown,1000);

function Countdown(){
    /*var seconds=60;
    countDiv= document.getElementById("countdown");*/
   
   const countEl=document.getElementById("countdown");
   const minutes=Math.floor(time/60);
   let seconds=time%60;
   seconds= seconds<10? '0'+seconds :seconds;
   countEl.innerHTML=`${minutes}: ${seconds}`
   time--;


}

//34. Random Number Between Two Values
function GenerateRandomly(){
  let min=parseInt(document.getElementById("minvalue").value);
  let max=parseInt(document.getElementById("maxvalue").value);

  min = Math.ceil(min);
  max = Math.floor(max);
  Random=Math.floor(Math.random() * (max - min + 1)) + min;
  document.getElementById("Random").textContent=` Random value between ${min} and ${max} is:${Random}`
}
//35. Convert a Number to a String 
function convertToStr() {
    let age = parseInt(document.getElementById("age").value);
   // let numAge = Number(age); // تحويل المدخل إلى رقم أولاً
    let str = age.toString(); // ثم نحوله إلى نص

    document.getElementById('ma').textContent = `Your age in string is: "${str}"`;
}
//36. Convert a String to a Number
function convertToNum() {
    let amount = document.getElementById("amount").value;
    let amnumber = Number(amount); // تحويل المدخل إلى رقمً

    document.getElementById('am').textContent = `Your amount as a number is: ${amnumber}`;
}

//37. Get the Current Date and Time
function GetCurrentDateTime(){
    const now = new Date();
    //for date
    const year=now.getFullYear();//year
    const month=now.getMonth( )+ 1; // getMonth() returns 0-11, so add 1 for actual month number
    const day=now.getDate();//day
    //for time
    const sec=now.getSeconds();
    const min=now.getMinutes();
    const hours=now.getHours();
    document.getElementById("Date").textContent=` Current Date is: ${year}/${month}/${day}`;
    document.getElementById("Time").textContent=` Current Time is: ${hours}:${min}:${sec}`;

}
//38. Get the Day of the Week
function GetDay(){
    const now = new Date();
    const Days=["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    tday=Days[now.getDay()];
    document.getElementById("Gday").textContent = ` The day is: ${tday}`;

}
//39. Check if an Array Contains a Specific Element

function CheckproductID(){
     currentids=[123,321,790,678]
     let id=parseInt(document.getElementById("pid").value);
     let ser=currentids.includes(id);
     if(ser){
        document.getElementById('si').textContent=` This id ${id} exist` 
     }else{        
        document.getElementById('si').textContent=` This id ${id} doesnt exist` 
}
}

//40. Find the Length of an Array

function lengthOfArray(){
    let MyArray=[123,'sads',89,'sdhj','dsd']
    len=MyArray.length;
    document.getElementById("le").textContent=` length of array [${MyArray}] is: ${len}`;
}
