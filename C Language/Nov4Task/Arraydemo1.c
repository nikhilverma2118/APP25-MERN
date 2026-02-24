//Array



//WAP to input 10 elements in an array and print all the elements of array.
//WAP to store your marks of 12th in an array and find the total marks
//WAP to store your marks of 12th in an array and find the total marks and average marks
//WAP to  store 10 element in an array and find the largest element of array.
//WAP to  store 10 element in an array and find the smalest element of array.
//WAP to store 10 elements in array and find the second largest element of array.
//WAP to store 10 element in array and search a given element i present in array or not (Linear Search).
//WAP to store 10 element in array and search a given element i present in array or not (Binary Search).
//WAP to store 10 elements in array and print on which index a given element is present.
//WAP to store 10 element in array and print how many times a given element is present.
//WAP to print 10 element in array and sort the elements  


//-------------------------------------------------------------------------------------------------------------

//#include<stdio.h>
//int main(){
//	int arr[5]={2,3,4,5,7};
//	printf("last element :- %d",arr[2]);	
//}

//-------------------------------------------------------------------------------------------------------------------
//by user 
//#include<stdio.h>
//int main(){
//	
//	int arr[10],i;
//	printf("last element :- ");	
//	for(i=0; i<=9; i++){
//		scanf("%d",&arr[i]);
//	}
//	
//	// print all element of the array in a element 
//	
//	for(i=0; i<=9; i++){
//		printf("%d ",arr[i]);
//	}
//}

//-----------------------------------------------------------------------------------------------------------------
//=>WAP to  store 10 element in an array and print element of all even number index of value.

//#include<stdio.h>
//int main(){
//	int arr[10]={1,2,3,4,5,5,7,8,9,10};
//	int i;
//	for(i=0; i<=9; i++){
//		if(i%2==0){
//			printf("%d ",i);
//		}
//	}
//}

//-----------------------------------------------------------------------------------------------------------------
//=> WAP to  store 10 element in an array and print element of all odd number index.

//#include<stdio.h>
//int main(){
//	int arr[10]={1,2,3,4,5,5,7,8,9,10};
//	int i;
//	for(i=0; i<=9; i++){
//		if(i%2!=0){
//			printf("%d ",i);
//		}
//	}
//}

//---------------------------------------------------------------------------------------------------------------
//=>WAP to  store 10 element in an array and count how many even elements are present in array.

//#include<stdio.h>
//int main(){
//	int arr[10]={1,2,3,4,5,5,7,8,9,10};
//	int i,count=0;;
//	for(i=0; i<=9; i++){
//		if(i%2==0){
//			count++;
//		}
//	
//	}
//	printf("%d ",count);
//}

//--------------------------------------------------------------------------------------------------------------
//=>WAP to  store 10 element in an array and how many from 3 and 5.

//#include<stdio.h>
//int main(){
//	int arr[10]={1,2,3,4,5,5,7,8,9,10};
//	int i;
//	for(i=0; i<=9; i++){
//		if(i%3==0 && i%5==0){
//			printf("%d ",i);
//		}
//	
//	}
//	
//}

//----------------------------------------------------------------------------------------------------------------

//=>WAP to  store 10 element in an array count

//#include<stdio.h>
//int main(){
//	int arr[10]={1,2,3,4,5,5,7,8,9,10};
//	int i,count=0;
//	for(i=0; i<=9; i++){
//		count++;
//	}
//	printf("%d ",count);
//	
//} 

//----------------------------------------------------------------------------------------------------------------

//=>WAP to  store 20 element in an array and print element of all even number ?? ? ???? ??? index 

//#include<stdio.h>
//int main(){
//	int arr[20]={1,2,3,4,5,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20};
//	int i;
//	
//	for(i=0; i<=19; i++){
//		if( i%2==0 && arr[i]%2==0 ){	
//			printf("%d ",i);
//		}
//	}
//}

//-------------------------------------------------------------------------------------------------------------

///WAP to  store 10 element in an array and count how many even ,odd and zero are present in array count how many element are divisble by 3 and how many from 5

//#include<stdio.h>
//int main(){
//	int arr[10]={1,2,3,4,5,0,7,8,9,10};
//	int i,counteven=0 ,countodd=0, countzero=0;
//	for(i=0; i<=9; i++){
//		if(arr[i]%2==0){
//			counteven++;
//		}
//		if(arr[i]%2!=0){
//			countodd++;
//		}
//		if(arr[i]==0){
//			countzero++;
//		}
//	}
//	printf("Even : %d Odd : %d Zero : %d ",counteven,countodd,countzero);
//}

//---------------------------------------------------------------------------------------------------------------

//WAP to input 10 elements in array and find sum of all even element and sum of all odd element

#include<stdio.h>
int main(){
	int arr[10]={1,2,3,4,5,6,7,8,9,10};
	int i,evenSum=0,oddSum=0;
	for(i=0; i<=10; i++){
		if(arr[i]%2==0){
			evenSum=arr[i]+evenSum;
		}
		if(arr[i]%2!=0){
			oddSum=arr[i]+oddSum;
		}
	} 
	printf("Sum of even element :- %d ",evenSum);
	printf("Sum of odd element :- %d ",oddSum);
}
