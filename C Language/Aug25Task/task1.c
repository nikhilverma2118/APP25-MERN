#include <stdio.h>

int main() {
    int year, month, date;
    printf("Enter year, month, date: ");
    scanf("%d %d %d", &year, &month, &date);

    int daysInMonth;

    if (month < 1 || month > 12) {
        printf("Invalid date\n");
        return 0;
    }

    if (month == 2) {
        if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0))
            daysInMonth = 29;
        else
            daysInMonth = 28;
    } else if (month == 4 || month == 6 || month == 9 || month == 11)
        daysInMonth = 30;
    else
        daysInMonth = 31;

    if (date < 1 || date > daysInMonth)
        printf("Invalid date\n");
    else
        printf("Valid date\n");

    return 0;
}
