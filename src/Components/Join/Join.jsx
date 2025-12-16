import React from "react";
import "./Join.css";

const WhyJoin = () => {
  return (
    <section className="why-join-section">
      <div className="why-join-wrapper">
        <h2 className="why-join-title">Why Join GS GACUBA 2A</h2>
        <p className="why-join-subtitle">
          Discover what makes our school the right place to grow and achieve.
        </p>

        <div className="why-join-grid">
          <div className="why-join-card">
            <div className="icon-circle">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="card-title">Modern Learning Environment</h3>
            <p className="card-text">
              We offer smart classrooms, advanced labs, and a future-ready campus.
            </p>
          </div>

          <div className="why-join-card">
            <div className="icon-circle">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="card-title">Experienced Teachers</h3>
            <p className="card-text">
              Our passionate educators guide students academically and personally.
            </p>
          </div>

          <div className="why-join-card">
            <div className="icon-circle">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 className="card-title">Strong Academic Results</h3>
            <p className="card-text">
              Consistently high national exam performance with university pathways.
            </p>
          </div>

          <div className="why-join-card">
            <div className="icon-circle">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="card-title">Safe & Supportive Community</h3>
            <p className="card-text">
              Students learn in a secure, caring, and welcoming environment.
            </p>
          </div>

          <div className="why-join-card">
            <div className="icon-circle">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2m-6 0h6" />
              </svg>
            </div>
            <h3 className="card-title">Extracurricular Excellence</h3>
            <p className="card-text">
              Sports, clubs, arts, and leadership programs for all interests.
            </p>
          </div>
          
          <div className="why-join-card">
            <div className="icon-circle">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="card-title">Technology-Driven Education</h3>
            <p className="card-text">       
              Coding, robotics, and digital literacy integrated across classes.
            </p>
          </div>
        </div>

        <button className="apply-btn">Apply Now</button>
      </div>
    </section>
  );
};

export default WhyJoin;