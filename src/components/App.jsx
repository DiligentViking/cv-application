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

const initialSchoolStuff = [
  {
    id: crypto.randomUUID().slice(0, 7),
    studyTitle: "General Studies",
    studyPlace: "Mr Mill's Schools",
    studyDate: "2010-2011",
  },
  {
    id: crypto.randomUUID().slice(0, 7),
    studyTitle: "Cell Biology",
    studyPlace: "Miller Academy",
    studyDate: "2012-2016",
  },
];

function updateState(e, sectionObj, sectionObjFunc, key) {
  sectionObjFunc({ ...sectionObj, [key]: e.target.value });
}

function App() {
  const [generalInfo, setGeneralInfo] = useState(initialGeneralInfo);
  const [schoolStuff, setSchoolStuff] = useState(initialSchoolStuff);

  console.log(schoolStuff);

  const updateFuncs = {
    // General Info //
    firstName: (e) => updateState(e, generalInfo, setGeneralInfo, "firstName"),

    lastName: (e) => updateState(e, generalInfo, setGeneralInfo, "lastName"),

    email: (e) => updateState(e, generalInfo, setGeneralInfo, "email"),

    phone: (e) => updateState(e, generalInfo, setGeneralInfo, "phone"),

    // School Stuff //

    // Practical Exp //
  };

  return (
    <div className="app">
      <Header />
      <main>
        <EditorArea
          generalInfo={generalInfo}
          schoolStuff={schoolStuff}
          updateFuncs={updateFuncs}
          // practicalExp={practicalExp}
        />
        <PreviewArea
          generalInfo={generalInfo}
          schoolStuff={schoolStuff}
          // practicalExp={practicalExp}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
