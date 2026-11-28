let num=153;
let Temp;
temp=num;
let sum=0;
while(num>0){
    digit=num%10;
    sum=sum+digit*digit*digit;
    num=Math.floor(num/10);
}
if(temp==sum)
console.log("amstrong");
else
    console.log("not a amstrong");