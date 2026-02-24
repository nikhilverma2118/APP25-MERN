//WAP to input two number and print the largest number
#include<stdio.h>
int main(){
    int a,b;
    printf("Enter two number :- ");
    scanf("%d %d",&a,&b);
    if (a>b)
    {
        printf("The greatest number is %d",a);
    }
    else{
        printf("The not greatest number is %d",b);
    }
};