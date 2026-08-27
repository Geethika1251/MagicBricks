let a="hello";
console.log(a.length); //5


//count vowels
let b="playwright";
let countVowels=null;
for(let i=0;i<b.length;i++){
    if("aeiou".includes(b[i])){
        countVowels+=1;
    }

}console.log(countVowels)//2

//reverse a string 
let str="hello";
console.log(str.split("").reverse().join(""));//1 way
let str1="";
for(let i=str.length-1;i>=0;i--){
    str1=str1+str[i]
}console.log(str1)


//palindrome
let str="madam";
let str1="";
for(let i=str.length-1;i>=0;i--){
    str1+=str[i]
    }
    if(str===str1){
        console.log(true)
    }else {
        console.log(false)
    }

//remove Space
let str="madam mm";
let str1="";
for(let i=str.length-1;i>=0;i--){
    if(str[i]!=" "){
        str1+=str[i]
    }
}console.log(str1)

//



