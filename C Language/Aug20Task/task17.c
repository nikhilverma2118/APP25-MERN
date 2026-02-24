//WAP to input annual turn over of a company and calculate the income tax of company 
//IT=(12%gst of annual turn over + 17%of TDS)-5% discount on total 
#include<stdio.h>
int main(){
    int ATO ;
    printf("Enter a annual turn over :-");
    scanf("%d",&ATO);
    int gst=ATO*12/100;
    int tds=ATO*17/100;
    int total=gst+tds;
    int totalWithDiscount=total-(total*5/100);
    printf(" income tax :- %d",totalWithDiscount);


};