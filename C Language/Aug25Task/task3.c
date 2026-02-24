#include <stdio.h>
#include <time.h>

int main() {
    int cy, cm, cd, by, bm, bd;
    struct tm birth = {0}, current = {0};
    time_t t1, t2;
    double days;

    printf("Enter current date (yyyy mm dd): ");
    scanf("%d %d %d", &cy, &cm, &cd);
    printf("Enter DOB (yyyy mm dd): ");
    scanf("%d %d %d", &by, &bm, &bd);

    current.tm_year = cy - 1900;
    current.tm_mon = cm - 1;
    current.tm_mday = cd;

    birth.tm_year = by - 1900;
    birth.tm_mon = bm - 1;
    birth.tm_mday = bd;

    t1 = mktime(&birth);
    t2 = mktime(&current);

    days = difftime(t2, t1) / (60*60*24);
    printf("You lived %.0f days\n", days);

    return 0;
}
