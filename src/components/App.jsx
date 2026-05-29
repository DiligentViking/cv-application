import "../styles/App.css";
import { Header } from "./Header.jsx";
import { Footer } from "./Footer.jsx";
import { InputsArea } from "./InputsArea.jsx";
import { PreviewArea } from "./PreviewArea.jsx";

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <InputsArea />
        <PreviewArea />
      </main>
      <Footer />
    </div>
  );
}

export default App;
