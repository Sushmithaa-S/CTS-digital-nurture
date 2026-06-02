class Thread1 extends Thread{
    public void run(){
        for(int i=0;i<10;i++){
            System.out.println(i);
        }
    }
}
class Thread2 extends Thread{
    public void run(){
        for(int i=11;i<20;i++){
            System.out.println(i);
        }
    }
}
public class ThreadCreation {
    public static void main(String[] args){
        Thread1 t= new Thread1();
        t.start();
        Thread2 d= new Thread2();
        d.start();
    }
}
