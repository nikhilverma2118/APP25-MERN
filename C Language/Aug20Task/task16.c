//WAP to input total purchased product and per unit price of product and find total bill amount 
//total=(total product * per unit price)+9%CGST+11%SGST 10% discount on total 
#include<stdio.h>
int main(){
    float tp,price;
    printf("Enter a Total Product :- ");
    scanf("%f",&tp);
    printf("Enter a Total Price :- ");
    scanf("%f",&price);
    float TotalProductPrice=tp*price;
    float CGST=TotalProductPrice*9/100;
    float SGST=TotalProductPrice*11/100;
    float total=(TotalProductPrice+CGST+SGST);
    float floatdisWithTotal=total-(total*10/100);
    printf("total %f",floatdisWithTotal);



    // printf("%f",TotalProductPrice);


};