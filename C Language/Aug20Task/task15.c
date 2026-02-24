//WAP to convert fahrenheight to celcius

#include<stdio.h>
int main(){
    float far;
    printf("Enter a Temprature in Fahrenheight :- ");
    scanf("%f",&far);
    float res=(far-32)*5/9;
    printf("Your Temprature is Celcius :- %f",res);
};