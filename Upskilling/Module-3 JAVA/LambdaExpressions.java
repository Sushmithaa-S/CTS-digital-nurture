import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;
public class LambdaExpressions {
    public static void main(String[] args){
        ArrayList<String> str= new ArrayList<>();
        Scanner sc= new Scanner(System.in);
        System.out.println("enter size of list");
        int n= sc.nextInt();
        for(int i=0;i<n;i++){
            str.add(sc.next());
            
        }
        Collections.sort(str);
        System.out.println(str);
        sc.close();
    }
}
