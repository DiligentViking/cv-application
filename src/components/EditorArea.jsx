import "../styles/EditorArea.css";

export function EditorArea({ generalInfo, schoolStuff, updateFuncs }) {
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
            <h3 onClick={updateFuncs.studyTitle} data-id={studyGroup.id}>
              {studyGroup.studyTitle}
            </h3>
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

      <InputSection
        sectionClass="editor-practical-exp"
        sectionTitle="Practical Exp"
      >
        <EditorJobGroup jobTitle="Chickfila" />
      </InputSection>
    </div>
  );
}

function EditorJobGroup({ jobTitle }) {
  return (
    <div className="editor-job-group">
      <h3>{jobTitle}</h3>
      <LabeledInput labelText="Position: " />
      <LabeledInput labelText="Description: " />
      <LabeledInput labelText="Date: " />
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

function LabeledInput({ labelText, inputType, inputValue, onChange, dataId }) {
  return (
    <div className="labeled-input-group">
      <label>{labelText}</label>
      <input
        type={inputType}
        value={inputValue}
        onChange={onChange}
        data-id={dataId}
      />
    </div>
  );
}
