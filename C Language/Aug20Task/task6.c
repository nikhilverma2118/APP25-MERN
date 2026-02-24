//WAP to input secodnd and calculate hours : minutes : seconds
#include<stdio.h>
int main(){
    int s;
    printf("Enter total no.. of seconds : ");
    scanf("%d",&s);

    int h=s/3600;
    int rs=s-h*3600;
    int m=rs/60;
    int rs1=rs-m*60;
    printf("%d second = %d hours %d minutes %d seconds :- ",s,h,m,rs1);

};