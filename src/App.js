
import './App.css';
import Header from "./MyComponent/Header";
import Todos from "./MyComponent/Todos";
import Footer from "./MyComponent/Footer";
import { useState } from 'react';

function App() {
  const onDelete = (todo) => {
    console.log("I am onDelete todo", todo);
    // This method of deleting in react is not working 
    // let index = todos.indexOf(todo);
    // todos.splice(index, 1);

    setTodos(todos.filter((e) =>{
      return e!==todo;
    }));
  }
  const [todos, setTodos] = useState ([
    {
      sno: 1,
      title: "Go to the GYM",
      desc: "Make Good helth"
    },
    {
      sno: 2,
      title: "Go to the Ride",
      desc: "Make Good Mood"
    },
    {
      sno: 3,
      title: "Go to the Class",
      desc: "Make Good Knowlage"
    },
  ]);

  return (
    <>
      <Header title="My Todos List" searchBar={false} /> 
      <Todos todos={todos} onDelete={onDelete} />
      <Footer />
    </>
  );
}

export default App;
