import "./styles.css";

import { useState } from "react";

export default function App() {
  //  faq toggle
  // question
  // clicking on the row the answer row opens below
  const [faq1, setFaq1] = useState(false);
  const [faq2, setFaq2] = useState(false);
  const [faq3, setFaq3] = useState(false);
  const [faq4, setFaq4] = useState(false);

  return (
    <div className="App">
      <h1>Toggle FAQ</h1>

      <div className="faqComponent">
        <div className="faq">
          <p1 className="ques" onClick={() => setFaq1(true)}>
            Q: What is the largest ocean in the world?
          </p1>
          {faq1 && (
            <p1 className="ans" onClick={() => setFaq1(false)}>
              Ans : The Pacific Ocean is the largest ocean on Earth, covering
              more than 30% of the planet’s surface.
            </p1>
          )}
        </div>
        <div className="faq">
          <p1 className="ques" onClick={() => setFaq2(true)}>
            Q: Which country has the largest population in the world?
          </p1>
          {faq2 && (
            <p1 className="ans" onClick={() => setFaq2(false)}>
              Ans: India currently has the largest population in the world,
              surpassing China.
            </p1>
          )}
        </div>
        <div className="faq">
          <p1 className="ques" onClick={() => setFaq3(true)}>
            Q: What is the tallest mountain in the world?
          </p1>
          {faq3 && (
            <p1 className="ans" onClick={() => setFaq3(false)}>
              ans : Mount Everest, located in the Himalayas, is the tallest
              mountain above sea level at about 8,848.86 meters.
            </p1>
          )}
        </div>
        <div className="faq">
          <p1 className="ques" onClick={() => setFaq4(true)}>
            Q: What is the longest river in the world?
          </p1>
          {faq4 && (
            <p1 className="ans" onClick={() => setFaq4(false)}>
              Ans : The Nile River in Africa is commonly considered the longest
              river in the world.
            </p1>
          )}
        </div>
      </div>
    </div>
  );
}
