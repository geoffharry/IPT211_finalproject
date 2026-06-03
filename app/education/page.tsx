export default function EducationPage() {
  return (
    <div className="card">
      <h1>Educational Background</h1>

      <hr style={{ margin: "20px 0" }} />
      <div style={{ marginTop: "20px" }}>
        <h3>Elementary</h3>
        <p>Real Central Elementary School</p>
        <p>Graduated: 2017</p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>Junior High School</h3>
        <p>Ungos National High School</p>
        <p>Graduated: 2021</p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>Senior High School</h3>
        <p>Ungos Integrated National High School</p>
        <p>Graduated: 2023</p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>College</h3>
        <p>Pamantasan ng Lungsod ng San Pablo</p>
        <p>Bachelor of Science in Information Technology</p>
        <p>Currently 2nd Year College Student</p>
      </div>
    </div>
  );
}