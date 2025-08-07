import './App.css';
import { Routes,Route } from "react-router-dom";
import Beta from './Beta';
import Input from './Input';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Beta/>} />
        <Route path="input" element={<Input/>} />
      </Routes>
    </div>
  );
}

export default App;