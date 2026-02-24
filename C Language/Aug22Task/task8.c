// WAP to campare the marks of two students and display display who scored higher
#include <stdio.h>
int main()
{
    int st1,st2;
    printf("Enter First Student  Marks :-");
    scanf("%d",&st1);
    printf("Enter Second Student  Marks :-");
    scanf("%d",&st2);
    if(st1>st2){
        printf("first Score of student_First and Score is = %d ",st1);
    }
    else{
        printf("first Score of student_Second and Score is = %d ",st2);
    }
};