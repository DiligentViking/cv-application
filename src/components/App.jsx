import { useState } from 'react';

import '../styles/App.css';

import { Header } from './Header.jsx';
import { Footer } from './Footer.jsx';
import { EditorArea } from './EditorArea.jsx';
import { PreviewArea } from './PreviewArea.jsx';

const initialGeneralInfo = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
};

const initialSchoolStuff = [
  /*   {
    id: crypto.randomUUID().slice(0, 7),
    studyTitle: 'General Studies',
    studyPlace: "Mr Mill's Schools",
    studyDate: '2010-2011',
  },
  {
    id: crypto.randomUUID().slice(0, 7),
    studyTitle: 'Cell Biology',
    studyPlace: 'Miller Academy',
    studyDate: '2012-2016',
  }, */
];

const initialPracticalExp = [
  /*   {
    id: crypto.randomUUID().slice(0, 7),
    title: 'Chickfila',
    position: 'burger flipper',
    description: 'flippin burgers',
    date: '2026-2026',
  }, */
];

function updateState(e, sectionObj, sectionObjFunc, key) {
  sectionObjFunc({ ...sectionObj, [key]: e.target.value });
}

function updateGroupState(e, sectionObj, sectionObjFunc, key) {
  const id = e.target.dataset.id;
  const newSectionObj = [...sectionObj];
  const index = newSectionObj.findIndex((group) => group.id === id);
  const newGroup = newSectionObj[index];

  newGroup[key] = e.target.value;

  sectionObjFunc(newSectionObj);
}

function App() {
  const [generalInfo, setGeneralInfo] = useState(initialGeneralInfo);
  const [schoolStuff, setSchoolStuff] = useState(initialSchoolStuff);
  const [practicalExp, setPracticalExp] = useState(initialPracticalExp);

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

  const addStudyGroup = () => {
    const id = crypto.randomUUID().slice(0, 7);

    setEditTitleId(id);

    setSchoolStuff([
      ...schoolStuff,
      {
        id,
        studyTitle: '',
        studyPlace: '',
        studyDate: '',
      },
    ]);
  };
  const addJobGroup = () => {
    const id = crypto.randomUUID().slice(0, 7);

    setEditTitleId(id);

    setPracticalExp([
      ...practicalExp,
      {
        id,
        title: '',
        position: '',
        description: '',
        date: '',
      },
    ]);
  };

  const updateFuncs = {
    // General Info //
    firstName: (e) => updateState(e, generalInfo, setGeneralInfo, 'firstName'),

    lastName: (e) => updateState(e, generalInfo, setGeneralInfo, 'lastName'),

    email: (e) => updateState(e, generalInfo, setGeneralInfo, 'email'),

    phone: (e) => updateState(e, generalInfo, setGeneralInfo, 'phone'),

    // School Stuff //
    studyTitle: (e) =>
      updateGroupState(e, schoolStuff, setSchoolStuff, 'studyTitle'),

    studyPlace: (e) =>
      updateGroupState(e, schoolStuff, setSchoolStuff, 'studyPlace'),

    studyDate: (e) =>
      updateGroupState(e, schoolStuff, setSchoolStuff, 'studyDate'),

    // Practical Exp //
    title: (e) => updateGroupState(e, practicalExp, setPracticalExp, 'title'),

    position: (e) =>
      updateGroupState(e, practicalExp, setPracticalExp, 'position'),

    description: (e) =>
      updateGroupState(e, practicalExp, setPracticalExp, 'description'),

    date: (e) => updateGroupState(e, practicalExp, setPracticalExp, 'date'),
  };

  return (
    <div className='app'>
      <Header />
      <main>
        <EditorArea
          generalInfo={generalInfo}
          schoolStuff={schoolStuff}
          practicalExp={practicalExp}
          editTitleAPI={editTitleAPI}
          addStudyGroup={addStudyGroup}
          addJobGroup={addJobGroup}
          updateFuncs={updateFuncs}
        />
        <PreviewArea
          generalInfo={generalInfo}
          schoolStuff={schoolStuff}
          practicalExp={practicalExp}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
