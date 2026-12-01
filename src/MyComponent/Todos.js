
import React from 'react'
import TodoItem from '../MyComponent/TodoItem'

export const Todos = (props) => {
  return (
    <div className='container'>
      <h3>Todos List</h3>

      {props.todos.length === 0 ? "No remaining Todos List...!" :
        props.todos.map((todo) => {
          return <TodoItem todo={todo} key={todo.sno} onDelete={props.onDelete} />
        })
      }
    </div>
  )
}

export default Todos
