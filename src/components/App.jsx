import "../styles/App.css";
import { Header } from "./Header.jsx";
import { Footer } from "./Footer.jsx";
import { EditorArea } from "./EditorArea.jsx";
import { PreviewArea } from "./PreviewArea.jsx";

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <EditorArea />
        <PreviewArea />
      </main>
      <Footer />
    </div>
  );
}

export default App;
