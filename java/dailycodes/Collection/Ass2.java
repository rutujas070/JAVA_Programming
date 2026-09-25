import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.ListIterator;

public class Ass2 {
    public static void main(String[] args) {
        List<Integer> list=new ArrayList<>();
        list.add(10);
        list.add(20);
        list.add(30);
        list.add(40);
        list.add(50);
       // list.add(null);
        int num=list.get(0);

        ListIterator<Integer> itr=list.listIterator();

        while (itr.hasNext()) {
            int n=itr.next();
            if(n>=num){
                num=n;
            }
           // System.out.println(itr.next());
        }
        while(itr.hasPrevious()){
            System.out.println(itr.previous());
        }
        System.out.println(num);
        System.out.println(list);
        
    }
}
