import java.util.*;

class IteratorDemo2 {
    public static void main(String[] args) {
        ArrayList<Integer>al=new ArrayList<>();
        al.add(10);
        al.add(20);
        al.add(30);

        System.out.println(al);
        
        // Iterator<Integer> iter=al.iterator();
        // while(iter.hasNext()){
        //     System.out.println(iter.next());
        // }

        ListIterator itr_L=al.listIterator();
        while(itr_L.hasNext()){
            System.out.println(itr_L.next());
        }


        while(itr_L.hasPrevious()){ 
            System.out.println(itr_L.previous());
        }
    }
}
