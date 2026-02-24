// WAP to cheack whether the entered year is grater than 2000
#include <stdio.h>
int main()
{
    int n;
    printf("Enter your age :-");
    scanf("%d", &n);
    if (n > 2000)
    {
        printf("Enter Year is greater than 2000");
    }
    else if(n==2000)
    {
        printf("Enter Year is equal 2000");
    }
    else{
        printf("Enter Year is less than 2000");
    }
};