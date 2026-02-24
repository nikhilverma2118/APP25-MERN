////Check if a student passed in all subject (marks in all >=40)
#include <stdio.h>
int main()
{
    int s1, s2, s3, s4, s5;
    printf("Enter a subject first :-");
    scanf("%d",& s1);
    printf("Enter a subject first :-");
    scanf("%d",& s2);
    printf("Enter a subject first :-");
    scanf("%d",& s3);
    printf("Enter a subject first :-");
    scanf("%d",& s4);
    printf("Enter a subject first :-");
    scanf("%d",& s5);
    if (s1 >= 40 && s2 >= 40 && s3 >= 40 && s4 >= 40 && s5 >= 40)
    {
        printf("Student is Passed");
    }
    else
    {
        printf("Student is faile");
    }
};
