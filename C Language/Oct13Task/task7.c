//WAP to print all numbers divided by 3 and 5 between 1 to 50
#include<stdio.h>
int main(){
	int i=1;
	for(i; i<=50; i++){
		if(i%3==0 && i%5==0){
			printf("%d\t",i);
		}
	}
}
