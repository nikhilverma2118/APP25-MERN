#include<stdio.h>
void main()
{
	float radius,volume;
	printf("Enter a radius of sphere: ");
	scanf("%f",&radius);
	
	volume=(4/3)*3.14*radius*radius*radius;
	printf("Volume of sphere :%f",volume);
}
