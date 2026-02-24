//wap to print square of all numbers between n to m
#include<stdio.h>
int main(){
	int n,m;
	printf("Enter a starting number :-");
	scanf("%d",&n);
	printf("Enter a ending number :- ");
	scanf("%d",&m);
	for(n ; n<=m;n++){
		printf("%d\t",n*n);
			
	}
}
