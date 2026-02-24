#include <stdio.h>
#include <ctype.h>

void main() {
    char ch;
    printf("Enter a character: ");
    scanf(" %c", &ch);

    if (isalpha(ch)) {
        char lower = tolower(ch);
        if (lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u')
            printf("Vowel");
        else
            printf("Consonant");
    } else {
        printf("Not a valid alphabet character");
    }

}

