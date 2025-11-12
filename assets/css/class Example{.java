class Example{
public static void main(String args[]){
int[] ar={50,10,20,80,30,90,60,90,70};
int max=ar[0];
int sMax=-1;
for (int i = 1; i < ar.length; i++){
if(ar[i]>max){
sMax=max;
max=ar[i];
}else if(ar[i]>sMax){
sMax=ar[i];
}
}
System.out.println(sMax);
}
}