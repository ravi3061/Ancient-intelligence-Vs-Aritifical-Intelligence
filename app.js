/* ============================================
   Ancient vs AI Medicine — App Logic
   ============================================ */

// ---- Content Data ----
const ANCIENT_LESSONS = [
  { title:"Ayurveda: The Science of Life", emoji:"🌿", content:`<p>Ayurveda, meaning <strong>"Science of Life"</strong> in Sanskrit, is one of the world's oldest medical systems, originating over <strong>5,000 years ago</strong>. Rooted in the Vedic texts — Rigveda, Atharvaveda, and the Charaka Samhita.</p><p>It classifies the body through three <strong>doshas</strong>: <em>Vata</em> (air+space), <em>Pitta</em> (fire+water), <em>Kapha</em> (earth+water). Health exists when these are balanced.</p><p>Practitioners used <strong>pulse diagnosis (Nadi Pariksha)</strong>, dietary therapy, herbal medicine, yoga, and <strong>Panchakarma</strong> (five cleansing actions) to treat disease holistically.</p>`, fact:"💡 The Charaka Samhita (300 BCE) describes over 600 herbal medicines and 300 surgical procedures!" },
  { title:"Sushruta: Father of Surgery", emoji:"🔪", content:`<p><strong>Sushruta</strong> (circa 600 BCE) is the <strong>Father of Surgery</strong>. His <em>Sushruta Samhita</em> documents over <strong>300 surgical procedures</strong> and <strong>120 instruments</strong>.</p><p>He pioneered <strong>rhinoplasty</strong> using a forehead skin flap — the <em>"Indian Method"</em> still referenced today. He also performed <strong>cataract surgery</strong>, removed kidney stones, and described <strong>cesarean delivery</strong>.</p><p>He emphasized <strong>surgical cleanliness</strong> and post-op care — concepts that wouldn't reappear in Western medicine for 2,000 years.</p>`, fact:"💡 Sushruta's students practiced surgery on watermelons, gourds, and leather bags before touching patients!" },
  { title:"Unani & Siddha Medicine", emoji:"⚗️", content:`<p><strong>Unani Medicine</strong> combines Greek humoral theory with Indian herbal knowledge. It identifies four humors — blood, phlegm, yellow bile, black bile — treating imbalances through diet and natural drugs.</p><p><strong>Siddha Medicine</strong> from Tamil Nadu uniquely uses <strong>metals and minerals</strong> (mercury, sulfur, gold) alongside herbs. Founded by the <strong>18 Siddhars</strong>, it introduced <strong>detoxification</strong> and <strong>rejuvenation therapy</strong> (Kayakalpa).</p><p>Both emphasize <strong>prevention over cure</strong> and treat body, mind, and spirit.</p>`, fact:"💡 Siddha texts describe using purified mercury as medicine — a practice that influenced alchemy worldwide!" },
  { title:"Plague Management in Ancient India", emoji:"🦠", content:`<p>Ancient India developed sophisticated <strong>public health responses</strong>. The Arthashastra (4th century BCE) prescribed <strong>quarantine protocols</strong> for isolating the sick.</p><p>Ayurvedic texts documented <strong>Janapadodhwamsa</strong> (community-destroying diseases). They identified contaminated water, air, and land as vectors, recommending <strong>fumigation with neem and turmeric</strong>, boiling water, and community sanitation.</p><p>Indian physicians practiced <strong>variolation</strong> — building immunity through controlled exposure — <strong>centuries before Jenner's vaccine</strong> (1796).</p>`, fact:"💡 Mohenjo-daro (2500 BCE) had advanced drainage — one of humanity's first public health infrastructures!" },
  { title:"Herbal Pharmacology", emoji:"🌱", content:`<p>The <strong>Charaka Samhita</strong> classifies herbs into 50 therapeutic groups. Key medicines: <strong>Turmeric</strong> (curcumin, anti-inflammatory), <strong>Ashwagandha</strong> (adaptogen), <strong>Neem</strong> (antiseptic), <strong>Brahmi</strong> (neuroprotection).</p><p><strong>Rasayana</strong> (rejuvenation therapy) used herbal formulations to slow aging and boost immunity — ancient preventive medicine. Many herbs are now validated by modern pharmacology.</p>`, fact:"💡 Over 25% of modern pharmaceuticals derive from plants first used in traditional medicine!" }
];
const MODERN_LESSONS = [
  { title:"AI-Powered Diagnostics", emoji:"🔬", content:`<p><strong>AI</strong> is revolutionizing diagnosis, sometimes <strong>surpassing human doctors</strong>. Deep learning analyzes X-rays, CT scans, and MRIs detecting invisible patterns.</p><p>DeepMind's AI diagnoses 50+ eye diseases from retinal scans with <strong>94% accuracy</strong>. Stanford's AI identifies skin cancer as accurately as dermatologists. <strong>PathAI</strong> reduces diagnostic errors by up to 85%.</p>`, fact:"💡 AI analyzes a chest X-ray in under 10 seconds — a task taking a radiologist 5-10 minutes!" },
  { title:"Robotic Surgery", emoji:"🦾", content:`<p>The <strong>Da Vinci System</strong> has performed over <strong>10 million procedures</strong>. It provides 3D magnified vision, tremor elimination, and 540° instrument rotation.</p><p>Result: smaller incisions, less blood loss, faster recovery. In 2019, a surgeon in China performed <strong>remote surgery</strong> on a patient 3,000 km away using 5G robotics.</p>`, fact:"💡 Da Vinci instruments rotate 540° — far beyond the human wrist's 260° range!" },
  { title:"AI Drug Discovery", emoji:"💊", content:`<p>Traditional drug development takes <strong>10-15 years</strong> and $2.6 billion. <strong>AlphaFold</strong> predicted 200M+ protein structures. <strong>Insilico Medicine</strong> found a drug candidate in just <strong>18 months</strong>.</p><p>AI screens millions of molecules virtually, predicting binding, toxicity, and side effects before any lab experiment.</p>`, fact:"💡 AlphaFold predicted structures for over 200 million proteins — virtually every known protein!" },
  { title:"Telemedicine & AI Assistants", emoji:"📱", content:`<p>COVID-19 accelerated telemedicine by <strong>10 years</strong>. AI symptom checkers (Ada Health, Babylon) assess thousands of conditions simultaneously.</p><p><strong>Wearables</strong> (Apple Watch, Fitbit) detect atrial fibrillation before symptoms appear. AI chatbots (Woebot, Wysa) provide <strong>mental health support</strong> via CBT techniques.</p>`, fact:"💡 AI wearables detected COVID-19 up to 3 days before symptoms in a Stanford study!" },
  { title:"Genomics & Precision Medicine", emoji:"🧬", content:`<p>The Human Genome Project cost $2.7B. Today AI sequences your genome for <strong>under $200</strong>. It predicts disease risk, identifies optimal drugs, and designs <strong>personalized cancer vaccines</strong>.</p><p><strong>CRISPR</strong>, guided by AI, offers cures for genetic diseases. In 2023, <strong>Casgevy</strong> became the first approved CRISPR therapy, curing sickle cell disease.</p>`, fact:"💡 First CRISPR gene therapy (Casgevy) approved in 2023 — curing sickle cell by editing patients' cells!" }
];
const ANCIENT_QUIZ=[
  {q:"What does 'Ayurveda' mean?",opts:["Science of Life","Art of Healing","Book of Medicine","Path of Nature"],ans:0},
  {q:"Who is the 'Father of Surgery'?",opts:["Charaka","Sushruta","Hippocrates","Dhanvantari"],ans:1},
  {q:"Which three doshas does Ayurveda describe?",opts:["Vata, Pitta, Kapha","Sattva, Rajas, Tamas","Fire, Water, Earth","Mind, Body, Spirit"],ans:0},
  {q:"What surgery was Sushruta famous for?",opts:["Heart bypass","Rhinoplasty","Brain surgery","Appendectomy"],ans:1},
  {q:"What ancient practice was an early form of vaccination?",opts:["Acupuncture","Variolation","Bloodletting","Cupping"],ans:1}
];
const MODERN_QUIZ=[
  {q:"What did DeepMind's AlphaFold solve?",opts:["Gene sequencing","Protein structure prediction","Drug pricing","Hospital scheduling"],ans:1},
  {q:"The Da Vinci system is used for?",opts:["AI diagnosis","Robotic surgery","Drug discovery","Genome editing"],ans:1},
  {q:"Which technology enables editing human genes?",opts:["MRI","CRISPR","Blockchain","Neural networks"],ans:1},
  {q:"What accelerated telemedicine by 10 years?",opts:["5G launch","COVID-19 pandemic","AI chatbots","New regulations"],ans:1},
  {q:"Precision medicine tailors treatment based on?",opts:["Age only","Symptoms only","Genetic makeup","Insurance plan"],ans:2}
];
const FINAL_QUESTIONS=[
  {q:"Which text documents over 300 surgical procedures?",opts:["Rigveda","Sushruta Samhita","Arthashastra","Bhagavad Gita"],ans:1},
  {q:"Turmeric contains which anti-inflammatory compound?",opts:["Aspirin","Curcumin","Caffeine","Menthol"],ans:1},
  {q:"What is Panchakarma?",opts:["A yoga pose","Five cleansing actions","A surgical tool","A meditation technique"],ans:1},
  {q:"Janapadodhwamsa refers to?",opts:["Herbal pharmacy","Community-destroying diseases","Yoga school","Surgical training"],ans:1},
  {q:"Siddha Medicine uniquely uses?",opts:["Only herbs","Metals and minerals","Animal products","Crystals"],ans:1},
  {q:"What is Nadi Pariksha?",opts:["Blood test","Pulse diagnosis","Eye exam","Skin biopsy"],ans:1},
  {q:"Which civilization had drainage in 2500 BCE?",opts:["Roman","Egyptian","Indus Valley","Greek"],ans:2},
  {q:"Rasayana therapy focuses on?",opts:["Weight loss","Rejuvenation","Surgery","Bone setting"],ans:1},
  {q:"Unani medicine is based on?",opts:["Germ theory","Humoral theory","Atomic theory","Evolution theory"],ans:1},
  {q:"Ashwagandha is classified as?",opts:["Sedative","Adaptogen","Stimulant","Antibiotic"],ans:1},
  {q:"AI analyzes a chest X-ray in?",opts:["1 minute","Under 10 seconds","30 minutes","5 minutes"],ans:1},
  {q:"Da Vinci robot procedures performed?",opts:["1 million","5 million","10 million+","100,000"],ans:2},
  {q:"Traditional drug development takes?",opts:["1-2 years","5-7 years","10-15 years","20-25 years"],ans:2},
  {q:"Apple Watch AI detects in heart rhythm?",opts:["Blood pressure","Atrial fibrillation","Cholesterol","Blood sugar"],ans:1},
  {q:"Cost of Human Genome Project?",opts:["$1 million","$100 million","$2.7 billion","$50 billion"],ans:2},
  {q:"Who developed AlphaFold?",opts:["OpenAI","DeepMind","Meta AI","Tesla"],ans:1},
  {q:"Insilico Medicine found a drug in?",opts:["1 week","6 months","18 months","5 years"],ans:2},
  {q:"Casgevy (CRISPR) approved to cure?",opts:["Diabetes","Sickle cell disease","Cancer","Malaria"],ans:1},
  {q:"Woebot and Wysa provide AI support for?",opts:["Surgery","Mental health","Diet plans","Lab tests"],ans:1},
  {q:"Remote surgery in 2019 used?",opts:["WiFi","Bluetooth","5G","Satellite"],ans:2}
];

// ---- Chatbot Knowledge Base ----
const CHAT_KB=[
  {keys:["ayurveda","dosha","vata","pitta","kapha"],reply:"Ayurveda ('Science of Life') is 5,000+ years old. It classifies the body into three doshas: Vata (air+space), Pitta (fire+water), and Kapha (earth+water). Balancing these is key to health! 🌿"},
  {keys:["sushruta","surgery","rhinoplasty","father"],reply:"Sushruta (600 BCE) is the Father of Surgery! He documented 300+ procedures and 120 instruments. His rhinoplasty technique is STILL used today! 🔪"},
  {keys:["unani","siddha","humoral"],reply:"Unani (Greek-origin) uses humoral theory, while Siddha (Tamil Nadu) uniquely uses metals and minerals. Both emphasize preventive care! ⚗️"},
  {keys:["plague","epidemic","quarantine","variolation"],reply:"Ancient India practiced quarantine (Arthashastra, 4th century BCE) and variolation centuries before Western vaccines! 🦠"},
  {keys:["herb","turmeric","ashwagandha","neem","brahmi","rasayana"],reply:"India's herbal pharmacology gave us turmeric (curcumin), ashwagandha (adaptogen), neem (antiseptic), and brahmi (neuroprotection). 25%+ of modern drugs derive from traditional plants! 🌱"},
  {keys:["ai","artificial intelligence","diagnosis","diagnostic","deepmind"],reply:"AI diagnoses diseases from medical images with 94%+ accuracy! DeepMind, PathAI, and others are revolutionizing healthcare diagnostics. 🔬"},
  {keys:["robot","da vinci","robotic surgery"],reply:"The Da Vinci robot has performed 10M+ surgeries with 540° instrument rotation. Remote surgery via 5G is now possible! 🦾"},
  {keys:["drug","alphafold","insilico","discovery"],reply:"AlphaFold predicted 200M+ protein structures. Insilico Medicine found a drug candidate in just 18 months vs the usual 10-15 years! 💊"},
  {keys:["telemedicine","wearable","mental health","chatbot"],reply:"AI wearables detect heart issues before symptoms appear. Chatbots like Woebot provide mental health support via CBT! 📱"},
  {keys:["crispr","gene","genomics","precision","casgevy"],reply:"CRISPR gene editing, guided by AI, cured sickle cell disease (Casgevy, 2023). Genome sequencing now costs under $200! 🧬"},
  {keys:["gold","award","certificate","score"],reply:"🥉 Bronze Participant: Complete the course. 🥈 Silver Learner: Score 70%+ on module quizzes. 🥇 Gold Master: Score 70%+ on the final assessment. Everyone gets an award! 🏆"},
  {keys:["hello","hi","hey","help"],reply:"Hi there! 👋 I can answer questions about ancient medicine (Ayurveda, Sushruta, herbs) or modern AI (diagnostics, CRISPR, robots). What interests you?"}
];

// ---- App State ----
const S = {
  name:'', ancientStep:0, modernStep:0,
  ancientQuizDone:false, modernQuizDone:false, assessmentDone:false,
  ancientScore:0, modernScore:0, finalScore:0,
  theme: localStorage.getItem('medlearn-theme') || 'light',
  feedbackRating:0, timerInterval:null, timerSeconds:1200
};
const $ = id => document.getElementById(id);
const show = el => { el.classList.remove('section-hidden'); el.classList.add('section-enter'); };
const hide = el => { el.classList.add('section-hidden'); el.classList.remove('section-enter'); };
const SECTIONS = ['sectionHero','sectionAncient','sectionAncientQuiz','sectionModern','sectionModernQuiz','sectionAssessment','sectionAward','sectionFeedback'];
const TOTAL_STEPS = 14; // 5 ancient + quiz + 5 modern + quiz + assessment + award
let currentProgress = 0;

function updateProgress(step) {
  currentProgress = step;
  const pct = Math.round((step / TOTAL_STEPS) * 100);
  $('globalProgress').style.width = pct + '%';
  $('globalProgressText').textContent = pct + '% Complete';
}

function goToSection(id) {
  SECTIONS.forEach(s => hide($(s)));
  show($(id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  AOS.refresh();
}

// ---- Theme ----
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  $('themeToggle').textContent = t === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('medlearn-theme', t);
  S.theme = t;
}
applyTheme(S.theme);
$('themeToggle').addEventListener('click', () => applyTheme(S.theme === 'dark' ? 'light' : 'dark'));

// ---- Hero Particles ----
(function createParticles() {
  const c = $('heroParticles');
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 3;
    p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;animation-duration:${Math.random()*10+10}s;animation-delay:${Math.random()*10}s;`;
    c.appendChild(p);
  }
})();

// ---- Hero Start ----
const nameInput = $('learnerName');
const startBtn = $('startBtn');
nameInput.addEventListener('input', () => { startBtn.disabled = nameInput.value.trim().length < 2; });
startBtn.addEventListener('click', () => {
  S.name = nameInput.value.trim();
  localStorage.setItem('medlearn-name', S.name);
  $('navUser').classList.remove('section-hidden');
  $('navAvatar').textContent = S.name[0].toUpperCase();
  $('navUserName').textContent = S.name;
  goToSection('sectionAncient');
  renderAncientLesson();
  updateProgress(1);
});

// ---- Render Module Lessons ----
function renderModuleProgress(containerId, total, current, completed) {
  const c = $(containerId);
  c.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const step = document.createElement('div');
    step.className = 'module-step' + (i < completed ? ' completed' : i === current ? ' active' : '');
    step.textContent = i < completed ? '✓' : i + 1;
    c.appendChild(step);
    if (i < total - 1) { const line = document.createElement('div'); line.className = 'module-step-line' + (i < completed ? ' completed' : ''); c.appendChild(line); }
  }
}

function renderLesson(containerId, lessons, idx, cssClass) {
  const lesson = lessons[idx];
  $(containerId).innerHTML = `
    <div class="content-card ${cssClass}" data-aos="fade-up">
      <h3><span class="card-emoji">${lesson.emoji}</span> ${lesson.title}</h3>
      ${lesson.content}
      <div class="fun-fact">
        <div class="fun-fact-label">🧠 Fun Fact</div>
        ${lesson.fact}
      </div>
    </div>`;
}

function renderAncientLesson() {
  renderModuleProgress('ancientProgress', 5, S.ancientStep, S.ancientStep);
  renderLesson('ancientContent', ANCIENT_LESSONS, S.ancientStep, 'ancient');
  $('ancientPrev').disabled = S.ancientStep === 0;
  $('ancientNext').textContent = S.ancientStep === 4 ? 'Take Quiz →' : 'Next →';
}
$('ancientPrev').addEventListener('click', () => { if (S.ancientStep > 0) { S.ancientStep--; renderAncientLesson(); } });
$('ancientNext').addEventListener('click', () => {
  if (S.ancientStep < 4) { S.ancientStep++; renderAncientLesson(); updateProgress(S.ancientStep + 1); }
  else { goToSection('sectionAncientQuiz'); renderQuiz('ancientQuizContainer', ANCIENT_QUIZ, 'ancient'); updateProgress(6); }
});

function renderModernLesson() {
  renderModuleProgress('modernProgress', 5, S.modernStep, S.modernStep);
  renderLesson('modernContent', MODERN_LESSONS, S.modernStep, 'modern');
  $('modernPrev').disabled = S.modernStep === 0;
  $('modernNext').textContent = S.modernStep === 4 ? 'Take Quiz →' : 'Next →';
}
$('modernPrev').addEventListener('click', () => { if (S.modernStep > 0) { S.modernStep--; renderModernLesson(); } });
$('modernNext').addEventListener('click', () => {
  if (S.modernStep < 4) { S.modernStep++; renderModernLesson(); updateProgress(S.modernStep + 7); }
  else { goToSection('sectionModernQuiz'); renderQuiz('modernQuizContainer', MODERN_QUIZ, 'modern'); updateProgress(12); }
});

// ---- Quiz Engine ----
function renderQuiz(containerId, questions, type) {
  const c = $(containerId);
  const answers = new Array(questions.length).fill(-1);
  let submitted = false;

  function draw() {
    c.innerHTML = questions.map((q, i) => `
      <div class="quiz-question-card" data-aos="fade-up" data-aos-delay="${i*100}">
        <div class="quiz-q-number">Question ${i+1} of ${questions.length}</div>
        <div class="quiz-q-text">${q.q}</div>
        <div class="quiz-options">
          ${q.opts.map((o, j) => {
            const letters = 'ABCD';
            let cls = '';
            if (submitted) cls = j === q.ans ? ' correct' : (answers[i] === j && j !== q.ans ? ' incorrect' : '');
            else if (answers[i] === j) cls = ' selected';
            return `<button class="quiz-option${cls}" data-qi="${i}" data-oi="${j}" ${submitted?'disabled':''}>
              <span class="quiz-option-letter">${letters[j]}</span> ${o}
            </button>`;
          }).join('')}
        </div>
      </div>`).join('') + (submitted ? '' : `<button class="btn btn-primary" id="${type}QuizSubmit" style="width:100%;justify-content:center;margin-top:1rem;" ${answers.includes(-1)?'disabled':''}>Submit Answers</button>`);

    if (!submitted) {
      c.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = +btn.dataset.qi, oi = +btn.dataset.oi;
          answers[qi] = oi;
          draw();
        });
      });
      const submitBtn = $(`${type}QuizSubmit`);
      if (submitBtn) submitBtn.addEventListener('click', () => {
        submitted = true;
        const score = answers.reduce((s, a, i) => s + (a === questions[i].ans ? 1 : 0), 0);
        const pct = Math.round((score / questions.length) * 100);
        if (type === 'ancient') { S.ancientScore = pct; S.ancientQuizDone = true; }
        else { S.modernScore = pct; S.modernQuizDone = true; }
        draw();
        c.innerHTML += `
          <div class="quiz-result" data-aos="zoom-in" style="margin-top:2rem;">
            <div class="score-circle">${pct}%</div>
            <h3>${pct >= 70 ? '🎉 Excellent!' : pct >= 40 ? '👍 Good effort!' : '📚 Keep learning!'}</h3>
            <p style="color:var(--text-secondary);margin:0.5rem 0;">${score}/${questions.length} correct</p>
            <button class="btn ${type==='ancient'?'btn-primary':'btn-gold'}" id="${type}QuizContinue" style="margin-top:1rem;">Continue →</button>
          </div>`;
        $(`${type}QuizContinue`).addEventListener('click', () => {
          if (type === 'ancient') { goToSection('sectionModern'); renderModernLesson(); updateProgress(7); }
          else { goToSection('sectionAssessment'); startAssessment(); updateProgress(13); }
        });
      });
    }
    AOS.refresh();
  }
  draw();
}

// ---- Final Assessment ----
function startAssessment() {
  S.timerSeconds = 1200;
  const answers = new Array(FINAL_QUESTIONS.length).fill(-1);
  let currentQ = 0, submitted = false;

  function updateTimer() {
    const m = Math.floor(S.timerSeconds / 60), s = S.timerSeconds % 60;
    const el = $('assessmentTimer');
    el.textContent = `⏱️ ${m}:${s.toString().padStart(2,'0')}`;
    if (S.timerSeconds <= 120) el.classList.add('warning'); else el.classList.remove('warning');
    if (S.timerSeconds <= 0) { clearInterval(S.timerInterval); submitAssessment(); }
    S.timerSeconds--;
  }
  if (S.timerInterval) clearInterval(S.timerInterval);
  S.timerInterval = setInterval(updateTimer, 1000);
  updateTimer();

  function drawQ() {
    $('assessmentCounter').textContent = `Question ${currentQ+1} / ${FINAL_QUESTIONS.length}`;
    const q = FINAL_QUESTIONS[currentQ];
    const letters = 'ABCD';
    $('assessmentContainer').innerHTML = `
      <div class="quiz-question-card" data-aos="fade-up">
        <div class="quiz-q-number">Question ${currentQ+1}</div>
        <div class="quiz-q-text">${q.q}</div>
        <div class="quiz-options">
          ${q.opts.map((o,j) => `<button class="quiz-option${answers[currentQ]===j?' selected':''}" data-oi="${j}"><span class="quiz-option-letter">${letters[j]}</span> ${o}</button>`).join('')}
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:1rem;">
        <button class="btn btn-outline" id="assessPrev" ${currentQ===0?'disabled':''}>← Previous</button>
        ${currentQ === FINAL_QUESTIONS.length-1 ? `<button class="btn btn-gold" id="assessSubmit" ${answers.includes(-1)?'disabled':''}>🏆 Submit Assessment</button>` : `<button class="btn btn-primary" id="assessNext">Next →</button>`}
      </div>`;
    $('assessmentContainer').querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => { answers[currentQ] = +btn.dataset.oi; drawQ(); });
    });
    if ($('assessPrev')) $('assessPrev').addEventListener('click', () => { if(currentQ>0){currentQ--;drawQ();} });
    if ($('assessNext')) $('assessNext').addEventListener('click', () => { if(currentQ<FINAL_QUESTIONS.length-1){currentQ++;drawQ();} });
    if ($('assessSubmit')) $('assessSubmit').addEventListener('click', submitAssessment);
    AOS.refresh();
  }

  function submitAssessment() {
    if (submitted) return;
    submitted = true;
    clearInterval(S.timerInterval);
    const score = answers.reduce((s,a,i) => s + (a === FINAL_QUESTIONS[i].ans ? 1 : 0), 0);
    S.finalScore = Math.round((score / FINAL_QUESTIONS.length) * 100);
    S.assessmentDone = true;
    updateProgress(14);
    showAward();
  }
  drawQ();
}

// ---- Award Ceremony ----
function showAward() {
  goToSection('sectionAward');
  // Determine tier
  let tier, medal, title, subtitle;
  if (S.finalScore >= 70) {
    tier = 'gold'; medal = '🥇'; title = 'Gold Master!'; subtitle = `Incredible, ${S.name}! You've mastered both ancient and modern medicine!`;
  } else if (S.ancientScore >= 70 || S.modernScore >= 70) {
    tier = 'silver'; medal = '🥈'; title = 'Silver Learner!'; subtitle = `Great work, ${S.name}! Your quiz scores show real dedication!`;
  } else {
    tier = 'bronze'; medal = '🥉'; title = 'Bronze Participant!'; subtitle = `Well done, ${S.name}! You completed the entire learning journey!`;
  }
  $('awardMedal').textContent = medal;
  $('awardTitle').textContent = title;
  $('awardSubtitle').textContent = subtitle;
  $('awardAncient').textContent = S.ancientScore + '%';
  $('awardModern').textContent = S.modernScore + '%';
  $('awardFinal').textContent = S.finalScore + '%';
  launchConfetti();
}

function launchConfetti() {
  const colors = ['#2563eb','#059669','#f59e0b','#ef4444','#8b5cf6','#ec4899'];
  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.cssText = `left:${Math.random()*100}vw;background:${colors[Math.floor(Math.random()*colors.length)]};width:${Math.random()*8+5}px;height:${Math.random()*8+5}px;border-radius:${Math.random()>0.5?'50%':'0'};animation-duration:${Math.random()*2+2}s;animation-delay:${Math.random()*1.5}s;`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }
}

// ---- Certificate PDF ----
$('downloadCert').addEventListener('click', () => {
  const {jsPDF} = window.jspdf;
  const doc = new jsPDF({orientation:'landscape', unit:'mm', format:'a4'});
  const w = doc.internal.pageSize.getWidth(), h = doc.internal.pageSize.getHeight();

  // Background
  doc.setFillColor(15,23,42);
  doc.rect(0,0,w,h,'F');

  // Border
  doc.setDrawColor(245,158,11);
  doc.setLineWidth(3);
  doc.roundedRect(10,10,w-20,h-20,5,5);
  doc.setLineWidth(1);
  doc.roundedRect(15,15,w-30,h-30,3,3);

  // Title
  doc.setTextColor(245,158,11);
  doc.setFontSize(36);
  doc.text('Certificate of Achievement', w/2, 45, {align:'center'});

  // Decorative line
  doc.setDrawColor(37,99,235);
  doc.setLineWidth(0.5);
  doc.line(60,52,w-60,52);

  // Course
  doc.setTextColor(148,163,184);
  doc.setFontSize(14);
  doc.text('Ancient vs AI Medicine — Interactive E-Learning Platform', w/2, 65, {align:'center'});

  // Name
  doc.setTextColor(241,245,249);
  doc.setFontSize(28);
  doc.text(S.name, w/2, 90, {align:'center'});

  // Award tier
  const tierText = S.finalScore >= 70 ? 'GOLD MASTER' : (S.ancientScore>=70||S.modernScore>=70) ? 'SILVER LEARNER' : 'BRONZE PARTICIPANT';
  doc.setTextColor(245,158,11);
  doc.setFontSize(20);
  doc.text(tierText, w/2, 110, {align:'center'});

  // Scores
  doc.setTextColor(148,163,184);
  doc.setFontSize(12);
  doc.text(`Ancient Quiz: ${S.ancientScore}%  |  Modern Quiz: ${S.modernScore}%  |  Final Assessment: ${S.finalScore}%`, w/2, 125, {align:'center'});

  // Date
  doc.setFontSize(11);
  doc.text(`Awarded on ${new Date().toLocaleDateString('en-IN',{year:'numeric',month:'long',day:'numeric'})}`, w/2, 140, {align:'center'});

  // Footer
  doc.setTextColor(100,116,139);
  doc.setFontSize(9);
  doc.text('MedLearn Platform — Ancient vs AI Medicine', w/2, h-20, {align:'center'});

  doc.save(`${S.name.replace(/\s+/g,'_')}_MedLearn_Certificate.pdf`);
  showToast('📜 Certificate downloaded!');
});

$('goFeedback').addEventListener('click', () => { goToSection('sectionFeedback'); });

// ---- Feedback ----
$('starRating').querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => {
    S.feedbackRating = +btn.dataset.star;
    $('starRating').querySelectorAll('button').forEach((b, i) => {
      b.classList.toggle('active', i < S.feedbackRating);
    });
  });
});

$('submitFeedback').addEventListener('click', () => {
  const text = $('feedbackText').value.trim();
  const feedback = { name: S.name, rating: S.feedbackRating, text, date: new Date().toISOString() };
  const all = JSON.parse(localStorage.getItem('medlearn-feedback') || '[]');
  all.push(feedback);
  localStorage.setItem('medlearn-feedback', JSON.stringify(all));
  hide($('submitFeedback').parentElement.querySelector('.star-rating'));
  hide($('feedbackText'));
  hide($('submitFeedback'));
  hide($('submitFeedback').previousElementSibling); // h3
  show($('feedbackThanks'));
  showToast('🙏 Thank you for your feedback!');
});

$('restartBtn').addEventListener('click', () => {
  S.ancientStep = 0; S.modernStep = 0;
  S.ancientQuizDone = false; S.modernQuizDone = false; S.assessmentDone = false;
  S.ancientScore = 0; S.modernScore = 0; S.finalScore = 0;
  updateProgress(0);
  goToSection('sectionHero');
});

// ---- Chatbot ----
$('chatbotToggle').addEventListener('click', () => {
  $('chatbotWindow').classList.toggle('open');
  $('chatbotToggle').textContent = $('chatbotWindow').classList.contains('open') ? '✕' : '💬';
});
$('chatbotClose').addEventListener('click', () => {
  $('chatbotWindow').classList.remove('open');
  $('chatbotToggle').textContent = '💬';
});

function chatReply(msg) {
  const lower = msg.toLowerCase();
  for (const kb of CHAT_KB) {
    if (kb.keys.some(k => lower.includes(k))) return kb.reply;
  }
  return "That's a great question! 🤔 I'm best at answering questions about ancient medicine (Ayurveda, Sushruta, herbs) and modern AI healthcare (diagnostics, CRISPR, robotics). Try asking about one of those topics!";
}

function addChatMsg(text, type) {
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  div.textContent = text;
  $('chatMessages').appendChild(div);
  $('chatMessages').scrollTop = $('chatMessages').scrollHeight;
}

function handleChat() {
  const msg = $('chatInput').value.trim();
  if (!msg) return;
  addChatMsg(msg, 'user');
  $('chatInput').value = '';
  setTimeout(() => addChatMsg(chatReply(msg), 'bot'), 500);
}

$('chatSend').addEventListener('click', handleChat);
$('chatInput').addEventListener('keypress', e => { if (e.key === 'Enter') handleChat(); });
$('chatSuggestions').querySelectorAll('.chat-suggestion').forEach(btn => {
  btn.addEventListener('click', () => { $('chatInput').value = btn.dataset.q; handleChat(); });
});

// ---- Toast ----
function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// ---- Init ----
AOS.init({ once: true, duration: 600 });

// PWA
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

// Restore session
const savedName = localStorage.getItem('medlearn-name');
if (savedName) {
  nameInput.value = savedName;
  startBtn.disabled = false;
}
