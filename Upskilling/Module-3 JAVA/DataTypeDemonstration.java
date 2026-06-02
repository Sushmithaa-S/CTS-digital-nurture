import java.util.Scanner;
public class DataTypeDemonstration {
    public static void main(String[] args){
        Scanner sc= new Scanner(System.in);
        System.out.println("enter integer value:");
        int integervar= sc.nextInt();
        System.out.println("enter float value:");
        float floatvar= sc.nextFloat();
        System.out.println("enter double value:");
        double doublevar= sc.nextDouble();
        System.out.println("enter char value:");
        char charvar= sc.next().charAt(0);
        System.out.println("enter boolean value:");
        boolean boolvar= sc.nextBoolean();
        System.out.println("Integer value:"+ integervar);
        System.out.println("Float value:"+ floatvar);
        System.out.println("double value:"+ doublevar);
        System.out.println("charvar value:"+ charvar);
        System.out.println("boolean value:"+ boolvar);
        sc.close();
    }
}
