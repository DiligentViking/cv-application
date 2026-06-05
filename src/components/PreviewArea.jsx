import '../styles/PreviewArea.css';

export function PreviewArea({ data }) {
  return (
    <div className='preview-area'>
      <div className='generial-info'>
        <h2 className='preview-name'>
          {data.generalInfo.firstName + ' ' + data.generalInfo.lastName}
        </h2>
        <a
          className='preview-email'
          href='mailto:notarealmando@newrepublic.com'
        >
          {data.generalInfo.email}
        </a>
        <br />
        <a className='preview-phone' href='tel:404-404-4040'>
          {data.generalInfo.phone}
        </a>
        <br />
        <br />
      </div>

      {data.schoolStuff.length > 0 && (
        <div className='preview-school-stuff'>
          <hr />
          <h2>School Stuff</h2>
          {data.schoolStuff.map((studyGroup) => (
            <div className='preview-study-group' key={studyGroup.id}>
              <h3>{studyGroup.studyTitle}</h3>
              <p>{studyGroup.studyPlace}</p>
              <p>{studyGroup.studyDate}</p>
            </div>
          ))}
        </div>
      )}

      {data.practicalExp.length > 0 && (
        <div className='preview-practical-exp'>
          <hr />
          <h2>Practical Exp</h2>
          {data.practicalExp.map((jobGroup) => (
            <div className='preview-study-group' key={jobGroup.id}>
              <h3>{jobGroup.title}</h3>
              <p>{jobGroup.position}</p>
              <p>{jobGroup.description}</p>
              <p>{jobGroup.date}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
