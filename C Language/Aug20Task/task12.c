// WAP to input a three digit number and find the sum of cube of digit
#include <stdio.h>
int main()
{
    int num;
    printf("Enter a three digit number :- ");
    scanf("%d", &num);
    int d1 = num % 10;
    num = num / 10;

    int d2 = num % 10;
    num = num / 10;

    int d3 = num % 10;
    num = num / 10;

    int d4 = num % 10;
    num = num / 10;

    int res = d1 + d2 + d3 +d4;
    // printf("first %d",res);

    int c1 = res % 10;
    c1 = c1 * c1 * c1;
    res = res / 10;

    int c2 = res % 10;
    c2 = c2 * c2 *c2;
    res = res / 10;

    int c3 = res % 10;
    c3 = c3 * c3 *c3;
    res = res / 10;

    int c4 = res % 10;
    c4 = c4 * c4 * c4;
    res = res / 10;

    printf("first digit of square  %d\n", c1);
    printf("second digit of square %d\n", c2);
    printf("third digit of square %d\n", c3);
    printf("third digit of square %d\n", c4);
};