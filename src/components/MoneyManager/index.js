import { Component } from "react";
import { v4 as uuidv4 } from "uuid";
import MoneyDetails from "../MoneyDetails";
import MoneyTransaction from "../MoneyTransaction";
import "./index.css";

class MoneyManager extends Component {
  state = {
    title: "",
    amount: "",
    type: "INCOME",
    totalBalance: 0,
    totalIncome: 0,
    totalExpense: 0,
    transactionList: [],
  };

  onAdd = (event) => {
    event.preventDefault();
    const { title, amount, type } = this.state;
    const details = {
      id: uuidv4(),
      title,
      amount,
      type,
    };

    if (type === "INCOME") {
      this.setState((prevState) => ({
        transactionList: [...prevState.transactionList, details],
        totalBalance: prevState.totalBalance + parseInt(amount),
        totalIncome: prevState.totalIncome + parseInt(amount),
        title: "",
        amount: "",
      }));
    } else {
      this.setState((prevState) => ({
        transactionList: [...prevState.transactionList, details],
        totalBalance: prevState.totalBalance - parseInt(amount),
        totalExpense: prevState.totalExpense + parseInt(amount),
        title: "",
        amount: "",
      }));
    }
  };

  getMoneyDetails = () => {
    const { totalBalance, totalIncome, totalExpense } = this.state;
    return {
      balance: totalBalance,
      income: totalIncome,
      expense: totalExpense,
    };
  };

  onChangeTitle = (event) => {
    this.setState({ title: event.target.value });
  };

  onChangeAmount = (event) => {
    this.setState({ amount: event.target.value });
  };

  onSelect = (event) => {
    this.setState({ type: event.target.value });
  };

  clickedDelete = (id) => {
    const { transactionList } = this.state;
    const filteredList = transactionList.find(
      (eachTrans) => eachTrans.id === id
    );

    if (filteredList.type === "INCOME") {
      this.setState((prevState) => ({
        transactionList: prevState.transactionList.filter(
          (eachTrans) => eachTrans.id !== id
        ),
        totalBalance: prevState.totalBalance - parseInt(filteredList.amount),
        totalIncome: prevState.totalIncome - parseInt(filteredList.amount),
      }));
    } else {
      this.setState((prevState) => ({
        transactionList: prevState.transactionList.filter(
          (eachTrans) => eachTrans.id !== id
        ),
        totalBalance: prevState.totalBalance + parseInt(filteredList.amount),
        totalExpense: prevState.totalExpense - parseInt(filteredList.amount),
      }));
    }
  };

  render() {
    const { title, amount, type, transactionList } = this.state;

    const filteredMoneyDetails = this.getMoneyDetails();
    return (
      <div className="container">
        <div className="upper-container">
          <h1>Hi, Srikanth</h1>
          <p>Welcome back moneyDetailto your Money Manager</p>
        </div>
        <div className="middle-container">
          {<MoneyDetails moneyDetail={filteredMoneyDetails} />}
        </div>
        <div className="lower-container">
          <div className="form-card">
            <h1 className="heading">Add Transaction</h1>
            <form onSubmit={this.onAdd} className="form">
              <label htmlFor="title" className="label">
                TITLE
              </label>
              <input
                id="title"
                type="text"
                placeholder="Title"
                value={title}
                onChange={this.onChangeTitle}
                className="input"
              />
              <label htmlFor="amount" className="label">
                AMOUNT
              </label>
              <input
                id="amount"
                type="text"
                placeholder="Amount"
                value={amount}
                onChange={this.onChangeAmount}
                className="input"
              />
              <label htmlFor="type" className="label">
                TYPE
              </label>
              <select value={type} className="input" onChange={this.onSelect}>
                <option>INCOME</option>
                <option>EXPENSE</option>
              </select>
              <button type="submit" className="button">
                Add
              </button>
            </form>
          </div>
          <div className="trans-card">
            <h1>History</h1>
            <div className="history-card">
              <p>Title</p>
              <p>Amount</p>
              <p className="type">Type</p>
              <p></p>
            </div>
            <ul className="trans-list">
              {transactionList.map((eachTrans) => (
                <MoneyTransaction
                  transactionDetails={eachTrans}
                  key={eachTrans.id}
                  clickedDelete={this.clickedDelete}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }
}

export default MoneyManager;
