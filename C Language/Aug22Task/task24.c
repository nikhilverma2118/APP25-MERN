//Check if a person is senior citizen (age  60). 
#include<stdio.h>
int main(){
    int age;
    printf("Enter a person age :- ");
    scanf("%d",&age);
    if(age>=60){
        printf("Person is senior citizen");
    }
    else{
        printf("Person is not senior citizen");
    }

}