// per month salary
#include<stdio.h>
int main(){
    int salary;
    printf("Enter your per month salary : ");
    scanf("%d",&salary);

    int per=salary*12*10/100;
    int gst =per*18/100;
    int dis=(per+gst)*2/100;

    int it=per+gst-dis;
    printf("Your income tax = %d",it);

};