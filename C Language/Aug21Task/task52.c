#include<stdio.h>
void main()
{
	int n,n1,n2,n3,result;
	printf("Enter three digit number : ");
	scanf("%d",&n);
	n1=n/100;
	n1=n1*n1*n1;
	n2=(n%100)/10;
	n2=n2*n2*n2;
	n3=n%10;
	result=n1+n2+n3;
	printf("the sum of cube of all digits number : %d",result);
}
