package Lecture13;

class Node{
    int data;
    Node next = null;
    Node prev=null;

    Node(int data) {
        this.data = data;
    }
}

public class DoublyLinklist {
    Node head=null;
    void addFirst(int data){
        Node newNode=new Node(data);
        if(head==null){
            head=newNode;
        }else{
            newNode.next=head;
            head=newNode;
            head.next.prev=head;
        }
    }

    void printLinkList(){
        Node temp=head;
        if(head==null){
            System.out.println("LinkList is empty");
        }
        while(temp.next!=null){
            System.out.println(temp.data+" -> ");
            temp=temp.next;
        }
        System.out.println(temp.data);
    }

    void addLast(int data){
        Node newNode=new Node(data);
        if(head==null){
            head=newNode;
        }else{
            Node temp=head;
            while(temp.next!=null){
                temp=temp.next;
            }
            temp.next=newNode;
            newNode.prev=temp;
        }
    }

    int count(){
        Node temp=head;
        int count=0;
        while(temp!=null){
            count++;
            temp=temp.next;
        }
        return count;
    }

    void addAtPos(int pos,int data){
        if(pos<=0 || pos>count()+1){
            System.out.println("Invalid position");
            return;
        }
        if(pos==1){
            addFirst(data);
        }else if(pos==count()+1){
            addLast(data);
        }else{
            Node newNode=new Node(data);
            Node temp=head;
            while(pos-2!=0){
                temp=temp.next;
                pos--;
            }
            newNode.next=temp.next;
            newNode.prev=temp;
            temp.next=newNode;
        }
    }

    void deleteFirest(){
        if(head==null){
            System.out.println("LisnkList is empty");
            return;
        }
        if(count()==1){
            head=null;
        }else{
            Node temp=head;
            while(temp.next.next!=null){
                temp=temp.next;
            }
            temp.next.prev=null;
            temp.next=null;
        }
    }

    void deleteAtPos(int pos){
        if(pos<=0||pos>count()){
            System.out.println("Invalid Position");
            return;
        }if(pos==1){
            deleteFirest();
        }else if(pos==count()){

        }else{
            Node temp=head;
            while(pos-2!=0){
                temp=temp.next;
                pos--;
            }
            temp.next=temp.next.next;
            temp.next.prev.prev=null;
            temp.next.prev.next=null;
            temp.next.prev=temp;
        }
    }
}
