import java.util.ArrayList;
import java.util.Scanner;
public class ArrayListExample {
    public static void main(String[] args){
        ArrayList<Integer> l= new ArrayList<>();
        Scanner sc= new Scanner(System.in);
        int n= sc.nextInt();
        for(int i=0;i<n;i++){
            l.add(sc.nextInt());
        }
        System.out.println("The array elements:");
        for(int a:l){
            System.out.println(a + " ");
        }
        sc.close();

    }
}
