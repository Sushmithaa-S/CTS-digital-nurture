import java.util.Scanner;
public class TryCatchExample {
    public static void main(String[] args){
        Scanner sc= new Scanner(System.in);
        System.out.println("enter two numbers:");
        int a= sc.nextInt();
        int b= sc.nextInt();
        try{
            double divide = a/b;
            System.out.println(divide);
        }
        catch(ArithmeticException e){
            System.out.println(e);
        }
        sc.close();
    }
}
