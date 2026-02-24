#include<stdio.h>
void main()
{
	int m1,m2,m3,m5,m4,m,result;
    printf("Enter your five subject marks : ");
    scanf("%d%d%d%d%d",&m1,&m2,&m3,&m4,&m5);
    m=m1+m2+m3+m4+m5;
    result=(m/500)*100;
    printf("percentage of 10th : %d",result);
}
