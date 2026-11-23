import { useEffect, useRef, useState } from 'react';
import './VitalAssistant.css';

const welcome = 'Sou o assistente do Recife Vital. Esta versão oferece ajuda automática com respostas prontas sobre o aplicativo, sem IA generativa. Não acesso sua conta nem suas medidas. Não envie dados pessoais ou informações de saúde.';
const suggestions = ['Como registrar medidas?', 'Como funciona a agenda?', 'Como funcionam as recompensas?'];
const normalize = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function answer(text) {
  const query = normalize(text);
  if (/sintoma|dor|falta de ar|desmai|emergencia|urgencia|socorro/.test(query)) return 'Este chat não avalia sintomas nem atende emergências. Se houver risco imediato ou uma emergência de saúde, procure atendimento e ligue para o SAMU, 192. Não espere uma resposta deste aplicativo para buscar ajuda.';
  if (/diagnost|remedio|medicamento|dose|insulina|minha pressao|minha glicemia|normal|alta|baixa/.test(query) || /\d/.test(query)) return 'Não interpreto valores de saúde, faço diagnósticos ou recomendo medicamentos e doses. Converse com um profissional de saúde sobre suas medidas e seu tratamento. Para ajuda com o aplicativo, escolha uma das perguntas sugeridas.';
  if (/medida|pressao|glicemia|registr/.test(query)) return 'Procure a área de registro de medidas no aplicativo. Confira os campos e as unidades antes de salvar. Os registros servem para organizar seu acompanhamento e não substituem a avaliação profissional. Esta ajuda não confirma se um registro foi salvo.';
  if (/agenda|atendimento|consulta|agendar/.test(query)) return 'Na Agenda, você pode organizar seus registros de atendimentos. Salvar um item no Recife Vital não confirma uma consulta com a unidade de saúde. Confirme o atendimento pelos canais da própria unidade.';
  if (/recompensa|ficha|ponto|resgat/.test(query)) return 'Consulte a área de Recompensas para conferir o saldo e os itens apresentados. Antes de resgatar, verifique as regras e se o benefício é demonstrativo. Este assistente não concede pontos, efetua resgates ou garante benefícios externos.';
  if (/senha|login|conta|acesso|email/.test(query)) return 'Utilize as opções disponíveis na tela de acesso. Nunca envie sua senha por este chat. Este assistente não altera credenciais nem consegue entrar na sua conta.';
  if (/privacidade|dados|conversa|historico/.test(query)) return 'Esta versão responde no seu navegador e não envia as mensagens a um serviço de IA. O chat não grava o histórico: ao recarregar a página ou selecionar Limpar conversa, as mensagens são descartadas. Evite compartilhar informações pessoais.';
  return 'Ainda não tenho uma resposta pronta para essa pergunta. Posso ajudar com registro de medidas, agenda, recompensas e acesso à conta. Esta versão não consulta seus dados nem responde dúvidas clínicas.';
}
export default function VitalAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ role: 'assistant', text: welcome }]);
  const launcher = useRef(null);
  const closeButton = useRef(null);
  const log = useRef(null);
  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);
  useEffect(() => {
    if (open && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, open]);
  const close = () => { setOpen(false); launcher.current?.focus(); };
  const send = (value) => {
    const text = value.trim().slice(0, 500);
    if (!text) return;
    setMessages((current) => [...current.slice(-38), { role: 'user', text }, { role: 'assistant', text: answer(text) }]);
    setInput('');
  };
  return <>
    <button className="rv-assistant-launcher" ref={launcher} type="button" aria-expanded={open} aria-controls="rv-assistant-panel" onClick={() => open ? close() : setOpen(true)}>Assistente</button>
    {open && <section id="rv-assistant-panel" className="rv-assistant" role="region" aria-labelledby="rv-assistant-title" onKeyDown={(event) => { if (event.key === 'Escape') { event.stopPropagation(); close(); } }}>
      <header className="rv-assistant-header"><div><h2 id="rv-assistant-title">Assistente Recife Vital</h2><p>Ajuda guiada · sem IA generativa</p></div><button ref={closeButton} type="button" onClick={close} aria-label="Fechar assistente">Fechar</button></header>
      <div className="rv-assistant-log" ref={log} role="log" aria-label="Conversa" aria-live="polite" aria-relevant="additions text">{messages.map((message, index) => <div key={index} className={`rv-assistant-message rv-assistant-message--${message.role}`}><span>{message.role === 'user' ? 'Você' : 'Assistente'}</span><p>{message.text}</p></div>)}</div>
      <div className="rv-assistant-suggestions">{suggestions.map((text) => <button key={text} type="button" onClick={() => send(text)}>{text}</button>)}</div>
      <form className="rv-assistant-form" onSubmit={(event) => { event.preventDefault(); send(input); }}><label htmlFor="rv-assistant-input">Sua pergunta sobre o aplicativo</label><div><input id="rv-assistant-input" value={input} maxLength={500} autoComplete="off" onChange={(event) => setInput(event.target.value)} placeholder="Não inclua dados pessoais" /><button type="submit" disabled={!input.trim()}>Enviar</button></div></form>
      <footer className="rv-assistant-footer"><small>Não substitui atendimento profissional.</small><button type="button" onClick={() => { setMessages([{ role: 'assistant', text: welcome }]); setInput(''); }}>Limpar conversa</button></footer>
    </section>}
  </>;
}
