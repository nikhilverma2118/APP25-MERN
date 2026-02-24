//Check if a Number is positive and even
#include<stdio.h>
int main(){
    int n;
    printf("Enter a Number is :-");
    scanf("%d",&n);
    if(n%2==0){
        printf("Number is even");
    }
    else if(n>0){
        printf("Number is positive");
    }
    else{
        printf("Invalid Number");
    }
};