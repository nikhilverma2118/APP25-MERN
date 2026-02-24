//WAP to input shopping amount and calculate total amount 
//total amount =shopping amount + 18% gst 
#include<stdio.h>
int main(){
    int sm;
    printf("Enter a Shopping Amount :-");
    scanf("%d",&sm);
    int tm=sm+(sm*18/100);
    printf("total amount :- %d",tm);
};