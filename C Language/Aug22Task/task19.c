// Check if age is between 13 and 19 (teenager).
#include <stdio.h>
int main()
{
    int age;
    printf("Enter Your Age :-");
    scanf("%d",&age);

    if (age >= 13 && age <= 19)
    {
        printf("You Are Teenager");
    }
    else
    {
        printf("You Are Not a Teenager");
    }
};