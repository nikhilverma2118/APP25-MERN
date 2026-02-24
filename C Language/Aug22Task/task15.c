//Check if a number is negative or zero
#include<stdio.h>
int main(){
    int n;
    printf("Enter a Number is :-");
    scanf("%d",&n);
    if(n<0){
        printf("Number is negative");
    }
    else if(n==0){
        printf("Number is Zero");
    }
    else{
        printf("Not a number is equal to Zero and not a number is negative");
    }
};
