//WAP to input a three digit number and find the sum of digits
#include<stdio.h>
int main(){
    int input_number ;
    printf("Enter a tree digite number : ");
    scanf("%d",&input_number);
    int first=input_number/100;
    int secont=(input_number%100)/10;
    int third=input_number%10;
    int res=first+secont+third;
    printf("Sum a tree digit number is %d",res);
};