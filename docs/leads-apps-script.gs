/**
 * Recebe os leads do diagnóstico online e grava numa planilha Google.
 * Também envia um e-mail de aviso com a prioridade calculada.
 *
 * Como instalar (cerca de 10 minutos, sem programar):
 * 1. Crie uma planilha no Google Sheets chamada "Leads do diagnóstico".
 * 2. Menu Extensões > Apps Script. Apague o conteúdo e cole este arquivo inteiro.
 * 3. Ajuste AVISO_PARA abaixo, se quiser outro e-mail.
 * 4. Implantar > Nova implantação > tipo "App da Web".
 *    Executar como: Eu. Quem pode acessar: Qualquer pessoa.
 * 5. Autorize o acesso quando o Google pedir.
 * 6. Copie a URL que termina em /exec e cole em src/data/business.ts, no campo leads.endpoint.
 * 7. Publique o site. Faça um teste preenchendo o diagnóstico.
 *
 * Ao mudar este código depois, use Implantar > Gerenciar implantações > Editar > Nova versão,
 * para manter a mesma URL.
 */

const AVISO_PARA = "felipemassuncao@gmail.com";
const ABA = "Leads";

const COLUNAS = [
  "enviado_em", "prioridade", "interesse", "nome", "email", "whatsapp", "empresa", "cargo",
  "setor", "tamanho", "ferramenta", "local", "dor", "tentativas", "nota", "nivel", "pontos_fracos",
  "respostas", "origem", "campanha", "consentimento", "status", "observacoes",
];

function doPost(e) {
  const dados = JSON.parse(e.postData.contents || "{}");
  if (!dados.email || !dados.nome) return resposta({ ok: false });

  dados.prioridade = prioridade(dados);
  dados.status = "Novo";
  dados.observacoes = "";

  const aba = abaDeLeads();
  aba.appendRow(COLUNAS.map((c) => limpar(dados[c])));

  MailApp.sendEmail({
    to: AVISO_PARA,
    subject: `[Lead ${dados.prioridade}] ${dados.empresa} · nota ${dados.nota} · ${dados.interesse}`,
    body: COLUNAS.filter((c) => dados[c] !== undefined && dados[c] !== "")
      .map((c) => `${c}: ${dados[c]}`).join("\n"),
  });

  enviarResultado(dados);
  return resposta({ ok: true });
}

// Resposta automática para quem preencheu: o "resultado detalhado" prometido no formulário.
function enviarResultado(d) {
  const fracos = d.pontos_fracos ? d.pontos_fracos.split("; ").map((p) => "- " + p).join("\n") : "- Nenhum ponto crítico.";
  const proximo = d.interesse === "resultado"
    ? "Se quiser ver onde a IA erra com os documentos da sua equipe, responda este e-mail e conversamos."
    : "Vou analisar o seu cenário e respondo em até 2 dias úteis.";
  MailApp.sendEmail({
    to: d.email,
    replyTo: AVISO_PARA,
    name: "Felipe Assunção",
    subject: `Seu diagnóstico: ${d.nota}/100 (nível ${d.nivel})`,
    body: [
      `Olá, ${String(d.nome).split(" ")[0]}!`,
      "",
      `A ${d.empresa} tirou ${d.nota}/100 no diagnóstico online, nível ${d.nivel}.`,
      "",
      "O que mais atrapalha hoje:",
      fracos,
      "",
      "Esta nota é uma triagem a partir das suas respostas. O teste de verdade é fazer perguntas reais",
      "à IA que vocês usam e conferir se ela encontra a resposta certa nos documentos.",
      "",
      proximo,
      "",
      "Felipe Moreira de Assunção",
      "https://fellipeassuncao.github.io",
    ].join("\n"),
  });
}

// Prioridade simples: interesse + porte + dor descrita.
function prioridade(d) {
  let pontos = 0;
  if (d.interesse === "proposta") pontos += 3;
  if (d.interesse === "raio-x") pontos += 2;
  if (["201 a 1.000", "1.001 a 5.000", "Mais de 5.000"].includes(d.tamanho)) pontos += 2;
  if (d.tamanho === "51 a 200") pontos += 1;
  if (d.dor && String(d.dor).trim().length > 20) pontos += 1;
  if (d.ferramenta && d.ferramenta !== "Nenhuma ainda") pontos += 1;
  // Quem já tentou resolver tem uma dor real.
  if (d.tentativas && String(d.tentativas).trim().length > 10) pontos += 2;
  if (pontos >= 6) return "Alta";
  if (pontos >= 3) return "Média";
  return "Baixa";
}

function abaDeLeads() {
  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  let aba = planilha.getSheetByName(ABA);
  if (!aba) {
    aba = planilha.insertSheet(ABA);
    aba.appendRow(COLUNAS);
    aba.setFrozenRows(1);
  }
  return aba;
}

// Evita que um texto começado por = + - @ vire fórmula na planilha.
function limpar(valor) {
  if (valor === undefined || valor === null) return "";
  const texto = String(valor).slice(0, 2000);
  return /^[=+\-@]/.test(texto) ? "'" + texto : texto;
}

function resposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
