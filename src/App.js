import "./styles.css";

import { useState } from "react";

export default function App() {
  const [showAnsIdx, setShowAnsIdx] = useState(null);
  const faqData = [
    {
      q: "What is the largest ocean in the world?",
      a: "The Pacific Ocean is the largest ocean on Earth.",
    },
    {
      q: "Which country has the largest population?",
      a: "India currently has the largest population in the world.",
    },
    {
      q: "What is the tallest mountain?",
      a: "Mount Everest is the tallest mountain above sea level.",
    },
    {
      q: "What is the longest river?",
      a: "The Nile River is commonly considered the longest river.",
    },
  ];

  const toggle = (idx) => {
    if (showAnsIdx === idx) setShowAnsIdx(null);
    else setShowAnsIdx(idx);
  };

  return (
    <div className="App">
      <h1>Toggle FAQ</h1>

      <div className="faqComponent">
        {faqData.map((item, idx) => (
          <div className="faq" key={idx}>
            {/* button is more accessible , like we can control the toggle
            through keyboard */}
            <button className="ques" onClick={() => toggle(idx)}>
              Q :{item.q}
            </button>
            {showAnsIdx === idx && <p> Ans : {item.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
