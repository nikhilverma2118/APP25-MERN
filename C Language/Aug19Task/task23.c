//WAP to input basic pay of employee and calculate final salary 
//dearness allowance(da)=36%gst of basic pay
//city compensatory allowance =4% of basic pay
//house rent allowance = 9% of basic pay 
//spacial allowance = 7.75% of da
//pf deduction = 4000
//final salary=basic pay + cca+da+hra+sa-pf
#include<stdio.h>
int main(){
    int bs;
    printf("Enter Your Basic Salary :-");
    scanf("%d",&bs);
    int da=bs*36/100;
    int cca=bs*4/100;
    int hra= bs*9/100;
    int sa = da*7.75/100;
    int pf=4000;
    int finalSalary=bs+cca+da+hra+sa-pf;
    printf("your final salary is :- %d ",finalSalary);

};