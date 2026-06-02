import java.util.Scanner;
import java.util.Random;

public class NumberGuessingGame {
    public static void main(String[] args){
        Random rand= new Random();
        int gennumber= rand.nextInt(100)+1;
        Scanner sc= new Scanner(System.in);
        int guess= 0;
        while(guess!=gennumber){
            System.out.println("take a guess!");
            guess= sc.nextInt();
            if(guess < gennumber){
            System.out.println("too small");
        }
        else if(guess > gennumber){
            System.out.println("too large");
        }
        else{
            System.out.println("correct!");
        }
        }
        sc.close();
    }
}
