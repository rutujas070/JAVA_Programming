import java.util.*;

class Enumcursor {
    public static void main(String[] args) {
        Vector<String> vec=new Vector<>();
        vec.add("Ram");
        vec.add("Sita");
        vec.add("Rutuja");
        System.out.println(vec);

        Iterator<String> itr=vec.iterator();

        ListIterator<String> itr_L=vec.listIterator();

        Enumeration<String> itr_en=vec.elements();
        while(itr_en.hasMoreElements()){
            System.out.println(itr_en.nextElement());
        }
    }
    
}
