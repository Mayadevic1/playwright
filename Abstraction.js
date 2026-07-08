class ATMMachine
{
    constructor(amt_withdrawn,current_balance)
    {
        this.amt_withdrawn=amt_withdrawn
        this.current_balance=current_balance
       
    }
    #calculateLedger() //private function
    {
        let ledger_balance=this.current_balance-this.amt_withdrawn
        //console.log("Ledger Balance is : ",ledger_balance)  
        return ledger_balance
    }
    displayBalance() //public function
    {
       let balance=this.#calculateLedger()
       console.log("Balance is:",balance)
    }
}
const A1=new ATMMachine (1000,20000)
//A1.calculateLedger()
A1.displayBalance()
