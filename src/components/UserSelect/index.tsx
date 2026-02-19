import React from 'react';
import { useState, useEffect } from 'react'; // I would recommend to import useState and useEffect
import { useDispatch, useSelector } from 'react-redux';
import styles from './UserSelect.module.css';

// I would recommend to use interface instead of type for defining props, but it's not a big deal
type UserSelectProps = {
  user?: number;
  idx: number;
};

// We can do like this function UserSelect({ idx, user }: UserSelectProps)
function UserSelect(props: UserSelectProps) {
  const dispatch = useDispatch();
  const todos = useSelector((state: { list: { todos: any[] } }) => state.list.todos); // Avoid any. Define Todo type

  useEffect(() => {
    console.log('userSelect'); // I would recommend to remove console.log
    fetch('https://jsonplaceholder.typicode.com/users/')
      .then((users) => users.json())
      .then((users) => setOptions(users)); // I would recommend to add error handling for fetch request, e.g. .catch(error => console.error('Error fetching users:', error));
  }, []);

  const [options, setOptions] = useState([]); // Move const [options, setOptions] = useState(...) above useEffect for readability.

  const { idx } = props; // I would recommend to destructure props at the beginning of the function for better readability, e.g. const { user, idx } = props;

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    // Consider updating only the changed todo instead of replacing the whole todos array.”
    const changedTodos = todos.map((t, index) => {
      const res = { ...t };
      // I would recommend to use === instead of == for comparison
      if (index == idx) {
        console.log('props.user', props.user); // I would recommend to remove console.log
        res.user = e.target.value; // I would recommend to convert e.target.value to number if user id is a number, e.g. res.user = Number(e.target.value);
      }
      return res;
    });
    // Prefer typed hooks like useAppDispatch instead of plain useDispatch to get correct types
    dispatch({ type: 'CHANGE_TODO', payload: changedTodos }); // Should be CHANGE_TODOS instead of CHANGE_TODO to match the reducer case in store/index.ts.
  };

  return (
    
    <select name="user" className={styles.user} onChange={handleChange}> {/*Make select controlled by passing value={props.user} to select element*/}
      {/* Avoid any, define User type */}
      {options.map((user: any) => (
        <option value={user.id}>{user.name}</option> {/* Add key={user.id} */}
      ))}
    </select>
  );
}

export default UserSelect;
