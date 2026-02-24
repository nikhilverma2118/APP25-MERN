//Check if a Number is Divisible by 2 and 3
#include<stdio.h>
int main(){
    int n;
    printf("Enter a Number is :-");
    scanf("%d",&n);
    if(n%2==0){
        printf("Number is Divisible by 2");
    }
    else if(n%3==0){
        printf("Number is Divisible by 3");
    }
    else{
        printf("Number is Not Divisible by 2 and 3");
    }
};