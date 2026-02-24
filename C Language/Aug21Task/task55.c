#include<stdio.h>
void main()
{
	int price,oc,result;
	printf("Enter a car price : ");
	scanf("%d",price);
	float rto=price*2.5/100;
	float ip=rto*120/100;
    oc=price*1/100;
    result=price+rto+ip+oc;
    printf("final price ; %f",result);
    
}
