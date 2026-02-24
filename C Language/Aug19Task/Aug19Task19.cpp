//Suppose you have 1000 rupees.Input cost of a pen and print numbers of a pens can be purchage from money.

#include<stdio.h>
int main(){
	int total=1000,penCost,res;
	printf("Enter a pen Cost :");
	scanf("%d",&penCost);
	res=total/penCost;
	printf("Remove Last degite number and his anwer is : %d " ,res);
};
