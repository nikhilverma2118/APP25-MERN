// WAP to input current temperature in integer and print the weather mood. (-10 to +10 – cold , 11 to 30 – normal, below 10 – freezing , above 30 – hot) 
#include<stdio.h>
int main(){
    float tem;
    printf("Enter your tempreture :-");
    scanf("%f",&tem);
    if(tem>=-10 && tem<=10){
        printf("Tempreture is Cold");
    }
    else if(tem>=11 && tem<=30){
        printf("Tempreture is normal");
    }
    else if(tem<-10){
        printf("Tempreture is freezing");
    }
    else if(tem>30){
        printf("Tempreture is hot");
    }
};