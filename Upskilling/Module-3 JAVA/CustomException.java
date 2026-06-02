import java.util.Scanner;

class invalidAgeException extends Exception{
    invalidAgeException(String message){
        super(message);
    }
}

public class CustomException {
    public static void main(String[] args){
        Scanner sc= new Scanner(System.in);
        int age= sc.nextInt();
        try{
            agecheck(age);
        }
        catch(invalidAgeException e){
            System.out.println("custom exception:"+ e.getMessage());
        }
        sc.close();
    }
    static void agecheck(int age) throws invalidAgeException{
        if(age<18){
            throw new invalidAgeException("You should be 18 years of age or above.");
        }
        else{
            System.out.println("You are eligible.");
        }
    }
}
