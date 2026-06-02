import java.util.Scanner;
class Car{
    String make; String model; int year;
    Car(String make, String model, int year){
        this.make= make;
        this.model = model;
        this.year= year;
    }
    void display(){
        System.out.println("Car details");
        System.out.println("Make:" + make);
        System.out.println("Model:" + model);
        System.out.println("Year:" + year);
    }
    
}

public class ClassandObjectCreation {
    public static void main(String[] args){
        Scanner sc= new Scanner(System.in);
        System.out.println("enter make,model and year:");
        String a= sc.nextLine();
        String b= sc.nextLine();
        int c= sc.nextInt();
        Car c1= new Car(a,b,c);
        c1.display();
        sc.close();
    }
}
