//wap to print all odd numbers between n to 100
#include<stdio.h>
int main(){
	int i;
	printf("Enter a starting number :- ");
	scanf("%d",&i);
	for(i;i<=100;i=i+1){
		if(i%2!=0){
			printf("%d\t",i);
		}
	}
}
