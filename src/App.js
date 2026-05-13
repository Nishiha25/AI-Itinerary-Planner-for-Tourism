// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }
// export default App;

// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Planner from "./pages/Planner";
// import MapView from "./pages/MapView";
// import Services from "./pages/Services";
// import Itineraries from "./pages/Itineraries";
// import Navbar from "./components/Navbar";
// import DestinationDetails from "./pages/DestinationDetails"; 

// function App() {
//   return (
//     <>
//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/planner" element={<Planner />} />
//         <Route path="/map" element={<MapView />} />
//         <Route path="/services" element={<Services />} />
//         <Route path="/itineraries" element={<Itineraries />} />
//         <Route path="/destination" element={<DestinationDetails />} />
//       </Routes>
//     </>
//   );
// }

// export default App;

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Planner from "./pages/Planner";
import MapView from "./pages/MapView";
import Services from "./pages/Services";
import Itineraries from "./pages/Itineraries";
import Navbar from "./components/Navbar";
import DestinationDetails from "./pages/DestinationDetails"; 

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/planner" element={<Planner />} />
        <Route path="/map" element={<MapView />} />
        <Route path="/services" element={<Services />} />
        <Route path="/itineraries" element={<Itineraries />} />

        {/* ✅ FIXED ROUTE */}
        <Route path="/destination/:name" element={<DestinationDetails />} />
      </Routes>
    </>
  );
}

export default App;