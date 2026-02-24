#include <stdio.h>

int main() {
    int units;
    float bill = 0;
    printf("Enter total units consumed: ");
    scanf("%d", &units);

    if (units <= 100)
        bill = units * 7;
    else if (units <= 200)
        bill = 100*7 + (units-100)*7.5;
    else if (units <= 299)
        bill = 100*7 + 100*7.5 + (units-200)*8;
    else
        bill = 100*7 + 100*7.5 + 99*8 + (units-299)*10;

    printf("Total Bill = %.2f\n", bill);
    return 0;
}
