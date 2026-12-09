import { Container } from 'react-bootstrap';
import './App.css'

import Footer from './components/fixedComponents/Footer';
import Navigation from './components/fixedComponents/Navigation';
import Hero from './components/fixedComponents/Hero';
import Catalog from './components/Catalog';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navigation as='header' />
      <Container as='main' className="flex-grow-1">
        <Hero />
        <Catalog />
      </Container>
      <Footer as='footer' />
    </div>
  )
}

export default App
