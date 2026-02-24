// WAP to cheack whether the entered year is grater than 2000
#include <stdio.h>
int main()
{
    int tem;
    printf("Enter your temprature :-");
    scanf("%d", &tem);
    if (tem > 0)
    {
        printf("Enter Your temprature is grater than 0");
    }
    else if(0==2000)
    {
        printf("Enter Your temprature equal 0");
    }
    else{
        printf("Enter Your temprature is less than 0");
    }
};