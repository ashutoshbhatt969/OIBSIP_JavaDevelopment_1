import bank.Bank;
import model.Account;
import atm.ATM;

public class Main {

    public static void main(String[] args) {
        
    Bank bank=new Bank();
    Account ac1=new Account("A101","Aman",1234,1000);
    Account ac2=new Account("A103","Anant",2234,10000);
    Account ac3=new Account("A105","Amit",3234,1000);
    Account ac4=new Account("A106","Rani",4234,5000);
    Account ac5=new Account("A107","Raja",1234,500);

    bank.addAccount(ac1);
    bank.addAccount(ac2);
    bank.addAccount(ac3);
    bank.addAccount(ac4);
    bank.addAccount(ac5);



    ATM atm =new ATM(bank);
    atm.start();

    }

    
     
    
 
}
