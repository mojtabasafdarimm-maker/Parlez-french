// Add 42 clean, text-free vector SVG illustrations for A1.3 Séances 5–6 to public/illustrations.js
const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, '../public/illustrations.js');
let content = fs.readFileSync(filePath, 'utf8');

if (content.includes("name === 's56-runny-nose'")) {
  console.log('A1.3 Séances 5–6 illustrations already present in illustrations.js, skipping.');
  process.exit(0);
}

const newIllustrations = `
    // A1.3 · Séances 5–6 & Devoir EN/Y (42 Rich Visual Scenes)
    if (name === 's56-runny-nose') {
      return cardBg('#eff6ff') +
        torso(260, 175, '#60a5fa') + face(260, 130) +
        \`<path d="M260 142 Q265 162 258 175" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>\` +
        \`<circle cx="258" cy="182" r="6" fill="#38bdf8"/>\` +
        \`<rect x="330" y="195" width="90" height="58" rx="10" fill="#ffffff" stroke="\${ink}" stroke-width="3.5"/>\` +
        \`<path d="M355 195 Q375 155 395 195" fill="#e0f2fe" stroke="\${ink}" stroke-width="3"/>\` +
        txt(130, 120, '🤧', 48, ink, 900);
    }

    if (name === 's56-stuffy-nose') {
      return cardBg('#fef2f2') +
        torso(260, 175, '#fb7185') + face(260, 130) +
        \`<circle cx="260" cy="135" r="14" fill="#ef4444" opacity=".85" stroke="\${ink}" stroke-width="3"/>\` +
        \`<line x1="252" y1="128" x2="268" y2="142" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>\` +
        \`<line x1="268" y1="128" x2="252" y2="142" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>\` +
        txt(380, 125, '🚫💨', 42, '#dc2626', 900);
    }

    if (name === 's56-sneeze') {
      return cardBg('#fffbeb') +
        torso(210, 175, '#f59e0b') + face(210, 130) +
        \`<path d="M270 135 L360 105 M275 145 L385 145 M270 155 L360 185" stroke="#f97316" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 8"/>\` +
        txt(415, 145, '💦💥', 44, ink, 900);
    }

    if (name === 's56-cough-types') {
      return cardBg('#f0fdf4') +
        \`<rect x="65" y="75" width="175" height="190" rx="16" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>\` +
        \`<rect x="280" y="75" width="175" height="190" rx="16" fill="#dbeafe" stroke="#2563eb" stroke-width="4"/>\` +
        txt(152, 150, '🌵', 54, ink, 900) +
        txt(152, 225, '😮‍💨', 38, ink, 900) +
        txt(367, 150, '💧', 54, ink, 900) +
        txt(367, 225, '😷', 38, ink, 900);
    }

    if (name === 's56-catch-cold-flu') {
      return cardBg('#ecfeff') +
        torso(220, 175, '#0ea5e9') + face(220, 130) +
        \`<rect x="170" y="160" width="100" height="22" rx="8" fill="#ef4444" stroke="\${ink}" stroke-width="3"/>\` +
        \`<circle cx="380" cy="115" r="36" fill="#bbf7d0" stroke="#16a34a" stroke-width="4"/>\` +
        txt(380, 120, '🦠', 42, ink, 900) +
        txt(115, 110, '❄️🥶', 38, ink, 900);
    }

    if (name === 's56-hoarse-voice') {
      return cardBg('#faf5ff') +
        torso(210, 175, '#a855f7') + face(210, 130) +
        \`<path d="M275 130 Q305 110 315 145 Q325 180 355 150" fill="none" stroke="#9333ea" stroke-width="5" stroke-dasharray="6 6"/>\` +
        \`<circle cx="400" cy="145" r="36" fill="#fee2e2" stroke="#ef4444" stroke-width="4"/>\` +
        txt(400, 150, '🔇', 40, ink, 900);
    }

    if (name === 's56-under-weather') {
      return cardBg('#f1f5f9') +
        \`<rect x="105" y="195" width="310" height="70" rx="18" fill="#cbd5e1" stroke="\${ink}" stroke-width="4"/>\` +
        \`<circle cx="170" cy="175" r="32" fill="#fde68a" stroke="\${ink}" stroke-width="3.5"/>\` +
        \`<path d="M180 215 Q260 155 375 215 L375 255 L180 255 Z" fill="#93c5fd" stroke="\${ink}" stroke-width="3.5"/>\` +
        txt(275, 105, '🌧️ 🤒 ☁️', 44, ink, 900);
    }

    if (name === 's56-body-aches') {
      return cardBg('#fff7ed') +
        torso(260, 175, '#fb923c') + face(260, 125) +
        txt(160, 150, '⚡', 38, '#ea580c', 900) +
        txt(360, 150, '⚡', 38, '#ea580c', 900) +
        txt(175, 240, '⚡', 34, '#ea580c', 900) +
        txt(345, 240, '⚡', 34, '#ea580c', 900) +
        txt(260, 68, '😖', 36, ink, 900);
    }

    if (name === 's56-chills-shivers') {
      return cardBg('#e0f2fe') +
        torso(260, 175, '#38bdf8') + face(260, 125) +
        \`<path d="M150 110 Q135 145 150 180 M370 110 Q385 145 370 180" fill="none" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>\` +
        \`<path d="M125 120 Q110 145 125 170 M395 120 Q410 145 395 170" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>\` +
        txt(260, 65, '❄️ 🥶 ❄️', 38, ink, 900);
    }

    if (name === 's56-insomnia-night') {
      return cardBg('#1e293b') +
        \`<rect x="75" y="185" width="370" height="80" rx="16" fill="#475569" stroke="#e2e8f0" stroke-width="3.5"/>\` +
        \`<rect x="95" y="160" width="90" height="35" rx="12" fill="#f8fafc"/>\` +
        \`<circle cx="145" cy="148" r="24" fill="#fde68a" stroke="#0f172a" stroke-width="3"/>\` +
        \`<circle cx="137" cy="146" r="4" fill="#0f172a"/><circle cx="153" cy="146" r="4" fill="#0f172a"/>\` +
        \`<circle cx="380" cy="105" r="42" fill="#ffffff" stroke="#38bdf8" stroke-width="4"/>\` +
        \`<polyline points="380,80 380,105 400,118" fill="none" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>\` +
        txt(250, 95, '🌙 😳 ⏰', 40, '#f8fafc', 900);
    }

    if (name === 's56-nausea-sick') {
      return cardBg('#f0fdf4') +
        torso(260, 175, '#4ade80') +
        \`<circle cx="260" cy="125" r="42" fill="#bbf7d0" stroke="\${ink}" stroke-width="4"/>\` +
        \`<path d="M242 138 Q260 124 278 138" fill="none" stroke="\${ink}" stroke-width="4" stroke-linecap="round"/>\` +
        \`<circle cx="245" cy="115" r="4.5" fill="\${ink}"/><circle cx="275" cy="115" r="4.5" fill="\${ink}"/>\` +
        txt(135, 145, '🤢', 44, ink, 900) +
        txt(385, 145, '🚫🍽️', 40, ink, 900);
    }

    if (name === 's56-hurt-knee') {
      return cardBg('#fef2f2') +
        \`<path d="M210 65 L235 165 L195 270" fill="none" stroke="#fca5a5" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>\` +
        \`<path d="M210 65 L235 165 L195 270" fill="none" stroke="\${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>\` +
        \`<circle cx="235" cy="165" r="28" fill="#ef4444" opacity=".35"/>\` +
        \`<circle cx="235" cy="165" r="14" fill="#ef4444"/>\` +
        txt(350, 155, '💥 🩹 😣', 44, ink, 900);
    }

    if (name === 's56-prescription-rx') {
      return cardBg('#f8fafc') +
        \`<rect x="155" y="50" width="210" height="240" rx="14" fill="#ffffff" stroke="\${ink}" stroke-width="4"/>\` +
        \`<rect x="155" y="50" width="210" height="50" rx="14" fill="#dbeafe" stroke="\${ink}" stroke-width="3.5"/>\` +
        \`<line x1="185" y1="145" x2="335" y2="145" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>\` +
        \`<line x1="185" y1="180" x2="315" y2="180" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>\` +
        \`<line x1="185" y1="215" x2="290" y2="215" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>\` +
        \`<path d="M265 255 Q295 235 335 258" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>\` +
        txt(200, 82, '⚕️', 28, '#1d4ed8', 900) +
        txt(390, 235, '✍️', 44, ink, 900);
    }

    if (name === 's56-blood-pressure') {
      return cardBg('#eff6ff') +
        \`<rect x="110" y="135" width="160" height="54" rx="22" fill="#fed7aa" stroke="\${ink}" stroke-width="4"/>\` +
        \`<rect x="155" y="128" width="75" height="68" rx="10" fill="#1e3a8a" stroke="\${ink}" stroke-width="4"/>\` +
        \`<path d="M230 165 Q280 215 340 175" fill="none" stroke="\${ink}" stroke-width="5"/>\` +
        \`<circle cx="375" cy="145" r="46" fill="#ffffff" stroke="\${ink}" stroke-width="4"/>\` +
        \`<line x1="375" y1="145" x2="402" y2="122" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>\` +
        txt(260, 75, '🩺 ❤️', 40, ink, 900);
    }

    if (name === 's56-blood-test') {
      return cardBg('#fff1f2') +
        \`<rect x="235" y="70" width="50" height="190" rx="22" fill="#ffffff" stroke="\${ink}" stroke-width="4"/>\` +
        \`<rect x="230" y="55" width="60" height="24" rx="6" fill="#7c3aed" stroke="\${ink}" stroke-width="3.5"/>\` +
        \`<rect x="242" y="145" width="36" height="108" rx="14" fill="#dc2626"/>\` +
        txt(145, 165, '🩸', 48, ink, 900) +
        txt(375, 165, '🔬 🧪', 44, ink, 900);
    }

    if (name === 's56-fasting-empty') {
      return cardBg('#fefce8') +
        \`<circle cx="260" cy="165" r="85" fill="#ffffff" stroke="\${ink}" stroke-width="4.5"/>\` +
        \`<circle cx="260" cy="165" r="60" fill="none" stroke="#cbd5e1" stroke-width="3"/>\` +
        \`<circle cx="260" cy="165" r="95" fill="none" stroke="#ef4444" stroke-width="8"/>\` +
        \`<line x1="193" y1="98" x2="327" y2="232" stroke="#ef4444" stroke-width="8"/>\` +
        txt(115, 165, '🍴', 40, ink, 900) +
        txt(405, 165, '⏰', 40, ink, 900);
    }

    if (name === 's56-injection-shot') {
      return cardBg('#f0fdfa') +
        \`<g transform="rotate(-30 260 160)">\` +
        \`<rect x="175" y="140" width="150" height="40" rx="8" fill="#e0f2fe" stroke="\${ink}" stroke-width="4"/>\` +
        \`<rect x="215" y="146" width="75" height="28" fill="#38bdf8"/>\` +
        \`<line x1="130" y1="160" x2="175" y2="160" stroke="\${ink}" stroke-width="6"/>\` +
        \`<line x1="130" y1="142" x2="130" y2="178" stroke="\${ink}" stroke-width="6"/>\` +
        \`<line x1="325" y1="160" x2="400" y2="160" stroke="#64748b" stroke-width="4"/>\` +
        \`</g>\` +
        txt(390, 95, '💉', 44, ink, 900);
    }

    if (name === 's56-iv-drip') {
      return cardBg('#eff6ff') +
        \`<line x1="260" y1="45" x2="260" y2="285" stroke="#64748b" stroke-width="6"/>\` +
        \`<line x1="210" y1="55" x2="310" y2="55" stroke="#64748b" stroke-width="6"/>\` +
        \`<rect x="280" y="75" width="75" height="105" rx="16" fill="#dbeafe" stroke="\${ink}" stroke-width="4"/>\` +
        \`<rect x="286" y="115" width="63" height="58" rx="10" fill="#60a5fa"/>\` +
        \`<path d="M318 180 Q318 245 385 245" fill="none" stroke="#38bdf8" stroke-width="5"/>\` +
        txt(155, 165, '🏥 💧', 44, ink, 900);
    }

    if (name === 's56-prescribe-rest') {
      return cardBg('#ecfdf5') +
        torso(160, 170, '#ffffff') + face(160, 130) +
        \`<rect x="275" y="185" width="175" height="65" rx="16" fill="#86efac" stroke="\${ink}" stroke-width="4"/>\` +
        \`<circle cx="315" cy="172" r="22" fill="#fde68a" stroke="\${ink}" stroke-width="3.5"/>\` +
        txt(160, 72, '👨‍⚕️', 36, ink, 900) +
        txt(365, 115, '🛌 💤 💊', 38, ink, 900);
    }

    if (name === 's56-painkiller') {
      return cardBg('#fef2f2') +
        \`<g transform="rotate(-25 220 165)">\` +
        \`<rect x="145" y="135" width="75" height="56" rx="28" fill="#ef4444" stroke="\${ink}" stroke-width="4"/>\` +
        \`<rect x="215" y="135" width="75" height="56" rx="28" fill="#ffffff" stroke="\${ink}" stroke-width="4"/>\` +
        \`</g>\` +
        txt(370, 140, '⚡➜😌', 44, ink, 900);
    }

    if (name === 's56-pills-drops') {
      return cardBg('#f5f3ff') +
        \`<rect x="95" y="105" width="145" height="145" rx="18" fill="#ede9fe" stroke="#7c3aed" stroke-width="4"/>\` +
        \`<rect x="280" y="105" width="145" height="145" rx="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="4"/>\` +
        txt(167, 178, '💊', 56, ink, 900) +
        txt(352, 178, '💧👁️', 46, ink, 900);
    }

    if (name === 's56-treat-patient') {
      return cardBg('#f0fdf4') +
        torso(175, 175, '#ffffff') + face(175, 130) +
        torso(345, 175, '#60a5fa') + face(345, 130) +
        txt(260, 90, '🩺 💚 😊', 44, ink, 900);
    }

    if (name === 's56-move-heaven-earth') {
      return cardBg('#eff6ff') +
        \`<path d="M50 115 Q260 40 470 115" fill="none" stroke="#38bdf8" stroke-width="8" stroke-dasharray="10 8"/>\` +
        \`<path d="M50 245 Q260 190 470 245" fill="#86efac" stroke="\${ink}" stroke-width="4"/>\` +
        txt(260, 105, '☁️ ✨ ☀️', 44, ink, 900) +
        txt(260, 200, '💪 🌍 💪', 48, ink, 900);
    }

    if (name === 's56-not-lift-finger') {
      return cardBg('#f8fafc') +
        \`<rect x="100" y="175" width="320" height="80" rx="18" fill="#e2e8f0" stroke="\${ink}" stroke-width="4"/>\` +
        txt(260, 130, '🛋️ 😴', 52, ink, 900) +
        txt(260, 222, '🚫 ☝️', 40, '#dc2626', 900);
    }

    if (name === 's56-grumble-complain') {
      return cardBg('#fff1f2') +
        torso(240, 180, '#f43f5e') +
        \`<circle cx="240" cy="128" r="42" fill="#fed7aa" stroke="\${ink}" stroke-width="4"/>\` +
        \`<line x1="220" y1="112" x2="236" y2="120" stroke="\${ink}" stroke-width="4.5"/>\` +
        \`<line x1="260" y1="112" x2="244" y2="120" stroke="\${ink}" stroke-width="4.5"/>\` +
        \`<path d="M224 148 Q240 135 256 148" fill="none" stroke="\${ink}" stroke-width="4"/>\` +
        txt(375, 115, '⛈️😤💢', 42, ink, 900);
    }

    if (name === 's56-not-end-world') {
      return cardBg('#ecfdf5') +
        \`<circle cx="260" cy="160" r="82" fill="#93c5fd" stroke="\${ink}" stroke-width="4"/>\` +
        \`<path d="M210 135 Q245 110 275 145 Q295 165 255 205 Q215 190 210 135 Z" fill="#4ade80" stroke="\${ink}" stroke-width="3"/>\` +
        txt(115, 125, '😌', 44, ink, 900) +
        txt(405, 125, '👌✨', 44, ink, 900);
    }

    if (name === 's56-plenty-of-time') {
      return cardBg('#fefce8') +
        \`<circle cx="205" cy="160" r="72" fill="#ffffff" stroke="\${ink}" stroke-width="4.5"/>\` +
        \`<polyline points="205,112 205,160 245,160" fill="none" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>\` +
        txt(365, 160, '⏳😌☕', 44, ink, 900);
    }

    if (name === 's56-clear-head') {
      return cardBg('#ecfeff') +
        \`<path d="M50 250 Q260 190 470 250 L470 300 L50 300 Z" fill="#86efac" stroke="\${ink}" stroke-width="3.5"/>\` +
        txt(165, 150, '🌳 🚶‍♀️ 🌳', 46, ink, 900) +
        txt(375, 115, '💭✨🍃', 40, ink, 900);
    }

    if (name === 's56-good-bad-mood') {
      return cardBg('#faf5ff') +
        \`<rect x="65" y="75" width="175" height="190" rx="18" fill="#fef3c7" stroke="#f59e0b" stroke-width="4"/>\` +
        \`<rect x="280" y="75" width="175" height="190" rx="18" fill="#fee2e2" stroke="#ef4444" stroke-width="4"/>\` +
        txt(152, 165, '☀️ 😄', 50, ink, 900) +
        txt(367, 165, '⛈️ 😠', 50, ink, 900);
    }

    if (name === 's56-how-funny-exclaim') {
      return cardBg('#fffbeb') +
        torso(260, 180, '#f59e0b') + face(260, 128, false, true) +
        txt(125, 115, '✨🤩', 44, ink, 900) +
        txt(395, 115, '😂❗', 44, ink, 900);
    }

    if (name === 's56-fed-up-marre') {
      return cardBg('#fef2f2') +
        \`<rect x="115" y="185" width="290" height="75" rx="14" fill="#cbd5e1" stroke="\${ink}" stroke-width="4"/>\` +
        \`<rect x="145" y="125" width="80" height="60" rx="6" fill="#ffffff" stroke="\${ink}" stroke-width="3"/>\` +
        \`<rect x="155" y="95" width="80" height="45" rx="6" fill="#fef08a" stroke="\${ink}" stroke-width="3"/>\` +
        txt(335, 130, '😩💢', 50, ink, 900);
    }

    if (name === 's56-had-enough-assez') {
      return cardBg('#fff7ed') +
        torso(260, 180, '#f97316') + face(260, 128) +
        txt(130, 145, '✋', 52, ink, 900) +
        txt(390, 145, '🛑😠', 46, ink, 900);
    }

    if (name === 's56-cant-take-more') {
      return cardBg('#f1f5f9') +
        \`<rect x="135" y="130" width="210" height="86" rx="14" fill="#ffffff" stroke="\${ink}" stroke-width="5"/>\` +
        \`<rect x="345" y="152" width="22" height="42" rx="6" fill="\${ink}"/>\` +
        \`<rect x="148" y="143" width="22" height="60" rx="6" fill="#ef4444"/>\` +
        txt(260, 82, '🪫 😫 💦', 42, ink, 900);
    }

    if (name === 's56-overflowing-bowl') {
      return cardBg('#fee2e2') +
        \`<path d="M135 165 Q135 255 260 255 Q385 255 385 165 Z" fill="#f97316" stroke="\${ink}" stroke-width="4.5"/>\` +
        \`<path d="M135 165 Q200 140 260 165 Q320 190 385 165" fill="#38bdf8" stroke="#0284c7" stroke-width="4"/>\` +
        txt(260, 105, '🌊 😤 🌧️', 46, ink, 900);
    }

    if (name === 's56-food-portions') {
      return cardBg('#fffbeb') +
        \`<rect x="65" y="80" width="390" height="180" rx="18" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>\` +
        txt(150, 150, '🍫 🧈', 48, ink, 900) +
        txt(365, 150, '🧀 🍕', 48, ink, 900) +
        txt(260, 220, '×2 · ×1', 28, '#92400e', 900);
    }

    if (name === 's56-pack-pound-bottle') {
      return cardBg('#f0fdf4') +
        \`<rect x="65" y="80" width="390" height="180" rx="18" fill="#dcfce7" stroke="#16a34a" stroke-width="4"/>\` +
        txt(145, 165, '☕📦', 44, ink, 900) +
        txt(260, 165, '🍓⚖️', 44, ink, 900) +
        txt(375, 165, '🍾', 48, ink, 900);
    }

    // Grammar Rule Diagrams (A1.3 Séances 5–6)
    if (name === 's56-gram-pronom-y') {
      return cardBg('#eff6ff') +
        \`<rect x="55" y="75" width="410" height="175" rx="18" fill="#dbeafe" stroke="#2563eb" stroke-width="4"/>\` +
        txt(260, 120, '📍 LIEU (à / en / dans / sur / chez)', 21, '#1e40af', 900) +
        txt(260, 165, '➜  Y  (invariable)', 30, '#2563eb', 900) +
        txt(260, 212, '🚫 sauf « de + lieu » ➜ EN', 20, '#dc2626', 800);
    }

    if (name === 's56-gram-y-tenses') {
      return cardBg('#f5f3ff') +
        \`<rect x="55" y="70" width="410" height="80" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="3.5"/>\` +
        txt(260, 112, 'Je n’Y vais pas · Je n’Y suis pas allé', 21, '#5b21b6', 900) +
        \`<rect x="55" y="168" width="410" height="80" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="3.5"/>\` +
        txt(260, 210, 'Impératif : Vas-y !  ≠  N’y va pas !', 22, '#92400e', 900);
    }

    if (name === 's56-gram-pronom-en') {
      return cardBg('#f0fdf4') +
        \`<rect x="55" y="70" width="410" height="185" rx="18" fill="#dcfce7" stroke="#16a34a" stroke-width="4"/>\` +
        txt(260, 112, 'du / de la / des · quantité · de + chose/lieu', 19, '#166534', 900) +
        txt(260, 162, '➜  EN  (sans accord !)', 30, '#15803d', 900) +
        txt(260, 212, '✓ J’en ai deux   ·   ✗ Je n’en ai pas', 20, '#166534', 800);
    }

    if (name === 's56-gram-en-adj') {
      return cardBg('#fdf2f8') +
        \`<rect x="55" y="75" width="410" height="175" rx="18" fill="#fce7f3" stroke="#db2777" stroke-width="4"/>\` +
        txt(260, 122, 'J’EN SUIS + ADJECTIF', 26, '#9d174d', 900) +
        txt(260, 168, 'ravi · sûr · fier · capable · content', 21, '#be185d', 800) +
        txt(260, 210, 'désolé · convaincu · conscient', 20, '#9d174d', 700);
    }

    if (name === 's56-gram-toniques') {
      return cardBg('#fffbeb') +
        \`<rect x="55" y="70" width="410" height="185" rx="18" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>\` +
        txt(260, 112, 'DE + PERSONNE ➜ PRONOM TONIQUE', 20, '#92400e', 900) +
        txt(260, 160, 'moi · toi · lui · elle · nous · vous · eux · elles', 19, '#b45309', 900) +
        txt(260, 210, 'besoin de mes amis ➜ besoin d’EUX ✓', 21, '#15803d', 800);
    }

    if (name === 's56-gram-sante-corps') {
      return cardBg('#fef2f2') +
        \`<rect x="55" y="70" width="410" height="185" rx="18" fill="#fee2e2" stroke="#dc2626" stroke-width="4"/>\` +
        txt(260, 115, 'SE FAIRE MAL À + CORPS', 25, '#991b1b', 900) +
        txt(260, 162, 'au (♂) · à la (♀) · à l’ · aux (pl.)', 22, '#b91c1c', 800) +
        txt(260, 210, 'Elle s’est FAIT mal (invariable !)', 21, '#dc2626', 900);
    }
`;

const targetCRLF = '    return null;\r\n  }\r\n\r\n  window.ParlezIllustrations';
const targetLF = '    return null;\n  }\n\n  window.ParlezIllustrations';

if (content.includes(targetCRLF)) {
  content = content.replace(targetCRLF, newIllustrations.replace(/\n/g, '\r\n') + '\r\n' + targetCRLF);
} else if (content.includes(targetLF)) {
  content = content.replace(targetLF, newIllustrations + '\n' + targetLF);
} else {
  console.error('Target anchor not found in illustrations.js');
  process.exit(1);
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully appended 42 A1.3 Séances 5–6 illustrations to illustrations.js!');
