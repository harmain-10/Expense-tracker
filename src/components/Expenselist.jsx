import "react";

function Expenselist({ expenses, ondeleteexpense }) {
  return (
    <>
      <h2>Expense List</h2>
      {expenses.length === 0 ? (
        <div className="empty-state">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <p>No expenses recorded yet.</p>
        </div>
      ) : (
        <div className="expense-list-container">
          {expenses.map((expense) => {
            const catKey = expense.category ? expense.category.toLowerCase().trim() : "other";
            const validCats = ["food", "transport", "bills", "other"];
            const badgeClass = validCats.includes(catKey) ? `cat-${catKey}` : "cat-other";

            return (
              <div className="expense-card" key={expense.id}>
                <div className="expense-info">
                  <h3 className="expense-name">{expense.name}</h3>
                  <div className="expense-meta">
                    <span className={`category-badge ${badgeClass}`}>
                      {expense.category || "Other"}
                    </span>
                    <span className="expense-date">
                      {new Date(expense.date).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
                <div className="expense-right">
                  <div className="expense-amount">
                    Rs {expense.amount.toLocaleString()}
                  </div>
                  <button
                    className="btn-delete"
                    onClick={() => ondeleteexpense(expense.id)}
                    title="Delete Expense"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      width="18"
                      height="18"
                    >
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

export default Expenselist;