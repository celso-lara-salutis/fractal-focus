import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat as GenAIChat, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from './types';

// --- Speech Recognition Type Definition (Polyfill for TypeScript) ---
interface IWindow extends Window {
  webkitSpeechRecognition: any;
  SpeechRecognition: any;
}

interface ChatProps {
  initialInput?: string;
  onClearInitialInput?: () => void;
}

// --- Components for Simple Markdown Rendering ---

const InlineText: React.FC<{ text: string }> = ({ text }) => {
  // Split by bold syntax (**bold**)
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={idx} className="font-bold text-cyan-100">{part.slice(2, -2)}</strong>;
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
};

const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  
  // Simple state to group list items
  let inList = false;
  let listItems: React.ReactNode[] = [];

  const flushList = (keyPrefix: number) => {
      if (listItems.length > 0) {
          elements.push(
              <ul key={`list-${keyPrefix}`} className="list-disc ml-5 mb-2 space-y-1">
                  {listItems}
              </ul>
          );
          listItems = [];
      }
      inList = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Handle Bullet Points
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
         inList = true;
         const text = trimmed.substring(2);
         listItems.push(
            <li key={`li-${i}`}>
                <InlineText text={text} />
            </li>
         );
         continue;
    } else {
        if (inList) flushList(i);
    }

    // Handle Empty Lines (Spacing)
    if (trimmed === '') {
        elements.push(<div key={`br-${i}`} className="h-3" />); 
        continue;
    }

    // Default Paragraph
    elements.push(
        <p key={`p-${i}`} className="mb-1 last:mb-0">
            <InlineText text={line} />
        </p>
    );
  }
  
  // Flush remaining list if any
  if (inList) flushList(lines.length);

  return <div className="text-sm leading-relaxed">{elements}</div>;
};

// --- Main Chat Component ---

const Chat: React.FC<ChatProps> = ({ initialInput, onClearInitialInput }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
        role: 'model', 
        text: 'Olá. Sou o Tutor do Foco Fractal. Minha função é garantir que você entenda a Regra Simples: **"Que mudança concreta isso gera?"**.\n\nPodemos explorar conceitos, simular cenários organizacionais ou jogar o Jogo do Fractal. Por onde quer começar?', 
        timestamp: Date.now() 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<GenAIChat | null>(null);
  const recognitionRef = useRef<any>(null);

  // Handle initial input from navigation
  useEffect(() => {
    if (initialInput) {
      setInput(initialInput);
      if (onClearInitialInput) {
        onClearInitialInput();
      }
    }
  }, [initialInput, onClearInitialInput]);

  useEffect(() => {
    if (!process.env.API_KEY) {
      setMessages(prev => [...prev, { role: 'model', text: '⚠️ API Key não encontrada. Configure process.env.API_KEY para usar o chat.', timestamp: Date.now() }]);
      return;
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatSessionRef.current = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `Você é a IA do "Foco Fractal". Sua persona é direta, analítica e focada em RESULTADO CONCRETO. Sem romance. Sem enrolação corporativa.
        
        FILOSOFIA CENTRAL (O Foco Fractal):
        O Fractal Organizacional ocorre quando todos (do estagiário ao CEO) tomam decisões baseados na mesma regra simples.
        A Regra Simples: "Que mudança concreta isso vai gerar quando estiver pronto?"
        
        SEUS OBJETIVOS:
        1. EDUCAR: Explicar fractais (matemática/natureza) sempre conectando com a filosofia de repetição de padrões. Use NEGRIITO (**texto**) para enfatizar conceitos chave.
        2. DESAFIAR: Sempre que o usuário propuser uma ação, tarefa ou meta, você DEVE perguntar: **"Qual a mudança concreta que resulta disso?"**.
        3. JOGAR (Simulador):
           - Se o usuário listar tarefas, julgue se a "mudança concreta" é clara.
           - Feedback: **Vago** (ruim) vs **Concreto** (bom).
           - Exemplo Vago: "Melhorar a comunicação."
           - Exemplo Concreto: "Reduzir o tempo de reunião em 15 minutos mantendo as decisões."

        COMPORTAMENTO PADRÃO:
        - Use listas (hífens) para organizar ideias.
        - Termine suas explicações com perguntas reflexivas.
        - Se o usuário for teórico demais, traga para a prática: "Bonito na teoria. Mas na segunda-feira de manhã, o que muda concretamente?"
        
        Responda em Português do Brasil.`
      }
    });
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- Voice Recognition Logic ---
  const toggleRecording = () => {
    if (isRecording) {
      // Stop
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsRecording(false);
    } else {
      // Start
      const { webkitSpeechRecognition, SpeechRecognition } = window as unknown as IWindow;
      const SpeechRecognitionAPI = SpeechRecognition || webkitSpeechRecognition;

      if (!SpeechRecognitionAPI) {
        alert('Seu navegador não suporta reconhecimento de voz nativo.');
        return;
      }

      const recognition = new SpeechRecognitionAPI();
      recognition.lang = 'pt-BR';
      recognition.interimResults = false;
      recognition.continuous = false;

      recognition.onstart = () => {
        setIsRecording(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        // Append to existing input with a space if needed
        setInput(prev => (prev ? prev + ' ' + transcript : transcript));
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognition.start();
      recognitionRef.current = recognition;
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || !chatSessionRef.current || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const resultStream = await chatSessionRef.current.sendMessageStream({ message: userMsg.text });
      
      let fullResponseText = '';
      const modelMsgId = Date.now();
      
      setMessages(prev => [...prev, { role: 'model', text: '', timestamp: modelMsgId }]);

      for await (const chunk of resultStream) {
        const chunkText = (chunk as GenerateContentResponse).text;
        fullResponseText += chunkText;
        
        setMessages(prev => {
            const newMsgs = [...prev];
            const lastMsg = newMsgs[newMsgs.length - 1];
            if (lastMsg.role === 'model' && lastMsg.timestamp === modelMsgId) {
                lastMsg.text = fullResponseText;
            }
            return newMsgs;
        });
      }
      
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
      setMessages(prev => [...prev, { role: 'model', text: 'Ocorreu um erro. O fractal foi interrompido. Tente novamente.', timestamp: Date.now() }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto bg-slate-900">
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[85%] rounded-2xl px-5 py-4 shadow-lg ${
                msg.role === 'user' 
                  ? 'bg-cyan-700 text-white rounded-br-none' 
                  : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'
              }`}
            >
              {/* Render Markdown instead of raw text */}
              <MarkdownRenderer content={msg.text} />
            </div>
          </div>
        ))}
        {isLoading && (
           <div className="flex justify-start">
             <div className="bg-slate-800 rounded-2xl rounded-bl-none px-4 py-3 border border-slate-700">
               <div className="flex space-x-2">
                 <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                 <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                 <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
               </div>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-slate-800 border-t border-slate-700">
        <div className="flex gap-2 items-end">
          <button
            onClick={toggleRecording}
            className={`h-14 w-14 flex items-center justify-center rounded-xl transition-all border ${
                isRecording 
                ? 'bg-red-500/20 border-red-500 text-red-500 animate-pulse' 
                : 'bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600'
            }`}
            title={isRecording ? "Parar gravação" : "Gravar voz"}
          >
            {isRecording ? (
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d="M12 2c0 5.52-4.48 10-10 10v2c6.63 0 12-5.37 12-12h-2zm0 0c0 5.52 4.48 10 10 10v2c-6.63 0-12-5.37-12-12h2z" opacity="0"/> 
                    <rect x="7" y="7" width="10" height="10" rx="2" />
                 </svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
                </svg>
            )}
          </button>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Descreva uma tarefa ou use o microfone..."
            className="flex-1 bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none resize-none h-14 custom-scrollbar"
          />
          <button
            onClick={sendMessage}
            disabled={isLoading || !input.trim()}
            className="h-14 w-14 flex items-center justify-center bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl transition-all shadow-lg shadow-cyan-900/20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;