package model;

import java.util.ArrayList;

public class Account {
private String userId;
private int pin;
private String name;
private double balance;

public Account(){
    userId="Unknown";
    pin=1234;
    name="Unknown";
    balance=500;
}

public Account(String userId,String name,int pin,double balance){
    this.name=name;
    this.userId=userId;
    this.pin=pin;
    this.balance=balance;
}



private ArrayList<Transaction> history=new ArrayList<>();


@Override
public String toString(){
    return "Name    :"+name+"\n"+
           "UserId  :"+userId+"\n"+
           "Balance :"+balance+"\n";
}

public String getUserId(){
    return userId;
}

public String getName() {
    return name;
}

public double getBalance() {
    return balance;
}

public void deposit(double amount){
    this.balance+=amount;
    //  System.out.println("Rs."+amount+" Credited  to your account!");
    Transaction obj=new Transaction("Deposit" , amount, "Cash Deposit");
    history.add(obj);
    // addTransaction(obj);
      
}



public boolean withdraw(double amount){ 
    if(amount<=0 || amount>balance){
        return false;
    }

    this.balance-=amount;
    // System.out.println("Rs."+amount+" debited  from your account!");
    Transaction obj=new Transaction("Debit" ,amount, "Cash Withdraw");
    history.add(obj);
    return true;
}



public ArrayList<Transaction> getHistory(){
    return history;
}

public boolean checkPin(int pin){
    return this.pin==pin;
}


}