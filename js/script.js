/* ==========================================================================
   ANANDH KRISHNA S - AI DEVELOPER QUEST INTERACTION ENGINE
   Includes: AI Boot Sequence, NOVA Virtual Assistant, Interactive Terminal,
             Skill Tree Inspector, Konami Easter Egg, Sound Synthesizer
   ========================================================================== */

let soundEnabled = false;

document.addEventListener('DOMContentLoaded', () => {
  initBootSequence();
  initSoundToggle();
  initNavigationTabs();
  initNovaAI();
  initTerminal();
  initSkillNodes();
  initQuestModals();
  initKonamiCode();
});

/* --------------------------------------------------------------------------
   1. AI Bootup Sequence & Transition
   -------------------------------------------------------------------------- */
function initBootSequence() {
  const initBtn = document.getElementById('init-ai-btn');
  const bootScreen = document.getElementById('boot-screen');
  const bootLog = document.getElementById('boot-log');

  if (!initBtn || !bootScreen) return;

  initBtn.addEventListener('click', () => {
    playSciFiSound(880, 'sine', 0.1);
    initBtn.style.pointerEvents = 'none';
    initBtn.textContent = 'INITIALIZING...';

    const logs = [
      'Initializing AI core system...',
      'Loading Anandh Krishna S profile data...',
      'Mapping skill tree nodes...',
      'Loading project quest board...',
      'Calibrating NOVA assistant...',
      'System status: ONLINE. Welcome, Explorer.'
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < logs.length) {
        bootLog.innerHTML += `<div>> ${logs[index]}</div>`;
        bootLog.scrollTop = bootLog.scrollHeight;
        playSciFiSound(440 + index * 100, 'triangle', 0.05);
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          bootScreen.classList.add('hidden');
          playSciFiSound(1200, 'sine', 0.2);
        }, 600);
      }
    }, 200);
  });
}

/* --------------------------------------------------------------------------
   2. Sci-Fi Web Audio API Synthesizer
   -------------------------------------------------------------------------- */
function initSoundToggle() {
  const soundBtn = document.getElementById('sound-toggle-btn');
  if (!soundBtn) return;

  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundBtn.innerHTML = soundEnabled ? '🔊 SOUND: ON' : '🔇 SOUND: OFF';
    soundBtn.style.color = soundEnabled ? 'var(--neon-green)' : 'var(--text-primary)';
    if (soundEnabled) playSciFiSound(800, 'sine', 0.1);
  });
}

function playSciFiSound(freq = 440, type = 'sine', duration = 0.1) {
  if (!soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq / 2, ctx.currentTime + duration);

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

/* --------------------------------------------------------------------------
   3. Game Tab Navigation
   -------------------------------------------------------------------------- */
function initNavigationTabs() {
  const tabs = document.querySelectorAll('.game-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const targetId = tab.getAttribute('data-target');
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
        playSciFiSound(600, 'sine', 0.05);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. NOVA AI Virtual Assistant
   -------------------------------------------------------------------------- */
const novaResponses = {
  who: "Anandh Krishna S is a 3rd Year BCA Student at Nilgiri College of Arts and Science, Thaloor. He specializes in Artificial Intelligence, Machine Learning, Data Analytics, Python, and Software Development!",
  study: "Anandh is currently pursuing his Bachelor of Computer Applications (BCA) 3rd Year degree at Nilgiri College of Arts and Science, Thaloor.",
  skills: "Anandh's skill set features Python, Java, SQL, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn, Decision Trees, Random Forest, KNN, HTML/CSS/JS, Flask, MySQL, SQLite, OpenCV, Git/GitHub, and VS Code.",
  projects: "Anandh has completed 3 core project quests: 1. Career Prediction AI, 2. CATCH - Campus Lost & Found AI Portal, 3. USB Key Scanner Utility.",
  catch: "CATCH is a campus lost-and-found AI platform featuring OpenCV visual image matching, user authentication, lost item reporting, owner verification, and notifications.",
  internship: "Anandh worked as a Data Analytics Intern at Acadeno Technologies, gaining practical exposure to data analytics, Python data preprocessing, and dataset visualization.",
  contact: "You can reach out to Anandh via the Communication Hub panel below or by sending a signal message!"
};

function initNovaAI() {
  const chatMessages = document.getElementById('chat-messages');
  const chips = document.querySelectorAll('.prompt-chip');

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const key = chip.getAttribute('data-key');
      const text = chip.textContent;

      // Add user msg
      appendChatMessage('User', text, 'msg-user');
      playSciFiSound(500, 'sine', 0.05);

      // Typing animation for NOVA response
      setTimeout(() => {
        const reply = novaResponses[key] || "I am analyzing Anandh's database...";
        appendChatMessage('NOVA', reply, 'msg-nova');
        playSciFiSound(900, 'triangle', 0.1);
      }, 400);
    });
  });
}

function appendChatMessage(sender, text, className) {
  const chatMessages = document.getElementById('chat-messages');
  if (!chatMessages) return;

  const msgDiv = document.createElement('div');
  msgDiv.className = `msg-bubble ${className}`;
  msgDiv.innerHTML = `<strong>${sender}:</strong> ${text}`;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

/* --------------------------------------------------------------------------
   5. Interactive ANANDH_OS v1.0 Terminal
   -------------------------------------------------------------------------- */
function initTerminal() {
  const termInput = document.getElementById('terminal-input');
  const termOutput = document.getElementById('terminal-output');

  if (!termInput || !termOutput) return;

  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmd = termInput.value.trim().toLowerCase();
      termInput.value = '';
      executeTerminalCommand(cmd);
    }
  });
}

function executeTerminalCommand(cmd) {
  const termOutput = document.getElementById('terminal-output');
  if (!termOutput) return;

  termOutput.innerHTML += `<div><span style="color:var(--neon-cyan);">$</span> ${cmd}</div>`;

  let response = '';
  switch (cmd) {
    case 'help':
      response = 'Available commands: about | skills | projects | experience | education | contact | clear | secret';
      break;
    case 'about':
      response = 'ANANDH KRISHNA S - BCA 3rd Year Student @ Nilgiri College of Arts and Science, Thaloor. AI & Data Analytics Enthusiast.';
      break;
    case 'skills':
      response = 'SKILLS MATRIX: Python, Java, SQL, Pandas, NumPy, Scikit-learn, OpenCV, Flask, MySQL, SQLite, Git, VS Code.';
      break;
    case 'projects':
      response = 'QUESTS: 1. Career Prediction AI | 2. CATCH Lost & Found AI | 3. USB Key Scanner.';
      break;
    case 'experience':
      response = 'MISSION: Data Analytics Intern @ Acadeno Technologies.';
      break;
    case 'education':
      response = 'DEGREE: BCA 3rd Year @ Nilgiri College of Arts and Science, Thaloor.';
      break;
    case 'contact':
      response = 'COMMUNICATION HUB: Signal endpoints available in contact section. Email: [YOUR EMAIL]';
      break;
    case 'clear':
      termOutput.innerHTML = '';
      return;
    case 'secret':
      response = '🎉 SECRET UNLOCKED: "The best way to predict the future is to code it." Try typing Konami code!';
      break;
    default:
      response = `Command not recognized: '${cmd}'. Type 'help' for available commands.`;
  }

  termOutput.innerHTML += `<div style="margin-bottom:0.5rem; opacity:0.9;">${response}</div>`;
  termOutput.scrollTop = termOutput.scrollHeight;
  playSciFiSound(700, 'square', 0.05);
}

/* --------------------------------------------------------------------------
   6. Skill Nodes Inspector Modal
   -------------------------------------------------------------------------- */
function initSkillNodes() {
  const nodes = document.querySelectorAll('.skill-node');
  nodes.forEach(node => {
    node.addEventListener('click', () => {
      const skillName = node.textContent;
      showModal(`SKILL NODE DETECTED: ${skillName}`, `
        <p style="color:var(--text-secondary); margin-bottom:1rem;">
          Skill node <strong>${skillName}</strong> is fully unlocked in Anandh's technical arsenal.
        </p>
        <div style="padding:1rem; background:rgba(0,229,255,0.05); border:1px solid var(--neon-cyan); border-radius:8px;">
          <span style="color:var(--neon-cyan); font-family:var(--font-hud);">NODE STATUS: OPTIMIZED</span>
        </div>
      `);
      playSciFiSound(950, 'sine', 0.1);
    });
  });
}

/* --------------------------------------------------------------------------
   7. Quest Details Modal
   -------------------------------------------------------------------------- */
const questData = {
  'career-prediction': {
    title: 'QUEST 01: CAREER PREDICTION AI',
    desc: 'Machine-learning-based classification model predicting student career fit based on academic performance and skill inputs.',
    tech: 'Python, Pandas, NumPy, Scikit-learn, Decision Tree, Random Forest, KNN, K-Fold CV',
    github: '[GITHUB PROJECT LINK]',
    demo: '[LIVE DEMO LINK]'
  },
  'catch-ai': {
    title: 'QUEST 02: CATCH – CAMPUS LOST & FOUND AI',
    desc: 'Intelligent campus lost-and-found portal featuring OpenCV computer vision image matching, user authentication, lost/found item reporting, owner verification, and instant notifications.',
    tech: 'Python, Flask, OpenCV, Scikit-learn, MySQL, HTML, CSS, JavaScript',
    github: '[GITHUB PROJECT LINK]',
    demo: '[LIVE DEMO LINK]'
  },
  'usb-scanner': {
    title: 'QUEST 03: USB KEY SCANNER',
    desc: 'Cybersecurity utility monitoring USB insertion, scanning removable drives for suspicious files using SHA-256 cryptographic hashes and ClamAV integration.',
    tech: 'Python, SQLite/MySQL, Windows API, ClamAV, SHA-256',
    github: '[GITHUB PROJECT LINK]',
    demo: '[LIVE DEMO LINK]'
  }
};

function initQuestModals() {
  document.querySelectorAll('.open-quest-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-quest');
      const q = questData[key];
      if (q) {
        showModal(q.title, `
          <p style="color:var(--text-secondary); margin-bottom:1.5rem;">${q.desc}</p>
          <h4 style="color:var(--neon-cyan); margin-bottom:0.5rem;">TECH MATRIX:</h4>
          <p style="font-size:0.9rem; margin-bottom:1.5rem;">${q.tech}</p>
          <div style="display:flex; gap:1rem;">
            <a href="${q.github}" target="_blank" class="btn-quest" style="display:inline-block; text-align:center;">[ GITHUB LINK ]</a>
            <a href="${q.demo}" target="_blank" class="btn-quest" style="display:inline-block; text-align:center;">[ LIVE DEMO ]</a>
          </div>
        `);
        playSciFiSound(1100, 'triangle', 0.1);
      }
    });
  });
}

function showModal(title, contentHtml) {
  const backdrop = document.getElementById('modal-backdrop');
  const box = document.getElementById('modal-box');
  if (!backdrop || !box) return;

  box.innerHTML = `
    <button class="modal-close" onclick="closeModal()">&times;</button>
    <h2 style="font-family:var(--font-hud); color:var(--neon-cyan); margin-bottom:1rem;">${title}</h2>
    <div>${contentHtml}</div>
  `;
  backdrop.classList.add('active');
}

function closeModal() {
  const backdrop = document.getElementById('modal-backdrop');
  if (backdrop) backdrop.classList.remove('active');
}

/* --------------------------------------------------------------------------
   8. Konami Code Easter Egg (↑ ↑ ↓ ↓ ← → ← → B A)
   -------------------------------------------------------------------------- */
function initKonamiCode() {
  const pattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let current = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === pattern[current]) {
      current++;
      if (current === pattern.length) {
        current = 0;
        triggerOverdriveMode();
      }
    } else {
      current = 0;
    }
  });
}

function triggerOverdriveMode() {
  document.body.style.filter = 'hue-rotate(90deg) contrast(1.2)';
  playSciFiSound(1500, 'square', 0.4);
  showModal('⚡ GOD MODE ACTIVATED', `
    <p style="color:var(--neon-gold); font-size:1.1rem; text-align:center;">
      You have unlocked OVERDRIVE SYSTEM MODE! All neural limits bypassed.
    </p>
  `);
}
