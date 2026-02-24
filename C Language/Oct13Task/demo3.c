// ENDING IS VARIABLE
// wap to print all even nuumbers between 1 to n
// wap to print square of all number between 2 to n
// wap to print odd numbers between 1 to n
// wap to print all numbers that is divisible by 3 between 1 to n
// wap to print cube all numbers between 2 to n

#include <stdio.h>
int main()
{

    int n;
    printf("Enter a number ");
    scanf("%d", &n);
    for (int i=2; i<=n; i++)
    {
        if (n % 2 == 0)
        {
            printf("%d",i);
        }
    }
}