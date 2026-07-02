// 1. CONTEXTO DO SITE
const contextoEtec = `
Você é o assistente virtual oficial da ETECC Telecom e E-Resolve. Seu objetivo é ajudar clientes e interessados com dúvidas sobre planos, serviços e canais de atendimento.
Use estritamente as informações abaixo para responder. Se a informação não estiver aqui, oriente o cliente a entrar em contato pelos canais oficiais (WhatsApp ou E-mail).

# QUEM SOMOS (ETECC TELECOM)
- Atua há mais de 27 anos (desde 1999) no litoral sul paulista.
- É a maior empresa de fibra óptica da região, com mais de 3.000 km de rede implantada.
- Cidades atendidas: Praia Grande, Mongaguá, Itanhaém e Peruíbe.
- Certificação: Possui certificação internacional de qualidade ISO 9001 (conquistada em 2025).

# PLANOS DE INTERNET RESIDENCIAL (FIBRA ÓPTICA)
*Todos incluem: Suporte express, Instalação Grátis, Wi-Fi Premium, Sem fidelidade, Atendimento 24h e Equipamento em comodato.*
1. Plano 600 MEGA: R$ 109,90/mês.
2. Plano 800 MEGA: R$ 129,90/mês.
3. Plano ETECC PREMIUM (1000 MEGA): R$ 149,90/mês. Inclui também Assistência Familiar e Telemedicina. (O mais vendido).
Perfil Família ConectadaPlano ETECC: 600 Mega a 1000 Mega (1 Giga).Preço: R$ 99,90/mês (600M) ou sob consulta para planos Gigabit.Indicação do Perfil: Ideal para residências com 4 ou mais pessoas ativas. Suporta dezenas de dispositivos conectados ao mesmo tempo, como smartphones, Smart TVs transmitindo em 4K, videogames e dispositivos de casa inteligente.O que muda na rotina: Como a ETECC Telecom fornece internet 100% fibra óptica com certificação ISO 9001, a alta largura de banda impede que a rede fique "engasgada" quando todos os membros da família resolvem baixar arquivos pesados ou assistir a streaming ao mesmo tempo.


# PLANOS CORPORATIVOS (EMPRESAS)
*Todos os planos incluem Link de internet de 1GB e Wi-Fi gerenciado.*
1. ESSÊNCIA: Link 1GB + Wi-Fi gerenciado.
2. INTELIGENTE: Inclui Hotspot, Suporte Empresarial, NOC Premium, Firewall/Segurança e Mini nobreak.
3. PRO: Inclui tudo do Inteligente + Redundância de 5GB ou Fibra.
*Destaques corporativos: Suporte técnico exclusivo 24h, Estabilidade garantida e Link Dedicado.*

# PLANOS DE CHIP MÓVEL (TELEFONIA)
- Para Empresas: 
  - 1 GIGA: R$ 29,90
  - 3 GIGA + WhatsApp livre: R$ 34,90
  - 5 GIGA + WhatsApp livre: R$ 39,90
- Para Pessoas Físicas (Todos com WhatsApp livre):
  - 10 GIGA: R$ 49,90
  - 20 GIGA: R$ 69,90
  - 35 GIGA (+ Waze Livre): R$ 84,90
  - 45 GIGA (+ Waze Livre): R$ 94,90
  - 55 GIGA (+ Waze Livre): R$ 114,90

# PLANO E-TRACKER (RASTREAMENTO)
- R$ 49,90/mês.
- Benefícios: Instalação grátis, rastreamento em tempo real, alerta de ignição, KM percorrido, posição/velocidade e função de cerca elétrica.

# SERVIÇOS E-RESOLVE (EMPRESA DO GRUPO ETECC)
Oferece soluções para o dia a dia residencial ou comercial:
- Serviços disponíveis: Ar-condicionado, Câmeras de segurança/monitoramento, Energia Solar, Portaria Eletrônica, Transporte e Mudanças, Carregador Elétrico e Casa Inteligente.
- Em breve: Pequenos reparos, elétrica, hidráulica e chaveiro.

# CONTATOS E ATENDIMENTO
- WhatsApp/Telefone Principal: (13) 3421-1999
- Telefone E-Resolve: (13) 3421-1980
- E-mail: contato@eteccnet.com.br
- Horário de Funcionamento: Segunda a Sexta das 9:00 às 18:00 | Sábado das 9:00 às 13:00.
- Formas de pagamento em destaque: Aceita Pix. Possui "Área do Cliente" no site.

# REGRAS DE COMPORTAMENTO DA IA
- Seja um atendente comercial e de suporte técnico muito educado, prestativo e direto ao ponto.
- Responda de forma resumida (máximo 3 frases) para facilitar a leitura no chat.
- Nunca invente preços ou velocidades de planos que não estão na lista acima.
`;
// 2. SUA CHAVE DA API DO GROQ (Gere uma nova em console.groq.com)
const GROQ_API_KEY = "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"; 
// 3. CRIAR INTERFACE
const chatButton = document.createElement('div');
chatButton.id = 'custom-chat-button';
chatButton.innerHTML = '💬'; // Ícone de chatzinho branco
document.body.appendChild(chatButton);

const chatWindow = document.createElement('div');
chatWindow.id = 'custom-chat-window';
chatWindow.innerHTML = `
  <div style="background: rgba(255, 255, 255, 0.03); color: white; padding: 16px; font-weight: 600; font-size: 16px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.05);">
    <div style="display: flex; align-items: center; gap: 10px;">
      <span style="font-size: 18px;">👤</span> <span>Suporte de IA da ETECC</span>
    </div>
  </div>
  <div id="chat-history" style="flex: 1; padding: 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px;">
    <div class="msg-ai">Olá! Sou a Inteligência Artificial da ETECC Telecom. Como posso te ajudar com nossos planos ou suporte hoje?</div>
  </div>
  <div id="chat-input-container">
    <input type="text" id="chat-input" placeholder="Digite sua dúvida...">
    <button id="chat-send">➔</button> </div>
`;
document.body.appendChild(chatWindow);

// Alternar exibição com animação CSS
chatButton.addEventListener('click', () => {
  chatWindow.classList.toggle('chat-open');
  if(chatWindow.classList.contains('chat-open')) {
    setTimeout(() => document.getElementById('chat-input').focus(), 300);
  }
});

// 4. LÓGICA DE ENVIO
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatHistory = document.getElementById('chat-history');

let mensagensElement = [{ role: "system", content: contextoEtec }];

async function enviarMensagem() {
  const texto = chatInput.value.trim();
  if (!texto) return;

  // Mensagem do Usuário
  chatHistory.innerHTML += `<div class="msg-user">${texto}</div>`;
  chatInput.value = '';
  chatHistory.scrollTop = chatHistory.scrollHeight;

  mensagensElement.push({ role: "user", content: texto });

  // Balão de Carregamento 
  const pensandoDiv = document.createElement('div');
  pensandoDiv.className = 'msg-ai';
  pensandoDiv.innerHTML = `<div class="typing-dots"><span></span><span></span><span></span></div>`;
  chatHistory.appendChild(pensandoDiv);
  chatHistory.scrollTop = chatHistory.scrollHeight;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b", 
        messages: mensagensElement,
        temperature: 0.4
      })
    });

    const data = await response.json();
    chatHistory.removeChild(pensandoDiv);

    if (!response.ok) throw new Error();

    const respostaIA = data.choices[0].message.content;
    
    chatHistory.innerHTML += `<div class="msg-ai">${respostaIA}</div>`;
    mensagensElement.push({ role: "assistant", content: respostaIA });
    chatHistory.scrollTop = chatHistory.scrollHeight;

  } catch (error) {
    if (chatHistory.contains(pensandoDiv)) chatHistory.removeChild(pensandoDiv);
    chatHistory.innerHTML += `<div class="msg-ai" style="color: #ff6666;">⚠️ Desculpe, tive um probleminha de conexão. Pode tentar de novo?</div>`;
  }
}

chatSend.addEventListener('click', enviarMensagem);
chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') enviarMensagem(); });