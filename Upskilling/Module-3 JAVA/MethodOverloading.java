import java.util.Scanner;
public class MethodOverloading {
    public static void main(String[] args){
        Scanner sc= new Scanner(System.in);
        System.out.println("enter two doubles values:");
        double d1= sc.nextDouble();
        double d2=sc.nextDouble();
        add(d1,d2);
        System.out.println("enter two integer values:");
        int n1= sc.nextInt();
        int n2=sc.nextInt();
        add(n1,n2);
        System.out.println("enter three integer values:");
        int a= sc.nextInt();
        int b= sc.nextInt();
        int c= sc.nextInt();
        add(a,b,c);
        sc.close();
    }
     static void add(int a, int b){
        System.out.println("the sum of two integers:" + (a+b));
     } 
     static void add(int a, int b,int c){
        System.out.println("the sum of three integers:" + (a+b+c));
     } 
     static void add(double a, double b){
        System.out.println("the sum of two doubles:" + (a+b));
     } 

}
