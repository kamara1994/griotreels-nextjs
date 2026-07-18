const questions = [
  ['What is Griot Reels?', 'Griot Reels is an original short-form cinema label creating serialized stories from Africa and its diaspora.'],
  ['Where can I watch?', 'Each approved release includes its public watch link. You can also follow Griot Reels on TikTok for new chapters.'],
  ['How often are stories released?', 'Release timing follows the creative work. The catalogue is updated only when a chapter is ready for a public audience.'],
];

export default function Questions() {
  return <section className="questions" aria-labelledby="questions-title"><div><p className="eyebrow">GOOD TO KNOW</p><h2 id="questions-title">A few questions,<br />answered.</h2></div><div>{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>;
}
