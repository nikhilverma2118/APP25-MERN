#include<stdio.h>
void main() {
    int hour, min;
    printf("Enter time in 24-hour format (HH MM): ");
    scanf("%d %d", &hour, &min);

    if (hour == 0)
        printf("12:%02d AM\n", min);
    else if (hour < 12)
        printf("%d:%02d AM\n", hour, min);
    else if (hour == 12)
        printf("12:%02d PM\n", min);
    else
        printf("%d:%02d PM\n", hour - 12, min);

}
