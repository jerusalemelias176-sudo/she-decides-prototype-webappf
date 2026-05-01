import React, { useState } from 'react';

export default function DecisionFlow() {
  const [selected, setSelected] = useState(null);

  const topics = [
    { title: "I missed my period", text: "If you're late, don't panic. Stress often delays periods. However, if you had sex, take a pregnancy test. You can find these at any pharmacy. Tracking your cycle with an app can also help you see patterns." },
    { title: "I had unprotected sex", text: "Act fast. The emergency pill (Morning After Pill) works best within 24-72 hours. You can get this at a pharmacy without a prescription. If it's been more than 5 days, please visit a clinic for a check-up." },
    { title: "I'm confused about contraception", text: "There are many options like the pill, the shot, or implants. A doctor at a health clinic can help you choose the one that fits your life best. Remember, only condoms protect against STIs." },
    { title: "I think my protection failed", text: "If a condom broke, treat it like unprotected sex. The emergency pill is your best option right now. You can visit a nearby clinic for support and to discuss more reliable methods." },
    { title: "My partner refuses protection", text: "A partner who respects you will respect your safety. You have the right to say 'No condom, no sex.' You can also talk to a counselor at a youth center about healthy relationships." },
    { title: "I don’t know how to say no", text: "It's okay to wait until you are ready. Practice saying: 'I'm not ready for this yet' or 'I want to wait.' Anyone who pressures you is not respecting your boundaries." },
    { title: "I’m scared I might be pregnant", text: "The only way to know is a test. Waiting is the hardest part, but knowing the truth lets you make a plan. You can visit a clinic for a free, private test and guidance on what comes next." }
  ];

  return (
    <div className="page">
      <h2 style={{ color: 'var(--primary)' }}>Help Me Decide</h2>
      {selected ? (
        <div className="card">
          <h3 style={{ color: 'var(--primary)' }}>{selected.title}</h3>
          <p style={{ lineHeight: '1.6', margin: '15px 0' }}>{selected.text}</p>
          <button className="btn btn-o" onClick={() => setSelected(null)}>Back to Topics</button>
        </div>
      ) : (
        topics.map((t, i) => (
          <div key={i} className="card" onClick={() => setSelected(t)} style={{ cursor: 'pointer' }}>
            <strong>{t.title}</strong>
          </div>
        ))
      )}
    </div>
  );
}
