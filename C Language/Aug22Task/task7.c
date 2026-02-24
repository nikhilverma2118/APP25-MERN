// WAP to cheack whether a Student passed or faield(marks>=40)
#include <stdio.h>
int main()
{
    int marks;
    printf("Enter your age :-");
    scanf("%d",&marks);
    if (marks >= 40)
    {
        printf("You are passed");
    }
    else
    {
        printf("You are failed");
    }
};