#include <stdio.h>

int main() {
    int d;
    char *days[] = {"Invalid","Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"};
    printf("Enter weekday number (1-7): ");
    scanf("%d", &d);

    if(d>=1 && d<=7)
        printf("Day: %s\n", days[d]);
    else
        printf("Invalid day\n");

    return 0;
}
