//Optimize approach for count the count of element witch has atleat one element grater than itself

package DailyCodes.Lecture7;

public class Optimize1 {
    public static void main(String[] args) {
        int max=Integer.MIN_VALUE;
        int array[]=new int[]{2,5,1,4,6,0,8,1,3,8};
        for(int i=0;i<array.length;i++){
            if(array[i]>max){
                max=array[i];
                System.out.println(max);
            }
        }
        int count=0;
        for(int i=0;i<array.length;i++){
            if(array[i]==max){
                count ++;
            }
        }
        System.out.println(count);
        System.out.println("Count of no with has at leat one element greater is: "+(array.length-count));
    }    
}
