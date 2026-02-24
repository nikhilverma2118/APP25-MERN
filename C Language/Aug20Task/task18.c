//WAP to input total electricity unit consumed and per unit charge and find the total electricity bill with 10% discount on total bill 
#include<stdio.h>
int main(){
    int te,upc;
    printf("Enter a Total Electricity :- ");
    scanf("%d",&te);
    printf("Enter a unit per charge :- ");
    scanf("%d",&upc);
    int total=te*upc;
    int totalWithDiscountBill=total-(total*10/100);
    printf("total electricity bill :- %d",totalWithDiscountBill);

};