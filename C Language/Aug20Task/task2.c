//WAP to input your basic salary and calculate the gross salary //groos salary==total salary

#include<stdio.h>
int main(){
    int basic_salary,gross_salary,pf,hra,da;
    printf("Please Enter a basic Salary ");
    scanf("%d",& basic_salary);
    pf=(basic_salary*5)/100;
    hra=(basic_salary*45)/100;
    da=(basic_salary*30)/100;
    gross_salary=basic_salary+pf+hra+da;
    printf("Your gross salary is :- %d",gross_salary);

};