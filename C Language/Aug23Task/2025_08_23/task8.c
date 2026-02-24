#include <stdio.h>
#include <math.h>
void main() {
    int n, num, sum = 0, d;
    printf("Enter a 3 digit number: ");
    scanf("%d", &n);
    int temp = n;
    while(n > 0) {
        d = n % 10;
        sum += d * d * d;
        n /= 10;
    }
    if(num == sum)
        printf("Armstrong Number");
    else
        printf("Not an Armstrong Number");
    
}
