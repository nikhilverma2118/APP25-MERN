#include<stdio.h>
void main()
{
	float num1,num2;
	char chrecter;
	printf("Enter a first number : ");
	scanf("%f",&num1);
		printf("Enter a second number : ");
	scanf("%f",&num2);
		printf("Enter a Symbol : ");
	scanf("%c",&chrecter);
	
	if(chrecter == '+')
	{
		printf("Result = %f",num1+num2);
	}
	else if(chrecter == '-')
	{
		printf("Result = %f",num1-num2);
	}
	else if(chrecter == '*')
	{
		printf("Result = %f",num1*num2);
	}
	else if(chrecter == '/')
	{
		printf("Result = %f",num1/num2);
	}

	else
	{
		printf("Inavlid");
	}
}
