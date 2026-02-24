//wap to print all number within a given range n to m

#include<stdio.h>
int main(){
	int n,m;
	printf("Enter a starting number :-");
	scanf("%d",&n);
	printf("Enter a ending number :- ");
	scanf("%d",&m);
	for(n ; n<=m;n++){
		printf("%d\t",n);	
	}
}
