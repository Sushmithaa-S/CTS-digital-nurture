import java.util.Scanner;
import java.lang.StringBuilder;
public class StringReversal {
    public static void main(String[] args){
        Scanner sc= new Scanner(System.in);
        String s= sc.nextLine();
        StringBuilder sb= new StringBuilder(s);
        sb.reverse();
        System.out.println("The reversed string:" + sb.toString());
        sc.close();
    }
}
