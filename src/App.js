
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { useEffect, useState } from 'react';
import UsersList from './components/UsersList';


function App() {
  const [users, setusers] = useState([])
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users").then((res)=>setusers(res.data))
  }, [])
  console.log(users)
  return (
    <div className="App">
      
       
        
    <UsersList users={users}/> 
    
    </div>
  );
}

export default App;
