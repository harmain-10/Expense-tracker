function Monthlysummary({ expenses }) {
  const monthlytotal = {};

  expenses.forEach((expense) => {
    const month = new Date(expense.date).toLocaleString("default", {
      month: "long",
      year: "numeric",
    });

    if (!monthlytotal[month]) {
      monthlytotal[month] = 0;
    }

    monthlytotal[month] += expense.amount;
  });

  const maxTotal = Object.keys(monthlytotal).length > 0 
    ? Math.max(...Object.values(monthlytotal), 1) 
    : 1;

  return (
    <div className="card">
      <h2>Monthly Summary</h2>
      {Object.keys(monthlytotal).length === 0 ? (
        <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          No data available.
        </div>
      ) : (
        <div className="monthly-list">
          {Object.entries(monthlytotal).map(([month, total]) => {
            const percentage = (total / maxTotal) * 100;
            return (
              <div className="monthly-item" key={month}>
                <div className="monthly-info">
                  <span className="monthly-month">{month}</span>
                  <span className="monthly-value">Rs {total.toLocaleString()}</span>
                </div>
                <div className="monthly-bar-bg">
                  <div 
                    className="monthly-bar-fill" 
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Monthlysummary;