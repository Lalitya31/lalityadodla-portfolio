
import { useState } from 'react';

import { researchItems } from '../../data/research';
import { publications } from '../../data/publications';

function ResearchLibraryScene({ onExit }) {
  const [selectedResearch, setSelectedResearch] = useState(null);

  const publicationYears = publications.reduce((result, item) => {
    result[item.year] = (result[item.year] || 0) + 1;
    return result;
  }, {});

  const years = Object.keys(publicationYears).sort();

  const maxCount = Math.max(
    1,
    ...Object.values(publicationYears)
  );

  return (
    <main className="research-library-scene">

      {/* Background artwork */}
      <img
        className="research-library-background"
        src={`${import.meta.env.BASE_URL}assets/research-library.png`}
        alt="A grand traditional pixel-art research library"
        draggable="false"
      />

      {/* Return to the building */}
      <button
        type="button"
        className="research-back-button"
        onClick={onExit}
        aria-label="Return to the building"
      >
        ←
      </button>

      {/* LEFT: ONGOING RESEARCH */}
      <section
        className="research-list-overlay"
        aria-label="Ongoing research work"
      >
        {researchItems.length === 0 ? (
          <p className="research-empty">
            New discoveries are on their way...
          </p>
        ) : (
          <ul className="research-clickable-list">
            {researchItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`research-list-item ${
                    selectedResearch?.id === item.id
                      ? 'research-list-item-active'
                      : ''
                  }`}
                  onClick={() => setSelectedResearch(item)}
                >
                  <span className="research-bullet">✦</span>
                  <span>{item.title}</span>
                  <span className="research-item-arrow">↗</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* RIGHT: PUBLICATIONS OR SELECTED RESEARCH */}
      <section
        className="publications-overlay"
        aria-label={
          selectedResearch
            ? 'Selected research details'
            : 'Publications'
        }
      >

        {selectedResearch ? (
          <div className="research-detail-view">

            <button
              type="button"
              className="research-detail-back"
              onClick={() => setSelectedResearch(null)}
            >
              ← Back to Publications
            </button>

            <p className="research-detail-eyebrow">
              {selectedResearch.status} · {selectedResearch.field}
            </p>

            <h2>{selectedResearch.title}</h2>

            <p className="research-detail-summary">
              {selectedResearch.summary}
            </p>

            <div className="research-detail-divider" />

            <p className="research-detail-label">
              RESEARCH OVERVIEW
            </p>

            <p className="research-detail-description">
              {selectedResearch.description}
            </p>

            <p className="research-detail-label">
              KEY RESEARCH QUESTIONS
            </p>

            <ul className="research-question-list">
              {selectedResearch.questions.map((question, index) => (
                <li key={index}>{question}</li>
              ))}
            </ul>

            <p className="research-detail-label">
              AREAS EXPLORED
            </p>

            <div className="research-tags">
              {selectedResearch.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

          </div>
        ) : (
          <div className="publications-view">

            <div className="publication-chart-summary">
              <span className="publication-count">
                {publications.length}
              </span>
              <span className="publication-count-label">
                PUBLICATIONS CATALOGUED
              </span>
            </div>

            {years.length > 0 && (
              <div className="publication-chart">
                {years.map((year) => (
                  <div className="publication-chart-column" key={year}>
                    <div className="publication-chart-bar-area">
                      <div
                        className="publication-chart-bar"
                        style={{
                          height: `${
                            (publicationYears[year] / maxCount) * 100
                          }%`,
                        }}
                      />
                    </div>
                    <span>{year}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="publication-list-area">
              {publications.length === 0 ? (
                <p className="publication-empty">
                  The catalogue is waiting for its first entry.
                </p>
              ) : (
                <ul className="publication-list">
                  {publications.map((publication) => (
                    <li key={publication.id}>
                      <a
                        href={publication.url || undefined}
                        target={publication.url ? '_blank' : undefined}
                        rel={
                          publication.url
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        onClick={
                          publication.url
                            ? undefined
                            : (event) => event.preventDefault()
                        }
                      >
                        <span>✦</span>
                        <span>
                          {publication.title}
                          <small>
                            {publication.type} · {publication.year}
                          </small>
                        </span>
                        <span>↗</span>
                      </a>
                      <p>{publication.description}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

          </div>
        )}

      </section>

    </main>
  );
}

export default ResearchLibraryScene;
