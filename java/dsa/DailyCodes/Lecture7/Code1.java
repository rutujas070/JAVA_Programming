//Count the element witch has atleat one element greate than itself

package DailyCodes.Lecture7;
class OneElementGreaterCount{
    public static void main(String[] args){
        int count=0;
        int array[]=new int[]{2,5,1,4,6,0,8,1,3,8};
        for(int i=0;i<array.length;i++){
            for(int j=0;j<array.length;j++){
                if(array[i]<array[j])
                    count++;
            }
            break;
        }
        System.out.println("Count of no with has at leat one element greater is: "+ ++count);

    }
}