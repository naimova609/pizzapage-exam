import './index.css'
import Header from './components/Header'
import Menu from './components/Menu'
import Main from './components/Main'
import Main1 from './components/Main1'
import Footer from './components/Footer'
function App() {
  return (
    <div className="main bg-[#1C0700] text-white">
      <Header />
      <br />
      <Menu />
      <br />
      <br className="md:block hidden" />
      <Main />
      <Main1 />
      <br />
      <br className="md:block hidden" />
      <Footer />
    </div>
  );
}

export default App
