import './App.css'

function App() {
  return (
    <div className="container">
      <header>
        <h1>Experiment 9</h1>
        <p className="subtitle">Dockerized React App with Terraform &amp; CI/CD</p>
      </header>

      <div className="student-card">
        <p><span>Name:</span> Anshul Sharma</p>
        <p><span>UID:</span> 24BDA70368</p>
        <p><span>Group:</span> 24BDS-3(B)</p>
      </div>

      <div className="experiments">
        <div className="card">
          <h2>Frontend</h2>
          <p>React + Vite application containerized using Docker and served via Nginx on port 8080.</p>
          <ul>
            <li>Multi-stage Docker build</li>
            <li>Nginx with gzip compression</li>
            <li>React client-side routing support</li>
          </ul>
        </div>

        <div className="card">
          <h2>Terraform (IaC)</h2>
          <p>AWS infrastructure provisioned using Terraform for scalable container deployment.</p>
          <ul>
            <li>ECS Fargate cluster</li>
            <li>Application Load Balancer</li>
            <li>Auto Scaling (CPU-based)</li>
          </ul>
        </div>

        <div className="card">
          <h2>CI/CD Pipeline</h2>
          <p>Automated build and deployment using GitHub Actions workflows.</p>
          <ul>
            <li>Docker image build &amp; push</li>
            <li>Automated on push to main</li>
            <li>GitHub Actions integration</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App
