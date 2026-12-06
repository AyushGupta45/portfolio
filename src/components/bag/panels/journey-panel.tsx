import { Code2 } from "lucide-react";
import { Surface } from "@/components/dex2/primitives";
import { experience } from "@/data/experience";
import "./professional-records.css";

export function JourneyPanel() {
  return (
    <article className="professional-records" aria-labelledby="journey-title">
      <header className="record-heading">
        <p className="dex2-metadata">02 / JOURNEY LOG</p>
        <h1 id="journey-title" className="dex2-page-heading">Professional Journey</h1>
        <p className="dex2-body dex2-secondary">My professional experience and milestones.</p>
      </header>
      <ol className="journey-timeline" role="list">
        {experience.map((job) => (
          <li key={`${job.company}-${job.role}-${job.period}`} data-current={job.current || undefined}>
            <header className="journey-date">
              <p className="dex2-metadata">{job.period}</p>
              {job.current && <p className="dex2-metadata journey-current">Current role</p>}
            </header>
            <Surface tone="secondary" className="journey-record">
              <div className="journey-identity">
                <span className="journey-monogram" aria-hidden="true">
                  {job.company === "Self-employed" ? <Code2 size={19} /> :
                    job.company.split(" ").map((word) => word[0]).slice(0, 3).join("")}
                </span>
                <div>
                  <h2 className="dex2-section-heading">{job.role}</h2>
                  <p className="record-organization">{job.company}</p>
                </div>
              </div>
              <ul className="record-notes">
                {job.points.map((point) => <li key={point} className="dex2-body">{point}</li>)}
              </ul>
            </Surface>
          </li>
        ))}
      </ol>
    </article>
  );
}
