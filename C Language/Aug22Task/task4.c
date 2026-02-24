//WAP to input two number and print the smallest number
#include<stdio.h>
int main(){
    int a,b;
    printf("Enter two number :- ");
    scanf("%d %d",&a,&b);
    if (a<b)
    {
        printf("The smallest number is %d",a);
    }
    else{
        printf("The not smallest number is %d",b);
    }
};