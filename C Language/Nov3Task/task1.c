

//0 1 2 3 4 5 6 7 8 9 10

//#include<stdio.h>
//int main(){
//	int i;
//	for(i=0; i<=10; i++){
//		printf("%d ",i);
//	}
//	
//}

//---------------------------------------------------------------------------------------------------------

//20 10 5 2 1

//#include<stdio.h>
//int main(){
//	int i;
//	for(i=20; i>=1; i=i/2){
//		printf("%d ",i);
//	}
//	
//}

//----------------------------------------------------------------------------------------------------------------

//1 4 9 16 25 36 49 64 81 100

//#include<stdio.h>
//int main(){
//	int i,n=1;
//	for(i=1; i<=10; i++){
//		printf("%d ",i*i);
//		
//	}
//	
//}

//----------------------------------------------------------------------------------------------------------------

//print odd number 1 to n

//#include<stdio.h>
//int main(){
//	int i,n;
//	printf("Enter a Last Digit Number  :- ");
//	scanf("%d",&n);
//	for(i=1; i<=n; i++){
//		if(i%2!=0){
//			printf("%d ",i);
//		}
//		
//	}
//	
//}

//-----------------------------------------------------------------------------------------------------------------

//WAP to Cheack a given number is a perpect number aur not 
//exam :- 6 :- 1,2,3 = 1+2+3 = 6 yani jab koi number jis jis number divisible hoker uska sum kerney per wahi number but 6 ko add nahi keya jayega aaye to wo number perfect umber hai 

//#include<stdio.h>
//int main(){
//	int i,n=28,sum=0;
//	for(i=1; i<n; i++){
//		if(n%i==0){
//			sum=sum+i;
//		}
//	}
//	if(n==sum){
//		printf("Your number is perfect number ");
//	}else{
//		printf("Your number is not a perfect number ");	
//	}
//}

//--------------------------------------------------------------------------------------------------------------

//15 30 45 60 75 90 => number is divisible by 3 and 5

//#include<stdio.h>
//int main(){
//	int i;
//	for(i=1; i<=100; i++){
//		if(i%3==0 && i%5==0){
//			printf("%d ",i);
//		}
//	}
//}

//---------------------------------------------------------------------------------------------------------------

//fibonacci series
//0+1+1+2+3+5+8+13

//#include<stdio.h>
//int main(){
//	int i,n,x=0,y=1,z;
//	printf("Enter a Number :- ");
//	scanf("%d",&n);
//	for(i=1; i<=n; i++){
//		printf("%d ",x);
//		z=x+y;
//		x=y;
//		y=z;
//	}	
//}

//---------------------------------------------------------------------------------------------------------------

//prime number
//2=1,2=prime number 
//4=1,2,4=not prime
//yani jo number khud sey aur 1 sey divisible ho wo prime number hai but bich mey kisi 3 number sey divisible na ho 

//#include<stdio.h>
//int main(){
//	int i,n=4 ,count=0;
//	for(i=1; i<=n; i++){
//		if(n%i==0){
//			count++;
//		}	
//	}
//	if(count==2){
//		printf("Your number is prime");
//	}else{
//		printf("Your number is not a prime");
//	}
//}

//----------------------------------------------------------------------------------------------------------------

//2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97

//#include<stdio.h>
//int main(){
//	int i ,count,j;
//	for(i=1; i<=100; i++){
//		count=0;
//		for(j=1; j<=i; j++){
//			if(i%j==0){
//				count++;
//			}
//		}
//		if(count==2){
//			printf("%d ",i);
//		}	
//	}
//	
//
//}

//----------------------------------------------------------------------------------------------------------

//Print All prime number between 1 to n.

//#include<stdio.h>
//int main(){
//	int i ,count,j,n;
//	printf("Enter a Number :- ");
//	scanf("%d",&n);
//	for(i=1; i<=n; i++){
//		count=0;
//		for(j=1; j<=i; j++){
//			if(i%j==0){
//				count++;
//			}
//		}
//		if(count==2){
//			printf("%d ",i);
//		}	
//	}
//	
//
//}

//--------------------------------------------------------------------------------------------------------------
//1 to 100 perfect number .

//#include<stdio.h>
//int main(){
//	int i,j,sum;
//	for(i=1; i<=100; i++){
//		sum=0;
//		for(j=1; j<i; j++){
//			if(i%j==0){
//				sum+=j;
//			}
//		}
//		if(sum==i){
//			printf("%d ",i);
//		}
//		
//	}
//	
//}

//---------------------------------------------------------------------------------------------------------------
//
//    *
//   ***
//  *****
// *******
//*********
// *******
//  *****
//   ***
//    *

//#include<stdio.h>
//int main(){
//	int i,s,a=4,j,b=1;
//	for(i=1;i<=9;i++){
//		//space loop
//		for(s=1;s<=a;s++){
//			printf(" ");
//		}
//		if(i<5){
//			a=a-1;
//		}
//		else{
//			a=a+1;
//		}	
//		//start loop
//		for(j=1;j<=b;j++){
//			printf("*");
//		}
//		if(i<5){
//			b=b+2;
//		}
//		else{
//			b=b-2;
//		}
//
//		printf("\n");
//	}
//}

//-----------------------------------------------------------------------------------------------------------------
//   	  1
//      1 2 3
//    1 2 3 4 5
//  1 2 3 4 5 6 7
//1 2 3 4 5 6 7 8 9
//  1 2 3 4 5 6 7
//    1 2 3 4 5
//      1 2 3
//        1

//#include<stdio.h>
//int main(){
//	int i,s,a=4,j,b=1;
//	for(i=1;i<=9;i++){
//		//space loop
//		for(s=1;s<=a;s++){
//			printf("  ");
//		}
//		if(i<5){
//			a=a-1;
//		}
//		else{
//			a=a+1;
//		}	
//		//start loop
//		for(j=1;j<=b;j++){
//			printf("%d ",j);
//		}
//		if(i<5){
//			b=b+2;
//		}
//		else{
//			b=b-2;
//		}
//
//		printf("\n");
//	}
//}

//--------------------------------------------------------------------------------------------------------------

//        A
//      A B C
//    A B C D E
//  A B C D E F G
//A B C D E F G H I
//  A B C D E F G
//    A B C D E
//      A B C
//        A

//#include<stdio.h>
//int main(){
//	int i,s,j;
//	int a=4,b=1;
//	for(i=1;i<=9;i++){
//		//space loop
//		for(s=1;s<=a;s++){
//			printf("  ");
//		}
//		if(i<5){
//			a=a-1;
//		}
//		else{
//			a=a+1;
//		}	
//		//start loop
//		for(j=1;j<=b;j++){
//			printf("%c ",j+64);
//		}
//		if(i<5){
//			b=b+2;
//		}
//		else{
//			b=b-2;
//		}
//
//		printf("\n");
//	}
//}

//----------------------------------------------------------------------------------------------------------------------------------------------

//1
//2 2
//3 3 3
//4 4 4 4

//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=1;i<=4; i++){
//		for(j=1; j<=i; j++){
//			printf("%d ",i);
//		}
//		printf("\n");
//	}
//	
//}

//----------------------------------------------------------------------------------------------------------------
//
//  	  1
//      2 3
//    3 4 5
//  4 5 6 7

//#include<stdio.h>
//int main(){
//	int i,j,s,a=4;
// 
//	for(i=1; i<=4; i++){
////		for space
//		for(s=i; s<=a; s++){
//			printf("  ");
//		}
//		for(j=i; j<=2*i-1; j++){
//			printf("%d ",j);
//		}
//		
////		for star
//		for(j=i-1; j>=i; j--){
//			printf("%d ",j);
//		}
//		
//		printf("\n");
//		 
//	}
//}

//------------------------------------------------------------------------------------------------------------------

// 		  1
//      2 3 2
//    3 4 5 4 3
//  4 5 6 7 6 5 4

//#include<stdio.h>
//int main(){
//	int i,j,s,a=4;
// 
//	for(i=1; i<=4; i++){
////		for space
//		for(s=i; s<=a; s++){
//			printf("  ");
//		}
//		for(j=i; j<=2*i-1; j++){
//			printf("%d ",j);
//		}
//		
////		for star
//		for(j=2*i-2; j>=i; j--){
//			printf("%d ",j);
//		}
//		
//		printf("\n");
//		 
//	}
//}


//-------------------------------------------------------------------------------------------------------------

//A
//B B
//C C C
//D D D D

//#include<stdio.h>
//int main(){
//	char i,j;
//	for(i=1;i<=4; i++){
//		for(j=1; j<=i; j++){
//			printf("%c ",i+64);
//		}
//		printf("\n");
//	}
//	
//}

//--------------------------------------------------------------------------------------------------------------

//A
//B C
//D E F
//G H I J

//#include<stdio.h>
//int main(){
//	char i,j,n=1;
//	for(i=1;i<=4; i++){
//		for(j=1; j<=i; j++){
//			printf("%c ",n+64);
//			n++;
//		}
//		printf("\n");
//	}
//	
//}

