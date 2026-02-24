//loop : where updation is variable
//0,1,3,6,10,15,21
#include<stdio.h>
int main(){
    int n=0,j;
    printf("Enter A Ending Number :- ");
    scanf("%d",&j);
    for(int i=0; i<=j; i+n){
        printf("%d",i);
        n=n+1;
    }


}