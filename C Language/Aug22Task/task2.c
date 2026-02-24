// WAP a program to check whether a number is positive,negative or equal
#include <stdio.h>
int main()
{
    int a;
    printf("Enter a First Number :- ");
    scanf("%d", &a);
    if (a>0)
    {
        printf("number %d is positive",a );
    }
    else if (a<0)
    {
        printf("number %d is negative",a );
    }
    else
    {
         printf("your number is %d ",a );
    }
};