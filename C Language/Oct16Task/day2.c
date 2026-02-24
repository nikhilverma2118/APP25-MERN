//=> loop with counter

//WAP to find total dividers of 700 between 1 to 50



//.................................................................................................

//WAP to find how many numbers end with 2 between 1 to 100 using counter.
//#include<stdio.h>
//int main(){
//	int i,c=0;
//	for(i;i<=100;i++){
//		if(i%10==2){
//			c++; //use a counter
//		};
//	}
//	printf("%d",c);
//	return 0;
//}

//........................................................................................

//WAP to check a given number is a prime number or not.
//#include<stdio.h>
//int main(){
//	int n,i,c=0;
//	printf("Enter a number to check prime ");
//	scanf("%d",&n);
//	for(i=1;i<=n;i++){
//		if(n%i==0){
//			c++;
//		}
//	}
//	if(c>2){
//		printf("%d is a prime number",n);	
//	}
//	else{
//		printf("%d is not a prime number",n);
//	}
//	else if(n==1){
//		printf("1 is a prime number");	
//	}
//	
//}

//.....................................................................................................

//WAP to input 10 number from user and counter total positive negative and zero

//#include<stdio.h>
//int main(){
//	int i,n,p=0,g=0,z=0;
//	printf("Enter 10 Number : ");
//	for(i=1;i<=10;i++){
//		scanf("%d",&n);
//		if(n>0){
//			p++;
//		}
//		else if(n==0){
//			z++;
//		}
//		else if(n<0){
//			g++;
//		}
//	}
//	printf("you input total %d positive,%d negative %d zero",p,g,z);
//}

//.........................................................................................................

//WAP to input 10 numbers from user and count total even or odd.

#include<stdio.h>
int main(){
	int i,n,p=0,z=0;
	printf("Enter 10 Number : ");
	for(i=1;i<=10;i++){
		scanf("%d",&n);
		if(n%2==0){
			p++;
		}
		else if(n%2!=0){
			z++;
		}
	}
	printf("%d number is even and %d number is odd",p,z);
}





































