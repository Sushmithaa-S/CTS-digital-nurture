package JDBC;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.Statement;
import java.sql.ResultSet;

public class JDBCExample {
      public static void main(String[] args) {

        String url = "jdbc:mysql://localhost:3306/empdetails";
        String user = "root";
        String password = "Mydatabase12";

        try {
            // Connect to database
            Connection con = DriverManager.getConnection(url, user, password);

            System.out.println("Connected Successfully!");

            // INSERT QUERY
            String insertQuery =
                    "INSERT INTO emp(empno, empname, empsal) VALUES (?, ?, ?)";

            PreparedStatement pst =
                    con.prepareStatement(insertQuery);

            pst.setInt(1, 109);
            pst.setString(2, "Nitin");
            pst.setDouble(3, 50000);

            int rows = pst.executeUpdate();

            System.out.println(rows + " row inserted.");

            // SELECT QUERY
            Statement st = con.createStatement();

            ResultSet rs =
                    st.executeQuery("SELECT * FROM emp");

            System.out.println("\nEmployee Details:");

            while (rs.next()) {

                System.out.println(
                        rs.getInt("empno") + " " +
                        rs.getString("empname") + " " +
                        rs.getDouble("empsal")
                );
            }

            con.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
}
}
