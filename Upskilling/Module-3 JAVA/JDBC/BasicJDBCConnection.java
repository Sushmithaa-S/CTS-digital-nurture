package JDBC;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;
import java.sql.ResultSet;

public class BasicJDBCConnection {
    public static void main(String[] args){
        String url= "jdbc:mysql://localhost:3306/school";
        String user= "root";
        String password= "Mydatabase12";
        try{
            Connection con = DriverManager.getConnection(url,user,password);
            System.out.println("connected successfully");
            Statement st = con.createStatement();
            String query= "INSERT INTO student(id,name,age,dept) VALUES(102,'Priya',22,'CSE')";
            int rows= st.executeUpdate(query);
            System.out.println(rows+ " rows inserted.");
            ResultSet rs = st.executeQuery("SELECT * FROM student"); 
            while(rs.next()){
                System.out.println(rs.getInt("id") + " "+
                                    rs.getString("name")+ " "+ 
                                    rs.getInt("age") + " "+ 
                                    rs.getString("dept" ));
            }
        }
        catch(Exception e){
            e.printStackTrace();
        }
    }
}
