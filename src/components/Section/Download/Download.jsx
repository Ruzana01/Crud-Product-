import './Download.css';

const Download = () => {
  return (
    <div className="download">
      <div className="container">
        <p className="download__title">Download Our Menu</p>
        <a href="/images/burger.png" className="btn" download>DOWNLOAD</a>
      </div>
    </div>
  );
};

export default Download;