import { useState } from "react";
import ExpenseList from "./expense-track/components/ExpenseList";
import ExpenseFilter from "./expense-track/components/ExpenseFilter";
import ExpenseForm from "./expense-track/components/ExpenseForm";

function App() {
  const [expenses, setExpense] = useState([
    { id: 1, description: "aaa", amount: 6, category: "Groceries" },
    { id: 2, description: "aaa", amount: 6, category: "Groceries" },
    { id: 3, description: "aaa", amount: 6, category: "Groceries" },
    { id: 4, description: "aaa", amount: 6, category: "Groceries" },
  ]);
  const [selectCategory, setSelectCategory] = useState("");
  const selectCategoryExpense = selectCategory
    ? expenses.filter((e) => e.category === selectCategory)
    : expenses;

  return (
    <>
      <div>
        <div className="mb-5">
          <ExpenseForm
            onSubmit={(expense) =>
              setExpense([...expenses, { ...expense, id: expenses.length + 1 }])
            }
          ></ExpenseForm>
        </div>
        <div className="mb-3">
          <ExpenseFilter
            onSelectCategory={(category) => setSelectCategory(category)}
          />
        </div>
        <ExpenseList
          expenses={selectCategoryExpense}
          onDelete={(id) => setExpense(expenses.filter((e) => e.id != id))}
        />
      </div>
    </>
  );
}
export default App;
