#include <stdio.h>

int main() {
    int days, fee = 0;
    printf("Enter number of late days: ");
    scanf("%d", &days);

    if (days <= 30)
        fee = 0;
    else if (days <= 50)
        fee = (days-30)*2;
    else if (days <= 80)
        fee = 20*2 + (days-50)*4;
    else
        fee = 20*2 + 30*4 + (days-80)*5;

    printf("Total Late Fee = %d\n", fee);
    return 0;
}
