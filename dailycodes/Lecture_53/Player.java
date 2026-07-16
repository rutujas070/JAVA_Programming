//This program sort player name alphaveticaly

import java.util.*;
public class Player implements Comparable<Player> {
    String pName;
    int jerNo;
    Player(int jerNo, String pName){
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

class TreeSetDemo{
    public static void main(String[] args) {
        TreeSet<Player> ts=new TreeSet<>();
        ts.add(new Player(18, "Virat"));
        ts.add(new Player(20, "Rohit"));

        Iterator<Player> itr=ts.iterator();
        while(itr.hasNext()){
            Player obj=(Player)itr.next();
            obj.disp();
        }
    }
}
