//starting point is not constant
//WAP to print even number between n to 100 where n<100
//wap to print all odd numbers between n to 100
//wap to print all number within a given range n to m
//wap to print square of all numbers between n to m
//wap to print all numbers that is divisible by 7 between n to 1000
#include<stdio.h>
int main(){
	int i;
	printf("Enter a starting number :- ");
	scanf("%d",&i);
	for(i;i<=100;i=i+1){
		if(i%2==0){
			printf("%d\t",i);
		}
	}
} 
