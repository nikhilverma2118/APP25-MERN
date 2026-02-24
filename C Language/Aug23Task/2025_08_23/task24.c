#include <stdio.h>

void main() {
    int speed;
    printf("Enter vehicle speed: ");
    scanf("%d", &speed);

    if (speed <= 60)
        printf("Within safe limits");
    else if (speed <= 80)
        printf("Warning: Drive carefully");
    else
        printf("Fined for Overspeeding");

}

