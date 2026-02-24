#include <stdio.h>

int main() {
    int cy, cm, cd, by, bm, bd;
    printf("Enter current date (yyyy mm dd): ");
    scanf("%d %d %d", &cy, &cm, &cd);
    printf("Enter DOB (yyyy mm dd): ");
    scanf("%d %d %d", &by, &bm, &bd);

    if ((by < cy) || (by == cy && bm < cm) || (by == cy && bm == cm && bd < cd))
        printf("DOB is smaller than current date\n");
    else
        printf("DOB is not smaller than current date\n");

    return 0;
}
