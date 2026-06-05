import { useState } from 'react';
import '../styles/App.css';
import { DEV } from '../dev.js';

import { Header } from './Header.jsx';
import { Footer } from './Footer.jsx';
import { EditorArea } from './EditorArea.jsx';
import { PreviewArea } from './PreviewArea.jsx';

const devMode = true;

const sectionFields = {
  generalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  },

  schoolStuff: {
    id: '',
    studyTitle: '',
    studyPlace: '',
    studyDate: '',
  },

  practicalExp: {
    id: '',
    title: '',
    position: '',
    description: '',
    date: '',
  },
};

const initialData = {
  generalInfo: devMode ? DEV.generalInfo : sectionFields.generalInfo,
  schoolStuff: devMode ? DEV.schoolStuff : [],
  practicalExp: devMode ? DEV.practicalExp : [],
};

function App() {
  const [generalInfo, setGeneralInfo] = useState(initialData.generalInfo);
  const [schoolStuff, setSchoolStuff] = useState(initialData.schoolStuff);
  const [practicalExp, setPracticalExp] = useState(initialData.practicalExp);

  const [editTitleId, setEditTitleId] = useState(null);

  const editTitleAPI = {
    editTitleId,

    editTitle: (e) => {
      setEditTitleId(e.target.dataset.id);
    },

    confirmTitleEdit: (e) => {
      if (e.key === 'Enter') setEditTitleId(null);
    },
  };

  const data = {
    generalInfo,
    schoolStuff,
    practicalExp,
  };

  const stateSetters = {
    generalInfo: setGeneralInfo,
    schoolStuff: setSchoolStuff,
    practicalExp: setPracticalExp,
  };

  function updateFlatState(e) {
    const { name, value } = e.target;
    const dataSection = e.target.dataset.section;

    const section = data[dataSection];
    const setter = stateSetters[dataSection];

    setter({ ...section, [name]: value });
  }

  function updateGroupState(e) {
    const { name, value } = e.target;
    const dataSection = e.target.dataset.section;
    const dataId = e.target.dataset.id;

    const section = data[dataSection];
    const setter = stateSetters[dataSection];

    const newSection = [...section];
    const index = newSection.findIndex((group) => group.id === dataId);
    const newGroup = newSection[index];

    newGroup[name] = value;

    setter(newSection);
  }

  function createGroup(e) {
    const dataSection = e.target.dataset.section;

    const section = data[dataSection];
    const setter = stateSetters[dataSection];

    const group = { ...sectionFields[dataSection] };

    const id = crypto.randomUUID().slice(0, 7);
    group.id = id;

    setEditTitleId(id);

    setter([...section, group]);
  }

  return (
    <div className='app'>
      <Header />
      <main>
        <EditorArea
          data={data}
          editTitleAPI={editTitleAPI}
          updateFlatState={updateFlatState}
          updateGroupState={updateGroupState}
          createGroup={createGroup}
        />
        <PreviewArea data={data} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
