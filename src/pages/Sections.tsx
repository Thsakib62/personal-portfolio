import {
  ArrowUpRight,
  ArrowDownToLine,
  GraduationCap,
  BriefcaseBusiness,
  Mail,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  achievements,
  resumeDocument,
  education,
  graduateResearchExperience,
  industryExperience,
  leadership,
  mentoring,
  professionalAffiliations,
  professionalContact,
  selectedEngineeringWork,
  skills,
} from '../data/portfolio'
import { PageIntro, SectionHeading, Tag } from '../components/ui'

export function Experience() {
  return (
    <div className="container page-content">
      <PageIntro
        eyebrow="Experience & education"
        title="Professional Experience"
      >
        Research practice, embedded engineering, software foundations, and
        leadership.
      </PageIntro>
      <SectionHeading eyebrow="Graduate research" title="Research experience" />
      <div className="timeline">
        <article>
          <BriefcaseBusiness size={23} aria-hidden="true" />
          <div>
            <p className="card-kicker">{graduateResearchExperience.period}</p>
            <h3>{graduateResearchExperience.role}</h3>
            <p>
              {graduateResearchExperience.organization} ·{' '}
              {graduateResearchExperience.location}
            </p>
            <p className="muted">{graduateResearchExperience.description}</p>
            <ul className="responsibility-list">
              {graduateResearchExperience.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
      <section className="inner-section">
        <SectionHeading eyebrow="Research mentoring" title="Mentoring" />
        <div className="timeline">
          <article>
            <GraduationCap size={24} aria-hidden="true" />
            <div>
              <p className="card-kicker">{mentoring.period}</p>
              <h3>{mentoring.role}</h3>
              <p>{mentoring.program}</p>
              <p>{mentoring.organization}</p>
              <p className="muted">{mentoring.description}</p>
            </div>
          </article>
        </div>
      </section>
      {education.map((item, index) => (
        <section className="inner-section" key={item.institution}>
          <SectionHeading
            eyebrow="Academic background"
            title={
              index === 0 ? 'Graduate education' : 'Undergraduate education'
            }
          />
          <div className="timeline">
            <article>
              <GraduationCap size={24} />
              <div>
                <p className="card-kicker">
                  {item.period} · {item.location}
                </p>
                <h3>{item.institution}</h3>
                <p>{item.qualification}</p>
                {item.gpa && <p className="education-gpa">GPA: {item.gpa}</p>}
                <p className="muted">{item.description}</p>
                {item.research && (
                  <p className="education-research">
                    Research and thesis coursework: {item.research}
                  </p>
                )}
                <details className="coursework-details">
                  <summary>
                    {index === 0 ? 'Graduate' : 'Undergraduate'} coursework
                    <span>
                      {item.coursework.reduce(
                        (count, group) => count + group.courses.length,
                        0,
                      )}{' '}
                      courses
                    </span>
                  </summary>
                  <div className="coursework-groups">
                    {item.coursework.map((group) => (
                      <section key={group.group}>
                        <h4>{group.group}</h4>
                        <ul>
                          {group.courses.map((course) => (
                            <li key={course}>{course}</li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                </details>
              </div>
            </article>
          </div>
        </section>
      ))}
      <section className="inner-section">
        <SectionHeading eyebrow="Technical practice" title="Skills" />
        <div className="skills-grid">
          {skills.map((group) => (
            <article className="skill-card" key={group.area}>
              <h3>{group.area}</h3>
              <div className="tags">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="inner-section">
        <SectionHeading eyebrow="Industry experience" title="Internship" />
        <div className="timeline">
          <article>
            <BriefcaseBusiness size={23} aria-hidden="true" />
            <div>
              <p className="card-kicker">{industryExperience.period}</p>
              <h3>{industryExperience.role}</h3>
              <p>
                {industryExperience.organization} ·{' '}
                {industryExperience.location}
              </p>
              <ul className="responsibility-list">
                {industryExperience.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>
      <section className="inner-section">
        <SectionHeading
          eyebrow="Selected engineering work"
          title="Digital systems project"
        />
        <div className="engineering-work">
          {selectedEngineeringWork.map((item) => (
            <article key={item.title}>
              <p className="card-kicker">{item.period}</p>
              <h3>{item.title}</h3>
              <p className="muted">{item.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="inner-section">
        <SectionHeading eyebrow="Community" title="Leadership" />
        <div className="timeline">
          {leadership.map((item) => (
            <article key={item.organization}>
              <BriefcaseBusiness size={23} />
              <div>
                {item.period && <p className="card-kicker">{item.period}</p>}
                <h3>{item.role}</h3>
                <p>{item.organization}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="inner-section">
        <SectionHeading
          eyebrow="Professional membership"
          title="Affiliations"
        />
        <ul className="affiliation-list">
          {professionalAffiliations.map((item) => (
            <li key={item.organization}>
              <strong>{item.organization}</strong> · {item.role} · {item.period}
            </li>
          ))}
        </ul>
      </section>
      <section className="inner-section">
        <SectionHeading eyebrow="Recognition" title="Achievements" />
        <ul className="achievement-list">
          {achievements.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span className="muted">{item.detail}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
export function CV() {
  return (
    <div className="container page-content">
      <PageIntro eyebrow="Professional background" title="Resume">
        {resumeDocument.description}
      </PageIntro>
      <section className="resume-panel" aria-labelledby="resume-heading">
        <div className="resume-panel-heading">
          <div>
            <p className="eyebrow">Two-page PDF</p>
            <h2 id="resume-heading">Engineering resume</h2>
            <p>
              Preview the PDF on larger screens, open it in your browser, or
              download a copy.
            </p>
          </div>
          <div className="resume-actions">
            <a
              className="button button-primary"
              href={resumeDocument.pdfUrl}
              download
            >
              <ArrowDownToLine size={17} aria-hidden="true" />
              {resumeDocument.downloadLabel}
            </a>
            <a
              className="button button-secondary"
              href={resumeDocument.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open PDF <span className="sr-only">in a new tab</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="tags resume-tags" aria-label="Areas of experience">
          {[
            'Embedded Systems',
            'Robotics',
            'AI & Computer Vision',
            'Hardware & Validation',
          ].map((area) => (
            <Tag key={area}>{area}</Tag>
          ))}
        </div>
        <div className="resume-viewer-shell">
          <iframe
            className="resume-viewer"
            src={resumeDocument.pdfUrl}
            title="Preview of Tahmid Hasan Sakib's engineering resume PDF"
            loading="lazy"
          />
        </div>
        <p className="resume-mobile-note">
          For comfortable reading on a smaller screen, use Open PDF. The
          download is also available above.
        </p>
      </section>
      <Link className="text-link" to="/experience">
        Explore education & experience
        <ArrowUpRight size={17} />
      </Link>
    </div>
  )
}
export function Contact() {
  return (
    <div className="container page-content contact-page">
      <PageIntro eyebrow="Contact" title="Contact">
        Connect about research collaboration, embedded systems and robotics,
        computer vision and AI engineering, cyber-physical and autonomous
        systems research, or full-time engineering and software roles. I am open
        to nationwide relocation.
      </PageIntro>
      <div className="contact-panel">
        <Mail size={32} strokeWidth={1.2} aria-hidden="true" />
        <p className="eyebrow">Email</p>
        <h2>Research and professional email</h2>
        <div className="contact-email-list">
          <div>
            <h3>Institutional</h3>
            <p>Research and academic correspondence</p>
            <a
              className="contact-email"
              href={`mailto:${professionalContact.email}`}
            >
              {professionalContact.email}
              <ArrowUpRight size={22} aria-hidden="true" />
            </a>
          </div>
          <div>
            <h3>Personal</h3>
            <p>Employment and professional inquiries</p>
            <a
              className="contact-email"
              href={`mailto:${professionalContact.personalEmail}`}
            >
              {professionalContact.personalEmail}
              <ArrowUpRight size={22} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <section className="contact-profiles" aria-labelledby="profiles-heading">
        <div className="contact-profiles-heading">
          <p className="eyebrow">Elsewhere</p>
          <h2 id="profiles-heading">Professional profiles</h2>
        </div>
        <div className="contact-profile-grid">
          {professionalContact.profiles.map((item) => (
            <a
              className="contact-profile-link"
              href={item.url}
              key={item.id}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <strong>{item.label}</strong>
                <small>{item.description}</small>
                <span className="sr-only">(opens in a new tab)</span>
              </span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
      <Link className="text-link contact-research-link" to="/research">
        View research
        <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </div>
  )
}
export function NotFound() {
  return (
    <div className="container page-content">
      <PageIntro eyebrow="404 / Page not found" title="Page not found">
        This page doesn’t exist. Return to the homepage to find research,
        projects, and background.
      </PageIntro>
      <Link className="button button-primary" to="/">
        Back to home
        <ArrowUpRight size={18} />
      </Link>
    </div>
  )
}
