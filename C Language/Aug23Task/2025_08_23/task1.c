#include<stdio.h>
#include<math.h>
void main()
{
	float p,r,t,ci;
	printf("Enter principle : ");
	scanf("%f",&p);
	printf("Enter rate : ");
	scanf("%f",&r);
	printf("Enter time : ");
	scanf("%f",&t);
	
	ci=p*(pow((1+r/100),t))-p;
	printf("CI is a : %f",ci);
	}
