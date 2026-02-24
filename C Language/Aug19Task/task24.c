//input days

#include<stdio.h>
int main(){
    int days;
    printf("Enter total number of days :");
    scanf("%d",&days);
    int years=days/365;
    int r=days%365;//r=remaining days
    int month=r/30;
    int r1=r%30;
    int week=r1/7;
    int r2=r1%7;
    printf("%d days = %d years %d week and %d days",days,years,month,week,r2);
};