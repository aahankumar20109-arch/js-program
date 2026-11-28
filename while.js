/*let i=1;
while(i<=5){
console.log(i);
i++;
}*/
/* in javascript it will give the decimal numbers also
so wee need to use math.floor so that we can get the whole number witout the decial
spy number is the addition and multiplycation all are same*/
let num=234;
let sum=0;
let mul=1;
while(num>0)
{
    let digits=num%10;
    sum=sum+digits;
    mul=mul*digits;
    num=Math.floor(num/10);
}
console.log("sum is",sum);
console.log("mul is",mul);
if(sum==mul)
console.log("spy numbers");
else
    console.log("not a spy numbers");