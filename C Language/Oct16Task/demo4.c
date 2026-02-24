//digits of number 
//WAP to input a number and
//find total number of digits
//find the number is armstrong number or not 
//find reverse of the number 
//check number is polidrome number or not 
//find sum of square of digits
//find total number od zeros present in number 
//WAP to find to check a number is perfect number or not  => sum of dividers of a no = number
//sum,multi,counting,flag,digit

//........................................................................................................

//find sum of digits
#include<stdio.h>
int main(){
	int n,d ,sum=0;
	printf("Enter a number : ");
	scanf("%d",&n);
	for(;n>0;n=n/10){
		d=n%10;
		sum=sum+d;
		
	}
	printf("%d is the sum of digits",sum);
}















