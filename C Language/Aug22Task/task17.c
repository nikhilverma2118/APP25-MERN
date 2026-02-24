// Check if a character is a vowel (a, e, i, o, u). 
#include<stdio.h>
#include<conio.h>
int main(){
    char ch;
    printf("Enter a Charecter :- ");
    ch=getchar();
    printf("%c",ch);
    if(ch=='a' || ch=='e' || ch=='i' || ch=='o' || ch=='u'){
        printf(" Enter Your Charecters is Vowel");
    }
    else{
        printf(" Enter Your Charecters not a Vowel");
    }

};