import '../styles/EditorArea.css';

export function EditorArea({
  data,
  editTitleAPI,
  updateFlatState,
  updateGroupState,
  createGroup,
}) {
  return (
    <div className='editor-area'>
      <InputSection
        sectionClass='editor-general-info'
        sectionTitle='General Info'
      >
        <LabeledInput
          labelText='First name: '
          inputType='text'
          inputName='firstName'
          inputValue={data.generalInfo.firstName}
          dataSection='generalInfo'
          onChange={updateFlatState}
        />
        <LabeledInput
          labelText='Last name: '
          inputType='text'
          inputName='lastName'
          inputValue={data.generalInfo.lastName}
          dataSection='generalInfo'
          onChange={updateFlatState}
        />
        <LabeledInput
          labelText='Email: '
          inputType='email'
          inputName='email'
          inputValue={data.generalInfo.email}
          dataSection='generalInfo'
          onChange={updateFlatState}
        />
        <LabeledInput
          labelText='Phone: '
          inputType='tel'
          inputName='phone'
          inputValue={data.generalInfo.phone}
          dataSection='generalInfo'
          onChange={updateFlatState}
        />
      </InputSection>

      <InputSection
        sectionClass='editor-school-stuff'
        sectionTitle='School Stuff'
      >
        {data.schoolStuff.map((studyGroup) => (
          <div className='editor-study-group' key={studyGroup.id}>
            {!(editTitleAPI.editTitleId === studyGroup.id) &&
            studyGroup.studyTitle.length ? (
              <h3 onClick={editTitleAPI.editTitle} data-id={studyGroup.id}>
                {studyGroup.studyTitle}
              </h3>
            ) : (
              <LabeledInput
                labelText=''
                inputType='text'
                inputName='studyTitle'
                inputValue={studyGroup.studyTitle}
                onKeyDown={editTitleAPI.confirmTitleEdit}
                onChange={updateGroupState}
                dataSection='schoolStuff'
                dataId={studyGroup.id}
              />
            )}
            <LabeledInput
              labelText='Study Place: '
              inputType='text'
              inputName='studyPlace'
              inputValue={studyGroup.studyPlace}
              onChange={updateGroupState}
              dataSection='schoolStuff'
              dataId={studyGroup.id}
            />
            <LabeledInput
              labelText='Study Date: '
              inputType='text'
              inputName='studyDate'
              inputValue={studyGroup.studyDate}
              onChange={updateGroupState}
              dataSection='schoolStuff'
              dataId={studyGroup.id}
            />
          </div>
        ))}
      </InputSection>
      <br />
      <button onClick={createGroup} data-section='schoolStuff'>
        Add study group
      </button>

      <InputSection
        sectionClass='editor-practical-exp'
        sectionTitle='Practical Exp'
      >
        {data.practicalExp.map((jobGroup) => (
          <div className='editor-job-group' key={jobGroup.id}>
            {!(editTitleAPI.editTitleId === jobGroup.id) &&
            jobGroup.title.length ? (
              <h3 onClick={editTitleAPI.editTitle} data-id={jobGroup.id}>
                {jobGroup.title}
              </h3>
            ) : (
              <LabeledInput
                labelText=''
                inputType='text'
                inputName='title'
                inputValue={jobGroup.title}
                onKeyDown={editTitleAPI.confirmTitleEdit}
                onChange={updateGroupState}
                dataSection='practicalExp'
                dataId={jobGroup.id}
              />
            )}
            <LabeledInput
              labelText='Position: '
              inputType='text'
              inputName='position'
              inputValue={jobGroup.position}
              onChange={updateGroupState}
              dataSection='practicalExp'
              dataId={jobGroup.id}
            />
            <LabeledInput
              labelText='Description: '
              inputType='text'
              inputName='description'
              inputValue={jobGroup.description}
              onChange={updateGroupState}
              dataSection='practicalExp'
              dataId={jobGroup.id}
            />
            <LabeledInput
              labelText='Date: '
              inputType='text'
              inputName='date'
              inputValue={jobGroup.date}
              onChange={updateGroupState}
              dataSection='practicalExp'
              dataId={jobGroup.id}
            />
          </div>
        ))}
      </InputSection>
      <br />
      <button onClick={createGroup} data-section='practicalExp'>
        Add job group
      </button>
    </div>
  );
}

function InputSection({ sectionClass, sectionTitle, children }) {
  return (
    <div className={'input-section ' + sectionClass}>
      <h2>{sectionTitle}</h2>
      {children}
    </div>
  );
}

function LabeledInput({
  labelText,
  inputType,
  inputValue,
  inputName,
  dataSection,
  onChange,
  onKeyDown,
  dataId,
}) {
  return (
    <div className='labeled-input-group'>
      <label>{labelText}</label>
      <input
        type={inputType}
        value={inputValue}
        name={inputName}
        onKeyDown={onKeyDown}
        onChange={onChange}
        data-section={dataSection}
        data-id={dataId}
      />
    </div>
  );
}
