#include <stdio.h>

int main() {
    int day, month, year;
    int daysInMonth;
    printf("Enter day, month, year: ");
    scanf("%d %d %d", &day, &month, &year);

    if (month < 1 || month > 12) {
        printf("Invalid Date");
        return 0;
    }

    if (month == 2)
        daysInMonth = 28;  
    else if (month == 4 || month == 6 || month == 9 || month == 11)
        daysInMonth = 30;
    else
        daysInMonth = 31;

    if (day >= 1 && day <= daysInMonth)
        printf("Valid Date");
    else
        printf("Invalid Date");

}

