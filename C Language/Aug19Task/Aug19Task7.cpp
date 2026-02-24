//WAP to input opening balance of your account and total withdrawal amount and print remaining balancev

#include<stdio.h>
int main(){
	float total_amount;
	float withdrawal_amount;
	printf("Enter a first Decimal Number :");
	scanf("%f",&total_amount);
	printf("Enter a Second Decimal Number :");
	scanf("%f",&withdrawal_amount);
	float res=total_amount-withdrawal_amount;
	printf("Your Number is : %f",res);
	
};
