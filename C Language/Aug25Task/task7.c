#include <stdio.h>

int main() {
    int persons;
    float ticketPrice, total, gst;
    printf("Enter number of persons: ");
    scanf("%d", &persons);
    printf("Enter ticket price per person: ");
    scanf("%f", &ticketPrice);

    if (persons <= 5)
        total = persons*ticketPrice*0.9;
    else if (persons <= 8)
        total = (3*ticketPrice*0.88) + ((persons-3)*ticketPrice*0.85);
    else
        total = (5*ticketPrice*0.85) + ((persons-5)*ticketPrice*0.80);

    gst = total * 0.18;
    total += gst;
    printf("Total Bill with GST = %.2f\n", total);
    return 0;
}
