#include <stdio.h>

int main() {
    char g;
    printf("Enter first character of gender (M/F): ");
    scanf(" %c", &g);

    if(g=='m'||g=='M')
        printf("You are Male\n");
    else if(g=='f'||g=='F')
        printf("You are Female\n");
    else
        printf("Invalid input\n");

    return 0;
}
