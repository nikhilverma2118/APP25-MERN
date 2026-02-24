// WAP to input a three digit number and find the reverse of number
#include <stdio.h>
int main()
{
    int num, rev = 0, digit;
    printf("Enter a three digit number :-");
    scanf("%d", &num);
    while (num!=0)
    {
        digit = num % 10;
        rev = rev * 10 + digit;
        num = num / 10;
    }
    printf("your revers numbe is :- %d", rev);
};