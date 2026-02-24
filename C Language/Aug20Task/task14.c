//WAP to find parameter of rectangle 
#include<stdio.h>
int main(){
    int leanth,breadth;
    printf("Enter a Leanth :- ");
    scanf("%d",&leanth);
    printf("Enter a breadth :- ");
    scanf("%d",&breadth);
    int rec=2*(leanth+breadth);
    printf("parameter of rectangle :- %d",rec);
};