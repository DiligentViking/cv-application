import "../styles/PreviewArea.css";

export function PreviewArea({ generalInfo }) {
  return (
    <div className="preview-area">
      <h2 className="preview-name">
        {generalInfo.firstName + " " + generalInfo.lastName}
      </h2>
      <a className="preview-email" href="mailto:notarealmando@newrepublic.com">
        {generalInfo.email}
      </a>
      <br />
      <a className="preview-phone" href="tel:404-404-4040">
        {generalInfo.phone}
      </a>
      <br />
      <br />

      <hr />
      <div className="preview-school-stuff">
        <h2>School Stuff</h2>
        <div className="preview-school-group">
          <h3>Close-Quarters Combat</h3>
          <p>Republic Commando Academy</p>
          <p>3010-3011</p>
        </div>
      </div>

      <hr />
      <div className="preview-practical-exp">
        <h2>Practical Exp</h2>
        <div className="preview-job-group">
          <h3>Mercenary</h3>
          <p>One-man army</p>
          <p>3021-present</p>
        </div>
      </div>
    </div>
  );
}
