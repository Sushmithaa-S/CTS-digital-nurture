import java.util.Scanner;
public class OperatorPrecedence {
    public static void main(String[] args){
        Scanner sc= new Scanner(System.in);
        System.out.println("Enter three integers:");
        int a= sc.nextInt();
        int b= sc.nextInt();
        int c= sc.nextInt();
        double result = (a * b - 5 + c);
        System.out.println("first, "+ a+ " * "+b +" gives "+ a*b);
        System.out.println("Next," + a*b +"-5 " + " gives " + (a*b-5));
        System.out.println("Lastly, "+ (a*b-5) + "+"+ c + " gives " + result);
        System.out.println(result);
        sc.close();
    }
}
