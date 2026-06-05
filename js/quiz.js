// === QUIZ DATA ===
const quizQuestions = [
  {
    emoji: '🐋',
    question: 'Wie lang kann ein Blauwal werden?',
    answers: ['Bis zu 15 Meter', 'Bis zu 33 Meter', 'Bis zu 50 Meter', 'Bis zu 10 Meter'],
    correct: 1,
    explanation: 'Der Blauwal kann bis zu 33 Meter lang werden und ist das größte Tier aller Zeiten!'
  },
  {
    emoji: '🐙',
    question: 'Wie viele Herzen hat ein Krake?',
    answers: ['1 Herz', '2 Herzen', '3 Herzen', '4 Herzen'],
    correct: 2,
    explanation: 'Kraken haben drei Herzen: zwei pumpen Blut durch die Kiemen, eines durch den Körper.'
  },
  {
    emoji: '🦈',
    question: 'Seit wie vielen Jahren gibt es Haie auf der Erde?',
    answers: ['Seit 50 Millionen Jahren', 'Seit 100 Millionen Jahren', 'Seit 250 Millionen Jahren', 'Seit 450 Millionen Jahren'],
    correct: 3,
    explanation: 'Haie gibt es seit über 450 Millionen Jahren – länger als Dinosaurier und sogar Bäume!'
  },
  {
    emoji: '🐠',
    question: 'Welche besondere Fähigkeit hat der Clownfisch?',
    answers: ['Er kann fliegen', 'Er kann das Geschlecht wechseln', 'Er kann sich unsichtbar machen', 'Er kann 10 Jahre ohne Nahrung leben'],
    correct: 1,
    explanation: 'Alle Clownfische werden als Männchen geboren. Das dominante Tier in einer Gruppe kann zum Weibchen werden.'
  },
  {
    emoji: '🪼',
    question: 'Zu wie viel Prozent besteht eine Qualle aus Wasser?',
    answers: ['50 %', '70 %', '85 %', '95 %'],
    correct: 3,
    explanation: 'Quallen bestehen zu etwa 95 % aus Wasser – deshalb sind manche fast vollständig durchsichtig.'
  },
  {
    emoji: '🐬',
    question: 'Wie schlafen Delfine?',
    answers: ['Gar nicht', 'Mit beiden Gehirnhälften gleichzeitig', 'Mit einer Gehirnhälfte abwechselnd', 'Auf dem Meeresgrund'],
    correct: 2,
    explanation: 'Delfine schlafen mit je einer Gehirnhälfte abwechselnd, damit sie weiter schwimmen und atmen können.'
  },
  {
    emoji: '🐢',
    question: 'Was ist das Besondere an der Lederschildkröte?',
    answers: ['Sie ist die kleinste Schildkröte', 'Sie ist die größte Schildkrötenart der Welt', 'Sie lebt nur im Süßwasser', 'Sie hat keine Schale'],
    correct: 1,
    explanation: 'Die Lederschildkröte ist die größte Schildkrötenart der Welt – sie kann bis zu 2,5 m lang und 700 kg schwer werden.'
  },
  {
    emoji: '🦞',
    question: 'Was ist das Erstaunliche an Hummern?',
    answers: ['Sie können fliegen', 'Sie altern biologisch kaum', 'Sie können das Wasser atmen', 'Sie haben kein Gehirn'],
    correct: 1,
    explanation: 'Hummer altern biologisch kaum und können über 100 Jahre alt werden. Ältere Exemplare sind oft fruchtbarer als junge.'
  },
  {
    emoji: '🪸',
    question: 'Obwohl Korallenriffe nur 0,1 % des Meeresbodens bedecken – wie viele Meeresarten leben dort?',
    answers: ['5 % aller Meeresarten', '10 % aller Meeresarten', '25 % aller Meeresarten', '50 % aller Meeresarten'],
    correct: 2,
    explanation: 'Korallenriffe sind die artenreichsten Ökosysteme im Meer. Trotz ihrer geringen Fläche beherbergen sie ca. 25 % aller Meeresarten.'
  },
  {
    emoji: '🌊',
    question: 'Wie viel Prozent des globalen Sauerstoffs produziert das Phytoplankton im Meer?',
    answers: ['10 %', '25 %', '50 %', '70 %'],
    correct: 2,
    explanation: 'Das winzige Phytoplankton im Meer produziert etwa 50 % des gesamten Sauerstoffs auf der Erde – mehr als alle Wälder zusammen!'
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const q = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
  document.getElementById('progressFill').style.width = progress + '%';
  document.getElementById('progressText').textContent = `Frage ${currentQuestion + 1} von ${quizQuestions.length}`;

  document.getElementById('quizQuestion').innerHTML = `
    <div class="question-emoji">${q.emoji}</div>
    <h3>${q.question}</h3>
    <div class="answer-options">
      ${q.answers.map((a, i) => `
        <button class="answer-btn" onclick="selectAnswer(${i})">${a}</button>
      `).join('')}
    </div>
    <div id="answerFeedback" class="answer-feedback hidden"></div>
    <div id="nextBtnWrap" class="hidden" style="margin-top:1.5rem; text-align:right;">
      <button class="btn btn-primary" onclick="nextQuestion()">
        ${currentQuestion < quizQuestions.length - 1 ? 'Nächste Frage →' : 'Ergebnis anzeigen'}
      </button>
    </div>
  `;
  answered = false;
}

function selectAnswer(idx) {
  if (answered) return;
  answered = true;
  const q = quizQuestions[currentQuestion];
  const buttons = document.querySelectorAll('.answer-btn');

  buttons.forEach(b => b.disabled = true);
  buttons[q.correct].classList.add('correct');

  const feedback = document.getElementById('answerFeedback');
  feedback.classList.remove('hidden');

  if (idx === q.correct) {
    score++;
    buttons[idx].classList.add('correct');
    feedback.className = 'answer-feedback correct';
    feedback.innerHTML = `✅ Richtig! ${q.explanation}`;
  } else {
    buttons[idx].classList.add('wrong');
    feedback.className = 'answer-feedback wrong';
    feedback.innerHTML = `❌ Leider falsch. ${q.explanation}`;
  }

  document.getElementById('nextBtnWrap').classList.remove('hidden');
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion >= quizQuestions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

function showResult() {
  document.getElementById('quizQuestion').classList.add('hidden');
  const resultDiv = document.getElementById('quizResult');
  resultDiv.classList.remove('hidden');

  let emoji, message;
  const pct = score / quizQuestions.length;
  if (pct >= 0.9) { emoji = '🏆'; message = 'Ausgezeichnet! Du bist ein echter Meeresexperte!'; }
  else if (pct >= 0.7) { emoji = '🌟'; message = 'Super! Du kennst dich gut mit Meerestieren aus!'; }
  else if (pct >= 0.5) { emoji = '🐬'; message = 'Gut gemacht! Mit etwas Übung wirst du ein Profi!'; }
  else { emoji = '🌊'; message = 'Nicht schlecht für den Anfang! Lese mehr und versuche es erneut!'; }

  resultDiv.innerHTML = `
    <div class="result-emoji">${emoji}</div>
    <div class="result-score">${score} / ${quizQuestions.length}</div>
    <h3>${message}</h3>
    <p>Du hast ${score} von ${quizQuestions.length} Fragen richtig beantwortet.</p>
    <button class="btn btn-primary" onclick="restartQuiz()">Nochmal spielen</button>
  `;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  document.getElementById('quizQuestion').classList.remove('hidden');
  document.getElementById('quizResult').classList.add('hidden');
  renderQuestion();
}

// === GUESS GAME DATA ===
const guessAnimals = [
  {
    answer: 'delfin',
    displayName: 'Delfin',
    hints: [
      '🌊 Ich lebe im Meer, bin aber ein Säugetier.',
      '🧠 Ich bin eines der intelligentesten Tiere der Welt.',
      '🔊 Ich kommuniziere mit Klicklauten und Pfiffen.',
      '😴 Ich schlafe mit einer Gehirnhälfte.',
      '🐬 Ich bin bekannt für mein freundliches Lächeln.'
    ]
  },
  {
    answer: 'blauwal',
    displayName: 'Blauwal',
    hints: [
      '📏 Ich bin das größte Tier, das je auf der Erde gelebt hat.',
      '🦐 Meine Nahrung sind winzige Krebstiere namens Krill.',
      '❤️ Mein Herz ist so groß wie ein Kleinwagen.',
      '🔵 Mein Name verrät meine Farbe.',
      '🎵 Ich erzeuge die lautsten Töne aller Tiere.'
    ]
  },
  {
    answer: 'krake',
    displayName: 'Krake',
    hints: [
      '❤️❤️❤️ Ich habe drei Herzen.',
      '🔵 Mein Blut ist blau, weil es Kupfer enthält.',
      '🦾 Ich habe acht Arme mit Saugnäpfen.',
      '🎨 Ich kann meine Farbe und Textur blitzschnell wechseln.',
      '🧠 Ich bin sehr intelligent und kann Werkzeug benutzen.'
    ]
  },
  {
    answer: 'qualle',
    displayName: 'Qualle',
    hints: [
      '💧 Ich bestehe zu 95 % aus Wasser.',
      '✨ Manche von uns können im Dunkeln leuchten.',
      '👁️ Ich habe kein Gehirn und kein Herz.',
      '🌀 Ich treibe mit den Meeresströmungen.',
      '🪼 Ich sehe fast durchsichtig aus.'
    ]
  },
  {
    answer: 'hai',
    displayName: 'Hai',
    hints: [
      '⏳ Ich existiere seit über 450 Millionen Jahren.',
      '🦷 Ich verliere in meinem Leben bis zu 50.000 Zähne.',
      '🏊 Ich muss ständig schwimmen, um zu atmen.',
      '👃 Ich kann einen Tropfen Blut in 100 Millionen Liter Wasser riechen.',
      '🦈 Ich bin der bekannteste Raubfisch der Welt.'
    ]
  }
];

let guessIndex = 0;
let hintIndex = 0;

function initGuessGame() {
  guessIndex = Math.floor(Math.random() * guessAnimals.length);
  hintIndex = 0;
  document.getElementById('guessFeedback').className = 'guess-feedback hidden';
  document.getElementById('guessFeedback').textContent = '';
  document.getElementById('guessInput').value = '';
  document.getElementById('nextHintBtn').disabled = false;
  renderHints();
}

function renderHints() {
  const animal = guessAnimals[guessIndex];
  const container = document.getElementById('guessHints');
  container.innerHTML = '';
  for (let i = 0; i <= hintIndex; i++) {
    const div = document.createElement('div');
    div.className = 'hint-item';
    div.textContent = `Hinweis ${i + 1}: ${animal.hints[i]}`;
    container.appendChild(div);
  }
}

function showNextHint() {
  const animal = guessAnimals[guessIndex];
  if (hintIndex < animal.hints.length - 1) {
    hintIndex++;
    renderHints();
    if (hintIndex >= animal.hints.length - 1) {
      document.getElementById('nextHintBtn').disabled = true;
    }
  }
}

function checkGuess() {
  const input = document.getElementById('guessInput').value.trim().toLowerCase();
  const animal = guessAnimals[guessIndex];
  const feedback = document.getElementById('guessFeedback');

  if (!input) return;

  if (input === animal.answer || input.includes(animal.answer) || animal.answer.includes(input)) {
    feedback.className = 'guess-feedback success';
    feedback.textContent = `🎉 Richtig! Es war der ${animal.displayName}! Klicke auf "Nächstes Tier" für das nächste Rätsel.`;
    document.getElementById('guessInput').disabled = true;
  } else {
    feedback.className = 'guess-feedback error';
    feedback.textContent = '❌ Leider falsch. Versuche es nochmal oder hole dir den nächsten Hinweis!';
  }
  feedback.classList.remove('hidden');
}

function nextAnimal() {
  let newIndex;
  do { newIndex = Math.floor(Math.random() * guessAnimals.length); } while (newIndex === guessIndex);
  guessIndex = newIndex;
  hintIndex = 0;
  document.getElementById('guessFeedback').className = 'guess-feedback hidden';
  document.getElementById('guessInput').value = '';
  document.getElementById('guessInput').disabled = false;
  document.getElementById('nextHintBtn').disabled = false;
  renderHints();
}

// Allow Enter key in guess input
document.addEventListener('DOMContentLoaded', () => {
  renderQuestion();
  initGuessGame();

  const input = document.getElementById('guessInput');
  if (input) {
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') checkGuess();
    });
  }
});
