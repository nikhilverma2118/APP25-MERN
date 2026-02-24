#include<stdio.h>
void main()
{
	int result;
	result=(2024%4==0&&(2024%100!=0||2024%400==0));
	printf("Result : %d",result);
}
