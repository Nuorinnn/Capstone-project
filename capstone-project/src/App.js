
import './App.css';
import Header from './components/Header';

import Main from './components/Main';
import Footer from './components/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import pages
import HomePage from './pages/Homepage';
import BookingPage from './pages/Bookingpage';

function App() {
  return (
    <Router>
      {/* Header with semantic tag */}
      <header>
        <Header />
        
      </header>

      {/* Main Content Area */}
      <Main>
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/booking" element={<BookingPage />} />
          </Routes>
        </main>
      </Main>

      {/* Footer with semantic tag */}
      <footer>
        <Footer />
      </footer>
    </Router>
  );
}

export default App;