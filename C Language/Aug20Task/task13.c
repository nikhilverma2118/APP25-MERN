//WAP to input your tution fee and calculate the total fee
//total fee = tution fee + examination fee + library fee + extra activities fee + management charge 
//examination fee = 30% of total fee 
//library fee = 1000
//extra activities charge = 20% of total fees
// management charge = 3% of total fees

#include<stdio.h>
int main(){
    int tf;
    printf("Enter your Total fees :- ");
    scanf("%d",&tf);
    int examnation_fee=(tf*30)/100;
    int library_fees=1000;
    int EAC=(tf*20)/100;
    int MC=(tf*3)/100;
    int total_fees=tf+examnation_fee+library_fees+EAC+MC;
    printf("your total fees is :- %d ",total_fees);
};