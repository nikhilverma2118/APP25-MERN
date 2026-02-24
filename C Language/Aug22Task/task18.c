// Check if a character is an alphabet (A–Z or a–z). 
#include<stdio.h>
int main(){
    char ch;
    printf("Enter a Charecter is :- ");
    scanf("%c",&ch);
    int val=ch;
    printf("%d",val);

    if(val>=65 && val<=90 || val>=97 && val<=122){
        printf("Enter Your Charecter is Alphabet");
    }
    else{
        printf("Enter Your Charecter Not a Alphabet");
    }
};