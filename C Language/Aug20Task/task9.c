//WAP to input a four digit number and find the sum of digit

#include<stdio.h>
int main(){
    int num;
    printf("Enter a four digit number :- ");
    scanf("%d",&num);

    int d1=num%10;
        num=num/10;

        int d2=num%10;
        num=num/10;

        int d3=num%10;
        num=num/10;

        int d4=num%10;
        num=num/10;

        int res=d1+d2+d3+d4;
        printf("sum of 4 digit number :- %d",res);
};