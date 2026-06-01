import "../styles/EditorArea.css";

export function EditorArea({
  updateFirstName,
  updateLastName,
  updateEmail,
  updatePhone,
}) {
  return (
    <div className="editor-area">
      <InputSection
        sectionClass="editor-general-info"
        sectionTitle="General Info"
      >
        <LabeledInput labelText="First name: " onChange={updateFirstName} />
        <LabeledInput labelText="Last name: " onChange={updateLastName} />
        <LabeledInput
          labelText="Email: "
          inputType="email"
          onChange={updateEmail}
        />
        <LabeledInput
          labelText="Phone: "
          inputType="tel"
          onChange={updatePhone}
        />
      </InputSection>

      <InputSection
        sectionClass="editor-school-stuff"
        sectionTitle="School Stuff"
      >
        <EditorStudyGroup studyTitle="General Studies" />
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

function EditorStudyGroup({ studyTitle }) {
  return (
    <div className={"editor-study-group "}>
      <h3>{studyTitle}</h3>
      <LabeledInput labelText="Study Place: " />
      <LabeledInput labelText="Study Date: " />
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

function LabeledInput({ labelText, inputType, onChange }) {
  return (
    <div className="labeled-input-group">
      <label>{labelText}</label>
      <input type={inputType} onChange={onChange} />
    </div>
  );
}
