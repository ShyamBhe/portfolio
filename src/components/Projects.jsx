import { useState } from "react";
import { Button, Card, Col, Container, Modal, Row } from "react-bootstrap";
import { useSettings } from "../i18n/SettingsContext.jsx";

export default function Projects() {
  const { t, content } = useSettings();
  const { projects } = content;
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    ["all", t.projects.filters.all],
    ["ai", t.projects.filters.ai],
    ["full-stack", t.projects.filters.fullStack],
    ["data", t.projects.filters.data],
    ["research", t.projects.filters.research],
  ];
  const filteredProjects = activeFilter === "all"
    ? projects
    : projects.filter((project) => project.categories?.includes(activeFilter));

  function handleAction(project) {
    if (project.action.type === "alert") {
      alert(project.action.alertText);
    } else if (project.action.type === "window") {
      window.open(project.action.url, "_blank", "noopener,noreferrer");
    }
  }

  function getCaseStudy(project) {
    if (project.caseStudy) return project.caseStudy;

    const isFinnish = langIsFinnish(t);
    return {
      role: isFinnish
        ? "Toteutin projektin suunnittelun, kehityksen ja teknisen toteutuksen."
        : "Designed and implemented the project across planning, development, and technical delivery.",
      challenge: isFinnish
        ? "Tarvittiin käytännöllinen ratkaisun toteutus, joka yhdistää käyttäjätarpeen, teknisen toteutuksen ja luotettavan käyttökokemuksen."
        : "The project required a practical implementation that balanced user needs, technical delivery, and a reliable experience.",
      approach: project.text,
      result: isFinnish
        ? "Projektin avulla toteutettiin toimiva sovellus tai järjestelmä, joka osoittaa sovellettavan ohjelmistokehityksen ja tekoälyn osaamisen."
        : "The project delivered a working application or system that demonstrates practical software engineering and applied AI capabilities.",
      technologies: isFinnish
        ? "Teknologiavalinnat ja toteutustiedot kuvataan projektin tekstissä."
        : "Technology choices and implementation details are summarized in the project description.",
    };
  }

  function langIsFinnish(translation) {
    return translation.projects.title === "Työt & Projektit";
  }

  return (
    <section id="projects" className="page-section">
      <Container>
        <h2 className="sub-title">{t.projects.title}</h2>

        <div className="project-filter-bar" role="group" aria-label={t.projects.title}>
          {filters.map(([filterId, label]) => (
            <button
              key={filterId}
              type="button"
              className={`project-filter-btn${activeFilter === filterId ? " active" : ""}`}
              aria-pressed={activeFilter === filterId}
              onClick={() => setActiveFilter(filterId)}
            >
              {label}
            </button>
          ))}
          <span className="project-result-count" aria-live="polite">
            {t.projects.projectCount(filteredProjects.length)}
          </span>
        </div>

        <Row className="g-4">
          {filteredProjects.map((project) => (
            <Col key={project.id} xs={12} sm={6} lg={3}>
              <Card className="project-card h-100">
                <Card.Img
                  variant="top"
                  src={project.image}
                  alt={project.title}
                />

                <Card.Body className="d-flex flex-column">
                  <Card.Title as="h4">
                    {project.title}
                  </Card.Title>

                  <Card.Text>{project.text}</Card.Text>

                  <div className="project-card-actions mt-auto">
                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => setSelectedProject(project)}
                    >
                      <i className="fa-solid fa-book-open me-2" aria-hidden="true" />
                      {t.projects.viewCaseStudy}
                    </Button>
                    {project.action.type === "anchor" ? (
                      <Button
                        variant="success"
                        size="sm"
                        href={project.action.url}
                      >
                        {project.action.label}
                      </Button>
                    ) : (
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleAction(project)}
                      >
                        {project.action.label}
                      </Button>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <Modal
        show={Boolean(selectedProject)}
        onHide={() => setSelectedProject(null)}
        centered
        size="lg"
        aria-labelledby="project-case-study-title"
      >
        {selectedProject && (
          <>
            <Modal.Header closeButton>
              <Modal.Title as="h3" id="project-case-study-title">
                {selectedProject.title}
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div className="case-study-grid">
                {[
                  [t.projects.caseStudy.role, getCaseStudy(selectedProject).role],
                  [t.projects.caseStudy.challenge, getCaseStudy(selectedProject).challenge],
                  [t.projects.caseStudy.approach, getCaseStudy(selectedProject).approach],
                  [t.projects.caseStudy.result, getCaseStudy(selectedProject).result],
                  [t.projects.caseStudy.technologies, getCaseStudy(selectedProject).technologies],
                ].map(([label, value]) => (
                  <section className="case-study-item" key={label}>
                    <h4>{label}</h4>
                    <p>{value}</p>
                  </section>
                ))}
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setSelectedProject(null)}>
                {t.projects.caseStudy.close}
              </Button>
              {selectedProject.action.type === "anchor" ? (
                <Button variant="success" href={selectedProject.action.url} target="_blank">
                  {selectedProject.action.label}
                </Button>
              ) : (
                <Button
                  variant="success"
                  onClick={() => handleAction(selectedProject)}
                >
                  {selectedProject.action.label}
                </Button>
              )}
            </Modal.Footer>
          </>
        )}
      </Modal>
    </section>
  );
}