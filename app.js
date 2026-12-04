/* Romantic animations, abundant floating hearts, and sequential multi-page interactivity for ADINA MARI JAAN */

(function () {
  // 1. Abundant Floating Hearts & Sparkles Canvas
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: i % 2 === 0 ? 7 + Math.random() * 7 : 2 + Math.random() * 2.5,
      speedY: 0.3 + Math.random() * 0.65,
      speedX: (Math.random() - 0.5) * 0.4,
      alpha: 0.22 + Math.random() * 0.5,
      isHeart: i % 2 === 0,
      hue: i % 3 === 0 ? '247, 207, 120' : '255, 65, 115',
      phase: Math.random() * Math.PI * 2,
    }));

    function drawMiniHeart(x, y, size, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      const s = size * 0.6;
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.4, s * 0.6, 0, s * 1.45);
      ctx.bezierCurveTo(s * 1.4, s * 0.6, s, -s * 0.4, 0, s * 0.35);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y -= p.speedY;
        p.phase += 0.022;
        p.x += p.speedX + Math.sin(p.phase) * 0.25;

        if (p.y < -25) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 15;
        if (p.x > width + 20) p.x = -15;

        const color = `rgba(${p.hue}, ${p.alpha})`;
        if (p.isHeart) {
          drawMiniHeart(p.x, p.y, p.size, color);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
      }
      requestAnimationFrame(animate);
    }
    animate();
  }

  // 2. Heart Burst Helper on Any Tap/Click
  const burstSymbols = ['❤️', '💖', '💕', '💗', '💓', '🌹', '✨'];
  window.spawnHeartBurst = function (x, y, count = 10) {
    const cx = x ?? window.innerWidth / 2;
    const cy = y ?? window.innerHeight / 2;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'floating-heart';
      el.textContent = burstSymbols[Math.floor(Math.random() * burstSymbols.length)];
      el.style.left = cx + (Math.random() - 0.5) * 40 + 'px';
      el.style.top = cy + (Math.random() - 0.5) * 24 + 'px';
      el.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 130}px`);
      el.style.setProperty('--rot', `${(Math.random() - 0.5) * 55}deg`);
      el.style.fontSize = 1 + Math.random() * 0.95 + 'rem';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1300);
    }
  };

  document.addEventListener('click', (e) => {
    const target = e.target.closest('button, a, .tap-card, .promise-item');
    if (target && !target.classList.contains('no-dodge-btn')) {
      window.spawnHeartBurst(e.clientX, e.clientY, 7);
    }
  });

  // 3. Page-Specific Initializers
  const pageInits = {
    home() {
      const gate = document.getElementById('introGate');
      const unlockBtn = document.getElementById('unlockHeartBtn');
      const replayBtn = document.getElementById('replayIntroBtn');
      if (!gate || !unlockBtn) return;

      if (sessionStorage.getItem('adina_unlocked') === '1') {
        gate.classList.add('unlocked');
      }

      function openGate() {
        gate.classList.add('unlocked');
        sessionStorage.setItem('adina_unlocked', '1');
        const rect = unlockBtn.getBoundingClientRect();
        window.spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
        setTimeout(() => {
          window.spawnHeartBurst(window.innerWidth * 0.28, window.innerHeight * 0.35, 14);
          window.spawnHeartBurst(window.innerWidth * 0.72, window.innerHeight * 0.35, 14);
        }, 220);
      }

      unlockBtn.addEventListener('click', openGate);
      unlockBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') openGate();
      });

      if (replayBtn) {
        replayBtn.addEventListener('click', () => {
          sessionStorage.removeItem('adina_unlocked');
          gate.classList.remove('unlocked');
        });
      }

      const moodMessages = {
        tareef: {
          tag: '🌸 Meri Tareef',
          urdu: 'Adina meri jaan, jab tum muskurati ho na, lagta hai poori duniya roshan ho gayi hai. Tumhari saadgi aur tumhari pyari si aankhein meri sabse badi kamzori hain.',
          en: 'You don’t even realize how effortlessly you make my world brighter, my love.'
        },
        sachai: {
          tag: '💓 Dil Ki Sachai',
          urdu: 'Sach kahoon toh tumse milne ke baad mujhe samajh aaya ke pyaar sirf lafz nahi hota — pyaar wo sukoon hai jo sirf tumhare paas milta hai.',
          en: 'Before you, love was just a word. With you, ADINA MARI JAAN, it became my whole life.'
        },
        raaz: {
          tag: '🤫 Ek Pyara Sa Raaz',
          urdu: 'Ek baat bataun? Jab bhi mera phone bajta hai, dil sabse pehle yehi dua karta hai ke screen par "Adina ❤️" likha ho. Tum meri har khushi ki wajah ho.',
          en: 'Every little moment feels magical just because you are in my thoughts.'
        },
        yaad: {
          tag: '🌙 Tumhari Yaad',
          urdu: 'Din chahe jitna bhi busy ho, raat ko sone se pehle aur subah uthne ke baad pehla khayal sirf tumhara aata hai — Adina meri jaan, tum hamesha dil ke sabse kareeb ho.',
          en: 'Distance means nothing when you mean absolutely everything to me.'
        }
      };

      const buttons = document.querySelectorAll('#moodOptions .option-btn');
      const moodTag = document.getElementById('moodTag');
      const moodUrdu = document.getElementById('moodUrdu');
      const moodEn = document.getElementById('moodEn');
      const revealBox = document.getElementById('moodReveal');

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          buttons.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          const data = moodMessages[btn.dataset.mood];
          if (!data) return;
          moodTag.textContent = data.tag;
          moodUrdu.textContent = data.urdu;
          moodEn.textContent = data.en;

          revealBox.style.animation = 'none';
          void revealBox.offsetWidth;
          revealBox.style.animation = 'fadeSlideUp 0.38s cubic-bezier(0.22, 1, 0.36, 1)';
        });
      });
    },

    reasons() {
      document.querySelectorAll('#reasonsList .tap-card').forEach((card) => {
        card.addEventListener('click', () => card.classList.toggle('open'));
      });

      const loveNotes = [
        {
          ur: 'Adina, tum wo chand ho jise dekh kar meri har raat khoobsurat ho jati hai. 🌙❤️',
          en: 'Every heartbeat of mine quietly whispers your name.'
        },
        {
          ur: 'Mujhe poori duniya nahi chahiye, bas tumhara haath aur tumhara saath chahiye, ADINA MARI JAAN.',
          en: 'With you beside me, I already own the whole universe.'
        },
        {
          ur: 'Tumhari ek "Haan" aur ek pyaari si hansi meri zindagi ki sabse badi daulat hai.',
          en: 'You are my sweetest thought and my happiest reality.'
        },
        {
          ur: 'Kabhi udaas mat hona meri jaan, kyunki tumhare chehre par udaasi mujhse dekhi nahi jaati.',
          en: 'I want to be the reason you smile every single day.'
        },
        {
          ur: 'Tum sirf meri girlfriend nahi ho, tum meri best friend, meri jaan aur mera ghar ho.',
          en: 'Home isn’t a place anymore — home is wherever you are, Adina.'
        },
        {
          ur: 'Har guzarte din ke saath tumse mohabbat kam nahi, aur zyada gehri hoti ja rahi hai.',
          en: 'I fall in love with you a little more every single morning.'
        },
        {
          ur: 'Jab tum "Jaan" kehti ho na, kasam se dil karta hai waqt wahin tham jaye.',
          en: 'One sweet word from you makes my whole soul glow.'
        },
        {
          ur: 'Log taqdeer par likha dhoondhte hain, aur mujhe apni taqdeer tumhare chehre mein mil gayi.',
          en: 'Meeting you was fate, loving you is my favorite choice.'
        },
        {
          ur: 'Tumhari har chhoti si baat mere liye bohat important hai, kyunki tum meri zindagi ho.',
          en: 'Nothing about you is small to me — everything about you is precious.'
        },
        {
          ur: 'Aakhri saans tak sirf ek hi naam dil par likha rahega: ADINA MARI JAAN. ❤️',
          en: 'Forever isn’t even long enough when I’m with you.'
        }
      ];

      let idx = 0;
      const btn = document.getElementById('nextNoteBtn');
      const textEl = document.getElementById('randomLoveText');
      const subEl = document.getElementById('randomLoveSub');
      const counterEl = document.getElementById('noteCounter');
      if (!btn) return;

      btn.addEventListener('click', () => {
        idx = (idx + 1) % loveNotes.length;
        textEl.textContent = loveNotes[idx].ur;
        subEl.textContent = loveNotes[idx].en;
        counterEl.textContent = `${idx + 1} / ${loveNotes.length}`;
      });
    },

    secrets() {
      document.querySelectorAll('#envelopesList .tap-card').forEach((card) => {
        card.addEventListener('click', () => card.classList.toggle('open'));
      });

      const arena = document.getElementById('loveArena');
      const yesBtn = document.getElementById('yesLoveBtn');
      const noBtn = document.getElementById('noDodgeBtn');
      const quizResult = document.getElementById('quizResult');
      const quizTag = document.getElementById('quizTag');
      const quizMsg = document.getElementById('quizMsg');
      if (!arena || !yesBtn || !noBtn) return;

      const dodgeTexts = [
        '🙈 No',
        '😜 Nahi pakad sakti!',
        '😘 Try again!',
        '😂 Idhar aa gaya!',
        '💖 Sirf YES dabao!',
        '🏃‍♀️ Catch me if you can!'
      ];
      let dodgeCount = 0;

      function moveNoButton(e) {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        const arenaRect = arena.getBoundingClientRect();
        const btnW = noBtn.offsetWidth || 130;
        const btnH = noBtn.offsetHeight || 46;

        const pad = 12;
        const minTop = 76; // Stay below the YES button cleanly
        const maxLeft = Math.max(pad, arenaRect.width - btnW - pad);
        const maxTop = Math.max(minTop, arenaRect.height - btnH - pad);

        let nextLeft = pad + Math.random() * (maxLeft - pad);
        let nextTop = minTop + Math.random() * (maxTop - minTop);

        // Ensure noticeable jump away from current spot
        const curLeft = parseFloat(noBtn.style.left || arenaRect.width / 2);
        const curTop = parseFloat(noBtn.style.top || 112);
        if (Math.abs(nextLeft - curLeft) < 55 && maxLeft > 80) {
          nextLeft = curLeft > arenaRect.width / 2 ? pad + 8 : maxLeft - 8;
        }
        if (Math.abs(nextTop - curTop) < 35 && maxTop - minTop > 60) {
          nextTop = curTop > (minTop + maxTop) / 2 ? minTop + 6 : maxTop - 6;
        }

        noBtn.style.transform = 'none';
        noBtn.style.left = `${Math.round(nextLeft)}px`;
        noBtn.style.top = `${Math.round(nextTop)}px`;

        dodgeCount++;
        noBtn.textContent = dodgeTexts[dodgeCount % dodgeTexts.length];
      }

      noBtn.addEventListener('pointerdown', moveNoButton);
      noBtn.addEventListener('mouseenter', moveNoButton);
      noBtn.addEventListener('click', moveNoButton);

      yesBtn.addEventListener('click', (e) => {
        quizResult.style.display = 'block';
        quizTag.textContent = '💖 Hayeee Meri Jaan!';
        quizMsg.textContent = 'Mujhe pata tha Adina meri jaan! "NO" toh kabhi option tha hi nahi — I LOVE YOU SO MUCH, ADINA MARI JAAN! ❤️✨';
        noBtn.style.display = 'none';
        window.spawnHeartBurst(e.clientX, e.clientY, 24);
      });
    },

    promises() {
      const promises = document.querySelectorAll('#promiseList .promise-item');
      const countEl = document.getElementById('sealedCount');
      if (!promises.length || !countEl) return;

      function updateSealedCount() {
        const sealed = document.querySelectorAll('#promiseList .promise-item.sealed').length;
        countEl.textContent = sealed === promises.length
          ? '5 / 5 All Waade Sealed! 💍'
          : `${sealed} / ${promises.length} Sealed`;
      }

      promises.forEach((item) => {
        item.addEventListener('click', () => {
          item.classList.toggle('sealed');
          const icon = item.querySelector('.promise-heart');
          icon.textContent = item.classList.contains('sealed') ? '❤️' : '🤍';
          updateSealedCount();
        });
      });

      let taps = 0;
      const tapBtn = document.getElementById('tapLoveBtn');
      const fillEl = document.getElementById('loveFill');
      const pctEl = document.getElementById('lovePercent');
      const msgEl = document.getElementById('milestoneMsg');
      if (!tapBtn) return;

      tapBtn.addEventListener('click', (e) => {
        taps++;
        const pct = Math.min(100, 18 + taps * 9);
        fillEl.style.width = pct + '%';

        if (taps < 5) {
          pctEl.textContent = `${pct}% — Aur Tap Karo 💖`;
          msgEl.textContent = 'Dil abhi shuru hua hai... ADINA MARI JAAN, aur tap karo aur dekho kya hota hai!';
        } else if (taps < 9) {
          pctEl.textContent = `${pct}% — Dil Betab Hai 💓`;
          msgEl.textContent = 'Yeh meter bhi mera pyaar nahi naap sakta — tum meri saanson mein basti ho, Adina!';
        } else {
          pctEl.textContent = '∞ INFINITE % — Unlimited Love For Adina! 👑❤️';
          msgEl.textContent = 'Meter full ho gaya par mera pyaar kabhi khatam nahi hoga! Ab Next dabao — aakhri Grand Surprise wait kar raha hai! 🎆';
          window.spawnHeartBurst(e.clientX, e.clientY, 20);
        }
      });
    },

    forever() {
      const foreverBtn = document.getElementById('foreverBtn');
      const certBox = document.getElementById('certificateBox');
      const fireworksBtn = document.getElementById('fireworksBtn');
      if (!foreverBtn) return;

      function launchCelebration() {
        const points = [
          [window.innerWidth * 0.25, window.innerHeight * 0.35],
          [window.innerWidth * 0.75, window.innerHeight * 0.35],
          [window.innerWidth * 0.5, window.innerHeight * 0.5],
          [window.innerWidth * 0.3, window.innerHeight * 0.65],
          [window.innerWidth * 0.7, window.innerHeight * 0.65]
        ];
        points.forEach((pt, i) => {
          setTimeout(() => window.spawnHeartBurst(pt[0], pt[1], 18), i * 150);
        });
      }

      setTimeout(launchCelebration, 350);

      foreverBtn.addEventListener('click', () => {
        certBox.style.display = 'block';
        foreverBtn.innerHTML = '<span>❤️ Forever Sealed With Adina!</span>';
        launchCelebration();
      });

      if (fireworksBtn) {
        fireworksBtn.addEventListener('click', launchCelebration);
      }
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const main = document.querySelector('main.app-shell');
    const pageName = main ? main.dataset.page : '';
    if (pageName && pageInits[pageName]) {
      pageInits[pageName]();
    }
  });
})();
