//Toggle :- Flag variable,Switch

#include<stdio.h>
int main()
{
	int i,n,c=0,flag=0;
	printf("Enter a number to check prime..");
	scanf("%d",&n);
	for(i=2;i<=n;i=i+1){
		if(n%i==0){
			flag=1;
		}
	}
	if(flag==1){
		printf("%d is not a prime number",n);
	}
	else{
		printf("%d is a prime number",n);
	}
}
