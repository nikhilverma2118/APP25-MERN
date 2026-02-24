// calculate a simple interest
#include <stdio.h>
int main()
{
    int si, p, r, t;
    printf("Enter a principle balance : ");
    scanf("%d", &p);
    printf("Enter a interest rate : ");
    scanf("%d", &r);
    printf("Enter a time : ");
    scanf("%d", &t);
    si=(p*r*t)/100;
    printf("simple interest :-%d",si);
    
};