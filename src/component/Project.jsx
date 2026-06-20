function Project() {
  return (
    <div className="project-section">

      <div className="container">

      
        <div className="project-top">

          <div className="project-text">
            <h1>Project Management</h1>
            <p>
              Images, videos, PDFs and audio files are supported. Create math
              expressions and diagrams directly from the app.
            </p>
            <button className="project-btn">Get Started</button>
          </div>

          <div className="project-image">
             <img src="/Image-container2.png" alt="hero" />
          </div>

        </div>

      
        <div className="project-bottom">

          <div className="project-image">
            <img src="/Work Together Image.png" alt="work" />
          </div>

          <div className="project-text">
            <h2>Work together</h2>
            <p>
              With whitepace, share your notes with your colleagues and collaborate
              on them easily.
            </p>
            <button className="project-btn">Try it now</button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Project;