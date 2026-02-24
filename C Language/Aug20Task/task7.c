//WAP to input maximum number of posible notes in a given rupees
#include<stdio.h>
int main(){
    int amount;
    printf("Enter an amount : ");
    scanf("%d",&amount);
     int note500=amount/500;
     int ra=amount-note500*500;

     int note200=ra/200;
     int ra1=ra-note200*200;

     int note100=ra1/100;
     int ra2=ra1-note100*100;

     int note50=ra2/50;
     int ra3=ra2-note100*50;

     int note20=ra3/20;
     int ra4=ra3-note20*20;

     int note5=ra4/5;
     int ra5=ra4-note5*5;

     int note2=ra5/2;
     int ra6=ra5-note2*2;

     printf("poible notes of 200 %d",note200);


};