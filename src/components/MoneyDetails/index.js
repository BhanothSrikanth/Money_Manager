import "./index.css";

const MoneyDetails = (props) => {
  const { moneyDetail } = props;
  const { balance, income, expense } = moneyDetail;
  return (
    <div className="moneyDetails-container">
      <li className="moneyCard-balance">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
          alt="balance"
          className="img"
        />
        <div>
          <p>Your Balance</p>
          <h1>Rs {balance}</h1>
        </div>
      </li>
      <li className="moneyCard-income">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
          alt="income"
          className="img"
        />
        <div>
          <p>Your Income</p>
          <h1>Rs {income}</h1>
        </div>
      </li>
      <li className="moneyCard-expense">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
          alt="expense"
          className="img"
        />
        <div>
          <p>Your Expense</p>
          <h1>Rs {expense}</h1>
        </div>
      </li>
    </div>
  );
};

export default MoneyDetails;
