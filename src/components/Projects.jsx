function Projects() {

  const projects = [

    {
      title: "Smart Workforce Resource Allocation (SWRAS)",
      badge: "Full stack",
      summary:
        "End-to-end HR operations dashboard with role-based access for admins, managers, and staff.",
      highlights: [
        "Attendance, payroll, leave, and task routing in one React SPA",
        "JWT-secured Node APIs with MongoDB models for org hierarchy",
        "Audit-friendly activity logs and exportable payroll summaries"
      ],
      tags: ["React", "Node.js", "MongoDB", "RBAC"]
    },

    {
      title: "Smart City Issue Tracker",
      badge: "Web platform",
      summary:
        "Public reporting tool for roads, utilities, and sanitation with a live admin console.",
      highlights: [
        "Map-backed complaint submission with photo attachments",
        "SLA timers and status history visible to residents",
        "Admin workflows for assignment, escalation, and closure"
      ],
      tags: ["React", "REST API", "Maps"]
    },

    {
      title: "Customer Service Desk",
      badge: "CRUD + workflows",
      summary:
        "Ticket lifecycle app for support teams with searchable queues and canned responses.",
      highlights: [
        "Full ticket CRUD with priorities, tags, and internal notes",
        "Integrated backend validation and optimistic UI updates",
        "Role-scoped views for agents vs supervisors"
      ],
      tags: ["React", "Express", "MySQL"]
    }
  ]

  return (

    <section
      className="zp-project-section"
      aria-labelledby="projects-heading"
    >

      <h2
        id="projects-heading"
        className="zp-main-heading"
      >
        Featured projects
      </h2>

      <div className="zp-project-list">

        {
          projects.map((project) => (

            <article
              key={project.title}
              className="zp-project-card"
            >

              <div className="zp-project-top">

                <h3>
                  {project.title}
                </h3>

                <span className="zp-project-badge">
                  {project.badge}
                </span>

              </div>

              <p className="zp-project-description">
                {project.summary}
              </p>

              <ul className="zp-project-highlights">

                {
                  project.highlights.map((line) => (

                    <li key={line}>
                      {line}
                    </li>

                  ))
                }

              </ul>

              <div className="zp-project-tags">

                {
                  project.tags.map((tag) => (

                    <span
                      key={`${project.title}-${tag}`}
                      className="zp-tag"
                    >
                      {tag}
                    </span>

                  ))
                }

              </div>

            </article>

          ))
        }

      </div>

    </section>
  )
}

export default Projects
