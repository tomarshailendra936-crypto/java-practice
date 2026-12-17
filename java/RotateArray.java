//WAP to a program to rotate an array by kth time
import java.util.Arrays;
class RotateArray{
public static void main(String[] args){
int[] ar = {10,2,4,6,9};
		int k =4;
//System.out.println(Arrays.toString(ar));

}
	public static int[] rotate(int[] ar, int k){
		
int n = ar.length;
		if (n==0){
		return ar;
		}
	    for (int i = 0; i < k; i++) {
            int last = ar[n - 1];
            for (int j = n - 1; j > 0; j--) {
                ar[j] = ar[j - 1];
            }
            ar[0] = last;
}
return ar;
}
}