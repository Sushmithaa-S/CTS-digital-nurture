import java.util.HashMap;
import java.util.Scanner;
public class HashmapExample {
    public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    HashMap<Integer, String> map = new HashMap<>();
        map.put(1, "Apple");
        map.put(2, "Banana");
        map.put(3, "Mango");
        System.out.println(map.get(n));
        sc.close();
    }
   
}
