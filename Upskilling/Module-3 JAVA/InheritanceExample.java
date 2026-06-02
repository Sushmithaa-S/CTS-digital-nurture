
class Animal{
    void makeSound(){
        System.out.println("Animal makes sound.");
    }
}
class Dog extends Animal{
    void makeSound(){
        System.out.println("Dog Barks");
    }
}
public class InheritanceExample {
    public static void main(String[] args){
        Dog d = new Dog();
        d.makeSound();
    }
}
