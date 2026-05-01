import React, { useState, useEffect, useRef } from 'react';
import { db } from "../services/firebase";
import { collection, getDocs } from 'firebase/firestore';

export default function Chat() {
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your health assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState("");
  const [allIntents, setAllIntents] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const endOfMessagesRef = useRef(null);

  // Colors & Gradients
  const primaryPurple = "#8B5CF6"; // Vibrant Purple
  const gradientBg = "linear-gradient(135deg, #fce7f3 0%, #ede9fe 100%)"; // Soft Pink to Light Purple

  useEffect(() => {
    const fetchIntents = async () => {
      try {
        const snap = await getDocs(collection(db, "chat_intents"));
        setAllIntents(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error("Firebase Error:", error);
      }
    };
    fetchIntents();
  }, []);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userText = input.toLowerCase();
    const cleanInput = userText.replace(/[?.,!]/g, "").replace("n't", " nt").replace("'s", " s");
    const inputWords = cleanInput.split(/\s+/);

    setMessages(prev => [...prev, { text: input, sender: 'user' }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      let bestMatch = null;
      let highestScore = 0;

      allIntents.forEach(intent => {
        let intentScore = 0;
        const keywords = Array.isArray(intent.keywords) ? intent.keywords : [intent.keywords];

        keywords.forEach(phrase => {
          const cleanPhrase = String(phrase).toLowerCase().replace(/[?.,!]/g, "").replace("n't", " nt").replace("'s", " s");
          
          if (cleanInput.includes(cleanPhrase)) {
            intentScore += 10; 
          }

          const phraseWords = cleanPhrase.split(/\s+/);
          let matchedWordsCount = 0;
          phraseWords.forEach(pWord => {
            if (inputWords.includes(pWord) && pWord.length > 2) {
              matchedWordsCount++;
            }
          });

          if (matchedWordsCount === phraseWords.length) {
            intentScore += 5;
          } else if (matchedWordsCount > 0) {
            intentScore += matchedWordsCount;
          }
        });

        if (intentScore > highestScore) {
          highestScore = intentScore;
          bestMatch = intent;
        }
      });

      if (bestMatch && highestScore > 1) {
        setMessages(prev => [...prev, { 
          text: bestMatch.core_response, 
          sender: 'bot', 
          options: bestMatch.followUps || [] 
        }]);
      } else {
        setMessages(prev => [...prev, { 
          text: "I want to make sure I give you the right information. Are you worried about a late period, an accident, or finding a clinic?", 
          sender: 'bot' 
        }]);
      }
      setIsTyping(false);
    }, 600);
  };

  return (
    <div style={{ height: '85vh', display: 'flex', flexDirection: 'column', background: gradientBg }}>
      {/* Header */}
      <div style={{ background: primaryPurple, color: 'white', padding: '15px', textAlign: 'center', fontWeight: 'bold', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        Ethiomermera Health Assistant
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '15px' }}>
        {messages.map((m, i) => (
          <div key={i} style={{ textAlign: m.sender === 'user' ? 'right' : 'left', marginBottom: '15px' }}>
            <div style={{ 
              display: 'inline-block', padding: '12px 16px', borderRadius: '18px', 
              background: m.sender === 'user' ? primaryPurple : 'white', 
              color: m.sender === 'user' ? 'white' : '#1F2937',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', maxWidth: '80%',
              fontSize: '15px', lineHeight: '1.5'
            }}>
              {m.text}
            </div>
            
            {/* Follow-up Buttons */}
            {m.options?.map((opt, j) => (
              <button 
                key={j} 
                onClick={() => setMessages(prev => [...prev, { text: opt.answer, sender: 'bot' }])}
                style={{ 
                  display: 'block', margin: '8px 0 8px auto', padding: '10px 14px', 
                  borderRadius: '12px', border: `1.5px solid ${primaryPurple}`, 
                  background: 'white', color: primaryPurple, cursor: 'pointer',
                  fontSize: '13px', fontWeight: '600', transition: 'all 0.2s'
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        ))}
        {isTyping && <div style={{ color: primaryPurple, fontSize: '12px', fontStyle: 'italic', marginLeft: '10px' }}>Thinking...</div>}
        <div ref={endOfMessagesRef} />
      </div>

      {/* Input Section */}
      <div style={{ display: 'flex', padding: '15px', gap: '10px', background: 'white', borderTop: '1px solid #E5E7EB' }}>
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          onKeyPress={(e) => e.key === 'Enter' && handleSend()} 
          style={{ 
            flex: 1, padding: '12px 20px', borderRadius: '25px', 
            border: '1px solid #D1D5DB', outline: 'none', fontSize: '15px' 
          }}
          placeholder="Type your question..."
        />
        <button 
          onClick={handleSend} 
          style={{ 
            background: primaryPurple, color: 'white', border: 'none', 
            padding: '10px 22px', borderRadius: '25px', fontWeight: 'bold', 
            cursor: 'pointer', boxShadow: '0 4px 6px rgba(139, 92, 246, 0.3)'
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
