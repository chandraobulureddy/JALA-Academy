import React from 'react';

export default function Home() {
  return <div className="home-content">
    <section className="welcome">
      <h1>Welcome to JALA<br className="desktop-break" /> Academy</h1>
      <p className="tagline">The world's best up-skilling academy</p>
    </section>
    <section className="home-copy">
      <p><strong>Do you want to learn Selenium/cucumber Automation completely with Practical Scenarios in 7 Days? Use this website to find all the scenarios at one place.</strong></p>
      <p><strong>To understand or test RESTful APIs, use the JALA Academy FREE live APIs. Search on Google with the keyword "JALA Academy Postman APIs"</strong></p>
    </section>
    <article className="info-card">
      You learn Everything by doing projects if you are very serious to get a software job in 90 days <a href="https://jalatechnologies.com" target="_blank" rel="noreferrer">http://jalatechnologies.com</a>
      <p>Don't forget to read our website JALA Academy completely to know more opportunities</p>
    </article>
    <article className="info-card">
      <strong className="highlight">If you are a working professional, Up-skill with JALA Academy Job Guarantee Programs to keep your Job secure for 10 Years</strong>
    </article>
  </div>;
}