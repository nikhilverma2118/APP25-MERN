//0,1,1,2,3,5,8,13,21,34
#include<stdio.h>
int main(){
	int a-0,b=1;
	printf("%d\t%d\t",a,b);
	int c=a+b;
	for(;c<=35;c=a+b){
		printf("%d\t",c);
		a=b;
		b=c;
	}
	
}
