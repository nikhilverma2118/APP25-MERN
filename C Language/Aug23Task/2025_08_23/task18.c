#include <stdio.h>

void main() {
    int a, b, c;
    printf("Enter three angles of triangle: ");
    scanf("%d %d %d", &a, &b, &c);

    if (a + b + c == 180 && a > 0 && b > 0 && c > 0) {
        printf("Valid Triangle\n");
        if (a == 90 || b == 90 || c == 90)
            printf("Right Triangle\n");
        else if (a < 90 && b < 90 && c < 90)
            printf("Acute Triangle\n");
        else
            printf("Obtuse Triangle\n");
    } else {
        printf("Not a Valid Triangle\n");
    }

}

