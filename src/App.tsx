import React from 'react';
import { ConfigProvider } from 'antd';
import UserList from './components/UserList';
import './App.css';

function App() {
  return (
    <ConfigProvider>
      <div className="App">
        <h1>User Management</h1>
        <UserList />
      </div>
    </ConfigProvider>
  );
}

export default App;