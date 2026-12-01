/* AtendeAluno - protótipo acadêmico.
   Todos os registros abaixo são fictícios. Não conecte este protótipo a dados reais. */

const students = {
  "2026001": {
    name: "Ana Oliveira",
    course: "Análise e Desenvolvimento de Sistemas",
    schedule: [
      { day: "Segunda-feira", time: "19h às 21h" },
      { day: "Quarta-feira", time: "19h às 21h" }
    ],
    class: "ADS-N1",
    classLink: "https://exemplo.invalid/sala-ads-n1"
  },
  "2026002": {
    name: "Pedro Santos",
    course: "Gestão de Tecnologia da Informação",
    schedule: [
      { day: "Terça-feira", time: "19h às 21h" },
      { day: "Quinta-feira", time: "19h às 21h" }
    ],
    class: "GTI-N1",
    classLink: "https://exemplo.invalid/sala-gti-n1"
  },
  "2026003": {
    name: "Julia Martins",
    course: "Análise e Desenvolvimento de Sistemas",
    schedule: [
      { day: "Terça-feira", time: "20h às 22h" },
      { day: "Sexta-feira", time: "19h às 21h" }
    ],
    class: "ADS-N2",
    classLink: "https://exemplo.invalid/sala-ads-n2"
  }
};

const bills = {
  "2026001": [
    { month: "Novembro/2026", due: "10/11/2026", amount: "R$ 450,00", status: "Em aberto" },
    { month: "Outubro/2026", due: "10/10/2026", amount: "R$ 450,00", status: "Pago" }
  ],
  "2026002": [
    { month: "Novembro/2026", due: "15/11/2026", amount: "R$ 520,00", status: "Em aberto" }
  ],
  "2026003": [
    { month: "Novembro/2026", due: "12/11/2026", amount: "R$ 450,00", status: "Em aberto" }
  ]
};

const $ = (id) => document.getElementById(id);
let currentStudentId = null;
let currentStudent = null;

const loginScreen = $("login-screen");
const appScreen = $("app-screen");
const adminScreen = $("admin-screen");
const resultPanel = $("result-panel");

function showScreen(screen) {
  [loginScreen, appScreen, adminScreen].forEach(item => item.classList.add("hidden"));
  screen.classList.remove("hidden");
  $("admin-open").classList.toggle("hidden", screen !== appScreen);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function enterStudent(id) {
  const student = students[id];
  if (!student) {
    $("login-message").textContent = "Matrícula não encontrada. Confira o número e tente novamente.";
    return;
  }
  currentStudentId = id;
  currentStudent = student;
  $("login-message").textContent = "";
  $("student-name").textContent = student.name.split(" ")[0];
  $("student-full-name").textContent = student.name;
  $("student-course").textContent = student.course;
  $("student-id").textContent = `Matrícula: ${id}`;
  $("student-initials").textContent = student.name.split(" ").map(part => part[0]).slice(0,2).join("");
  resultPanel.classList.add("hidden");
  showScreen(appScreen);
}

$("login-form").addEventListener("submit", event => {
  event.preventDefault();
  const id = $("matricula").value.trim();
  enterStudent(id);
});

$("show-demo-data").addEventListener("click", () => $("demo-data").classList.toggle("hidden"));
$("logout").addEventListener("click", () => {
  currentStudentId = null;
  currentStudent = null;
  $("matricula").value = "";
  showScreen(loginScreen);
});
$("brand-home").addEventListener("click", event => {
  event.preventDefault();
  if (currentStudent) showScreen(appScreen);
  else showScreen(loginScreen);
});
$("close-result").addEventListener("click", () => resultPanel.classList.add("hidden"));
$("admin-open").addEventListener("click", openAdmin);
$("admin-back").addEventListener("click", () => showScreen(appScreen));
$("refresh-tickets").addEventListener("click", renderTickets);

function displayResult(title, html) {
  $("result-title").textContent = title;
  $("result-content").innerHTML = html;
  resultPanel.classList.remove("hidden");
  resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderBills() {
  const records = bills[currentStudentId] || [];
  const rows = records.map(bill => `
    <tr>
      <td>${escapeHTML(bill.month)}</td>
      <td>${escapeHTML(bill.due)}</td>
      <td>${escapeHTML(bill.amount)}</td>
      <td><span class="status ${bill.status === "Pago" ? "paid" : ""}">${escapeHTML(bill.status)}</span></td>
    </tr>`).join("");
  displayResult("Segunda via de boleto", `
    <p class="muted">Olá, ${escapeHTML(currentStudent.name)}. Estes são os registros financeiros fictícios associados à sua matrícula.</p>
    <div class="info-box"><strong>Boletos cadastrados</strong>
      <table class="data-table"><thead><tr><th>Referência</th><th>Vencimento</th><th>Valor</th><th>Situação</th></tr></thead><tbody>${rows}</tbody></table>
    </div>
    <div class="inline-note">Esta consulta é apenas demonstrativa. O protótipo não emite boletos válidos, não gera código de barras e não realiza pagamentos.</div>
    <div class="action-row"><button class="button button-outline" data-close-result type="button">Voltar ao menu</button></div>`);
}

function renderClassLink() {
  displayResult("Link da aula", `
    <p class="muted">Encontramos os dados de turma associados ao cadastro fictício.</p>
    <div class="info-box">
      <p><strong>Aluno:</strong> ${escapeHTML(currentStudent.name)}</p>
      <p><strong>Curso:</strong> ${escapeHTML(currentStudent.course)}</p>
      <p><strong>Turma:</strong> ${escapeHTML(currentStudent.class)}</p>
      <p><strong>Horários:</strong> ${currentStudent.schedule.map(item => `${escapeHTML(item.day)} (${escapeHTML(item.time)})`).join(" · ")}</p>
      <p><strong>Endereço de demonstração:</strong><br><code>${escapeHTML(currentStudent.classLink)}</code></p>
    </div>
    <div class="inline-note">O domínio .invalid é reservado para exemplos. Este endereço não abre uma sala de aula real.</div>
    <div class="action-row"><button class="button button-outline" data-close-result type="button">Voltar ao menu</button></div>`);
}

function renderPortal() {
  displayResult("Orientação para acesso ao portal", `
    <p class="muted">Olá, ${escapeHTML(currentStudent.name)}. Siga as orientações abaixo para tentar recuperar seu acesso.</p>
    <div class="info-box"><ol>
      <li>Acesse a página oficial do portal acadêmico da instituição.</li>
      <li>Selecione a opção <strong>“Esqueci minha senha”</strong>.</li>
      <li>Informe os dados solicitados diretamente no portal oficial.</li>
      <li>Siga as instruções apresentadas para redefinir sua senha.</li>
    </ol></div>
    <div class="inline-note">Por segurança, o AtendeAluno nunca solicita, exibe ou armazena senhas. Como este protótipo não está conectado ao portal institucional, não realiza a redefinição de senha.</div>
    <div class="action-row">
      <button class="button button-primary" data-service-action="humano" type="button">Não consegui. Falar com atendente</button>
      <button class="button button-outline" data-close-result type="button">Voltar ao menu</button>
    </div>`);
}

function renderSchedule() {
  const rows = currentStudent.schedule.map(item => `
    <tr><td>${escapeHTML(item.day)}</td><td>${escapeHTML(item.time)}</td></tr>`).join("");
  displayResult("Horários das aulas", `
    <p class="muted">Confira os horários fictícios vinculados ao seu cadastro.</p>
    <div class="info-box"><p><strong>${escapeHTML(currentStudent.name)}</strong></p>
      <p>${escapeHTML(currentStudent.course)}</p>
      <table class="data-table"><thead><tr><th>Dia da semana</th><th>Horário</th></tr></thead><tbody>${rows}</tbody></table>
    </div>
    <div class="inline-note">Os horários são dados simulados para fins acadêmicos e não representam uma grade institucional real.</div>
    <div class="action-row"><button class="button button-outline" data-close-result type="button">Voltar ao menu</button></div>`);
}

function renderHumanForm() {
  displayResult("Solicitar atendimento humano", `
    <p class="muted">Descreva sua necessidade. A solicitação ficará registrada neste navegador para demonstração.</p>
    <div class="info-box"><strong>${escapeHTML(currentStudent.name)}</strong><br><span class="muted">Matrícula: ${escapeHTML(currentStudentId)}</span></div>
    <form id="ticket-form">
      <label class="field-label" for="ticket-subject">Assunto</label>
      <select id="ticket-subject" required>
        <option value="Acesso ao portal">Acesso ao portal</option>
        <option value="Questão financeira">Questão financeira</option>
        <option value="Aulas e horários">Aulas e horários</option>
        <option value="Cancelamento ou trancamento">Cancelamento ou trancamento</option>
        <option value="Outro assunto">Outro assunto</option>
      </select>
      <label class="field-label" for="ticket-description">Descreva o problema</label>
      <textarea id="ticket-description" maxlength="1000" required placeholder="Conte brevemente o que aconteceu..."></textarea>
      <div class="action-row"><button class="button button-primary" type="submit">Registrar solicitação</button></div>
    </form>
    <div class="inline-note">Não inclua senhas, documentos, dados bancários ou outras informações pessoais sensíveis. Nenhum atendente real será notificado.</div>`);
  $("ticket-form").addEventListener("submit", createTicket);
}

function getTickets() {
  try { return JSON.parse(localStorage.getItem("atendeAlunoTickets") || "[]"); }
  catch { return []; }
}
function saveTickets(tickets) {
  localStorage.setItem("atendeAlunoTickets", JSON.stringify(tickets));
}
function createTicket(event) {
  event.preventDefault();
  const description = $("ticket-description").value.trim();
  const subject = $("ticket-subject").value;
  if (!description) return;
  const tickets = getTickets();
  const ticketNumber = `AT-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
  tickets.unshift({
    id: ticketNumber,
    studentId: currentStudentId,
    studentName: currentStudent.name,
    subject,
    description,
    status: "Aguardando atendimento",
    createdAt: new Date().toLocaleString("pt-BR")
  });
  saveTickets(tickets);
  displayResult("Solicitação registrada", `
    <div class="info-box">
      <p><strong>Protocolo</strong></p><h2>${escapeHTML(ticketNumber)}</h2>
      <span class="status">Aguardando atendimento</span>
      <p class="muted">Sua solicitação foi salva neste navegador para fins de demonstração.</p>
    </div>
    <div class="inline-note">Atenção: este registro não é enviado a uma instituição nem notifica um atendente real. Os dados ficam armazenados apenas no armazenamento local deste navegador.</div>
    <div class="action-row"><button class="button button-primary" data-close-result type="button">Voltar ao menu</button></div>`);
}

function openAdmin() {
  renderTickets();
  showScreen(adminScreen);
}
function renderTickets() {
  const tickets = getTickets();
  $("stat-total").textContent = tickets.length;
  $("stat-pending").textContent = tickets.filter(t => t.status === "Aguardando atendimento").length;
  $("stat-progress").textContent = tickets.filter(t => t.status === "Em análise").length;
  $("stat-done").textContent = tickets.filter(t => t.status === "Concluído").length;

  if (!tickets.length) {
    $("ticket-list").innerHTML = '<div class="empty-state">Nenhuma solicitação registrada ainda.<br>Use a opção “Falar com atendente” para criar um registro de demonstração.</div>';
    return;
  }
  $("ticket-list").innerHTML = tickets.map(ticket => `
    <article class="ticket-item">
      <div class="ticket-top"><strong>${escapeHTML(ticket.id)}</strong><span class="status ${ticket.status === "Concluído" ? "done" : ticket.status === "Em análise" ? "progress" : ""}">${escapeHTML(ticket.status)}</span></div>
      <p><strong>${escapeHTML(ticket.studentName)}</strong> · Matrícula ${escapeHTML(ticket.studentId)}<br>
      Assunto: ${escapeHTML(ticket.subject)}<br>
      Registrado em: ${escapeHTML(ticket.createdAt)}</p>
      <p>${escapeHTML(ticket.description)}</p>
      <label for="status-${escapeHTML(ticket.id)}">Atualizar situação</label>
      <select id="status-${escapeHTML(ticket.id)}" data-ticket-id="${escapeHTML(ticket.id)}">
        <option ${ticket.status === "Aguardando atendimento" ? "selected" : ""}>Aguardando atendimento</option>
        <option ${ticket.status === "Em análise" ? "selected" : ""}>Em análise</option>
        <option ${ticket.status === "Concluído" ? "selected" : ""}>Concluído</option>
      </select>
    </article>`).join("");

  $("ticket-list").querySelectorAll("select[data-ticket-id]").forEach(select => {
    select.addEventListener("change", () => {
      const updated = getTickets().map(ticket =>
        ticket.id === select.dataset.ticketId ? { ...ticket, status: select.value } : ticket
      );
      saveTickets(updated);
      renderTickets();
    });
  });
}

$("app-screen").addEventListener("click", event => {
  const serviceButton = event.target.closest("[data-service]");
  const actionButton = event.target.closest("[data-service-action]");
  if (actionButton?.dataset.serviceAction === "humano") renderHumanForm();
  if (!serviceButton) return;
  const actions = {
    boleto: renderBills,
    link: renderClassLink,
    portal: renderPortal,
    horarios: renderSchedule,
    humano: renderHumanForm
  };
  actions[serviceButton.dataset.service]?.();
});
$("result-content").addEventListener("click", event => {
  if (event.target.closest("[data-close-result]")) resultPanel.classList.add("hidden");
  const action = event.target.closest("[data-service-action]");
  if (action?.dataset.serviceAction === "humano") renderHumanForm();
});

showScreen(loginScreen);
