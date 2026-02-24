// WAP to cheack whether the entered charecter is uppercase and lowercase

#include <stdio.h>
int main()
{
    char ch;
    printf("Enter Your Charecter :- ");
    scanf("%c", &ch);
    if (ch >= 97 && ch <= 122)
    {
        printf("lowercase");
    }
    else if (ch >= 65 && ch <= 90)
    {
        printf("uppercase");
    }
};
