//WAP TO PRINT ALL numbers that is divides by 3 and 7 between 1 to 70
#include<stdio.h>
int main(){
	int i=1;
	for(i; i<=70; i++){
		if(i%3==0 && i%7==0){
			printf("%d\t",i);
		}
	}
}

