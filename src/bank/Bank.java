package bank;

import java.util.ArrayList;

import model.Account;

public class Bank {


private ArrayList<Account> accounts=new ArrayList<>();

public void addAccount(Account account){
     accounts.add(account);
}

public Account findAccount(String userId){
  
    for (Account account : accounts) {
            if (account.getUserId().equals(userId)) {
                return account;
            } 
    }
    return null;
      
}

public Account  authenticate(String userId,int pin){
      Account account=findAccount(userId); 
      if(account==null){
        return null;
      }
                if(account.checkPin(pin)){
                      return account;
                }
    return null;
}



}
