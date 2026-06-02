import java.util.Scanner;
import java.io.File;
import java.io.FileNotFoundException;
public class FileReading {
    public static void main(String[] args){
        try{
            File file= new File("something.txt");
            Scanner reader = new Scanner(file);
             while(reader.hasNextLine()) {

                String data = reader.nextLine();

                System.out.println(data);
            }

            reader.close();

        }
        catch(FileNotFoundException e) {

            System.out.println("File not found.");

        }
        }
    }

