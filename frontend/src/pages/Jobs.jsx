import { NavLink, useParams } from "react-router-dom";
import { HiArrowUpRight } from "react-icons/hi2";
import PageMeta from "../components/common/PageMeta";
import WhatsAppCta from "../components/common/WhatsAppCta";
import Asterisk from "../components/editorial/Asterisk";
import SectionLabel from "../components/editorial/SectionLabel";
import JobCard from "../components/jobs/JobCard";
import { filterJobs, getCategoryBySlug, jobCategories } from "../data/jobsData";

/**
 * Jobs And InternShip — the opportunity board for PP Consultancy.
 *
 * The active category comes from the route (/jobs, /jobs/full-time,
 * /jobs/internships, /jobs/remote) so the navbar dropdown, the filter chips and
 * the browser back button all stay in sync. Cards are data-driven.
 */
export default function Jobs() {
  const { category: slug } = useParams();
  const category = getCategoryBySlug(slug);
  const jobs = filterJobs(category.key);

  return (
    <div>
      <PageMeta
        title={category.key === "all" ? "Jobs And InternShip" : category.label}
        description="Browse verified full-time roles, practical internships and remote work at PP Consultancy. Apply in one tap on WhatsApp — no fees, no forms."
        canonicalPath={category.slug ? `/jobs/${category.slug}` : "/jobs"}
      />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="job-hero" aria-labelledby="jobs-title">
        <div className="ed-shell">
          <div className="job-hero__inner">
            <div data-reveal>
              <div className="job-hero__badges">
                <span className="ed-badge ed-badge--lime">Live listings</span>
                <span className="ed-badge">Full-time · Internships · Remote</span>
                <span className="ed-badge">Apply on WhatsApp</span>
              </div>

              <h1 id="jobs-title" className="ed-display job-hero__title">
                Jobs and
                <br />
                internships, <em>ready</em>
                <br />
                to apply.
              </h1>

              <p className="ed-lead" style={{ marginTop: "1.5rem" }}>
                A single board for full-time positions, practical internships and remote work. Every card is
                vetted before it is published — and you apply straight on WhatsApp, with no fee at any stage.
              </p>
            </div>

            <aside className="job-hero__note" data-reveal style={{ "--reveal-delay": "90ms" }}>
              <p className="ed-label ed-label--lime">
                <Asterisk size={12} /> How to apply
              </p>
              <div className="job-hero__steps">
                <p>
                  <span>01</span> Pick a category from the menu or the filters below.
                </p>
                <p>
                  <span>02</span> Open a card and read the role, location and skills.
                </p>
                <p>
                  <span>03</span> Tap <strong>Apply on WhatsApp</strong> and send the prefilled message.
                </p>
              </div>
              <p className="job-hero__note-foot">
                Listings are samples until confirmed by the owner. We never ask candidates for money.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Listings ─────────────────────────────────────────────────── */}
      <section className="ed-section" aria-labelledby="jobs-list-title">
        <div className="ed-shell">
          <SectionLabel aside={`[ ${jobs.length} openings ]`} data-reveal="fade">
            Opportunities
          </SectionLabel>

          <div className="job-list__head" data-reveal>
            <h2 id="jobs-list-title" className="ed-display ed-h2">
              {category.key === "all" ? (
                <>
                  Every open
                  <br />
                  role, in one <span style={{ color: "var(--lime)" }}>place.</span>
                </>
              ) : (
                category.label
              )}
            </h2>
            <p className="ed-lead">{category.summary}</p>
          </div>

          {/* Category filters — each chip is a route, so navigation is instant. */}
          <nav className="job-filters" aria-label="Filter opportunities by category" data-reveal="fade">
            {jobCategories.map((item) => {
              const to = item.slug ? `/jobs/${item.slug}` : "/jobs";
              return (
                <NavLink
                  key={item.key}
                  to={to}
                  end={!item.slug}
                  className={({ isActive }) => `job-chip${isActive ? " is-active" : ""}`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {jobs.length ? (
            <div className="job-grid">
              {jobs.map((job, index) => (
                <JobCard key={job.id} job={job} delay={index * 60} />
              ))}
            </div>
          ) : (
            <p className="job-empty">No openings in this category yet. Check back soon.</p>
          )}

          <p className="job-list__foot">
            Sample listings. Replace them in <code>src/data/jobsData.js</code> with real roles when confirmed.
          </p>
        </div>
      </section>

      {/* ── Closing CTA ──────────────────────────────────────────────── */}
      <section className="ed-section" aria-labelledby="jobs-cta-title">
        <div className="ed-shell">
          <div className="job-cta" data-reveal>
            <div>
              <p className="ed-label ed-label--lime">
                <Asterisk size={12} /> Not seeing your role?
              </p>
              <h2 id="jobs-cta-title" className="ed-display ed-h3" style={{ marginTop: "0.85rem" }}>
                New openings land weekly.
              </h2>
              <p className="ed-lead" style={{ marginTop: "0.75rem" }}>
                Follow the WhatsApp Channel for fresh roles as they go live, or talk to a recruiter about what
                you are looking for.
              </p>
            </div>
            <div className="job-cta__actions">
              <WhatsAppCta className="ed-btn ed-btn--lime">Follow the WhatsApp Channel</WhatsAppCta>
              <NavLink to="/contact" className="ed-btn">
                Talk to a recruiter
                <HiArrowUpRight aria-hidden="true" size={14} />
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
