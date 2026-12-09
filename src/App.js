import React from "react";

const presenters = [
  {
    name: "Raj Kumar",
    imglink:
      "https://res.cloudinary.com/drpeeigze/image/upload/v1790162322/raj_2_mli4yy.jpg",
    role: "MCA Student | AI & Software Developer",
    education: "Master of Computer Applications (MCA)",
    skills: ["MERN Stack", "Python", "AI/ML", "Generative AI", "RAG"],
    about:
      "Passionate about Artificial Intelligence, Full Stack Development and emerging technologies. Interested in developing innovative solutions for real-world problems.",
    email: "rajkumar.cs.2025@bhu.ac.in",
    github: "https://github.com/rajangel01",
    linkedin: "https://linkedin.com/in/rajangel",
  },
  {
    name: "Brijesh Mourya",
    imglink:
      "https://res.cloudinary.com/drpeeigze/image/upload/v1790163489/brijesh_mooeqz.jpg",
    role: "MCA Student | AI & Software Developer",
    education: "Master of Computer Applications (MCA)",
    skills: ["MERN Stack", "Python", "AI/ML", "Generative AI", "RAG"],
    about:
      "Passionate about Artificial Intelligence, Full Stack Development and emerging technologies. Interested in developing innovative solutions for real-world problems.",
    email: "brijeshmourya.cs.2025@bhu.ac.in",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
  },
];

export default function App() {
  return (
    <div className="page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #080d19;
          color: #fff;
          font-family: Inter, sans-serif;
        }

        .page { min-height: 100vh; }

        .hero {
          text-align: center;
          padding: 85px 20px 65px;
          background: radial-gradient(circle at top, #173b67, #080d19 70%);
        }

        .tag {
          display: inline-block;
          border: 1px solid #2879aa;
          color: #7dd3fc;
          padding: 9px 17px;
          border-radius: 30px;
          font-size: 11px;
          letter-spacing: 2px;
          margin-bottom: 25px;
        }

        .hero h1 {
          font-size: clamp(32px, 6vw, 54px);
          line-height: 1.2;
          margin-bottom: 20px;
        }

        .hero h1 span { color: #38bdf8; }

        .hero p {
          color: #a9b8ce;
          max-width: 650px;
          margin: auto;
          line-height: 1.8;
          font-size: 14px;
        }

        .section {
          max-width: 1050px;
          margin: auto;
          padding: 65px 22px;
        }

        .heading {
          text-align: center;
          margin-bottom: 35px;
        }

        .heading h2 {
          font-size: 29px;
          margin-bottom: 12px;
        }

        .heading p {
          color: #94a3b8;
          font-size: 13px;
        }

        .presenters {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 25px;
        }

        .card {
          background: #111c30;
          border: 1px solid #263a56;
          padding: 30px;
          border-radius: 16px;
          transition: .3s;
        }

        .card:hover {
          transform: translateY(-5px);
          border-color: #38bdf8;
        }

        .avatar {
          width: 75px;
          height: 75px;
          background: #173e60;
          border: 2px solid #38bdf8;
          border-radius: 50%;
          display: grid;
          place-items: center;
          font-size: 27px;
          font-weight: 800;
          color: #7dd3fc;
          margin-bottom: 20px;
        }

        .card h3 {
          font-size: 23px;
          margin-bottom: 8px;
        }

        .role {
          color: #38bdf8;
          font-size: 12px;
          margin-bottom: 23px;
        }

        .info {
          border-top: 1px solid #28384e;
          padding-top: 17px;
          margin-top: 17px;
        }

        .info h4 {
          font-size: 13px;
          margin-bottom: 9px;
        }

        .info p {
          color: #a8b6ca;
          font-size: 13px;
          line-height: 1.8;
        }

        .skills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .skill {
          padding: 7px 11px;
          background: #1b3451;
          border-radius: 6px;
          color: #bae6fd;
          font-size: 11px;
        }

        .links {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          margin-top: 20px;
        }

        .links a {
          color: #38bdf8;
          font-size: 12px;
          text-decoration: none;
        }

        .links a:hover { text-decoration: underline; }

        .team {
          background: #0d1525;
          text-align: center;
          padding: 45px 20px;
        }

        .team h2 { font-size: 24px; margin-bottom: 12px; }
        .team p { color: #94a3b8; font-size: 13px; line-height: 1.8; }

        footer {
          text-align: center;
          padding: 25px;
          color: #718096;
          font-size: 12px;
          border-top: 1px solid #1e293b;
        }

        @media(max-width: 650px) {
          .presenters { grid-template-columns: 1fr; }
          .hero { padding: 65px 20px; }
          .card { padding: 23px; }
        }
      `}</style>

      <header className="hero">
        <div className="tag">MEET THE PRESENTERS</div>
        <h1>
          Two Minds. <span>One Vision.</span>
        </h1>
        <p>
          Welcome! We are two passionate technology enthusiasts coming together
          to share our knowledge, ideas and perspectives through this
          presentation.
        </p>
      </header>

      <section className="section">
        <div className="heading">
          <h2>Meet Our Team</h2>
          <p>Get to know the people behind this presentation.</p>
        </div>

        <div className="presenters">
          {presenters.map((person, index) => (
            <div className="card" key={index}>
              <div className="avatar">
                {/* <img src={person.imglink} alt="Image Description" width="500"/> */}
                <img
                  src={person.imglink}
                  alt="Profile"
                  style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                ></img>
                {/* {person.name.charAt(0).toUpperCase()} */}
              </div>

              <h3>{person.name}</h3>
              <div className="role">{person.role}</div>

              <div className="info">
                <h4>About Me</h4>
                <p>{person.about}</p>
              </div>

              <div className="info">
                <h4>Education</h4>
                <p>🎓 {person.education}</p>
              </div>

              <div className="info">
                <h4>Technical Skills</h4>
                <div className="skills">
                  {person.skills.map((skill, i) => (
                    <span className="skill" key={i}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="info">
                <h4>Connect With Me</h4>
                <div className="links">
                  <a href={`mailto:${person.email}`}>Email ↗</a>
                  <a href={person.github} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                  <a href={person.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="team">
        <h2>Thank You for Visiting!</h2>
        <p>
          We appreciate your time and interest.
          <br />
          Let's learn, innovate and grow together.
        </p>
      </section>

      <footer>© {new Date().getFullYear()} | Presented with Passion ❤️</footer>
    </div>
  );
}
