#include <stdio.h>
void main() {
    int num;
    printf("Enter a number: ");
    scanf("%d", &num);

    if ((num % 3 == 0) ^ (num % 7 == 0))
        printf("%d is divisible by 3 or 7 but not both", num);
    else
        printf("%d is not divisible by 3 or 7 or divisible by both", num);

    
}

