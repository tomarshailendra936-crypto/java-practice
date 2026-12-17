// WAP to return idnex of two element of array which sum is equal to target element




class Main {
    public static int[] main(String[] args) {
  //System.out.println("Hello, World!");
  
  int[] arr = {5, 11, 6, 5, 9};
  int i;
  int j;
  int[] val;
  int tar = 15;
  int sum = 0;
  
  for(i=0; i<arr.length; i++){
    for(j=i+1; j<arr.length; j++){
     sum = arr[i] + arr[j];
     if(sum == tar){
      return val{i, j};
     // System.out.println(i,j);
     }
      
    }
  }
}
}