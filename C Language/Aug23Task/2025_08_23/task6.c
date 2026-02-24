#include <stdio.h>
void main()
 {
    int n, rev = 0, d;
    printf("Enter a 3 digit number: ");
    scanf("%d", &n);
    while(n > 0) {
        d = n % 10;
        rev = rev * 10 + d;
        n /= 10;
    }
    printf("Reverse = %d", rev);
    return 0;
}
