package atm;


import java.util.ArrayList;
import java.util.Scanner;
import bank.Bank;
import model.Account;
import model.Transaction;

public class ATM {

    private Bank bank;
    private Account currentUser;
    Scanner sc=new Scanner(System.in);


   public ATM(Bank bank){
    this.bank=bank;
   }

   public void start() {
    System.out.println("=================================");
    System.out.println("      Welcome to ATM System");
    System.out.println("=================================");

    boolean isLoggedIn = login();

    if (isLoggedIn) {
        showMenu();
    } else {
        System.out.println("Access Denied!");
        System.out.println("Too many incorrect login attempts.");
    }
}



public boolean login(){
     int attempt=0;
    while(attempt<3){
        System.out.println("Attempt "+attempt+" of 3");
        System.out.print("Enter UserId: ");
    String userId=sc.next();
    System.out.print("Enter PIN : ");
    int pin=sc.nextInt();


     Account account = bank.authenticate(userId, pin);
       if (account != null) {
            currentUser = account;
            System.out.println("Login successful");
            return true;
        } else {
           System.out.println("InValid Credentials !");
          attempt++;  
        }  
    }
    System.out.println("Maximum number of attempts has been reached! Try later");
     return false;
}


public void  showMenu(){
    boolean running =true;
    while(running){
    System.out.println("========== ATM MENU ==========");
    System.out.println("1. Transaction History");
    System.out.println("2. Withdraw");
    System.out.println("3. Deposit");
    System.out.println("4. Transfer");
    System.out.println("5. CurrentBalance");
    System.out.println("6. Quit");

    System.out.print("Enter your choice: ");
    int choice = sc.nextInt();
    
    switch (choice) {
        case 1:
            // Transaction History
            transactionHistory();
            break;

        case 2:
            // Withdraw
            withdraw();
            break;

        case 3:
            // Deposit
            deposit();
            break;

        case 4:
            // Transfer
            transfer();
            break;

        case 5:
             currentBalance();    
             break;
        case 6:
            // Exit
            quit();
            running=false;
            break;

        default:
            System.out.println("Invalid choice: ");
    }
}
}
 
public void  withdraw(){
    System.out.print("Enter amount : ");
    double amount=sc.nextDouble();
    if(amount<=0){
        System.out.println("Entered invalid amount!");
        return;
    }
     boolean success= currentUser.withdraw(amount);
    if(success){
           System.out.println("Withdrawal Successful!");
    }else{
        System.out.println("Insufficient funds!");
    }    
   
}
public void currentBalance(){
    System.out.println("Current Balance :Rs. "+currentUser.getBalance());
}

public void deposit(){
    System.out.print("Enter amount : ");
   double amount=sc.nextDouble();
    if (amount>0) {
        currentUser.deposit(amount);
        System.out.println("Deposit Successfully!");
    }else{
        System.out.println("Invalid amount!\n" + //
                        "Please enter an amount greater than 0.");
    }
}

public void transfer(){
    System.out.print("Enter receipt UserId : ");
    String recipientId=sc.next();
    if(recipientId.equals(currentUser.getUserId())){
            System.out.println("Cannot transfer to your own account");
            return;
    }
    Account recipient= bank.findAccount(recipientId);
    if(recipient==null){
        System.out.println("Account not found!");
        return;
    }
    System.out.print("Enter amount ");
    
    double amount=sc.nextDouble();
    if(amount<=0){
        System.out.println("Invalid amount");
        return;
    }
    boolean success =currentUser.withdraw(amount);
    if(success){
        
        System.out.println("Amount "+amount+" transfer successfully from your account!");
        recipient.deposit(amount);
        return;
    }
    System.out.println("Insufficient funds!");

}

public void transactionHistory(){
    ArrayList<Transaction> history=currentUser.getHistory();
    
    if(history.isEmpty()){
        System.out.println("NO Transaction");
        return;
    }
    int i=1;
        System.out.println("========== TRANSACTION HISTORY ==========");
    for (Transaction transaction : history) {
       
        System.out.println("========== TRANSACTION "+i+" ==========");
         System.out.println(transaction);
         i++;
    }

}

public void quit() {
    System.out.println("Thank you for using our ATM.");
    System.out.println("Have a nice day!");
}


}
