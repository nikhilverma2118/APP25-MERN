//wap to print all numbers that is divisible by 7 between n to 1000
#include<stdio.h>
int main(){
	int n;
	printf("Enter a number :-");
	scanf("%d",&n);
	for(n;n<=1000;n++){
		if(n%7==0){
			printf("%d\t",n);
		}
	}
}
