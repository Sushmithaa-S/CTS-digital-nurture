import java.util.Scanner;
public class SimpleCalculator {
    public static void main(String[] args){
        Scanner sc= new Scanner(System.in);
        System.out.println("enter two numbers:");
        int n1= sc.nextInt();
        int n2= sc.nextInt();
        System.out.println("enter a character(+,-,*,/):");
        char operator= sc.next().charAt(0);
        if(operator=='+'){
            System.out.println(n1+n2);
        }
        else if(operator=='-'){
            System.out.println(n1-n2);
        }
        else if(operator=='*'){
            System.out.println(n1*n2);
        }
        else{
            System.out.println(n1/n2);
        }
        sc.close();
    }
}
