import { useState } from "react";

import "../styles/App.css";

import { Header } from "./Header.jsx";
import { Footer } from "./Footer.jsx";
import { EditorArea } from "./EditorArea.jsx";
import { PreviewArea } from "./PreviewArea.jsx";

const initialGeneralInfo = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

function updateState(e, sectionObj, sectionObjFunc, key) {
  sectionObjFunc({ ...sectionObj, [key]: e.target.value });
}

function App() {
  const [generalInfo, setGeneralInfo] = useState(initialGeneralInfo);

  console.log(generalInfo);

  const updateFirstName = (e) =>
    updateState(e, generalInfo, setGeneralInfo, "firstName");

  const updateLastName = (e) =>
    updateState(e, generalInfo, setGeneralInfo, "lastName");

  const updateEmail = (e) =>
    updateState(e, generalInfo, setGeneralInfo, "email");

  const updatePhone = (e) =>
    updateState(e, generalInfo, setGeneralInfo, "phone");

  return (
    <div className="app">
      <Header />
      <main>
        <EditorArea
          updateFirstName={updateFirstName}
          updateLastName={updateLastName}
          updateEmail={updateEmail}
          updatePhone={updatePhone}
        />
        <PreviewArea
          generalInfo={generalInfo}
          // schoolStuff={schoolStuff}
          // practicalExp={practicalExp}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
