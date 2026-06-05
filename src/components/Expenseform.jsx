import { useState } from "react";

function Expenseform({onaddexpense}){
    const[name,setname]=useState("");
    const[amount,setamount]=useState("");
    const[category,setcategory]=useState("")

    function handlesubmit(){
        if(name==="" ||amount==="")return;

        const newexpense={
            id:Date.now(),
            name:name,
            amount:Number(amount),
            category:category,
            date:new Date()
        }
        onaddexpense(newexpense)
        setname("")
        setamount("")
        setcategory("")
    }

    return (
        <div className="card">
            <h2>Add New Expense</h2>

            <div className="form-group">
                <label>Category</label>
                <div className="input-wrapper">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                        <line x1="7" y1="7" x2="7.01" y2="7"></line>
                    </svg>
                    <input
                        placeholder="e.g. food, transport, bills"
                        value={category}
                        onChange={(e) => setcategory(e.target.value)}
                    />
                </div>
            </div>

            <div className="form-group">
                <label>Expense Name</label>
                <div className="input-wrapper">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                    <input
                        placeholder="Enter name"
                        value={name}
                        onChange={(e) => setname(e.target.value)}
                    />
                </div>
            </div>

            <div className="form-group">
                <label>Amount (Rs)</label>
                <div className="input-wrapper">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="1" x2="12" y2="23"></line>
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    </svg>
                    <input
                        type="number"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setamount(e.target.value)}
                    />
                </div>
            </div>

            <button className="btn-primary" onClick={handlesubmit}>Add Expense</button>
        </div>
    );
}
export default Expenseform;