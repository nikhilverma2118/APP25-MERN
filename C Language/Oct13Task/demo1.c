#include <stdio.h>
int main()
{

    for (int i = 1; i <= 10; i++)
    {
        printf("%d ", i);
    }

    for (int i = 2; i <= 8; i++)
    {
        printf("%d ", i);
    }

    for (int i = 5; i <= 20; i = i + 3)
    {
        printf("%d ", i);
    }

    for (int i = 10; i >= 1; i--)
    {
        printf("%d ", i);
    }

    for (int i = 1; i <= 19; i = i + 2)
    {
        printf("%d ", i);
    }

    for (int i = 2; i <= 20; i = i + 2)
    {
        printf("%d ", i);
    }

    for (int i = 5; i <= 50; i = i + 5)
    {
        printf("%d ", i);
    }
}
