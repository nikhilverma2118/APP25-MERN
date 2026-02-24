//WAP to input two numbers and print sum of square of the number
#include<stdio.h>
int main(){
    int num1,num2;
    printf("Enter a First Number :- ");
    scanf("%d",&num1);
    printf("Enter a Second Number :- ");
    scanf("%d",&num2);
    int fns=num1*num1;
    int sns=num2*num2;
    int final=fns+sns;
    printf("first square :- %d",final);
};