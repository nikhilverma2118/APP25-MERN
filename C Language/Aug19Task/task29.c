//WAP input two number and swap the number without third variable
#include<stdio.h>
int main(){
    int num1,num2;
    printf("Enter a number first :- ");
    scanf("%d",&num1);
    printf("Enter a number second :- ");
    scanf("%d",&num2);
    printf("%d",&num2);
    num2=num1+num2;
    num1=num2-num1;
    num2=num2-num1;
    printf("First Number is = %d Second Number is :%d",num1,num2);
};