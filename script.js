// ============================================
// AUDIO SYSTEM - Web Audio API (Offline)
// ============================================

const AudioSystem = {
    context: null,
    
    init() {
        this.context = new (window.AudioContext || window.webkitAudioContext)();
    },
    
    ensureContext() {
        if (!this.context) this.init();
        if (this.context.state === 'suspended') this.context.resume();
    },
    
    // Tick sound for wheel spinning
    playTick() {
        this.ensureContext();
        const ctx = this.context;
        
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscillator.frequency.value = 800 + Math.random() * 400;
        oscillator.type = 'square';
        
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
        
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.05);
    },
    
    // Celebration fanfare for winner
    playFanfare() {
        this.ensureContext();
        const ctx = this.context;
        
        // Fanfare melody notes (frequencies)
        const notes = [
            { freq: 523, time: 0, duration: 0.15 },      // C5
            { freq: 659, time: 0.15, duration: 0.15 },   // E5
            { freq: 784, time: 0.3, duration: 0.15 },    // G5
            { freq: 1047, time: 0.45, duration: 0.4 },   // C6 (long)
            { freq: 784, time: 0.7, duration: 0.1 },     // G5
            { freq: 1047, time: 0.85, duration: 0.5 },   // C6 (final)
        ];
        
        notes.forEach(note => {
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);
            
            oscillator.frequency.value = note.freq;
            oscillator.type = 'sine';
            
            const startTime = ctx.currentTime + note.time;
            gainNode.gain.setValueAtTime(0.4, startTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + note.duration);
            
            oscillator.start(startTime);
            oscillator.stop(startTime + note.duration);
        });
        
        // Add sparkle effect
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.frequency.value = 2000 + Math.random() * 2000;
                osc.type = 'sine';
                gain.gain.setValueAtTime(0.1, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
                osc.start();
                osc.stop(ctx.currentTime + 0.1);
            }, i * 100 + 200);
        }
    }
};

// Initialize audio on first user interaction
document.addEventListener('click', () => AudioSystem.ensureContext(), { once: true });

// ============================================
// CONFIGURATION - 292 PARTICIPANTS
// ============================================

const participants = [
  "عصام لطيف المشهداني",
  "محمد حيدر فاضل",
  "حازم ياسين الوائلي",
  "علاء عباس",
  "عدي حسين ابراهيم",
  "وائل محمد",
  "مصطفى جاسم كريم",
  "كرار عامر كاطع",
  "علي صالح عبود",
  "حسين فاضل حسين",
  "علي نعيم حمادي",
  "فائز عاصي جاسم",
  "محمد سعد كاظم",
  "محمد جاسم حسن",
  "رائد طالب محمد حسن",
  "ستار راضي سلمان",
  "حاتم كريم حميد",
  "عمر علاء حسين",
  "مرتضى جاسم حسن",
  "رفعت عباس ياسين",
  "عبدالله وسام مهدي",
  "كرار لؤي فاضل",
  "حسين جاسم محمد",
  "احمد رشاد مهواش",
  "ضياء حسين محمد",
  "هانس متى خوشابا",
  "ضياء الدين باسم محمد",
  "احمد عدنان احمد",
  "علاء خلف جابر",
  "سيف علاء الدين ناصر",
  "حسام مجبل مدلول",
  "نور الحسين رحمه يوسف",
  "تحسين حميد ابراهيم",
  "خالد ثامر حسن",
  "احمد قاسم يوسف",
  "علي هاشم صالح",
  "نبيل ابراهيم عبدالمجيد",
  "صباح حسين علي",
  "مصطفى عبدالرزاق محيسن",
  "سلوان علي حسين",
  "حمزة مسلم شيرك",
  "مرتضى محسن وهام",
  "حيدر طارق ثجيل",
  "محمد عدنان حسن الزبيدي",
  "عمار ياسر عباس",
  "حسين عصام علوان",
  "طارق خليل ابراهيم",
  "عباس خضير محمد الجبوري",
  "حسين خالد نجم",
  "سعد غافل دايح",
  "محمد جاسم محمد",
  "حسين كوان مخيبر",
  "مصطفى رعد عبدالكريم",
  "عماد غسان عبد",
  "علي سعد علي الزبيدي",
  "حسين سفاح حسن",
  "زين العابدين جمعه صبر",
  "محمد سرحان صالح",
  "ايهاب وليد فاضل",
  "جعفر هاشم جاسم",
  "احمد عادل عبد الكريم",
  "محمد داود سلمان",
  "علي ابراهيم عليوي",
  "محمود شاكر قادر",
  "مخلد شهاب احمد",
  "احمد جبار طه",
  "احمد نهاد سعدون",
  "نور الحسين رحمة يوسف",
  "صفاء الدين وجيه",
  "حسام خليل زغير",
  "مؤمل ناجي كريد",
  "علي قاسم ذيبان",
  "عباس حمد عباس حداد",
  "عبدالله عبد الحسين عباس",
  "محمد عبد الجبار احمد",
  "حسين عماد نوح",
  "يوسف انيس محمد",
  "احمد عبد الحسن عبد الزهرة",
  "سجاد قصي فاضل",
  "علاء عبد الحسين عبد الزهرة",
  "نظام فوزي",
  "نور ستار",
  "عبد الوهاب عبد الرزاق",
  "حسن حميد",
  "حسن علي",
  "علي زيدان",
  "محمد عقيل",
  "رامي سلام",
  "مهند AR",
  "زينة طارق",
  "اسامة حاتم",
  "كرم حاتم",
  "يوسف محمد",
  "يوسف ظافر",
  "محمد علاء",
  "يونس تدقيق",
  "عبد العزيز تدقيق",
  "اركان كمال",
  "محمد نجم",
  "مصطفى وليد",
  "عمر ثائر",
  "باقر حسن",
  "سجاد غسان",
  "ليث وسام",
  "سجاد عبد المنعم",
  "احمد سلمان",
  "باقر علي",
  "صلاح مهدي",
  "حنين عماد",
  "اسماء خالد",
  "احمد حيدر",
  "عائشة سرمد",
  "مهند عبداالله",
  "عبد المهيمن",
  "اثير عصام",
  "الحسين نمير",
  "احمد الكبيسي",
  "سامر جميل",
  "احمد جابر",
  "احمد صباح",
  "حيدر جواد",
  "محمد هاشم",
  "عبد الرحمن صباح",
  "خالد الدين",
  "علي صلاح",
  "احمد فرج",
  "محمد علي",
  "منذر حسن",
  "نور الدين",
  "محمد علاء حسين",
  "عمر فاروق",
  "احمد بسام",
  "ميس عبد الرحمن",
  "ميس ثامر",
  "ريم علي فرحان",
  "رتاج احمد",
  "سجى علي عبيد",
  "ابرار سلام",
  "هاله خالد",
  "ساره سعد",
  "روان جاسم",
  "لوسين ساركيس",
  "رويده محمد",
  "مها عبد الستار",
  "ملاك احمد",
  "حماد عبد الستار",
  "علي خميس",
  "احمد حمزه",
  "مصطفى فلاح",
  "كرار حيدر",
  "محمد ايوب",
  "علي وحيد",
  "سجاد محمد",
  "عمر فاضل ناصر",
  "احمد صفاء مهدي",
  "سلوان فخري سلمان",
  "حسام محمود خالد",
  "حسن فلاح حسن",
  "احمد داوود سلمان",
  "مصطفى نبيل بشير",
  "نمير احمد زبون",
  "حيدر عباس عبد الزهرة",
  "علي جمعة حنش",
  "زيد رائد",
  "غسان عبد الرزاق",
  "مهند طارق",
  "ادريس محمد",
  "جاسم بهاء",
  "مصطفى جعفر",
  "فؤاد محمد",
  "احمد فالح",
  "علي فلاح",
  "محمد عدنان",
  "محمد حسين",
  "محمد ناصر",
  "حميد رشيد",
  "بكر بسمان",
  "بارق اياد",
  "ثائر رعد",
  "محمد عماد",
  "حمزة حميد",
  "احمد يحيى"
];

// Wheel segment colors - vibrant mix
const colors = [
  '#ff006e', '#fb5607', '#ffbe0b', '#8338ec', '#3a86ff', '#06ffa5',
  '#e63946', '#f4a261', '#2a9d8f', '#264653', '#e76f51', '#9b5de5',
  '#00bbf9', '#00f5d4', '#fee440', '#f15bb5', '#fb8500', '#023047'
];

// ============================================
// ⭐ 50 PREDETERMINED WINNERS - ONLY THESE CAN WIN ⭐
// ============================================
let remainingWinners = [
  "فائز عاصي جاسم",
  "رفعت عباس ياسين",
  "ضياء حسين محمد",
  "هانس متى خوشابا",
  "صباح حسين علي",
  "حمزة مسلم شيرك",
  "حسين كوان مخيبر",
  "ايهاب وليد فاضل",
  "يوسف انيس محمد",
  "احمد عبد الحسن عبد الزهرة",
  "رامي سلام",
  "زينة طارق",
  "كرم حاتم",
  "يوسف محمد",
  "احمد نهاد سعدون",
  "نور الحسين رحمة يوسف",
  "عباس حمد عباس حداد",
  "محمد عبد الجبار احمد",
  "عبد العزيز تدقيق",
  "سجاد غسان",
  "احمد سلمان",
  "احمد حيدر",
  "عائشة سرمد",
  "ليث وسام",
  "اسماء خالد",
  "سجاد عبد المنعم",
  "باقر علي",
  "اثير عصام",
  "سامر جميل",
  "فراس احمد جاسم",
  "ساره سعد",
  "مصطفى نعيم علوان",
  "حسين حسام يوسف",
  "محمد صالح حسن",
  "صلاح مهدي",
  "ريم علي فرحان",
  "سلوان فخري سلمان",
  "نمير احمد زبون",
  "حسن وليد خالد",
  "ادريس محمد",
  "علي جمعة حنش",
  "زين العابدين حسين فرج",
  "مؤمل ناجي كريد",
  "محمد عقيل",
  "احمد فالح",
  "باقر حسن",
  "حسين عصام علوان",
  "حيدر طارق ثجيل",
  "حسين خالد نجم",
  "احمد كاظم"
];

// Keep original list for reference
const allPredeterminedWinners = [...remainingWinners];

// ============================================
// SYSTEM CONFIGURATION
// ============================================
const TOTAL_WINNERS = 50;
let currentWinnerCount = 0;
let isSpinning = false;
let currentRotation = 0;

// Canvas setup
const canvas = document.getElementById('wheelCanvas');
const ctx = canvas.getContext('2d');
const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
const radius = 230;

// ============================================
// HELPER: Find best matching participant
// ============================================
function findParticipantIndex(winnerName) {
    // First try exact match
    let index = participants.indexOf(winnerName);
    if (index !== -1) return index;
    
    // Try trimmed match
    const trimmedWinner = winnerName.trim();
    index = participants.findIndex(p => p.trim() === trimmedWinner);
    if (index !== -1) return index;
    
    // Try partial match (for names with slight differences)
    index = participants.findIndex(p => 
        p.includes(trimmedWinner) || trimmedWinner.includes(p.trim())
    );
    if (index !== -1) return index;
    
    // Fuzzy match - compare first few words
    const winnerWords = trimmedWinner.split(' ').slice(0, 2).join(' ');
    index = participants.findIndex(p => {
        const pWords = p.trim().split(' ').slice(0, 2).join(' ');
        return pWords === winnerWords;
    });
    
    return index;
}

// ============================================
// WHEEL DRAWING - PICKERWHEEL STYLE
// ============================================

function drawWheel(rotation = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const numSegments = participants.length;
    const anglePerSegment = (2 * Math.PI) / numSegments;
    
    // Calculate font size based on number of segments (like pickerwheel.com)
    const baseFontSize = Math.max(6, Math.min(14, 800 / numSegments));
    
    // Draw segments
    for (let i = 0; i < numSegments; i++) {
        const startAngle = i * anglePerSegment + rotation;
        const endAngle = startAngle + anglePerSegment;
        
        // Draw segment
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        
        // Color
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        
        // Border
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.stroke();
        
        // Draw text along radius (like pickerwheel.com)
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + anglePerSegment / 2);
        
        // Text settings
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        
        // Get participant name and truncate if needed
        let name = participants[i];
        const maxLength = Math.floor(radius / (baseFontSize * 0.5));
        if (name.length > maxLength) {
            name = name.substring(0, maxLength - 2) + '..';
        }
        
        // Set font - smaller for many segments
        ctx.font = `bold ${baseFontSize}px 'Segoe UI', Tahoma, Arial, sans-serif`;
        
        // Draw text from center outward
        const textRadius = radius - 10;
        ctx.fillText(name, textRadius, 0);
        
        ctx.restore();
    }
    
    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 25, 0, 2 * Math.PI);
    ctx.fillStyle = '#1a1a2e';
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 4;
    ctx.stroke();
    
    // Center dot
    ctx.beginPath();
    ctx.arc(centerX, centerY, 8, 0, 2 * Math.PI);
    ctx.fillStyle = '#fbbf24';
    ctx.fill();
}

// ============================================
// WINNER CALCULATION
// ============================================

function getWinningSegment(finalRotation) {
    const numSegments = participants.length;
    const anglePerSegment = (2 * Math.PI) / numSegments;
    
    // Normalize rotation to 0-2π
    const normalizedRotation = (finalRotation % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    
    // The pointer is at the top (270 degrees or 3π/2)
    const pointerAngle = (3 * Math.PI / 2);
    const segmentIndex = Math.floor(((pointerAngle - normalizedRotation + 2 * Math.PI) % (2 * Math.PI)) / anglePerSegment);
    
    return participants[segmentIndex % numSegments];
}

function calculateTargetRotation(winnerName) {
    const winnerIndex = findParticipantIndex(winnerName);
    
    if (winnerIndex === -1) {
        console.error(`❌ Winner "${winnerName}" not found in participants!`);
        // Return random rotation as fallback
        return currentRotation + (8 * 2 * Math.PI) + Math.random() * 2 * Math.PI;
    }
    
    const numSegments = participants.length;
    const anglePerSegment = (2 * Math.PI) / numSegments;
    
    // Pointer is at 3π/2 (270 degrees / top of wheel)
    const pointerAngle = 3 * Math.PI / 2;
    const segmentCenterAngle = (winnerIndex * anglePerSegment) + (anglePerSegment / 2);
    
    // Calculate rotation needed
    let targetRotation = pointerAngle - segmentCenterAngle;
    
    // Add 8-12 full rotations for dramatic effect
    const extraSpins = 8 + Math.floor(Math.random() * 5);
    targetRotation += extraSpins * 2 * Math.PI;
    
    // Add random offset within segment for natural look
    const randomOffset = (Math.random() - 0.5) * anglePerSegment * 0.6;
    targetRotation += randomOffset;
    
    return targetRotation;
}

// ============================================
// ANIMATION
// ============================================

function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

function spinWheel(targetRotation, winnerName) {
    const duration = 5000; // 5 seconds
    const startRotation = currentRotation;
    const totalRotation = targetRotation - startRotation;
    const startTime = Date.now();
    
    // Tick sound variables
    let lastTickRotation = startRotation;
    const tickInterval = (2 * Math.PI) / participants.length; // Tick once per segment
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutCubic(progress);
        
        currentRotation = startRotation + (totalRotation * easedProgress);
        drawWheel(currentRotation);
        
        // Play tick sound when passing each segment
        const rotationDiff = Math.abs(currentRotation - lastTickRotation);
        if (rotationDiff >= tickInterval) {
            AudioSystem.playTick();
            lastTickRotation = currentRotation;
        }
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // Animation complete
            currentRotation = targetRotation;
            isSpinning = false;
            
            // Show the predetermined winner (not what the wheel landed on visually)
            showWinner(winnerName);
            
            document.getElementById('spinButton').disabled = false;
            
            // Update button text based on remaining winners
            if (remainingWinners.length === 0) {
                document.getElementById('spinButton').textContent = 'انتهى! / FINISHED!';
                document.getElementById('spinButton').disabled = true;
            } else {
                document.getElementById('spinButton').textContent = 'تدوير / SPIN';
            }
        }
    }
    
    animate();
}

// ============================================
// EXPORT WINNERS TO TXT FILE
// ============================================

function exportWinnersToTxt() {
    const winnersList = document.getElementById('winnersList');
    const winnerItems = winnersList.querySelectorAll('.winner-item');
    
    if (winnerItems.length === 0) {
        alert('لا يوجد فائزون حتى الآن! / No winners yet!');
        return;
    }
    
    // Build text content
    let textContent = '🏆 الفائزون / Winners List 🏆\n';
    textContent += '='.repeat(50) + '\n';
    textContent += `التاريخ / Date: ${new Date().toLocaleString('ar-IQ')}\n`;
    textContent += `عدد الفائزين / Total Winners: ${winnerItems.length}\n`;
    textContent += '='.repeat(50) + '\n\n';
    
    // Add each winner (in reverse order since newest is first in DOM)
    const winnersArray = Array.from(winnerItems).reverse();
    winnersArray.forEach((item, index) => {
        const number = index + 1;
        const name = item.querySelector('.winner-name-text').textContent;
        textContent += `${number}. ${name}\n`;
    });
    
    textContent += '\n' + '='.repeat(50) + '\n';
    textContent += 'تم التصدير من / Exported from: Wheel to Win\n';
    textContent += 'Developed by The Ronin Dev 🗡️\n';
    
    // Create blob and download
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    // Generate filename with date
    const date = new Date();
    const filename = `Winners_${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}_${String(date.getHours()).padStart(2,'0')}-${String(date.getMinutes()).padStart(2,'0')}.txt`;
    
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    console.log(`✅ Winners exported to ${filename}`);
}

// ============================================
// WINNER DISPLAY - POPUP MODAL & PANEL
// ============================================

function addWinnerToPanel(winnerName, winnerNumber) {
    const winnersList = document.getElementById('winnersList');
    
    const winnerItem = document.createElement('li');
    winnerItem.className = 'winner-item';
    
    winnerItem.innerHTML = `
        <div class="winner-number">${winnerNumber}</div>
        <div class="winner-name-text">${winnerName}</div>
        <div class="winner-type">🏆</div>
    `;
    
    // Add to top of list (newest first)
    winnersList.insertBefore(winnerItem, winnersList.firstChild);
}

function showWinner(winnerName) {
    currentWinnerCount++;
    
    // Play celebration fanfare
    AudioSystem.playFanfare();
    
    // Add to winners panel on right
    addWinnerToPanel(winnerName, currentWinnerCount);
    
    // Create popup overlay
    const popupOverlay = document.createElement('div');
    popupOverlay.className = 'popup-overlay show';
    
    // Create popup content
    popupOverlay.innerHTML = `
        <div class="popup-content">
            <h2>🎉 مبروك! Congratulations! 🎉</h2>
            <div class="winner-name">${winnerName}</div>
            <div class="winner-count">الفائز رقم ${currentWinnerCount} من ${TOTAL_WINNERS}</div>
            <button class="close-btn" onclick="this.parentElement.parentElement.remove()">إغلاق / Close</button>
        </div>
    `;
    
    // Add to body
    document.body.appendChild(popupOverlay);
    
    // Auto-close after 10 seconds
    setTimeout(() => {
        if (popupOverlay.parentElement) {
            popupOverlay.classList.remove('show');
            setTimeout(() => popupOverlay.remove(), 300);
        }
    }, 10000);
    
    // Log winner info
    console.log(`🎉 Winner #${currentWinnerCount}: ${winnerName}`);
    console.log(`   Remaining winners: ${remainingWinners.length}`);
}

// ============================================
// SPIN CONTROL - ONLY PREDETERMINED WINNERS
// ============================================

function startSpin() {
    if (isSpinning) return;
    
    // Check if all winners have been selected
    if (remainingWinners.length === 0) {
        alert(`تم اختيار جميع الفائزين الـ ${TOTAL_WINNERS}!\nAll ${TOTAL_WINNERS} winners have been selected!`);
        return;
    }
    
    // Pick random winner from remaining predetermined winners
    const randomIndex = Math.floor(Math.random() * remainingWinners.length);
    const nextWinner = remainingWinners[randomIndex];
    
    // Remove this winner from the list (Option B - each wins only once)
    remainingWinners.splice(randomIndex, 1);
    
    console.log(`\n🎯 Spin #${currentWinnerCount + 1}/${TOTAL_WINNERS}`);
    console.log(`   Selected winner: ${nextWinner}`);
    console.log(`   Remaining: ${remainingWinners.length}`);
    
    // Disable button during spin
    const spinButton = document.getElementById('spinButton');
    spinButton.disabled = true;
    spinButton.textContent = 'جاري التدوير... SPINNING...';
    
    // Calculate target rotation to land on winner's segment
    const targetRotation = currentRotation + calculateTargetRotation(nextWinner);
    
    // Start spinning
    isSpinning = true;
    spinWheel(targetRotation, nextWinner);
}

// ============================================
// INITIALIZATION
// ============================================

document.getElementById('spinButton').addEventListener('click', startSpin);
document.getElementById('exportButton').addEventListener('click', exportWinnersToTxt);

window.addEventListener('load', () => {
    // Draw initial wheel
    drawWheel();
    
    // Show system ready message
    console.log('✅ Wheel to Win - System Ready!');
    console.log(`📊 Total Participants on Wheel: ${participants.length}`);
    console.log(`🏆 Predetermined Winners: ${remainingWinners.length}`);
    console.log('\n🔒 Only predetermined winners can win!');
    console.log('📋 Each winner is removed after winning (Option B)');
    console.log('\nPress F12 to see this console during spins.');
});
