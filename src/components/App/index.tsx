import React from 'react'; 
import logo from '../../logo.svg'; // remove unused imports

import { useSelector } from 'react-redux';

import MainApp from '../MainApp';

import './App.css';

function App() {
  // Avoid inline state typing and any. Prefer RootState , Todo type or useAppSelector typed hook
  const todos = useSelector((state: { list: { todos: any[] } }) => state.list.todos);
  return (
    // туду лист для юзеров: {/* Leave comments in english */}
    <div className="App main">
      <header className="App-header">
        TODO list with users:
        {/* <img src={logo} className="App-logo" alt="logo" /> */} {/*  remove commented code */}
      </header>
      {/* MAIN APP: */} {/* Remove non-essential JSX comments to keep markup clean */}
      {/* App only selects todos to pass down. Consider selecting inside MainApp to reduce prop drilling. */}
      <MainApp todos={todos} />

      <footer className="App-footer">
        {/* When using target='_blank' add rel='noopener noreferrer' for security */}
        <a href="https://example.org" target="_blank" className={'App-footer-link'}> {/* use className='' instead of {''} */}
          All right reserved
        </a>
      </footer>
    </div>
  );
}

export default App;
