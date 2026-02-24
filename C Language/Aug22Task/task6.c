// WAP to cheack whether a person eligible to vote (age>=18)
#include <stdio.h>
int main()
{
    int age;
    printf("Enter your age :-");
    scanf("%d",&age);
    if (age >= 18)
    {
        printf("You Eligible for vote");
    }
    else
    {
        printf("You not Eligible for vote");
    }
};