#include <stdio.h>

int main() {
    int prev, curr;
    float rate;
    printf("Enter previous reading: ");
    scanf("%d", &prev);
    printf("Enter current reading: ");
    scanf("%d", &curr);
    printf("Enter per unit charge: ");
    scanf("%f", &rate);

    if (curr < prev) {
        printf("Invalid reading\n");
    } else {
        float bill = (curr - prev) * rate;
        printf("Total Bill = %.2f\n", bill);
    }
    return 0;
}
