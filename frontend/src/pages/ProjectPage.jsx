import { Link, Navigate, useParams } from 'react-router-dom';
import './ProjectPage.css';

const data = {
  tern: {
    number: '01',
    title: 'Tern',
    category: 'SYSTEMS / C++',
    status: 'Open source on GitHub',
    intro:
      'A lightweight HTTP server built from scratch in C++. Instead of leaning on a web framework, Tern sits directly on top of TCP sockets and implements request parsing, routing, static file delivery and concurrency by hand.',
    image: '/projects/tern.svg',
    github: 'https://github.com/shauryaa108/Tern',
    about:
      'The goal was to understand how network servers really work: how bytes arrive on a socket, how a request is parsed when it shows up in pieces, how a response is written back reliably, and how many clients can be served at once without spawning unbounded threads.',
    flow: ['Client', 'TCP Socket', 'Parser', 'Router', 'Handler', 'Response'],
    flowNote: 'Accepted connections go into a task queue and are picked up by a fixed pool of worker threads.',
    features: [
      ['TCP and sockets', 'RAII-managed sockets for creating, binding, listening, accepting, reading and a reliable write_all.'],
      ['HTTP parsing', 'Incremental request parser that copes with requests arriving across multiple reads.'],
      ['Routing', 'Method and path based routing with handlers, kept separate from the networking code.'],
      ['Static files', 'Configurable document root, MIME detection, and protection against directory traversal such as /../../etc/passwd.'],
      ['Concurrency', 'Thread pool with a task queue, so concurrency stays bounded.'],
      ['Reliability', 'Input validation, signal-based graceful shutdown, structured logging, unit and integration tests.'],
    ],
    stack: ['C++17', 'TCP Sockets', 'HTTP', 'CMake', 'GCC / G++', 'C++ Threads', 'CTest', 'Docker', 'ApacheBench', 'hey'],
    status2: 'Educational, under active development. Benchmarks measure throughput, latency percentiles (p50, p90, p99), CPU and memory.',
  },
  cairn: {
    number: '04',
    title: 'Cairn',
    category: 'BACKEND / GO',
    status: 'In development',
    intro:
      'A lightweight, single-node object storage service written in Go. Clients will be able to upload, download, inspect and delete objects over HTTP, while Cairn keeps every object safe, verifiable and observable.',
    image: '/projects/cairn.svg',
    github: null,
    about:
      'Object bytes will live on the local filesystem and metadata in PostgreSQL. Every object is protected by a SHA-256 checksum and written atomically, so a crash can never leave a half-written object visible. The repository will go public once there is a meaningful update to share.',
    flow: ['Client', 'HTTP API', 'Service layer', 'Blob store (disk)', 'Metadata (Postgres)'],
    flowNote: 'Middleware handles request IDs, logging, panic recovery, auth and metrics before a request reaches the service layer.',
    features: [
      ['Simple object API', 'PUT, GET, HEAD and DELETE for objects by ID, plus paginated listing with prefix filtering.'],
      ['Streaming', 'Uploads and downloads are streamed, so memory stays flat even for multi-GB objects.'],
      ['Crash-safe writes', 'Temp file, fsync, then atomic rename. A partially written object is never visible.'],
      ['Integrity', 'SHA-256 for every object, optional client checksum verification, ETags, and verify and fsck commands to detect corruption and orphans.'],
      ['Concurrency', 'Consistent behaviour for parallel writes to the same ID, conditional requests, and an upload concurrency limit. Tested with the race detector.'],
      ['Operability', 'Health and readiness endpoints, Prometheus metrics, structured JSON logs with request IDs, optional API-key auth, graceful shutdown.'],
      ['Easy to run', 'One docker compose up brings up the service and Postgres.'],
    ],
    stack: ['Go', 'net/http', 'PostgreSQL', 'pgx', 'Prometheus', 'slog', 'Docker', 'Docker Compose'],
    status2: 'Planned as a focused single-node system. Multi-node replication, erasure coding, versioning and multipart upload are stretch goals.',
  },
};

function ProjectPage() {
  const { slug } = useParams();
  const p = data[slug];
  if (!p) return <Navigate to="/" replace />;

  return (
    <main className="pp-page">
      <header className="pp-header">
        <Link to="/" className="pp-back">← Back to portfolio</Link>
        <span>{p.number} / PROJECT</span>
      </header>

      <section className="pp-hero">
        <div className="pp-meta">
          <span>{p.category}</span>
          <span className="pp-status">● {p.status}</span>
        </div>
        <h1>{p.title}</h1>
        <p className="pp-intro">{p.intro}</p>
        <div className="pp-actions">
          {p.github ? (
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="pp-primary">
              View on GitHub ↗
            </a>
          ) : (
            <span className="pp-disabled">GitHub: coming soon</span>
          )}
        </div>
        <img className="pp-cover" src={p.image} alt={`${p.title} cover`} />
      </section>

      <section className="pp-block">
        <span className="pp-label">ABOUT</span>
        <p className="pp-about">{p.about}</p>
      </section>

      <section className="pp-block">
        <span className="pp-label">HOW IT FLOWS</span>
        <div className="pp-flow">
          {p.flow.map((step, i) => (
            <div className="pp-step" key={step}>
              <b>{String(i + 1).padStart(2, '0')}</b>
              <span>{step}</span>
            </div>
          ))}
        </div>
        <p className="pp-note">{p.flowNote}</p>
      </section>

      <section className="pp-block">
        <span className="pp-label">{p.github ? 'WHAT IT DOES' : 'WHAT IT WILL DO'}</span>
        <div className="pp-features">
          {p.features.map(([k, v]) => (
            <div key={k}>
              <h3>{k}</h3>
              <p>{v}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pp-block pp-last">
        <span className="pp-label">TECH STACK</span>
        <div className="pp-tags">
          {p.stack.map((t) => <span key={t}>{t}</span>)}
        </div>
        <p className="pp-note">{p.status2}</p>
      </section>
    </main>
  );
}

export default ProjectPage;
