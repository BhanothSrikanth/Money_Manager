import "./index.css";

const MoneyTransaction = (props) => {
  const { transactionDetails, clickedDelete } = props;
  const { id, title, amount, type } = transactionDetails;
  const onClickDelete = () => {
    clickedDelete(id);
  };

  return (
    <li className="transaction-card">
      <p>{title}</p>
      <p>{amount}</p>
      <p>{type}</p>
      <button type="button" onClick={onClickDelete} className="delete-button">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
          alt="delete"
          className="delete-img"
        />
      </button>
    </li>
  );
};

export default MoneyTransaction;
