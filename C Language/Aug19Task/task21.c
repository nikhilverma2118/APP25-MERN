//WAP to input 3 numbers and find average of the number in decimal

#include<stdio.h>
int main(){
    float a,b,c;
    printf("Enter a First Number :- ");
    scanf("%f",&a);
    printf("Enter a second Number :- ");
    scanf("%f",&b);
    printf("Enter a third Number :- ");
    scanf("%f",&c);
    float avg=(a+b+c)/3;
    printf("Average Number is :- %f",avg);


}