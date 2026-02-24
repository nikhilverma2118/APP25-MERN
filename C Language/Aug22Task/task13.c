//Check if a Number is Divisible by 5 and 7
#include<stdio.h>
int main(){
    int n;
    printf("Enter a Number is :-");
    scanf("%d",&n);
    if(n%5==0){
        printf("Number is Divisible by 5");
    }
    else if(n%7==0){
        printf("Number is Divisible by 7");
    }
    else{
        printf("Number is Not Divisible by 5 and 7");
    }
};