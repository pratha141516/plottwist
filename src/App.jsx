import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Missions from './pages/Missions';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import './App.css';
function App() {
 return (
    <BrowserRouter>
     <Routes>
        <Route path="/missions" element={<Missions />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/" element={<Home />} />
     </Routes>
    </BrowserRouter>
)

}
export default App
