//write a java program to reverse a number

import java.util.*;

class Main {
    public static void main(String[] args) {
      int n = 165;
      String  rev = "";
      while(n>0){
        rev = rev + (n%10 + "");
        n = n/10;
      }
      System.out.println(rev);
    }
}