import { useState } from "react";
import "../styles/EditorArea.css";

export function EditorArea({
  generalInfo,
  schoolStuff,
  practicalExp,
  addStudyGroup,
  addJobGroup,
  updateFuncs,
}) {
  const [editTitleId, setEditTitleId] = useState(null);

  function editTitle(e) {
    setEditTitleId(e.target.dataset.id);
  }

  function confirmTitleEdit(e) {
    if (e.key === "Enter") {
      setEditTitleId(null);
    }
  }

  return (
    <div className="editor-area">
      <InputSection
        sectionClass="editor-general-info"
        sectionTitle="General Info"
      >
        <LabeledInput
          labelText="First name: "
          inputType="text"
          inputValue={generalInfo.firstName}
          onChange={updateFuncs.firstName}
        />
        <LabeledInput
          labelText="Last name: "
          inputType="text"
          inputValue={generalInfo.lastName}
          onChange={updateFuncs.lastName}
        />
        <LabeledInput
          labelText="Email: "
          inputType="email"
          inputValue={generalInfo.email}
          onChange={updateFuncs.email}
        />
        <LabeledInput
          labelText="Phone: "
          inputType="tel"
          inputValue={generalInfo.phone}
          onChange={updateFuncs.phone}
        />
      </InputSection>

      <InputSection
        sectionClass="editor-school-stuff"
        sectionTitle="School Stuff"
      >
        {schoolStuff.map((studyGroup) => (
          <div className="editor-study-group" key={studyGroup.id}>
            {!(editTitleId === studyGroup.id) &&
            studyGroup.studyTitle.length ? (
              <h3 onClick={editTitle} data-id={studyGroup.id}>
                {studyGroup.studyTitle}
              </h3>
            ) : (
              <LabeledInput
                labelText=""
                inputType="text"
                inputValue={studyGroup.studyTitle}
                onKeyDown={confirmTitleEdit}
                onChange={updateFuncs.studyTitle}
                dataId={studyGroup.id}
              />
            )}
            <LabeledInput
              labelText="Study Place: "
              inputType="text"
              inputValue={studyGroup.studyPlace}
              onChange={updateFuncs.studyPlace}
              dataId={studyGroup.id}
            />
            <LabeledInput
              labelText="Study Date: "
              inputType="text"
              inputValue={studyGroup.studyDate}
              onChange={updateFuncs.studyDate}
              dataId={studyGroup.id}
            />
          </div>
        ))}
      </InputSection>
      <br />
      <button onClick={addStudyGroup}>Add study group</button>

      <InputSection
        sectionClass="editor-practical-exp"
        sectionTitle="Practical Exp"
      >
        {practicalExp.map((jobGroup) => (
          <div className="editor-job-group" key={jobGroup.id}>
            {!(editTitleId === jobGroup.id) && jobGroup.title.length ? (
              <h3 onClick={editTitle} data-id={jobGroup.id}>
                {jobGroup.title}
              </h3>
            ) : (
              <LabeledInput
                labelText=""
                inputType="text"
                inputValue={jobGroup.title}
                onKeyDown={confirmTitleEdit}
                onChange={updateFuncs.title}
                dataId={jobGroup.id}
              />
            )}
            <LabeledInput
              labelText="Position: "
              inputType="text"
              inputValue={jobGroup.position}
              onChange={updateFuncs.position}
              dataId={jobGroup.id}
            />
            <LabeledInput
              labelText="Description: "
              inputType="text"
              inputValue={jobGroup.description}
              onChange={updateFuncs.description}
              dataId={jobGroup.id}
            />
            <LabeledInput
              labelText="Date: "
              inputType="text"
              inputValue={jobGroup.date}
              onChange={updateFuncs.date}
              dataId={jobGroup.id}
            />
          </div>
        ))}
      </InputSection>
      <br />
      <button onClick={addJobGroup}>Add job group</button>
    </div>
  );
}

function InputSection({ sectionClass, sectionTitle, children }) {
  return (
    <div className={"input-section " + sectionClass}>
      <h2>{sectionTitle}</h2>
      {children}
    </div>
  );
}

function LabeledInput({
  labelText,
  inputType,
  inputValue,
  onChange,
  onKeyDown,
  dataId,
}) {
  return (
    <div className="labeled-input-group">
      <label>{labelText}</label>
      <input
        type={inputType}
        value={inputValue}
        onKeyDown={onKeyDown}
        onChange={onChange}
        data-id={dataId}
      />
    </div>
  );
}
