#include <stdio.h>
#include <ctype.h>
void main() {
    char ch;
    printf("Enter a character: ");
    scanf(" %c", &ch);

    if (isupper(ch))
        printf("Uppercase Letter");
    else if (islower(ch))
        printf("Lowercase Letter");
    else if (isdigit(ch))
        printf("Digit\n");
    else
        printf("Special Character");

}

