package Lecture13;

class Node {
    int data;
    Node next = null;

    Node(int data) {
        this.data = data;
    }
}

public class Linklist {
    Node head = null;

    void addFirest(int data) {
        Node newNode = new Node(data);
        if (head == null) {
            head = newNode;
        } else {
            newNode.next = head;
            head = newNode;
        }
    }

    void printList() {
        if (head == null) {
            System.out.println("LinkList is empty");
        } else {
            Node temp = head;
            while (temp.next != null) {
                System.out.print(temp.data + "->");
                temp = temp.next;
            }
            System.out.println(temp.data);
        }

    }

    void addLast(int data) {
        Node newNode = new Node(data);
        if (head == null) {
            head = newNode;
        } else {
            Node temp = head;
            while (temp.next != null) {
                temp = temp.next;
            }
            temp.next = newNode;
        }
    }

    int count() {
        int count = 0;
        if (head == null) {
            System.out.println("LinkList is empty");
        }
        Node temp = head;
        while (temp.next != null) {
            count++;
            temp = temp.next;
        }
        return count + 1;
    }

    void addAtPos(int pos, int data) {
        if (pos <= 0 || pos > count() + 1) {
            System.out.println("Invalid Index");
        } else if (pos == 1) {
            addFirest(data);
        } else if (pos == count() + 1) {
            addLast(data);
        } else {
            Node newNode = new Node(data);
            Node temp = head;
            while (pos - 2 != 0) {
                temp = temp.next;
                pos--;
            }
            newNode.next = temp.next;
            temp.next = newNode;
        }
    }

    void deleteFirst() {
        if (head == null) {
            System.out.println("Linklist is empty.");
            return;
        }
        head = head.next;
    }

    void deleteLast() {
        if (head == null) {
            System.out.println("LinkList is Empty");
            return;
        }
        if (head.next == null) {
            head = null;
            return;
        }
        Node temp = head;
        while (temp.next.next != null) {
            temp = temp.next;
        }
        temp.next = null;
    }

    void deleteAtPos(int pos) {
        if (pos <= 0 || pos > count()) {
            System.out.println("Invalid position");
        }
        if (pos == 1) {
            deleteFirst();
        } else if (pos == count()) {
            deleteLast();
        } else {
            Node temp = head;
            while (pos - 2 != 0) {
                temp = temp.next;
                pos--;
            }
            temp.next = temp.next.next;

        }
    }

    public static void main(String[] args) {
        Linklist obj = new Linklist();
        System.out.println("Add First");
        obj.addFirest(10);
        obj.addFirest(20);
        obj.addFirest(30);
        System.out.println("Node count: " + obj.count());
        obj.printList();

        System.out.println("Add Last");
        obj.addLast(5);
        System.out.println("Node count: " + obj.count());
        obj.printList();

        System.out.println("Add At Pos");
        obj.addAtPos(3, 15);
        System.out.println("Node count: " + obj.count());
        obj.printList();

        System.out.println("Delete First");
        obj.deleteFirst();
        System.out.println("Node count: " + obj.count());
        obj.printList();

        System.out.println("Delete Last");
        obj.deleteLast();
        System.out.println("Node count: " + obj.count());
        obj.printList();

        System.out.println("Delete Pos");
        obj.deleteAtPos(2);
        System.out.println("Node count: " + obj.count());
        obj.printList();

    }

}
