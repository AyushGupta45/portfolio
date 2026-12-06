import { SectionHeader, Surface } from "@/components/dex2/primitives";
import { education, type EducationEntry } from "@/data/education";
import "./professional-records.css";

function AcademicEmblem({ kind }: { kind: "degree" | "diploma" }) {
  return (
    <span className="academic-emblem" data-kind={kind} aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        {kind === "degree" ? (
          <path d="m3 12 13-6 13 6-13 6-13-6Zm6 3v7l7 4 7-4v-7m5-2v8m-2 2h4" />
        ) : (
          <path d="M9 9h14v14H9zM4 12h5m-5 8h5m14-8h5m-5 8h5M12 4v5m8-5v5m-8 14v5m8-5v5m-7-10 3-4 3 4" />
        )}
      </svg>
    </span>
  );
}

function AcademicGrade({ grade }: { grade: string }) {
  const [value, unit] = grade.split(" ");
  return (
    <p className="academic-grade">
      <strong>{value}</strong>
      <span className="dex2-metadata" data-uppercase>{unit ?? "Score"}</span>
    </p>
  );
}

function AcademicMilestone({ entry, kind }: { entry: EducationEntry; kind: "degree" | "diploma" }) {
  return (
    <li>
      <Surface tone="secondary" className="academic-record">
        <AcademicEmblem kind={kind} />
        <div className="academic-identity">
          <p className="dex2-metadata">{entry.period}</p>
          <h2 className="dex2-section-heading">{entry.degree}</h2>
          <p className="record-organization">{entry.school}</p>
        </div>
        {entry.grade && <AcademicGrade grade={entry.grade} />}
        <div className="academic-notes">
          {entry.highlights?.length ? (
            <ul className="record-notes">
              {entry.highlights.map((note) => <li key={note} className="dex2-body">{note}</li>)}
            </ul>
          ) : null}
          {entry.coursework?.length ? (
            <p className="academic-coursework"><strong>Coursework</strong> {entry.coursework.join(" · ")}</p>
          ) : null}
        </div>
      </Surface>
    </li>
  );
}

export function EducationPanel() {
  const primaryRecords = education.slice(0, 2);
  const earlierRecords = education.slice(2);

  return (
    <article className="professional-records" aria-labelledby="education-title">
      <header className="record-heading">
        <p className="dex2-metadata">03 / ACADEMIC RECORD</p>
        <h1 id="education-title" className="dex2-page-heading">Education</h1>
        <p className="dex2-body dex2-secondary">Education and academic milestones.</p>
      </header>
      <ol className="academic-records" role="list">
        {primaryRecords.map((entry, index) => (
          <AcademicMilestone key={entry.degree} entry={entry} kind={index === 0 ? "degree" : "diploma"} />
        ))}
      </ol>
      {earlierRecords.length > 0 && (
        <section className="academic-earlier" aria-labelledby="academic-earlier-title">
          <SectionHeader title="Earlier education" id="academic-earlier-title" />
          <Surface tone="bordered" className="academic-history">
            <ol role="list">
              {earlierRecords.map((entry) => (
                <li key={entry.degree}>
                  <div className="academic-identity">
                    <p className="dex2-metadata">{entry.period}</p>
                    <h3 className="dex2-card-heading">{entry.degree}</h3>
                    <p className="record-organization">{entry.school}</p>
                  </div>
                  {entry.grade && <AcademicGrade grade={entry.grade} />}
                </li>
              ))}
            </ol>
          </Surface>
        </section>
      )}
    </article>
  );
}
