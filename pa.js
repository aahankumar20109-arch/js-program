let num=121
let temp;
let rev=0;
temp=num;
while(num>0){
    digit=num%10;
    rev=rev*10+digit;
    num=Math.floor(num/10);
}
if(temp==rev)
    console.log("paindrome");
else
console.log("not a palindrome");