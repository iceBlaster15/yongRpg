// 용RPG - 알에서 최강의 용까지!
// 초등학생 5학년 친구도 쉽게 읽고 고칠 수 있도록 깔끔하게 만든 게임 코드예요.

// 1. 4가지 신비한 알 & 용의 진화 단계 데이터
const EGG_PATHS = {
  fire: [
    { minLv: 1,  name: "불꽃의 알",       emoji: "🔥", skillName: "불씨 박치기",     skillFx: "🔥", skillCost: 6,  skillMult: 1.7, desc: "Lv.1~5 | 뜨거운 불꽃이 감도는 알!" },
    { minLv: 6,  name: "아기 화염룡",     emoji: "🐣", skillName: "작은 불꽃",       skillFx: "🔥", skillCost: 8,  skillMult: 2.0, desc: "Lv.6~15 | 알에서 깨어난 화염 아기 용!" },
    { minLv: 16, name: "폭염 드래곤",     emoji: "🦎", skillName: "화염 브레스",     skillFx: "🔥", skillCost: 12, skillMult: 2.3, desc: "Lv.16~30 | 뜨거운 불꽃을 뿜기 시작했어요!" },
    { minLv: 31, name: "홍련의 비룡",     emoji: "🐉", skillName: "메테오 스트라이크", skillFx: "☄️", skillCost: 16, skillMult: 2.7, desc: "Lv.31~50 | 불타는 하늘을 지배하는 용!" },
    { minLv: 51, name: "태양신 드래곤",   emoji: "👑", skillName: "드래곤 노바",     skillFx: "💥", skillCost: 22, skillMult: 3.3, desc: "Lv.51+ | 태양처럼 빛나는 최강의 불꽃용!" }
  ],
  water: [
    { minLv: 1,  name: "물의 알",         emoji: "💧", skillName: "물방울 박치기",   skillFx: "💧", skillCost: 6,  skillMult: 1.7, desc: "Lv.1~5 | 맑은 물결이 일렁이는 알!" },
    { minLv: 6,  name: "아기 바다용",     emoji: "🐣", skillName: "물대포",           skillFx: "💧", skillCost: 8,  skillMult: 2.0, desc: "Lv.6~15 | 파도를 좋아하는 아기 바다용!" },
    { minLv: 16, name: "빙하 드래곤",     emoji: "🦕", skillName: "아이스 브레스",   skillFx: "❄️", skillCost: 12, skillMult: 2.3, desc: "Lv.16~30 | 차가운 얼음 숨결을 내뿜어요!" },
    { minLv: 31, name: "심해의 해룡",     emoji: "🐉", skillName: "해일 강타",       skillFx: "🌊", skillCost: 16, skillMult: 2.7, desc: "Lv.31~50 | 거대한 바다를 다스리는 해룡!" },
    { minLv: 51, name: "바다신 레비아탄", emoji: "👑", skillName: "아쿠아 노바",     skillFx: "🌊", skillCost: 22, skillMult: 3.3, desc: "Lv.51+ | 모든 바다를 호령하는 전설의 용!" }
  ],
  thunder: [
    { minLv: 1,  name: "번개의 알",       emoji: "⚡", skillName: "찌릿 박치기",     skillFx: "⚡", skillCost: 6,  skillMult: 1.7, desc: "Lv.1~5 | 파직파직 전기가 튀는 알!" },
    { minLv: 6,  name: "아기 번개용",     emoji: "🐣", skillName: "스파크",           skillFx: "⚡", skillCost: 8,  skillMult: 2.0, desc: "Lv.6~15 | 번개처럼 빠른 아기 용!" },
    { minLv: 16, name: "뇌전 드래곤",     emoji: "🦖", skillName: "썬더 브레스",     skillFx: "⚡", skillCost: 12, skillMult: 2.3, desc: "Lv.16~30 | 번개 숨결로 적을 마비시켜요!" },
    { minLv: 31, name: "폭풍의 뇌룡",     emoji: "🐉", skillName: "낙뢰 강타",       skillFx: "🌩️", skillCost: 16, skillMult: 2.7, desc: "Lv.31~50 | 먹구름 속에서 번개를 내려쳐요!" },
    { minLv: 51, name: "천둥신 드래곤",   emoji: "👑", skillName: "라이트닝 노바",   skillFx: "⚡", skillCost: 22, skillMult: 3.3, desc: "Lv.51+ | 하늘의 번개를 다스리는 최강의 용!" }
  ],
  forest: [
    { minLv: 1,  name: "숲의 알",         emoji: "🌿", skillName: "잎사귀 박치기",   skillFx: "🍃", skillCost: 6,  skillMult: 1.7, desc: "Lv.1~5 | 싱그러운 풀내음이 나는 알!" },
    { minLv: 6,  name: "아기 숲용",       emoji: "🐣", skillName: "덩굴 채찍",       skillFx: "🌿", skillCost: 8,  skillMult: 2.0, desc: "Lv.6~15 | 숲속에서 자라난 귀여운 아기 용!" },
    { minLv: 16, name: "비취 드래곤",     emoji: "🐊", skillName: "솔라 브레스",     skillFx: "☀️", skillCost: 12, skillMult: 2.3, desc: "Lv.16~30 | 태양 빛을 모아 강한 공격을 해요!" },
    { minLv: 31, name: "대지의 수호룡",   emoji: "🐉", skillName: "메가 스톰",       skillFx: "🌪️", skillCost: 16, skillMult: 2.7, desc: "Lv.31~50 | 대자연의 힘을 부리는 수호룡!" },
    { minLv: 51, name: "생명의 고대룡",   emoji: "👑", skillName: "가이아 노바",     skillFx: "🌟", skillCost: 22, skillMult: 3.3, desc: "Lv.51+ | 대지를 지키는 전설의 고대룡!" }
  ]
};

// 2. 스테이지 & 몬스터 데이터
const STAGES = [
  {
    name: "1단계: 평화로운 초원",
    recLv: 1,
    monsters: [
      { name: "초록 슬라임", emoji: "🟢", lv: 1, hp: 30, atk: 5, exp: 12, gold: 15 },
      { name: "작은 뿔토끼", emoji: "🐰", lv: 2, hp: 45, atk: 7, exp: 18, gold: 22 }
    ]
  },
  {
    name: "2단계: 어두운 숲",
    recLv: 6,
    monsters: [
      { name: "장난꾸러기 고블린", emoji: "👺", lv: 6, hp: 95, atk: 12, exp: 42, gold: 45 },
      { name: "사나운 늑대", emoji: "🐺", lv: 10, hp: 150, atk: 18, exp: 70, gold: 70 }
    ]
  },
  {
    name: "3단계: 뜨거운 화산",
    recLv: 16,
    monsters: [
      { name: "용암 골렘", emoji: "🗿", lv: 16, hp: 260, atk: 26, exp: 120, gold: 110 },
      { name: "불꽃 박쥐", emoji: "🦇", lv: 22, hp: 340, atk: 32, exp: 165, gold: 145 }
    ]
  },
  {
    name: "4단계: 마왕의 성",
    recLv: 31,
    monsters: [
      { name: "암흑 기사", emoji: "⚔️", lv: 32, hp: 520, atk: 42, exp: 260, gold: 220 },
      { name: "마왕 드라큘", emoji: "😈", lv: 45, hp: 900, atk: 60, exp: 450, gold: 500 }
    ]
  },
  {
    name: "5단계: 끝없는 차원 (무한 성장)",
    recLv: 51,
    isEndless: true,
    monsters: [
      { name: "차원의 수호자", emoji: "👾" },
      { name: "혼돈의 드래곤", emoji: "🐲" },
      { name: "태초의 마신", emoji: "🌌" }
    ]
  }
];

// 2-1. 던전 데이터 (보상: 골드 + 경험치 + 물약, 동료 없음)
const DUNGEONS = [
  {
    id: "slime_cave",
    name: "🌿 슬라임 동굴",
    recLv: 5,
    rewardGold: 150,
    rewardExp: 80,
    rewardPotions: 2,
    floors: [
      { name: "동굴 슬라임", emoji: "🟢", lv: 5, hp: 70, atk: 10, exp: 25, gold: 30 },
      { name: "독 슬라임", emoji: "🟣", lv: 7, hp: 105, atk: 13, exp: 35, gold: 45 },
      { name: "👑 킹 슬라임 (보스)", emoji: "👑", lv: 9, hp: 190, atk: 18, exp: 70, gold: 90 }
    ]
  },
  {
    id: "fire_nest",
    name: "🔥 불타는 용의 둥지",
    recLv: 15,
    rewardGold: 400,
    rewardExp: 250,
    rewardPotions: 3,
    floors: [
      { name: "불꽃 도마뱀", emoji: "🦎", lv: 15, hp: 220, atk: 24, exp: 90, gold: 90 },
      { name: "화염 박쥐", emoji: "🦇", lv: 17, hp: 280, atk: 28, exp: 115, gold: 115 },
      { name: "용암 정령", emoji: "🌋", lv: 19, hp: 350, atk: 33, exp: 140, gold: 140 },
      { name: "👑 화염 거인 (보스)", emoji: "👹", lv: 22, hp: 560, atk: 42, exp: 240, gold: 260 }
    ]
  }
];

const SAVE_KEY = "yong_rpg_save_v1";

// 3. 플레이어 상태
let player = {
  eggType: "fire",
  eggChosen: false,
  lv: 1,
  exp: 0,
  nextExp: 20,
  maxHp: 50,
  hp: 50,
  maxMp: 20,
  mp: 20,
  atk: 8,
  gold: 0,
  potions: 3,
  stageIdx: 0,
  atkUpgradeCount: 0,
  hpUpgradeCount: 0,
  party: [] // 친구 용 파티 (최대 2마리)
};

let activeDungeon = null; // { dungeon, floorIdx }

let currentMonster = null;
let isBusy = false; // 애니메이션 중 중복 클릭 방지
let soundEnabled = true;

// ==========================================
// HTML5 <audio> WAV 생성기 (모바일 호환성 100%!)
// ==========================================
const SAMPLE_RATE = 22050;
let bgmAudio = null;
const sfxUrls = {};
let audioInitialized = false;

function encodeWav(samples) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, samples.length * 2, true);

  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
}

function addToneToBuffer(buf, startSec, durSec, freqStart, freqEnd, wave = "triangle", vol = 0.3) {
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(durSec * SAMPLE_RATE);
  let phase = 0;
  for (let i = 0; i < len && startIdx + i < buf.length; i++) {
    const t = i / len;
    const freq = freqStart + (freqEnd - freqStart) * t;
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    let sample = 0;
    if (wave === "sine") {
      sample = Math.sin(phase);
    } else if (wave === "square") {
      sample = Math.sin(phase) >= 0 ? 1 : -1;
    } else if (wave === "sawtooth") {
      sample = 2 * ((phase / (2 * Math.PI)) % 1) - 1;
    } else {
      sample = (2 / Math.PI) * Math.asin(Math.sin(phase));
    }
    const env = 1 - t; // 부드러운 감쇠
    buf[startIdx + i] += sample * vol * env;
  }
}

function buildAllAudio() {
  if (audioInitialized) return;
  audioInitialized = true;

  try {
    // 1. 배경음악 (32스텝 루프)
    const stepSec = 0.22;
    const melody = [
      523.25, 659.25, 783.99, 659.25,  880.00, 783.99, 659.25, 523.25,
      587.33, 659.25, 698.46, 587.33,  659.25, 523.25, 587.33, 0,
      523.25, 659.25, 783.99, 1046.50, 880.00, 783.99, 659.25, 523.25,
      587.33, 698.46, 659.25, 587.33,  523.25, 0,      523.25, 0
    ];
    const bass = [
      261.63, 0, 196.00, 0,  220.00, 0, 261.63, 0,
      293.66, 0, 196.00, 0,  261.63, 0, 196.00, 0,
      261.63, 0, 196.00, 0,  220.00, 0, 261.63, 0,
      293.66, 0, 196.00, 0,  261.63, 0, 261.63, 0
    ];
    const bgmBuf = new Float32Array(Math.floor(melody.length * stepSec * SAMPLE_RATE));
    melody.forEach((f, idx) => {
      if (f > 0) addToneToBuffer(bgmBuf, idx * stepSec, 0.2, f, f, "triangle", 0.22);
      if (bass[idx] > 0) addToneToBuffer(bgmBuf, idx * stepSec, 0.24, bass[idx], bass[idx], "sine", 0.16);
    });
    bgmAudio = new Audio(encodeWav(bgmBuf));
    bgmAudio.loop = true;
    bgmAudio.volume = 0.55;
    bgmAudio.addEventListener("error", () => {
      const code = bgmAudio.error ? bgmAudio.error.code : "unknown";
      addLog(`❌ BGM 오디오 오류(code: ${code})`, "danger");
    });

    // 2. 공격 효과음
    const atkBuf = new Float32Array(Math.floor(0.16 * SAMPLE_RATE));
    addToneToBuffer(atkBuf, 0, 0.12, 340, 90, "sawtooth", 0.45);
    addToneToBuffer(atkBuf, 0.03, 0.11, 200, 60, "square", 0.35);
    sfxUrls.attack = encodeWav(atkBuf);

    // 3. 스킬 효과음
    const skillBuf = new Float32Array(Math.floor(0.35 * SAMPLE_RATE));
    addToneToBuffer(skillBuf, 0, 0.15, 220, 660, "sawtooth", 0.4);
    addToneToBuffer(skillBuf, 0.1, 0.24, 540, 110, "square", 0.45);
    sfxUrls.skill = encodeWav(skillBuf);

    // 4. 몬스터 피격음
    const hitBuf = new Float32Array(Math.floor(0.16 * SAMPLE_RATE));
    addToneToBuffer(hitBuf, 0, 0.15, 160, 55, "triangle", 0.5);
    sfxUrls.hit = encodeWav(hitBuf);

    // 5. 회복음
    const healBuf = new Float32Array(Math.floor(0.25 * SAMPLE_RATE));
    addToneToBuffer(healBuf, 0, 0.1, 523.25, 659.25, "sine", 0.4);
    addToneToBuffer(healBuf, 0.09, 0.15, 659.25, 783.99, "sine", 0.4);
    sfxUrls.heal = encodeWav(healBuf);

    // 6. 레벨업 / 진화음
    const lvNotes = [523.25, 659.25, 783.99, 1046.5];
    const lvBuf = new Float32Array(Math.floor(0.7 * SAMPLE_RATE));
    lvNotes.forEach((f, idx) => addToneToBuffer(lvBuf, idx * 0.1, idx === 3 ? 0.35 : 0.12, f, f, "triangle", 0.45));
    sfxUrls.levelUp = encodeWav(lvBuf);

    const evoNotes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    const evoBuf = new Float32Array(Math.floor(0.85 * SAMPLE_RATE));
    evoNotes.forEach((f, idx) => addToneToBuffer(evoBuf, idx * 0.1, idx === 4 ? 0.4 : 0.12, f, f, "triangle", 0.45));
    sfxUrls.evo = encodeWav(evoBuf);

    addLog(`🔊 오디오 준비 완료! (${navigator.platform})`, "important");
  } catch (err) {
    addLog(`❌ 오디오 생성 실패: ${err.message}`, "danger");
  }
}

let bgmLogOnce = false;
function startBgm() {
  if (!soundEnabled) return;
  buildAllAudio();
  if (bgmAudio && bgmAudio.paused && !document.hidden) {
    bgmAudio.play()
      .then(() => {
        if (!bgmLogOnce) {
          bgmLogOnce = true;
          addLog(`🎵 BGM 재생됨! (vol:${bgmAudio.volume}, muted:${bgmAudio.muted})`, "important");
        }
      })
      .catch((err) => {
        addLog(`❌ BGM 재생 막힘: ${err.name} - ${err.message}`, "danger");
      });
  }
}

function stopBgm() {
  if (bgmAudio && !bgmAudio.paused) {
    bgmAudio.pause();
  }
}

function playSfx(name) {
  if (!soundEnabled) return;
  buildAllAudio();
  const url = sfxUrls[name];
  if (!url) {
    addLog(`❌ 효과음 없음: ${name}`, "danger");
    return;
  }
  const audio = new Audio(url);
  audio.volume = 0.85;
  audio.play().catch((err) => {
    addLog(`❌ 효과음(${name}) 막힘: ${err.name} - ${err.message}`, "danger");
  });
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopBgm();
  } else if (soundEnabled && audioInitialized) {
    startBgm();
  }
});

// 첫 터치/클릭 시 배경음악 자동 시작
["click", "touchend"].forEach((evt) => {
  document.addEventListener(evt, () => {
    if (soundEnabled) startBgm();
  }, { passive: true });
});

function playAttackSound() { playSfx("attack"); }
function playSkillSound() { playSfx("skill"); }
function playMonsterHitSound() { playSfx("hit"); }
function playHealSound() { playSfx("heal"); }
function playLevelUpSound(isEvolution = false) { playSfx(isEvolution ? "evo" : "levelUp"); }

// DOM 요소 가져오기
const el = (id) => document.getElementById(id);

function init() {
  loadGame();
  spawnMonster();
  setupTabs();
  setupButtons();
  renderAll();
  if (!player.eggChosen) {
    el("egg-select-overlay").classList.remove("hidden");
  }
}

// 현재 레벨과 알 종류에 맞는 진화 단계 찾기
function getEvolutionsList() {
  return EGG_PATHS[player.eggType] || EGG_PATHS.fire;
}

function getEvolution(lv = player.lv) {
  const list = getEvolutionsList();
  let evo = list[0];
  for (const item of list) {
    if (lv >= item.minLv) evo = item;
  }
  return evo;
}

// 몬스터 등장시키기
function spawnMonster() {
  if (activeDungeon) {
    const floorMonster = activeDungeon.dungeon.floors[activeDungeon.floorIdx];
    currentMonster = { ...floorMonster, maxHp: floorMonster.hp };
    addLog(`🏰 ${activeDungeon.dungeon.name} (${activeDungeon.floorIdx + 1}/${activeDungeon.dungeon.floors.length}층) - ${currentMonster.emoji} ${currentMonster.name} 등장!`);
    return;
  }

  const stage = STAGES[player.stageIdx];
  const template = stage.monsters[Math.floor(Math.random() * stage.monsters.length)];

  if (stage.isEndless) {
    const lv = Math.max(51, player.lv + Math.floor(Math.random() * 3));
    const hp = Math.round(700 + lv * 35);
    const atk = Math.round(45 + lv * 2.2);
    const exp = Math.round(200 + lv * 15);
    const gold = Math.round(220 + lv * 16);
    currentMonster = {
      name: template.name,
      emoji: template.emoji,
      lv,
      hp,
      maxHp: hp,
      atk,
      exp,
      gold
    };
  } else {
    currentMonster = {
      ...template,
      maxHp: template.hp
    };
  }
  addLog(`${stage.name}에서 ${currentMonster.emoji} ${currentMonster.name}(Lv.${currentMonster.lv})이(가) 나타났다!`);
}

// 화면 전체 업데이트
function renderAll() {
  const evo = getEvolution();
  const stage = STAGES[player.stageIdx];

  // 상단 & 스테이지 (던전 진행 중인지에 따라 다르게 표시)
  el("gold-display").textContent = player.gold;
  if (activeDungeon) {
    const d = activeDungeon.dungeon;
    el("stage-name").textContent = `🏰 ${d.name} (${activeDungeon.floorIdx + 1}/${d.floors.length}층)`;
    el("stage-sub").textContent = `보스 클리어 시 +${d.rewardGold}G!`;
    el("btn-prev-stage").classList.add("hidden");
    el("btn-next-stage").classList.add("hidden");
    el("btn-exit-dungeon").classList.remove("hidden");
  } else {
    el("stage-name").textContent = stage.name;
    el("stage-sub").textContent = `추천 레벨: Lv.${stage.recLv}+`;
    el("btn-prev-stage").classList.remove("hidden");
    el("btn-next-stage").classList.remove("hidden");
    el("btn-exit-dungeon").classList.add("hidden");
    el("btn-prev-stage").disabled = player.stageIdx === 0;
    el("btn-next-stage").disabled = player.stageIdx === STAGES.length - 1;
  }

  // 몬스터
  el("monster-name").textContent = currentMonster.name;
  el("monster-lv").textContent = `Lv.${currentMonster.lv}`;
  el("monster-sprite").textContent = currentMonster.emoji;
  el("monster-hp-bar").style.width = `${Math.max(0, (currentMonster.hp / currentMonster.maxHp) * 100)}%`;
  el("monster-hp-text").textContent = `${Math.max(0, currentMonster.hp)} / ${currentMonster.maxHp}`;

  // 플레이어(내 용)
  el("player-stage-title").textContent = evo.name;
  el("player-lv").textContent = `Lv.${player.lv}`;
  el("player-sprite").textContent = evo.emoji;

  el("player-hp-bar").style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
  el("player-hp-text").textContent = `${player.hp} / ${player.maxHp}`;

  el("player-mp-bar").style.width = `${Math.max(0, (player.mp / player.maxMp) * 100)}%`;
  el("player-mp-text").textContent = `${player.mp} / ${player.maxMp}`;

  el("player-exp-bar").style.width = `${Math.min(100, (player.exp / player.nextExp) * 100)}%`;
  el("player-exp-text").textContent = `${player.exp} / ${player.nextExp}`;

  // 전투 버튼 정보
  el("atk-info").textContent = `공격력 ${player.atk}`;
  el("skill-icon").textContent = evo.skillFx || "🔥";
  el("skill-name").textContent = evo.skillName;
  el("skill-cost").textContent = `MP ${evo.skillCost} 소모`;
  el("potion-count").textContent = player.potions;

  el("btn-skill").disabled = isBusy || player.mp < evo.skillCost;
  el("btn-heal").disabled = isBusy || player.potions <= 0 || player.hp >= player.maxHp;
  el("btn-attack").disabled = isBusy;
  el("btn-rest").disabled = isBusy;

  // 상점 정보
  const atkPrice = 30 + player.atkUpgradeCount * 20;
  const hpPrice = 30 + player.hpUpgradeCount * 20;
  el("shop-atk").textContent = player.atk;
  el("shop-hp").textContent = player.maxHp;
  el("price-atk").textContent = `${atkPrice}G`;
  el("price-hp").textContent = `${hpPrice}G`;

  renderDex();
  renderParty();
  renderDungeons();
  saveGame();
}

function renderParty() {
  const bar = el("party-bar");
  const list = el("party-list");
  if (!player.party) player.party = [];

  if (player.party.length === 0) {
    bar.classList.add("hidden");
    list.innerHTML = `<div class="shop-desc">아직 파티에 친구 용이 없어요! (최대 2마리)</div>`;
    return;
  }

  bar.classList.remove("hidden");
  bar.innerHTML = player.party
    .map((m) => `<span class="party-chip">${m.emoji} ${m.name}(Lv.${m.lv})</span>`)
    .join("");

  list.innerHTML = "";
  player.party.forEach((m, idx) => {
    const row = document.createElement("div");
    row.className = "party-member-card";
    row.innerHTML = `
      <span>${m.emoji} <b>${m.name}</b> (Lv.${m.lv} · 공격력 ${m.atk})</span>
      <button class="mini-btn remove-btn" data-idx="${idx}">내보내기</button>
    `;
    row.querySelector("button").addEventListener("click", () => {
      player.party.splice(idx, 1);
      addLog(`👋 ${m.name}이(가) 파티에서 나갔어요.`);
      renderAll();
    });
    list.appendChild(row);
  });
}

function renderDungeons() {
  const list = el("dungeon-list");
  list.innerHTML = "";
  DUNGEONS.forEach((d) => {
    const btn = document.createElement("button");
    btn.className = "shop-item";
    btn.innerHTML = `
      <div class="shop-info">
        <div class="shop-title">${d.name} (${d.floors.length}층)</div>
        <div class="shop-desc">추천 Lv.${d.recLv}+ · 보상: ${d.rewardGold}G, ${d.rewardExp}EXP, 물약+${d.rewardPotions}</div>
      </div>
      <span class="shop-price">${activeDungeon && activeDungeon.dungeon.id === d.id ? "진행중" : "도전!"}</span>
    `;
    btn.addEventListener("click", () => enterDungeon(d));
    list.appendChild(btn);
  });
}

function enterDungeon(dungeon) {
  if (isBusy) return;
  activeDungeon = { dungeon, floorIdx: 0 };
  addLog(`🏰 ${dungeon.name}에 입장했어요!`, "important");
  spawnMonster();
  renderAll();
  // 전투 탭으로 자동 이동
  document.querySelector('.tab-btn[data-tab="battle"]').click();
}

function exitDungeon() {
  if (!activeDungeon || isBusy) return;
  addLog(`🏃 ${activeDungeon.dungeon.name}에서 나왔어요.`);
  activeDungeon = null;
  spawnMonster();
  renderAll();
}

function addFriendToParty(friend) {
  if (!player.party) player.party = [];
  if (player.party.length >= 2) {
    addLog("🤝 파티는 최대 2마리까지만 함께할 수 있어요!", "danger");
    return;
  }
  player.party.push({
    name: String(friend.name).slice(0, 16),
    emoji: friend.emoji || "🐉",
    lv: Number(friend.lv) || 1,
    atk: Number(friend.atk) || 8
  });
  addLog(`🤝 ${friend.emoji || "🐉"} ${friend.name}(이)가 파티에 합류했어요!`, "important");
  playHealSound();
  renderAll();
}

function renderDex() {
  const list = el("dex-list");
  list.innerHTML = "";
  for (const evo of getEvolutionsList()) {
    const unlocked = player.lv >= evo.minLv;
    const card = document.createElement("div");
    card.className = `dex-card ${unlocked ? "" : "locked"}`;
    card.innerHTML = `
      <div class="dex-emoji">${unlocked ? evo.emoji : "❓"}</div>
      <div>
        <div class="dex-name">${unlocked ? evo.name : "???"}</div>
        <div class="dex-req">${unlocked ? evo.desc : `레벨 ${evo.minLv} 달성 시 진화!`}</div>
      </div>
    `;
    list.appendChild(card);
  }
}

// 로그 추가
function addLog(msg, type = "") {
  const logBox = el("battle-log");
  const entry = document.createElement("div");
  entry.className = `log-entry ${type}`;
  entry.textContent = msg;
  logBox.appendChild(entry);
  logBox.scrollTop = logBox.scrollHeight;
  while (logBox.children.length > 30) {
    logBox.removeChild(logBox.firstChild);
  }
}

// 데미지 팝업 & 애니메이션
function showPopup(targetId, text, color = "#ffdd59") {
  const popup = el(targetId);
  popup.textContent = text;
  popup.style.color = color;
  popup.classList.remove("show");
  void popup.offsetWidth; // 애니메이션 재시작
  popup.classList.add("show");
}

function animateSprite(spriteId, animClass) {
  const sprite = el(spriteId);
  sprite.classList.remove("shake", "lunge-up", "lunge-skill", "lunge-down");
  void sprite.offsetWidth;
  sprite.classList.add(animClass);
}

function showHitFx(fxId, emoji) {
  const fx = el(fxId);
  if (!fx) return;
  fx.textContent = emoji;
  fx.classList.remove("burst");
  void fx.offsetWidth;
  fx.classList.add("burst");
}

function shakeArena() {
  const arena = el("battle-arena");
  if (!arena) return;
  arena.classList.remove("arena-shake");
  void arena.offsetWidth;
  arena.classList.add("arena-shake");
}

// 플레이어 공격 (일반 / 스킬)
function playerAttack(isSkill) {
  if (isBusy) return;
  startBgm();
  const evo = getEvolution();
  let dmg = player.atk + Math.floor(Math.random() * 4);

  if (isSkill) {
    if (player.mp < evo.skillCost) return;
    player.mp -= evo.skillCost;
    dmg = Math.round(dmg * evo.skillMult);
    addLog(`🔥 ${evo.name}의 ${evo.skillName}! ${dmg} 데미지!`, "important");
  } else {
    addLog(`⚔️ ${evo.name}의 공격! ${dmg} 데미지를 입혔다!`);
  }

  isBusy = true;
  renderAll();

  animateSprite("player-sprite", isSkill ? "lunge-skill" : "lunge-up");
  setTimeout(() => {
    currentMonster.hp -= dmg;
    animateSprite("monster-sprite", "shake");
    showHitFx("monster-fx", isSkill ? (evo.skillFx || "🔥") : "💥");
    if (isSkill) {
      playSkillSound();
      shakeArena();
    } else {
      playAttackSound();
    }
    showPopup("monster-dmg-popup", `-${dmg}`, isSkill ? "#ff9f43" : "#ffdd59");

    // 파티원(친구 용) 협동 추가 공격!
    if (currentMonster.hp > 0 && player.party && player.party.length > 0) {
      let partyTotal = 0;
      player.party.forEach((m) => {
        const pDmg = Math.max(1, Math.round(m.atk * 0.7));
        partyTotal += pDmg;
      });
      currentMonster.hp -= partyTotal;
      addLog(`🤝 친구 용들의 협동 공격! +${partyTotal} 데미지!`, "important");
    }

    renderAll();

    if (currentMonster.hp <= 0) {
      handleMonsterDefeated();
    } else {
      setTimeout(monsterTurn, 420);
    }
  }, 220);
}

// 몬스터 처치!
function handleMonsterDefeated() {
  const expGain = currentMonster.exp;
  const goldGain = currentMonster.gold;
  player.exp += expGain;
  player.gold += goldGain;

  addLog(`🎉 ${currentMonster.name} 처치! (+${expGain} EXP, +${goldGain}G)`, "important");

  if (activeDungeon) {
    activeDungeon.floorIdx += 1;
    if (activeDungeon.floorIdx >= activeDungeon.dungeon.floors.length) {
      const d = activeDungeon.dungeon;
      player.gold += d.rewardGold;
      player.exp += d.rewardExp;
      player.potions += d.rewardPotions;
      playLevelUpSound(true);
      showModal(
        "🏆",
        `${d.name} 클리어!`,
        `축하해요! 보스를 물리쳤어요!\n보상: +${d.rewardGold}G, +${d.rewardExp} EXP, 물약 +${d.rewardPotions}개!`
      );
      addLog(`🏆 ${d.name} 클리어! 특별 보상을 받았어요!`, "important");
      activeDungeon = null;
    }
  }

  checkLevelUp();

  setTimeout(() => {
    spawnMonster();
    isBusy = false;
    renderAll();
  }, 550);
}

// 다음 레벨까지 필요한 경험치 계산 (끝없이 성장 가능!)
function calcNextExp(lv) {
  return Math.round(20 + (lv - 1) * 15 + Math.pow(lv - 1, 1.5) * 4);
}

// 레벨업 & 진화 체크
function checkLevelUp() {
  let leveledUp = false;
  const prevEvo = getEvolution(player.lv);

  while (player.exp >= player.nextExp) {
    player.exp -= player.nextExp;
    player.lv += 1;
    player.nextExp = calcNextExp(player.lv);
    player.maxHp += 15;
    player.maxMp += 5;
    player.atk += 3;
    player.hp = player.maxHp;
    player.mp = player.maxMp;
    leveledUp = true;
  }

  if (leveledUp) {
    const newEvo = getEvolution(player.lv);
    if (newEvo.name !== prevEvo.name) {
      playEvolutionSequence(prevEvo, newEvo);
      addLog(`✨ 축하합니다! ${newEvo.name}(으)로 진화했습니다!`, "important");
    } else {
      playLevelUpSound(false);
      showModal(
        "🎉",
        `레벨 업! (Lv.${player.lv})`,
        `HP와 MP가 모두 회복되었어요!\n공격력 +3, 최대 HP +15 상승!`
      );
      addLog(`⬆️ 레벨 업! Lv.${player.lv}이 되었습니다!`, "important");
    }
  }
}

// 포켓몬 스타일 진화 연출!
function playEvolutionSequence(prevEvo, newEvo) {
  const overlay = el("evo-overlay");
  const sprite = el("evo-sprite");
  const flash = el("evo-flash");
  const text = el("evo-text");
  const closeBtn = el("btn-evo-close");

  sprite.className = "evo-sprite";
  sprite.textContent = prevEvo.emoji;
  flash.classList.remove("active");
  closeBtn.classList.add("hidden");
  text.textContent = `어라...?!\n${prevEvo.name}의 상태가...!`;
  overlay.classList.remove("hidden");

  setTimeout(() => {
    sprite.classList.add("shaking");
  }, 400);

  setTimeout(() => {
    sprite.classList.remove("shaking");
    sprite.classList.add("silhouette");
  }, 1500);

  setTimeout(() => {
    flash.classList.add("active");
    sprite.classList.remove("silhouette");
    sprite.classList.add("revealed");
    sprite.textContent = newEvo.emoji;
    playLevelUpSound(true);
    text.textContent = `축하합니다!\n${prevEvo.name}은(는)\n'${newEvo.name}'(으)로 진화했다!\n새 기술 [${newEvo.skillName}] 획득!`;
    closeBtn.classList.remove("hidden");
  }, 2100);
}

// 몬스터 반격
function monsterTurn() {
  const dmg = Math.max(1, currentMonster.atk + Math.floor(Math.random() * 3) - 1);
  animateSprite("monster-sprite", "lunge-down");

  setTimeout(() => {
    player.hp -= dmg;
    animateSprite("player-sprite", "shake");
    showHitFx("player-fx", "💢");
    playMonsterHitSound();
    showPopup("player-dmg-popup", `-${dmg}`, "#ff4757");
    addLog(`💥 ${currentMonster.name}의 공격! ${dmg} 데미지를 입었다!`, "danger");

    if (player.hp <= 0) {
      player.hp = player.maxHp;
      player.mp = player.maxMp;
      if (activeDungeon) {
        addLog(`😵 ${activeDungeon.dungeon.name}에서 쓰러져 둥지로 돌아왔어요!`, "danger");
        activeDungeon = null;
      } else {
        addLog(`😵 쓰러졌지만 안전한 둥지에서 체력을 회복했어요!`, "danger");
      }
      showModal("💫", "잠깐 휴식!", "체력이 0이 되어 둥지로 돌아왔어요.\n체력과 마나가 모두 회복되었습니다!");
      spawnMonster();
    }

    isBusy = false;
    renderAll();
  }, 200);
}

// 물약 마시기
function usePotion() {
  if (isBusy || player.potions <= 0 || player.hp >= player.maxHp) return;
  const heal = Math.round(player.maxHp * 0.5);
  player.potions -= 1;
  player.hp = Math.min(player.maxHp, player.hp + heal);
  playHealSound();
  showPopup("player-dmg-popup", `+${heal} HP`, "#2ed573");
  addLog(`🧪 물약을 마셔 HP를 ${heal} 회복했다!`);
  renderAll();
}

// 쉬기 (HP/MP 조금 회복 후 몬스터에게 턴 넘김)
function restAction() {
  if (isBusy) return;
  const hpHeal = Math.max(5, Math.round(player.maxHp * 0.25));
  const mpHeal = Math.max(4, Math.round(player.maxMp * 0.35));
  player.hp = Math.min(player.maxHp, player.hp + hpHeal);
  player.mp = Math.min(player.maxMp, player.mp + mpHeal);
  playHealSound();
  showPopup("player-dmg-popup", `+${hpHeal} HP`, "#70a1ff");
  addLog(`💤 잠시 숨을 고르며 HP +${hpHeal}, MP +${mpHeal} 회복!`);

  isBusy = true;
  renderAll();
  setTimeout(monsterTurn, 420);
}

// 모달 창
function showModal(emoji, title, desc) {
  el("modal-emoji").textContent = emoji;
  el("modal-title").textContent = title;
  el("modal-desc").textContent = desc;
  el("modal-overlay").classList.remove("hidden");
}

// 탭 전환
function setupTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      el(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });
}

// 버튼 이벤트 연결
function setupButtons() {
  el("btn-attack").addEventListener("click", () => playerAttack(false));
  el("btn-skill").addEventListener("click", () => playerAttack(true));
  el("btn-heal").addEventListener("click", usePotion);
  el("btn-rest").addEventListener("click", restAction);

  el("btn-prev-stage").addEventListener("click", () => {
    if (isBusy || player.stageIdx <= 0) return;
    player.stageIdx -= 1;
    spawnMonster();
    renderAll();
  });

  el("btn-next-stage").addEventListener("click", () => {
    if (isBusy || player.stageIdx >= STAGES.length - 1) return;
    player.stageIdx += 1;
    spawnMonster();
    renderAll();
  });

  el("btn-upgrade-atk").addEventListener("click", () => {
    const price = 30 + player.atkUpgradeCount * 20;
    if (player.gold < price) {
      addLog("💰 골드가 부족해요!", "danger");
      return;
    }
    player.gold -= price;
    player.atk += 3;
    player.atkUpgradeCount += 1;
    addLog("🗡️ 발톱과 이빨을 강화해 공격력이 +3 올랐다!", "important");
    renderAll();
  });

  el("btn-upgrade-hp").addEventListener("click", () => {
    const price = 30 + player.hpUpgradeCount * 20;
    if (player.gold < price) {
      addLog("💰 골드가 부족해요!", "danger");
      return;
    }
    player.gold -= price;
    player.maxHp += 15;
    player.hp += 15;
    player.hpUpgradeCount += 1;
    addLog("🛡️ 비늘을 강화해 최대 HP가 +15 올랐다!", "important");
    renderAll();
  });

  el("btn-buy-potion").addEventListener("click", () => {
    if (player.gold < 20) {
      addLog("💰 골드가 부족해요!", "danger");
      return;
    }
    player.gold -= 20;
    player.potions += 1;
    addLog("🧪 체력 물약을 1개 샀어요!");
    renderAll();
  });

  el("btn-modal-close").addEventListener("click", () => {
    el("modal-overlay").classList.add("hidden");
  });

  el("btn-evo-close").addEventListener("click", () => {
    el("evo-overlay").classList.add("hidden");
  });

  document.querySelectorAll(".egg-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      player.eggType = btn.dataset.egg;
      player.eggChosen = true;
      el("egg-select-overlay").classList.add("hidden");
      const evo = getEvolution();
      addLog(`🥚 '${evo.name}'을(를) 선택했어요! 최강의 용이 되어보자!`, "important");
      playHealSound();
      renderAll();
    });
  });

  el("btn-exit-dungeon").addEventListener("click", exitDungeon);

  el("btn-copy-code").addEventListener("click", () => {
    const evo = getEvolution();
    const payload = { name: evo.name, emoji: evo.emoji, lv: player.lv, atk: player.atk };
    const code = "YONG-" + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    el("input-friend-code").value = code;
    addLog(`📤 내 용 코드를 만들었어요! 친구에게 보내보세요!`, "important");
  });

  el("btn-sample-friend").addEventListener("click", () => {
    const samples = [
      { name: "친구의 아기 화염룡", emoji: "🐣", lv: 8, atk: 18 },
      { name: "친구의 빙하 드래곤", emoji: "🦕", lv: 18, atk: 35 }
    ];
    const pick = samples[player.party.length % samples.length];
    addFriendToParty(pick);
  });

  el("btn-add-friend").addEventListener("click", () => {
    const raw = el("input-friend-code").value.trim();
    if (!raw.startsWith("YONG-")) {
      addLog("❌ 올바른 용 코드(YONG-...)가 아니에요!", "danger");
      return;
    }
    try {
      const json = decodeURIComponent(escape(atob(raw.slice(5))));
      const data = JSON.parse(json);
      if (!data.name || !data.atk) throw new Error("invalid");
      addFriendToParty(data);
      el("input-friend-code").value = "";
    } catch (e) {
      addLog("❌ 용 코드를 읽을 수 없어요!", "danger");
    }
  });

  el("btn-sound").addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    el("btn-sound").textContent = soundEnabled ? "🔊" : "🔇";
    if (soundEnabled) {
      startBgm();
      playHealSound();
    } else {
      stopBgm();
    }
  });

  el("btn-reset").addEventListener("click", () => {
    if (confirm("정말 처음부터(알 상태) 다시 시작할까요?")) {
      localStorage.removeItem(SAVE_KEY);
      location.reload();
    }
  });
}

// 저장 및 불러오기
function saveGame() {
  if (!player.eggChosen) return;
  localStorage.setItem(SAVE_KEY, JSON.stringify(player));
}

function loadGame() {
  const saved = localStorage.getItem(SAVE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      player = { ...player, ...parsed };
      return true;
    } catch (e) {
      console.error("저장 데이터를 불러오지 못했습니다.", e);
    }
  }
  return false;
}

init();
