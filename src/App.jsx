import { useState } from "react";

const mockEstagios = [
  { id: 1, aluno: "Ana Lima", empresa: "TechRS Ltda", curso: "Análise e Desenv. de Sistemas", inicio: "2025-03-01", fim: "2025-08-31", status: "Ativo", orientador: "Prof. Carlos Souza" },
  { id: 2, aluno: "Bruno Oliveira", empresa: "Prefeitura de Rio Grande", curso: "Administração", inicio: "2025-02-01", fim: "2025-07-31", status: "Ativo", orientador: "Profa. Mariana Costa" },
  { id: 3, aluno: "Carla Mendes", empresa: "Petrobras S/A", curso: "Engenharia Elétrica", inicio: "2024-08-01", fim: "2025-01-31", status: "Concluído", orientador: "Prof. Eduardo Lima" },
  { id: 4, aluno: "Diego Ferreira", empresa: "Banco do Brasil", curso: "Ciências Contábeis", inicio: "2025-04-01", fim: "2025-09-30", status: "Pendente", orientador: "Profa. Fernanda Nunes" },
  { id: 5, aluno: "Elisa Santos", empresa: "Hospital Santa Casa", curso: "Enfermagem", inicio: "2025-01-15", fim: "2025-06-15", status: "Ativo", orientador: "Prof. Ricardo Alves" },
  { id: 6, aluno: "Felipe Costa", empresa: "Escritório Ávila Adv.", curso: "Direito", inicio: "2024-10-01", fim: "2025-03-31", status: "Concluído", orientador: "Profa. Juliana Ramos" },
];

const mockDocumentos = [
  { id: 1, aluno: "Ana Lima", tipo: "TCE", status: "Assinado", data: "2025-02-28" },
  { id: 2, aluno: "Bruno Oliveira", tipo: "Relatório Parcial", status: "Pendente", data: "2025-03-10" },
  { id: 3, aluno: "Diego Ferreira", tipo: "TCE", status: "Aguardando Empresa", data: "2025-03-20" },
  { id: 4, aluno: "Elisa Santos", tipo: "Relatório Final", status: "Enviado", data: "2025-06-10" },
];

const stats = [
  { label: "Estágios Ativos", value: 3, icon: "📋", color: "#2563eb", bg: "#eff6ff" },
  { label: "Alunos Cadastrados", value: 24, icon: "🎓", color: "#16a34a", bg: "#f0fdf4" },
  { label: "Empresas Parceiras", value: 11, icon: "🏢", color: "#9333ea", bg: "#faf5ff" },
  { label: "Docs Pendentes", value: 4, icon: "📄", color: "#ea580c", bg: "#fff7ed" },
];

const statusStyle = {
  "Ativo":              { bg: "#dcfce7", color: "#166534" },
  "Concluído":          { bg: "#e0f2fe", color: "#075985" },
  "Pendente":           { bg: "#fef9c3", color: "#854d0e" },
  "Assinado":           { bg: "#dcfce7", color: "#166534" },
  "Enviado":            { bg: "#e0f2fe", color: "#075985" },
  "Aguardando Empresa": { bg: "#fef9c3", color: "#854d0e" },
};

const navItems = [
  { id: "dashboard",  label: "Dashboard",  icon: "⊞" },
  { id: "estagios",   label: "Estágios",   icon: "📋" },
  { id: "documentos", label: "Documentos", icon: "📁" },
  { id: "alunos",     label: "Alunos",     icon: "🎓" },
  { id: "empresas",   label: "Empresas",   icon: "🏢" },
  { id: "emails",     label: "E-mails",    icon: "✉️" },
];

function Badge({ status }) {
  const s = statusStyle[status] || { bg: "#f3f4f6", color: "#374151" };
  return (
    <span style={{ background: s.bg, color: s.color, padding: "2px 10px", borderRadius: 99, fontSize: 12, fontWeight: 600 }}>
      {status}
    </span>
  );
}

function BarChart({ data }) {
  const max = Math.max(...data.map(d => d.v));
  const colors = ["#2563eb","#16a34a","#9333ea","#ea580c","#0891b2","#db2777"];
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 120, padding: "0 4px" }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: colors[i % colors.length] }}>{d.v}</span>
          <div style={{ width: "100%", background: colors[i % colors.length], height: `${(d.v / max) * 90}px`, borderRadius: "4px 4px 0 0", opacity: 0.85 }} />
          <span style={{ fontSize: 10, color: "#6b7280", textAlign: "center" }}>{d.l}</span>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ ativos, concluidos, pendentes }) {
  const total = ativos + concluidos + pendentes;
  let offset = 0;
  const segs = [
    { pct: ativos / total,     color: "#16a34a", label: "Ativos",     val: ativos },
    { pct: concluidos / total, color: "#2563eb", label: "Concluídos", val: concluidos },
    { pct: pendentes / total,  color: "#f59e0b", label: "Pendentes",  val: pendentes },
  ].map(s => { const o = offset; offset += 251.2 * s.pct; return { ...s, off: o }; });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <svg width="100" height="100" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="40" fill="none" stroke="#f3f4f6" strokeWidth="16" />
        {segs.map((s, i) => (
          <circle key={i} cx="50" cy="50" r="40" fill="none" stroke={s.color} strokeWidth="16"
            strokeDasharray={`${251.2 * s.pct} ${251.2}`}
            strokeDashoffset={-s.off}
            transform="rotate(-90 50 50)" />
        ))}
        <text x="50" y="54" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#111">{total}</text>
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {segs.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
            <div style={{ width: 10, height: 10, borderRadius: 99, background: s.color }} />
            <span style={{ color: "#4b5563" }}>{s.label}:</span>
            <span style={{ fontWeight: 700 }}>{s.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SGEDashboard() {
  const [active, setActive] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [sideOpen, setSideOpen] = useState(true);

  const filteredEstagios = mockEstagios.filter(e =>
    e.aluno.toLowerCase().includes(search.toLowerCase()) ||
    e.empresa.toLowerCase().includes(search.toLowerCase()) ||
    e.curso.toLowerCase().includes(search.toLowerCase())
  );

  const barData = [
    { l: "ADS", v: 6 }, { l: "Adm", v: 4 }, { l: "Eng", v: 3 },
    { l: "Cont", v: 5 }, { l: "Enf", v: 2 }, { l: "Dir", v: 4 },
  ];

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Segoe UI', sans-serif", background: "#f1f5f9", overflow: "hidden" }}>

      {/* SIDEBAR */}
      <div style={{ width: sideOpen ? 220 : 64, background: "#1e3a5f", display: "flex", flexDirection: "column", transition: "width 0.3s", overflow: "hidden", boxShadow: "2px 0 12px #0002", zIndex: 10, flexShrink: 0 }}>
        <div style={{ padding: "20px 16px", borderBottom: "1px solid #2e5080" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>🎓</div>
            {sideOpen && (
              <div>
                <div style={{ color: "#fff", fontWeight: 800, fontSize: 14, lineHeight: 1.2 }}>SGE</div>
                <div style={{ color: "#93c5fd", fontSize: 10 }}>IFRS • Rio Grande</div>
              </div>
            )}
          </div>
        </div>

        <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 4 }}>
          {navItems.map(n => (
            <button key={n.id} onClick={() => setActive(n.id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer", background: active === n.id ? "#2563eb" : "transparent", color: active === n.id ? "#fff" : "#93c5fd", fontWeight: active === n.id ? 700 : 400, fontSize: 14, textAlign: "left", whiteSpace: "nowrap" }}>
              <span style={{ fontSize: 16, flexShrink: 0 }}>{n.icon}</span>
              {sideOpen && <span>{n.label}</span>}
            </button>
          ))}
        </nav>

        <button onClick={() => setSideOpen(o => !o)} style={{ margin: "12px 8px", padding: "10px", background: "#2e5080", border: "none", borderRadius: 8, color: "#93c5fd", cursor: "pointer", fontSize: 14 }}>
          {sideOpen ? "◀ Recolher" : "▶"}
        </button>

        <div style={{ padding: "12px 16px", borderTop: "1px solid #2e5080", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 99, background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>CO</div>
          {sideOpen && (
            <div>
              <div style={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>Coord. Estágios</div>
              <div style={{ color: "#93c5fd", fontSize: 10 }}>coord@ifrs.edu.br</div>
            </div>
          )}
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* TOPBAR */}
        <div style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "12px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexShrink: 0, boxShadow: "0 1px 4px #0001" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#1e3a5f" }}>
              {navItems.find(n => n.id === active)?.icon} {navItems.find(n => n.id === active)?.label}
            </h1>
            <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>IFRS Campus Rio Grande — Sistema de Gestão de Estágios</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ position: "relative" }}>
              <input placeholder="Buscar aluno, empresa..." value={search} onChange={e => setSearch(e.target.value)}
                style={{ padding: "8px 12px 8px 34px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13, background: "#f8fafc", outline: "none", width: 220 }} />
              <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }}>🔍</span>
            </div>
            <button style={{ padding: "8px 16px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>+ Novo Estágio</button>
            <div style={{ width: 36, height: 36, borderRadius: 99, background: "#fef3c7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, cursor: "pointer", position: "relative" }}>
              🔔
              <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, background: "#ef4444", borderRadius: 99, border: "1px solid #fff" }} />
            </div>
          </div>
        </div>

        {/* CONTEÚDO */}
        <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>

          {/* DASHBOARD */}
          {active === "dashboard" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                {stats.map((s, i) => (
                  <div key={i} style={{ background: "#fff", borderRadius: 12, padding: "20px 24px", boxShadow: "0 1px 8px #0001", display: "flex", alignItems: "center", gap: 16, borderLeft: `4px solid ${s.color}` }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{s.icon}</div>
                    <div>
                      <div style={{ fontSize: 26, fontWeight: 800, color: s.color }}>{s.value}</div>
                      <div style={{ fontSize: 12, color: "#64748b", fontWeight: 500 }}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 1px 8px #0001" }}>
                  <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: "#1e3a5f" }}>📊 Estágios por Curso</h3>
                  <BarChart data={barData} />
                </div>
                <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 1px 8px #0001" }}>
                  <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: "#1e3a5f" }}>🥧 Status dos Estágios</h3>
                  <DonutChart ativos={3} concluidos={2} pendentes={1} />
                </div>
              </div>

              <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 1px 8px #0001" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#1e3a5f" }}>📋 Estágios Recentes</h3>
                  <button onClick={() => setActive("estagios")} style={{ background: "none", border: "1px solid #e2e8f0", borderRadius: 8, padding: "4px 12px", fontSize: 12, cursor: "pointer", color: "#2563eb", fontWeight: 600 }}>Ver todos →</button>
                </div>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid #f1f5f9" }}>
                      {["Aluno","Empresa","Curso","Período","Status"].map(h => (
                        <th key={h} style={{ textAlign: "left", padding: "8px 12px", color: "#64748b", fontWeight: 600, fontSize: 12 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {mockEstagios.slice(0, 4).map((e, i) => (
                      <tr key={e.id} style={{ borderBottom: "1px solid #f8fafc", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                        <td style={{ padding: "10px 12px", fontWeight: 600, color: "#1e293b" }}>{e.aluno}</td>
                        <td style={{ padding: "10px 12px", color: "#475569" }}>{e.empresa}</td>
                        <td style={{ padding: "10px 12px", color: "#475569" }}>{e.curso}</td>
                        <td style={{ padding: "10px 12px", color: "#64748b", fontSize: 12 }}>{e.inicio} → {e.fim}</td>
                        <td style={{ padding: "10px 12px" }}><Badge status={e.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 1px 8px #0001" }}>
                <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: "#1e3a5f" }}>⚠️ Documentos Pendentes</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {mockDocumentos.map(d => (
                    <div key={d.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "#f8fafc", borderRadius: 8, border: "1px solid #e2e8f0" }}>
                      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                        <span style={{ fontSize: 18 }}>📄</span>
                        <div>
                          <div style={{ fontWeight: 700, color: "#1e293b", fontSize: 13 }}>{d.aluno}</div>
                          <div style={{ fontSize: 12, color: "#64748b" }}>{d.tipo} • {d.data}</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <Badge status={d.status} />
                        <button style={{ padding: "5px 12px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 6, fontSize: 12, cursor: "pointer", fontWeight: 600 }}>Ação</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ESTÁGIOS */}
          {active === "estagios" && (
            <div style={{ background: "#fff", borderRadius: 12, padding: 24, boxShadow: "0 1px 8px #0001" }}>
              <h2 style={{ margin: "0 0 20px", color: "#1e3a5f" }}>Todos os Estágios</h2>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ background: "#f1f5f9" }}>
                    {["#","Aluno","Empresa","Curso","Orientador","Início","Fim","Status","Ações"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: "#475569", fontWeight: 700, fontSize: 12 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredEstagios.map((e) => (
                    <tr key={e.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                      <td style={{ padding: "10px 12px", color: "#94a3b8" }}>{e.id}</td>
                      <td style={{ padding: "10px 12px", fontWeight: 700, color: "#1e293b" }}>{e.aluno}</td>
                      <td style={{ padding: "10px 12px" }}>{e.empresa}</td>
                      <td style={{ padding: "10px 12px", color: "#64748b" }}>{e.curso}</td>
                      <td style={{ padding: "10px 12px", color: "#64748b" }}>{e.orientador}</td>
                      <td style={{ padding: "10px 12px", color: "#64748b", fontSize: 12 }}>{e.inicio}</td>
                      <td style={{ padding: "10px 12px", color: "#64748b", fontSize: 12 }}>{e.fim}</td>
                      <td style={{ padding: "10px 12px" }}><Badge status={e.status} /></td>
                      <td style={{ padding: "10px 12px" }}>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button style={{ padding: "4px 10px", background: "#eff6ff", color: "#2563eb", border: "none", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>✏️</button>
                          <button style={{ padding: "4px 10px", background: "#fef2f2", color: "#dc2626", border: "none", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* DOCUMENTOS */}
          {active === "documentos" && (
            <div style={{ background: "#fff", borderRadius: 12, padding: 24, boxShadow: "0 1px 8px #0001" }}>
              <h2 style={{ margin: "0 0 20px", color: "#1e3a5f" }}>📁 Gestão de Documentos</h2>
              <div style={{ display: "grid", gap: 12 }}>
                {mockDocumentos.map(d => (
                  <div key={d.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 16, border: "1px solid #e2e8f0", borderRadius: 10 }}>
                    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                      <div style={{ width: 44, height: 44, background: "#eff6ff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>📄</div>
                      <div>
                        <div style={{ fontWeight: 700, color: "#1e293b" }}>{d.aluno}</div>
                        <div style={{ fontSize: 12, color: "#64748b" }}>{d.tipo} — {d.data}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <Badge status={d.status} />
                      <button style={{ padding: "6px 14px", background: "#16a34a", color: "#fff", border: "none", borderRadius: 8, fontSize: 12, cursor: "pointer" }}>📥 Download</button>
                      <button style={{ padding: "6px 14px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, fontSize: 12, cursor: "pointer" }}>📤 Drive</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EMAILS */}
          {active === "emails" && (
            <div style={{ background: "#fff", borderRadius: 12, padding: 24, boxShadow: "0 1px 8px #0001" }}>
              <h2 style={{ margin: "0 0 20px", color: "#1e3a5f" }}>✉️ Disparo de E-mails</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { t: "Lembrete TCE",     d: "Avisa alunos com TCE pendente",       icon: "⏰", color: "#ea580c" },
                  { t: "Relatório Parcial", d: "Solicita relatório do período",        icon: "📋", color: "#2563eb" },
                  { t: "Encerramento",      d: "Notifica fim do estágio",              icon: "✅", color: "#16a34a" },
                  { t: "Boas-vindas",       d: "E-mail para novo estágio iniciado",   icon: "🎉", color: "#9333ea" },
                ].map((t, i) => (
                  <div key={i} style={{ border: "1px solid #e2e8f0", borderRadius: 10, padding: 16, display: "flex", gap: 12 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: `${t.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{t.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, color: "#1e293b", marginBottom: 4 }}>{t.t}</div>
                      <div style={{ fontSize: 12, color: "#64748b", marginBottom: 12 }}>{t.d}</div>
                      <button style={{ padding: "6px 16px", background: t.color, color: "#fff", border: "none", borderRadius: 8, fontSize: 12, cursor: "pointer", fontWeight: 600 }}>Disparar Agora</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ALUNOS / EMPRESAS */}
          {(active === "alunos" || active === "empresas") && (
            <div style={{ background: "#fff", borderRadius: 12, padding: 24, boxShadow: "0 1px 8px #0001", textAlign: "center", paddingTop: 60 }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>{active === "alunos" ? "🎓" : "🏢"}</div>
              <h2 style={{ color: "#1e3a5f" }}>Módulo {active === "alunos" ? "Alunos" : "Empresas"}</h2>
              <p style={{ color: "#64748b" }}>Este módulo será implementado na próxima fase do desenvolvimento.</p>
              <button style={{ padding: "10px 24px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}>Em breve</button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}