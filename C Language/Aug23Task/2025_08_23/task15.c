#include <stdio.h>

void main() {
    int num;
    printf("Enter a number: ");
    scanf("%d", &num);

    if ((num >= 10 && num <= 20) ^ (num >= 30 && num <= 40))
        printf("%d lies in exactly one of the ranges", num);
    else
        printf("%d does not lie in exactly one of the ranges", num);

  
}

