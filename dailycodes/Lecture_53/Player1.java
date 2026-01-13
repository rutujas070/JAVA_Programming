import java.util.*;
public class Player1 implements Comparable<Player> {
    String pName;
    int jerNo;
    Player1(int jerNo, String pName){
        this.pName=pName;
        this.jerNo=jerNo;
    }
    public int compareTo(Player obj){
        return pName.compareTo(obj.pName);
    }

    void disp(){
        System.out.println("PlayerNAme: "+pName+" Jersy No: "+jerNo);
    }
}
class SortByName implements Comparator<Player1>{
    public int compare(Player1 obj1,Player1 obj2){
        return obj1.pName.compareTo(obj2.pName);
    }
}

class SortByJerNo implements Comparator<Player1>{
    public int compare(Player1 obj1,Player1 obj2){
        return obj1.jerNo-obj2.jerNo;
    }
}

class ArryListDemo{
    public static void main(String[] args) {
        ArrayList<Player1> ts=new ArrayList<>();
        ts.add(new Player1(18, "Virat"));
        ts.add(new Player1(20, "Rohit"));

        Collections.sort(ts,new SortByName());
        Iterator<Player1> itr=ts.iterator();
        while(itr.hasNext()){
            Player1 obj=(Player1)itr.next();
            obj.disp();
        }


        Collections.sort(ts,new SortByJerNo());
        Iterator<Player1> itr1=ts.iterator();
        while(itr1.hasNext()){
            Player1 obj=(Player1)itr1.next();
            obj.disp();
        }


    }
}