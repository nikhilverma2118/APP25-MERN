// Check if entered username and password are correct.(valid username=Techpile and password=123
#include<stdio.h>
#include<string.h>
int main(){
  char usn[10];
  printf("Enter your username :- ");
  scanf("%s",&usn);
  int pass;
  printf("Enter your password :- ");
  scanf("%d",&pass);
  if(strcmp(usn, "Techpile")==0 && pass==123){
    printf("Your Profile is Open");
  }
  else{
    printf("Increct password");
  }

};