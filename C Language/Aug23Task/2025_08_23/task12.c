#include <stdio.h>
void main() {
    int marks;
    printf("Enter marks (0-100): ");
    scanf("%d", &marks);

    if (marks >= 90)
        printf("Grade: A");
    else if (marks >= 75)
        printf("Grade: B");
    else if (marks >= 50)
        printf("Grade: C");
    else if (marks >= 33)
        printf("Grade: D");
    else
        printf("Grade: Fail");

}

