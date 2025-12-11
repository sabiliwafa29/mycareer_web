const content = {
  en: {
    home: `<h2>Let's forward your career</h2><p>Personalised and tailored CV, Interview, and LinkedIn support service for jobseekers. Practical, modern, and creative career support delivered online or on-site. <br><br>Contact <a href='mailto:mcs@mycareersupport.ie'>mcs@mycareersupport.ie</a> to get started.</p>`,
    about: `<h2>About My Career Support.ie</h2>
    <p>My Career Support.ie specialises in providing French and English speaking candidates with practical techniques to successfully showcase their talents and find a job in their desired industries. Given the current AI-driven and competitive job market, the focus is on enabling participants to develop authentic and compelling job applications. My Career Support.ie promotes and strongly encourages the use of creative and non-mainstream job search strategies along with mastering traditional job search channels.</p>
    <h3>The person behind My Career Support.ie</h3>
    <p>My name is Keta and I am based in Dublin, Ireland since 2014. I have recruitment, career advising and HR experience in the public and private sectors. I love helping talented people find jobs in sectors such as IT, Engineering, Marketing, Sales, and Hospitality while staying up to date with the local and global job market challenges.</p>
    <p>I have graduated in Work psychology, Sociology and HR Management and am a member of CIPD (The Chartered Institute of Personnel and Development). I follow leaders and rising stars in recruitment and explore career resources from Ireland, UK, France and USA.</p>
    <p>To discuss your career plans, please reach out at <a href='mailto:mcs@mycareersupport.ie'>mcs@mycareersupport.ie</a> or via <a href='http://linkedin.com/in/keta-velinova' target='_blank'>LinkedIn</a>.</p>
    `,
    services: `<h2>Individual Career Projects</h2>
    <div class='service'>
      <h3>CV, LinkedIn & Job Search Boost</h3>
      <p><strong>€135</strong></p>
      <ul>
        <li>Optimised CV & LinkedIn content, reviewed by an experienced recruiter.</li>
        <li>Cover Letter & Portfolio tips and recommendations, incl. sample templates.</li>
        <li>Pointers on smart & cautious use of AI & digital tools for CV & Job search.</li>
        <li>Job (Internship) search strategies, incl. tips on nonmainstream and traditional channels.</li>
        <li>Practical advice on Networking & Career fairs.</li>
        <li>Tailored USP (Unique Selling Point).</li>
        <li>Personalised interview preparation tips & online mock interview exercises.</li>
        <li>Suggested list of employers and contacts in the chosen industries to reach out to.</li>
        <li>Examples of relevant Email & Message content to present yourself to employers.</li>
        <li>A Handbook with tailored career support tips & resources.</li>
      </ul>
    </div>
    <div class='service'>
      <h3>CV, Interview, LinkedIn & Job search Boost</h3>
      <p><strong>€255</strong></p>
      <ul>
        <li>All of the above, plus extended interview and job search support.</li>
      </ul>
    </div>
    <p>Career support delivered online. Duration: Up to 5 business days. Contact <a href='mailto:mcs@mycareersupport.ie'>mcs@mycareersupport.ie</a> for more details and to confirm your selected service.</p>
    `,
    resources: `<h2>Career Workshops for Schools & Universities</h2>
    <p>Prepared for groups of students and professionals and delivered Online or On-site at your premises.<br>
    Please contact <a href='mailto:mcs@mycareersupport.ie'>mcs@mycareersupport.ie</a> with desired date, number of participants and topics.<br>
    <strong>Pricing starting from €135 / 60 min.</strong></p>
    <ul>
      <li>CV & Cover Letter structure, standout content and templates.</li>
      <li>Smart & cautious use of AI & digital tools for CV & Job search.</li>
      <li>Proactive Internship & Job search.</li>
      <li>Networking & Career fairs</li>
      <li>USP (Unique Selling Point)</li>
      <li>Online & Face-to-face Interviews</li>
      <li>The Irish Job market: a current snapshot and employer trends.</li>
      <li>A Handbook with tailored career support tips & resources.</li>
    </ul>
    <h2>Testimonials</h2>
    <div class='testimonial'><p>Thanks to Keta's updates and recommendations I managed to land my job with a big company.</p><p><strong>Michal Hansch</strong>, Marketing</p></div>
    <div class='testimonial'><p>I hadn’t updated my CV since my internship, as I’d been with the same company for years, and I had no idea how to position myself for senior roles. Keta’s expertise and attention to detail were invaluable - she helped me frame my CV in a way that showcases my growth and achievements, while cutting out unnecessary information. I highly recommend her to anyone looking to take their CV to the next level!</p><p><strong>I. M.</strong>, Software Engineer</p></div>
    <div class='testimonial'><p>It's worth every cent!</p><p><strong>S. T.</strong>, Criminology</p></div>
    <div class='testimonial'><p>I am delighted with the services I received from Keta. I am going to use them to improve my CV. I really appreciate all your help. Thank you so much.</p><p><strong>Marcus Evans</strong>, IT</p></div>
    `,
    contact: `<h2>Contact</h2>
    <p>My Career Support.ie</p>
    <p>Email: <a href='mailto:mcs@mycareersupport.ie'>mcs@mycareersupport.ie</a></p>
    <p><a href='http://linkedin.com/in/keta-velinova' target='_blank'>LinkedIn</a></p>
    <p>&copy;2026 by My Career Support.ie</p>`
  },
  fr: {
    home: `<h2>Bienvenue chez My Career Support</h2><p>Votre carrière, notre soutien. Nous vous offrons des conseils et des ressources pour atteindre vos objectifs professionnels.</p>`,
    about: `<h2>À propos</h2><p>My Career Support aide les individus à trouver leur voie professionnelle et à réussir dans le monde du travail. Notre équipe propose un accompagnement personnalisé et des ressources adaptées.</p>`,
    services: `<h2>Nos Services</h2><ul><li>Orientation professionnelle</li><li>Préparation CV & entretien</li><li>Aide à la recherche d'emploi</li><li>Ateliers & formations</li></ul>`,
    resources: `<h2>Ressources</h2><ul><li><a href='#'>Offres d'emploi</a></li><li><a href='#'>Conseils de carrière</a></li><li><a href='#'>Liens utiles</a></li></ul>`,
    contact: `<h2>Contact</h2><p>Email : info@mycareersupport.ie<br>Téléphone : +353 1 234 5678</p>`
  }
};

let currentLang = "en";
let currentPage = "home";

function render() {
  document.getElementById("content").innerHTML = content[currentLang][currentPage];
}

document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      currentPage = link.dataset.page;
      render();
    });
  });

  document.getElementById("lang-switcher").addEventListener("change", e => {
    currentLang = e.target.value;
    render();
  });

  render();
});
