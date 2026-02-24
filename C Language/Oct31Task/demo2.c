//WAP to print following patterns .

//12345
//12345
//12345
//12345

//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=1;i<=5;i++){
//		for(j=1;j<=5;j++){
//			printf("%d ",j);
//		}
//		
//		printf("\n");
//	}
//}

//---------------------------------------------------------------------------------------------------------------
//12345
//23456
//34567
//45678
//56789

//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=1;i<=5;i++){
//		for(j=i; j<=i+5; j++){
//			printf("%d",j);	
//		}
//		printf("\n");
//	}
//}

//----------------------------------------------------------------------------------------------------

//55555
//44444
//33333
//22222
//11111

//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=5;i>=1;i--){
//		for(j=1;j<=5;j++){
//			printf("%d ",i);
//		}
//		
//		printf("\n");
//	}
//}

//----------------------------------------------------------------------------------------------------

//ABCDE
//ABCDE
//ABCDE
//ABCDE
//ABCDE

//#include<stdio.h>
//int main(){
//	char i,j;
//	for(i=1;i<=5;i++){
//		for(j=65;j<=69;j++){
//			printf("%c ",j);
//		}
//		printf("\n");
//	}
//}

//------------------------------------------------------------------------------------------------------

//AAAAA
//BBBBB
//CCCCC
//DDDDD
//EEEEE

//#include<stdio.h>
//int main(){
//	char i,j;
//	for(i=65;i<=69;i++){
//		for(j=1;j<=5;j++){
//			printf("%c ",i);
//		}
//		printf("\n");
//	}
//}

//------------------------------------------------------------------------------------------------------

//#$#$#
//#$#$#
//#$#$#
//#$#$#
//#$#$#

//#include<stdio.h>
//int main(){
//	int i,j;
//	char has="#",dol="$";
//	
//	
//	for(i=1;i<=5;i++){
//		for(j=1;j<=5;j++){
//			printf("%c",has);
//		}
//		printf("%c",dol);
//		printf("\n");
//	}
//}

//#$#$#
//$#$#$
//#$#$#
//$#$#$

//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=1;i<=5;i++){
//		
//		printf("\n");
//	}
//}


//1
//22
//333
//4444
//55555

//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=1;i<=5;i++){
//		
//		printf("\n");
//	}
//}

//1
//12
//123
//1234
//12345
//
//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=1;i<=5;i++){
//		
//		printf("\n");
//	}
//}

//*
//**
//***
//****
//*****

//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=1;i<=5;i++){
//		
//		printf("\n");
//	}
//}

//*****
//****
//***
//**
//*

//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=1;i<=5;i++){
//		
//		printf("\n");
//	}
//}

//10101
//0101
//101
//01
//1

//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=1;i<=5;i++){
//		
//		printf("\n");
//	}
//}

//0101
//101
//01
//1

//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=1;i<=5;i++){
//		
//		printf("\n");
//	}
//}

//---------------------------------------------------------------------------------------------------

//    *
//   ***
//  *****
// *******
//*********

//#include<stdio.h>
//int main(){
//	int i,j,s;
//	for(i=1;i<=6;i++){
//		for(s=1;s<=6-i;s++){
//			printf(" ");
//		}
//		for(j=1;j<=i;j++){
//			printf("* ");  
//		}
//		printf("\n");
//	}
//}

//WAP to print a pyramid pattern with n number of row with space.

//#include<stdio.h>
//int main(){
//	int i,j,s,n;
//	printf("Enter a number of pyramid :- ");
//	scanf("%d",&n);
//	for(i=1;i<=n;i++){
//		for(s=1;s<=n-i;s++){
//			printf(" ");
//		}
//		for(j=1;j<=i;j++){
//			printf("* ");    //space key sath print hoga
//		}
//		printf("\n");
//	}
//}


//-----------------------------------------------------------------------------------------------
/*
    *
   ***
  *****
 *******
*********
*/

//#include<stdio.h>
//int main(){
//	int i,sp,a=4,j,b=1;
//	for(i=1;i<=5;i++){
//		for(sp=1;sp<=a;sp++){
//			printf(" ");
//		}
//		a=a-1;
//		for(j=1;j<=b;j++){
//			printf("*");   
//		}
//		b=b+2;
//		printf("\n");
//	}
//}

//Without third variable

//#include<stdio.h>
//int main(){
//	int i,sp,j;
//	for(i=1;i<=5;i++){
//		for(sp=1;sp<=5-i;sp++){
//			printf(" ");
//		}
//		for(j=1;j<=2*i-1;j++){
//			printf("*");   
//		}
//		printf("\n");
//	}
//}

// *********  i=1  s=0 j=9
//  *******   i=2  s=1 j=7
//   *****    i=3  s=2 j=5
//    ***     i=4  s=3 j=3
//     *      i=5  s=4 j=1

//#include<stdio.h>
//int main(){
//	int i,sp,j;
//	for(i=5;i>=1;i--){
//		for(sp=0;sp<=5-i;sp++){
//			printf(" ");
//		}
//		for(j=1;j<=2*i-1;j++){
//			printf("*");   
//		}
//		printf("\n");
//	}
//}

//----------------------------------------------------------------------------------------------------

//    *        i=1  s=4  j=1
//   ***       i=2  s=3  j=3
//  *****      i=3  s=2  j=5
// *******     i=4  s=1  j=7
//*********    i=5  s=0  j=9
// *******     i=6  s=1  j=7
//  *****      i=7  s=2  j=5
//   ***       i=8  s=3  j=3
//    *        i=9 s=4   j=1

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
//		
//		//start loop
//		for(j=1;j<b;j++){
//			printf("*");
//		}
//		if(i<5){
//			b=b+2;
//		}
//		else{
//			b=b-2;
//		}
//		
//		
//		printf("\n");
//	}
//}

//#include<stdio.h>
//int main(){
//	int i,s,a=5,j,b=1;
//	for(i=1;i<=11;i++){
//		//space loop
//		for(s=1;s<=a;s++){
//			printf(" ");
//		}
//		if(i<6){
//			a=a-1;
//		}
//		else{
//			a=a+1;
//		}
//		
//		//start loop
//		for(j=1;j<b;j++){
//			printf("* ");
//		}
//		if(i<6){
//			b=b+1;
//		}
//		else{
//			b=b-1;
//		}
//		
//		
//		printf("\n");
//	}
//}

//----------------------------------------------------------------------------------------------
   
//*
//**
//***
//****
//*****
//******

//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=1;i<=5;i++){
//		for(j=1;j<=i;j++){
//			printf("*");
//		}
//		printf("\n");
//	}
//}

//----------------------------------------------------------------------------------

//*         i=1	 j=1
//**		i=2	 j=2
//***		i=3  j=3
//****		i=4  j=4
//*****		i=5  j=5
//****		i=6  j=4
//***		I=7  j=3
//**		i=8  j=2
//*			i=9  j=1

//#include<stdio.h>
//int main(){
//	int i,j ,b=1;
//	for(i=1; i<=9; i++){
//		for(j=1; j<=b; j++){
//			printf("*");
//		}
//		if(i<5){
//			b=b+1;
//		}
//		else{
//			b=b-1;
//		}
//	
//		printf("\n");
//	}
//}


//-------------------------------------------------------------------------------------------------------------

//*       *
//**     **
//***   ***
//**** ****
//*********
//**** ****
//***   ***
//**     **
//*       *

//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=1;i<=5;i++){
//		
//		printf("\n");
//	}
//}


//-------------------------------------------------------------------------------------------------------------------
//=> WAP to input a number and peint table of number

//#include<stdio.h>
//int main(){
//	int num,i;
//	printf("Enter a number :");
//	scanf("%d",&num);
//	for(i=1;i<=10;i++){
//		printf("%d\t",num*i);
//	}
//}

//--------------------------------------------------------------------------------------------------------------

//=> WAP to print table of 1 to 10.

//#include<stdio.h>
//int main(){
//	int i,j;
//	for(i=1;i<=10;i++){
//		for(j=1;j<=10;j++){
//			printf("%d ",j);
//		}
//		printf("\n");
//	}
//}

//----------------------------------------------------------------------------------------------------------------

//=> WAP to print table of 1 to n.

//#include<stdio.h>
//int main(){
//	int i,j,n;
//	printf("Enter the last number of table series :- ");
//	scanf("%d",&n);
//	for(i=1;i<=n;i++){
//		for(j=1;j<=10;j++){
//			printf("%d ",j);
//		}
//		printf("\n");
//	}
//}
