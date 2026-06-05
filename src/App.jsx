import { useEffect, useState } from "react";
import Expenseform from "./components/Expenseform";
import Expenselist from "./components/Expenselist";
import Summary from "./components/Summary"
import Monthlysummary from "./components/Monthlysummary";

function App()
{
  const [expenses,setexpense]=useState(()=>{
    const saved=localStorage.getItem("expenses")
    return saved?JSON.parse(saved):[];
  });

  const [categoryfilter,setcategoryfilter]=useState("all");
  const filteredexpenses=expenses.filter((expense)=>{
    if(categoryfilter==="all")
    {
      return true;
    }
    return expense.category===categoryfilter;
  })

  function addexpense(expense){
    setexpense([...expenses,expense])
  };
  
  function deleteexpense(id){
    const updatedexpense=expenses.filter((expense)=>expense.id!=id)
    setexpense(updatedexpense);

  }

  useEffect(()=>{
    localStorage.setItem("expenses",JSON.stringify(expenses))
  },[expenses])
  return (
    <>
      <h1 id="app-title">Expense Tracker</h1>
      <div className="dashboard-grid">
        <div className="column">
          <Expenseform onaddexpense={addexpense} />
          <Summary expenses={expenses} />
          <Monthlysummary expenses={expenses} />
        </div>

        <div className="column">
          <div className="card">
            <div className="filter-bar">
              <button
                className={`filter-btn ${categoryfilter === "all" ? "active" : ""}`}
                onClick={() => setcategoryfilter("all")}
              >
                ALL
              </button>
              <button
                className={`filter-btn ${categoryfilter === "food" ? "active" : ""}`}
                onClick={() => setcategoryfilter("food")}
              >
                FOOD
              </button>
              <button
                className={`filter-btn ${categoryfilter === "transport" ? "active" : ""}`}
                onClick={() => setcategoryfilter("transport")}
              >
                TRANSPORT
              </button>
              <button
                className={`filter-btn ${categoryfilter === "bills" ? "active" : ""}`}
                onClick={() => setcategoryfilter("bills")}
              >
                BILLS
              </button>
              <button
                className={`filter-btn ${categoryfilter === "other" ? "active" : ""}`}
                onClick={() => setcategoryfilter("other")}
              >
                OTHERS
              </button>
            </div>

            <Expenselist
              expenses={filteredexpenses}
              ondeleteexpense={deleteexpense}
            />
          </div>
        </div>
      </div>
    </>
  );
}
export default App;