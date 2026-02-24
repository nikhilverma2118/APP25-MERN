#include <stdio.h>

int main() {
    int month;
    char *months[] = {"Invalid","January","February","March","April","May","June","July","August","September","October","November","December"};
    printf("Enter month number: ");
    scanf("%d", &month);

    if (month >= 1 && month <= 12)
        printf("Month: %s\n", months[month]);
    else
        printf("Invalid month\n");

    return 0;
}
