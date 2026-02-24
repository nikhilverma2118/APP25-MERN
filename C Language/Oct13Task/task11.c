//0,1,3,6,10,15,21.................n
#include<stdio.h>
int main(){
	int i=0;
	int n=0,e;
	printf("Enter a Number :- ");
	scanf("%d",&e);
	for(i;i<=e;i=i+n){
		printf("%d\t",i);
		n=n+1;
	}
	
}
