import { FaWhatsapp } from "react-icons/fa";
import { HiBuildingOffice2, HiMapPin } from "react-icons/hi2";
import { jobApplyLink } from "../../data/siteConfig";

/**
 * JobCard — one opportunity card for the Jobs And InternShip section.
 *
 * Rendered from a single data object (see src/data/jobsData.js), so adding a
 * real listing never means writing a new component. The WhatsApp button reuses
 * the site's existing WhatsApp link (src/data/siteConfig.js) and opens in a new
 * tab.
 */
export default function JobCard({ job, delay = 0 }) {
  const applyHref = jobApplyLink(job.title);

  return (
    <article
      className="job-card"
      data-reveal
      style={delay ? { "--reveal-delay": `${delay}ms` } : undefined}
    >
      <div className="job-card__top">
        <span className="job-card__type">
          {job.employmentType}
          <span className="job-card__dot" aria-hidden="true">
            •
          </span>
          {job.department}
        </span>
        <span className="job-card__pay">{job.pay}</span>
      </div>

      <h3 className="job-card__title">{job.title}</h3>

      <p className="job-card__company">
        <HiBuildingOffice2 aria-hidden="true" size={15} />
        {job.company}
      </p>

      {job.tieUp ? <span className="job-card__tieup">Corporate Tie-Up</span> : null}

      <p className="job-card__meta">
        <HiMapPin aria-hidden="true" size={15} />
        {job.location}
        <span className="job-card__mode">{job.workMode}</span>
      </p>

      <p className="job-card__desc">{job.description}</p>

      <ul className="job-card__tags">
        {job.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <a
        className="job-card__apply"
        href={applyHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Apply for ${job.title} on WhatsApp (opens in a new tab)`}
      >
        <FaWhatsapp aria-hidden="true" size={17} />
        Apply on WhatsApp
        <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}
