import React, { useState } from 'react'
import { 
  Briefcase, 
  User, 
  Settings as SettingsIcon, 
  Search, 
  Cpu, 
  FileText, 
  Sparkles, 
  TrendingUp, 
  CheckCircle, 
  Loader, 
  Play, 
  Pause, 
  UploadCloud,
  ExternalLink,
  Linkedin
} from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isAutomationActive, setIsAutomationActive] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [resumeName, setResumeName] = useState(null)
  
  // Mock data representing monitored jobs
  const [mockJobs] = useState([
    { id: 1, title: 'Python Backend Engineer', company: 'TechCorp', location: 'Remoto (BR)', platform: 'linkedin', salary: 'R$ 12k - 15k', status: 'Compatibilidade: 92%' },
    { id: 2, title: 'Desenvolvedor Full Stack React/Python', company: 'Fintech Brasil', location: 'São Paulo, SP', platform: 'gupy', salary: 'Não Informado', status: 'Compatibilidade: 88%' },
    { id: 3, title: 'Senior Software Architect', company: 'GlobalDevs', location: 'Remoto (EUA)', platform: 'linkedin', salary: '$120k - $140k/ano', status: 'Compatibilidade: 95%' },
    { id: 4, title: 'Engenheiro de Software (IA)', company: 'Inova.AI', location: 'Campinas, SP', platform: 'catho', salary: 'R$ 10k - 13k', status: 'Compatibilidade: 78%' },
  ])

  const handleUpload = () => {
    setUploading(true)
    setTimeout(() => {
      setUploading(false)
      setResumeName('Curriculo_Tech_2026.pdf')
    }, 2000)
  }

  return (
    <div className="app-container">
      {/* Background Glowing Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="logo-container">
          <Cpu className="logo-icon" size={28} />
          <span className="logo-text gradient-text-primary">AutoApply</span>
        </div>
        
        <ul className="nav-menu">
          <li 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <Briefcase size={20} />
            <span>Dashboard</span>
          </li>
          <li 
            className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <User size={20} />
            <span>Otimizador</span>
          </li>
          <li 
            className={`nav-item ${activeTab === 'jobs' ? 'active' : ''}`}
            onClick={() => setActiveTab('jobs')}
          >
            <Search size={20} />
            <span>Caçador de Vagas</span>
          </li>
          <li 
            className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <SettingsIcon size={20} />
            <span>Configurações</span>
          </li>
        </ul>
      </aside>

      {/* Main Content Dashboard */}
      <main className="main-content">
        <header className="header-bar">
          <div className="header-title">
            <h1 className="gradient-text">Olá, Candidato</h1>
            <p>Seu assistente de carreira inteligente está pronto para agir.</p>
          </div>
          
          <div className="system-status">
            <div 
              className={`status-toggle ${isAutomationActive ? 'active' : ''}`}
              onClick={() => setIsAutomationActive(!isAutomationActive)}
            >
              <div className={`status-dot ${isAutomationActive ? 'active' : ''}`}></div>
              <span>{isAutomationActive ? 'Agente Ativo' : 'Agente Pausado'}</span>
              {isAutomationActive ? <Pause size={16} /> : <Play size={16} />}
            </div>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="bento-grid">
            {/* Otimizador de Perfil */}
            <section className="glass-panel bento-card col-4">
              <div className="card-header">
                <div className="card-title">
                  <FileText size={20} className="logo-icon" />
                  <h3>Otimizador de Perfil</h3>
                </div>
                <Sparkles size={18} style={{ color: 'var(--accent)' }} />
              </div>
              
              <div className="upload-zone" onClick={handleUpload}>
                {uploading ? (
                  <>
                    <Loader className="logo-icon animate-spin" size={32} />
                    <p>Analisando currículo com IA...</p>
                  </>
                ) : resumeName ? (
                  <>
                    <CheckCircle style={{ color: 'var(--success)' }} size={32} />
                    <p>{resumeName}</p>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Clique para atualizar</span>
                  </>
                ) : (
                  <>
                    <UploadCloud className="upload-icon" size={32} />
                    <p>Arraste seu currículo ou clique para enviar (PDF/Word)</p>
                  </>
                )}
              </div>

              <div className="score-container">
                <div className="score-circle">
                  <span className="score-value">85</span>
                </div>
                <div className="score-details">
                  <h4>Score de Perfil</h4>
                  <p>Compatibilidade excelente com vagas de nível sênior.</p>
                </div>
              </div>

              <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                <Linkedin size={16} />
                <span>Otimizar LinkedIn</span>
                <ExternalLink size={14} />
              </button>
            </section>

            {/* Caçador de Vagas */}
            <section className="glass-panel bento-card col-8">
              <div className="card-header">
                <div className="card-title">
                  <Briefcase size={20} className="logo-icon" />
                  <h3>Últimas Vagas Encontradas</h3>
                </div>
                <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>Ver todas</button>
              </div>

              <div className="job-list">
                {mockJobs.map(job => (
                  <div key={job.id} className="job-card">
                    <div className="job-info">
                      <span className="job-title">{job.title}</span>
                      <div className="job-meta">
                        <span>{job.company}</span>
                        <span>•</span>
                        <span>{job.location}</span>
                        <span>•</span>
                        <span>{job.salary}</span>
                      </div>
                    </div>
                    <div className="job-status">
                      <span style={{ fontSize: '0.8rem', color: 'var(--success)' }}>{job.status}</span>
                      <span className={`badge badge-${job.platform}`}>{job.platform}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Agente de Candidatura */}
            <section className="glass-panel bento-card col-12">
              <div className="card-header">
                <div className="card-title">
                  <TrendingUp size={20} className="logo-icon" />
                  <h3>Agente de Candidatura Automática</h3>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-val">12</div>
                  <div className="stat-label">Candidaturas Hoje</div>
                </div>
                <div className="stat-item">
                  <div className="stat-val">94%</div>
                  <div className="stat-label">Taxa de Sucesso</div>
                </div>
                <div className="stat-item">
                  <div className="stat-val">3</div>
                  <div className="stat-label">Em Revisão Mista</div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  O modo de revisão misto solicita sua confirmação antes de submeter candidaturas com alto nível de perguntas personalizadas.
                </p>
                <button 
                  className="btn-primary" 
                  onClick={() => setIsAutomationActive(!isAutomationActive)}
                >
                  {isAutomationActive ? 'Pausar Automação' : 'Iniciar Automação'}
                </button>
              </div>
            </section>
          </div>
        )}

        {activeTab !== 'dashboard' && (
          <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
            <Cpu className="logo-icon" size={48} style={{ marginBottom: '16px' }} />
            <h2>Módulo {activeTab.toUpperCase()} em Desenvolvimento</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
              A estrutura do módulo de {activeTab} foi gerada e está pronta para receber a lógica de integração com a API FastAPI.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
