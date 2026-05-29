import "../styles/InputsArea.css";

export function InputsArea() {
  return (
    <div className="inputs-area">
      <InputSection
        sectionClass="inputs-general-info"
        sectionTitle="General Info"
      >
        <LabeledInput labelText="First name: " />
        <LabeledInput labelText="Last name: " />
        <LabeledInput labelText="Email: " inputType="email" />
        <LabeledInput labelText="Phone: " inputType="tel" />
      </InputSection>

      <InputSection
        sectionClass="inputs-school-stuff"
        sectionTitle="School Stuff"
      >
        <StudyGroup studyTitle="General Studies" />
      </InputSection>

      <InputSection
        sectionClass="inputs-practical-exp"
        sectionTitle="Practical Exp"
      >
        <JobGroup jobTitle="Chickfila" />
      </InputSection>
    </div>
  );
}

function StudyGroup({ studyTitle }) {
  return (
    <div className={"inputs-study-group "}>
      <h3>{studyTitle}</h3>
      <LabeledInput labelText="Study Place: " />
      <LabeledInput labelText="Study Date: " />
    </div>
  );
}

function JobGroup({ jobTitle }) {
  return (
    <div className="inputs-job-group">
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

function LabeledInput({ labelText, inputType }) {
  return (
    <div className="labeled-input-group">
      <label>{labelText}</label>
      <input type={inputType} />
    </div>
  );
}
