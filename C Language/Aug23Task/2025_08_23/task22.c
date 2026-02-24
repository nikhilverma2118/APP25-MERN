#include <stdio.h>

int main() {
    int age;
    float fare = 100, finalFare;

    printf("Enter age: ");
    scanf("%d", &age);

    if (age <= 12)
        finalFare = fare * 0.5;
    else if (age >= 60)
        finalFare = fare * 0.7;
    else
        finalFare = fare;

    printf("Bus Fare = %f", finalFare);
    
}
