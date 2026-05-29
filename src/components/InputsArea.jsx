import "../styles/InputsArea.css";

export function InputsArea() {
  return (
    <>
      <InputSection sectionClass="general-info" sectionTitle="General Info">
        <LabeledInput inputId="first-name" labelText="First name: " />
        <LabeledInput inputId="last-name" labelText="Last name: " />
        <LabeledInput inputId="email" labelText="Email: " inputType="email"/>
        <LabeledInput inputId="phone" labelText="Phone: " inputType="tel" />
      </InputSection>
    </>
  );
}

function InputSection({ sectionClass, sectionTitle, children }) {
  return (
    <div className={"input-section " + sectionClass}>
      <h2 className="input-section-title">{sectionTitle}</h2>
      {children}
    </div>
  );
}

function LabeledInput({ inputId, labelText, inputType }) {
  return (
    <div className="labeled-input-group">
      <label htmlFor={inputId}>{labelText}</label>
      <input type={inputType} id={inputId} />
    </div>
  );
}
