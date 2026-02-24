//for loop-addition of values in the loop 
//WAP to calculate the sum of square of first 10 natural number
//WAP to find factorial of a number 
//WAP to calculate n^4
//WAP to 

//.......................................................................... 

//=> WAP to print the addition of first 10 natural numbers
//#include<stdio.h>
//int main(){
//	int i,sum=0;
//	for(i=1;i<=10;i++){
//		sum=sum+i;
//using compound assign operator
//		sum+=i;
//	}
//	printf("sum of first 10 natural number is %d",sum);
//}

//...........................................................................

//=> WAP to print the multiplication of first 10 natural number
//#include<stdio.h>
//int main(){
//	int i,mul=1;
//	for(i=1;i<=10;i++){
//		mul=mul*i;
//	}
//	printf("Multiply of first 10 natural number is %d",sum);
//}

//...............................................................................

//=> WAP to find factorial number 

//#include<stdio.h>
//int main(){
//	int i,fact=1;
//	for(i=1;i<=5;i++){
//		fact=fact*i;
//	}
//	printf("%d",fact);
//	
//	return 0;
//}

//............................................................................................

//WAP to find n^m = 2^5
//int main(){
//	int i,m,n,fact=1;
//	
//	printf("Enter the base value :-");
//	scanf("%d",&n);
//	
//	printf("Enter the power value :-");
//	scanf("%d",&m);
//	
//	for(i=1;i<=m;i++){
//		fact=fact*n;
//	}
//	printf("%d",fact);
//	
//	return 0;
//}

//.......................................................................................................

//WAP to find n^5
//#include <stdio.h>
//int main(){
//	int n,i,mul=1;
//	printf("Enter a base value :- ");
//	scanf("%d",&n);
//	for(i=1;i<=5;i++){
//		mul=mul*n;
//	}
//	printf("%d",mul);
//}

//...................................................................................................
//WAP to find multiplication of numbers present in table of 2
#include <stdio.h>
int main(){
	unsigned i,mul=1;
	for(i=2;i<=20;i=i+2){
		mul=mul*i;
	}
	printf("%lu",mul);
}

.....................................................................................












