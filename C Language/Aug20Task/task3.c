//WAP to swap the number 
#include <stdio.h>
int main(){
    int num1,num2,swap;
    printf("Enter a first Number :- ");
    scanf("%d",&num1);
    printf("Enter a second Number :- ");
    scanf("%d",&num2);
    swap=num2;
    num2=num1;
    num1=swap;
    printf("your  number is swap \n %d \n %d",num1,num2);

};