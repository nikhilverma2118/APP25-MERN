#include <stdio.h>
#include <string.h>

void main() {
    char day[20];
    printf("Enter day name: ");
    scanf("%s", day);

    if (strcmp(day, "Saturday") == 0 || strcmp(day, "Sunday") == 0)
        printf("%s is Weekend", day);
    else
        printf("%s is Weekday", day);

}

