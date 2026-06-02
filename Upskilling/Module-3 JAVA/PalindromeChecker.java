import java.util.Scanner;
public class PalindromeChecker {
    public static void main(String[] args){
        Scanner sc= new Scanner(System.in);
        String s= sc.nextLine();
        s= s.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();
        int left=0; int right= s.length()-1;
        boolean pal= true;
        while(left<right){
            if(s.charAt(left) != s.charAt(right)){
                pal= false;
                break;
            }
            left++;
            right--;
        }
        if(pal){
            System.out.println("A palindrome.");
        }
        else{
            System.out.println("Not a palindrome");
        }
        sc.close();
    }
}
