
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import './App.css';
import FirstComponent from './components/FirstComponent';
import SecondComponent from './components/SecondComponent';
import TaskComponent from './components/TaskComponent';
import ThirdComponent from './components/ThirdComponent';
import FourthComponent from './components/FourthComponent';
import FifthComponent from './components/FifthComponent';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header className="App-header">
          <h1>Welcome to react</h1>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quae, id?</p>
        </header>
        {/* Create a navbar */}
        <nav>
          {/* <a href="/first">First Component</a> /
          <a href="/second">Second Component</a> */}
          <Link to="/first" className='nav-link'>First Component</Link> 
          <Link to="/second" className='nav-link'>Second Component</Link>
          <Link to="/third" className='nav-link'>Third Component</Link>
          <Link to="/fourth" className='nav-link'>Fourth Component</Link>
          <Link to="/fifth" className="nav-link">Fifth Component</Link>
        </nav>
       <Routes>

        <Route path="/first"element={<FirstComponent/>} />
        <Route path="/second" element={<SecondComponent/>} />
        <Route path="/third" element={<ThirdComponent/>} />
        <Route path="/fourth" element={<FourthComponent/>} />
        <Route path="/fifth" element={<FifthComponent/>} />
       </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
