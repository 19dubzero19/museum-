import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  CloudCog,
  FileText,
  Github,
  GraduationCap,
  MonitorCheck,
  Network,
  ShieldCheck,
  TerminalSquare,
} from 'lucide-react';
import './styles.css';

const projects = [
  {
    title: 'AI Help Desk Triage Console',
    status: 'Project concept',
    focus: 'Support operations',
    detail:
      'A realistic ticket dashboard that uses AI to summarize user issues, suggest first-response steps, and flag incidents that need escalation.',
    tools: ['React', 'Node.js', 'OpenAI workflow planning', 'ITIL thinking'],
  },
  {
    title: 'Microsoft 365 Migration Runbook',
    status: 'Developing work sample',
    focus: 'Identity and cloud admin',
    detail:
      'A guided migration plan for users, mailboxes, groups, permissions, MFA, and post-migration support documentation.',
    tools: ['Microsoft 365', 'Azure Entra ID', 'PowerShell', 'Documentation'],
  },
  {
    title: 'Small Business VPN + Backup Plan',
    status: 'Portfolio case study',
    focus: 'Secure infrastructure',
    detail:
      'A planned network design for secure remote access, backup testing, patch schedules, and monitoring for a small professional office.',
    tools: ['VPN design', 'Backups', 'Network segmentation', 'Security monitoring'],
  },
];

const skills = [
  'Windows and Linux administration fundamentals',
  'Networking: DNS, DHCP, VPNs, firewalls, and segmentation',
  'Cloud identity: Microsoft 365, Azure/Entra ID, MFA, and access policy',
  'Automation mindset with PowerShell, Node.js, GitHub Actions, and AI-assisted workflows',
  'Security operations: patching, backups, logging, incident notes, and recovery planning',
  'Professional communication: runbooks, support notes, user-facing explanations, and technical resumes',
];

const research = [
  {
    label: 'System Administrator',
    source: 'BLS and IT role research',
    point:
      'The work is about reliable systems: accounts, servers, network services, updates, backups, troubleshooting, and user support.',
  },
  {
    label: 'Cloud Administrator',
    source: 'Microsoft Learn role expectations',
    point:
      'Modern infrastructure roles require identity, cloud resources, automation, monitoring, and secure access management.',
  },
  {
    label: 'Cybersecurity Operations',
    source: 'NIST NICE and security framework research',
    point:
      'Security-focused admins need to understand risk, access control, logging, incident response, and resilience.',
  },
];

const aiWorkflow = [
  'Studied the course design framework before building.',
  'Researched system administration, cloud administration, and cybersecurity operations roles.',
  'Used AI to compare portfolio directions and choose a credible aspirational identity.',
  'Used AI to draft project concepts, then revised them to stay realistic for an early-career student.',
  'Generated one visual asset to support the professional identity.',
  'Built, tested, revised, and documented the portfolio with a repeatable workflow.',
];

function App() {
  const [activeProject, setActiveProject] = useState(0);
  const project = projects[activeProject];

  return (
    <main>
      <header className="site-header">
        <a href="#top" className="brand" aria-label="Portfolio home">
          <span className="brand-mark">AW</span>
          <span>AI Infrastructure Portfolio</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#direction">Direction</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#process">AI Process</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <img src="images/portfolio-ops-hero.png" alt="" className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow">Aspirational Professional Portfolio</p>
          <h1>Future AI-Assisted System Administrator</h1>
          <p className="lede">
            I am building toward a role where I help organizations keep their users, networks,
            cloud tools, and security controls reliable, documented, and ready for real work.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button primary">
              View projects <ArrowRight size={18} />
            </a>
            <a href="#process" className="button secondary">
              See AI workflow <Bot size={18} />
            </a>
          </div>
        </div>
        <aside className="hero-panel" aria-label="Career target">
          <span>Career Target</span>
          <p>
            Entry-level system administration and infrastructure support in the NYC/NJ area, growing
            toward cloud, cybersecurity operations, and automation.
          </p>
        </aside>
      </section>

      <section className="direction" id="direction">
        <div className="section-kicker">Professional Direction</div>
        <div className="section-heading">
          <h2>Becoming a dependable operator for modern infrastructure.</h2>
          <p>
            This portfolio is aspirational, not fake. It presents the person I am working to
            become: a calm, practical technologist who can support users, document systems,
            automate repeatable work, and use AI carefully as part of a professional workflow.
          </p>
        </div>
        <div className="research-grid">
          {research.map((item) => (
            <article className="research-card" key={item.label}>
              <span>{item.source}</span>
              <h3>{item.label}</h3>
              <p>{item.point}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="project-lab" id="projects">
        <div className="section-kicker">Selected Work / Concepts</div>
        <div className="lab-grid">
          <div>
            <h2>Projects that match the role I want.</h2>
            <p>
              These are realistic early-career portfolio pieces: not inflated job history, but
              focused demonstrations of the problems I want to learn how to solve well.
            </p>
            <div className="project-tabs" role="tablist" aria-label="Project concepts">
              {projects.map((item, index) => (
                <button
                  key={item.title}
                  className={activeProject === index ? 'active' : ''}
                  onClick={() => setActiveProject(index)}
                  type="button"
                >
                  {String(index + 1).padStart(2, '0')}
                  <span>{item.focus}</span>
                </button>
              ))}
            </div>
          </div>
          <article className="project-card">
            <span>{project.status}</span>
            <h3>{project.title}</h3>
            <p>{project.detail}</p>
            <div className="tool-row">
              {project.tools.map((tool) => (
                <small key={tool}>{tool}</small>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="skills" id="skills">
        <div className="section-kicker">Skills And Tools</div>
        <div className="section-heading compact">
          <h2>What I am practicing now.</h2>
          <p>
            The site presents a future direction, but the skill list stays believable for a student:
            foundations first, then cloud, security, automation, and documentation.
          </p>
        </div>
        <div className="skill-list">
          {skills.map((skill) => (
            <p key={skill}>
              <CheckCircle2 size={19} />
              {skill}
            </p>
          ))}
        </div>
      </section>

      <section className="proof-strip">
        <article>
          <Network size={26} />
          <h3>Systems</h3>
          <p>Reliable users, devices, networks, cloud services, and documentation.</p>
        </article>
        <article>
          <ShieldCheck size={26} />
          <h3>Security</h3>
          <p>Patch discipline, identity controls, backup testing, and incident notes.</p>
        </article>
        <article>
          <TerminalSquare size={26} />
          <h3>Automation</h3>
          <p>Scripts, runbooks, CI/CD basics, and AI-supported troubleshooting.</p>
        </article>
        <article>
          <MonitorCheck size={26} />
          <h3>Support</h3>
          <p>Clear communication with users, managers, and technical teams.</p>
        </article>
      </section>

      <section className="process" id="process">
        <div>
          <p className="eyebrow">AI Orchestration</p>
          <h2>AI was used as a workflow partner, not a shortcut.</h2>
          <p>
            The process followed the course framework: research first, plan second, build third,
            then revise. AI helped with comparison, drafting, visual direction, and critique, while
            the final choices stayed human-directed.
          </p>
        </div>
        <ol>
          {aiWorkflow.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="presentation">
        <FileText size={28} />
        <h2>Five-minute presentation focus.</h2>
        <p>
          I will show the portfolio, explain the system administration direction, describe the
          research behind it, walk through the project concepts, and explain how AI helped me plan,
          build, review, and improve the site.
        </p>
        <div className="presentation-links">
          <a href="https://github.com/19dubzero19/museum-" target="_blank" rel="noreferrer">
            <Github size={18} /> GitHub repository
          </a>
          <a href="#top">
            <GraduationCap size={18} /> Return to top
          </a>
        </div>
      </section>

      <footer>
        <p>Designed as an aspirational but believable professional portfolio for an early-career infrastructure path.</p>
        <span>
          <CloudCog size={18} />
          React + Vite + AI-directed process
        </span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
