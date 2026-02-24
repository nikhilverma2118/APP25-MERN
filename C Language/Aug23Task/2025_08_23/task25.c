#include <stdio.h>

void main() {
    int age;
    float height, fitness;

    printf("Enter Age: ");
    scanf("%d", &age);
    printf("Enter Height (in cm): ");
    scanf("%f", &height);
    printf("Enter Fitness Score (out of 100): ");
    scanf("%f", &fitness);

    if (age >= 18 && age <= 30 && height >= 160 && fitness >= 70)
        printf("Eligible for Sports");
    else
        printf("Not Eligible");

 
}

