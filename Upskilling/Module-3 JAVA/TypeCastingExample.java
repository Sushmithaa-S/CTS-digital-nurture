import java.util.Scanner;
public class TypeCastingExample {
    public static void main(String[] args){
        Scanner sc= new Scanner(System.in);
        //enter a integer value
        int n= sc.nextInt();
        //enter a double value
        double d= sc.nextDouble();
        double d1= n;
        int n1= (int)d;
        System.out.println("int -> double :" + d1);
        System.out.println("double -> int: "+ n1);
        sc.close();
    }
}
