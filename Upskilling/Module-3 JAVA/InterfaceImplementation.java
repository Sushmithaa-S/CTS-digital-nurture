interface Playable{
    void play();
}
class Guitar implements Playable{
    public void play(){
        System.out.println("Guitar makes music using strings");
    }
}
class Piano implements Playable{
    public void play(){
        System.out.println("piano uses keys");
    }
}


public class InterfaceImplementation {
    public static void main(String[] args){
        Guitar g= new Guitar();
        Piano p= new Piano();
        g.play();
        p.play();
    }
}
