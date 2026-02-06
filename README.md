# Wheel to Win - Setup Instructions

## 🎯 What This Is
A professional spinning wheel website with **SECRET predetermined winners**. The wheel appears completely random, but winners are pre-selected from a text file!

## 📦 Files Included
- `index.html` - Main HTML file with Arabic support (double-click to run!)
- `style.css` - Beautiful styling with popup winner display
- `script.js` - Pure JavaScript wheel with **50 Arabic names** and mixed winners
- `ARABIC_NAMES.txt` - 50 Arabic names ready to copy/paste
- `README.md` - This file
- `logo.png` or `logo.jpg` - Your company logo (ADD THIS!)

**Features:**
- ✨ Full Arabic language support (RTL)
- ✨ 50 Arabic names on the wheel
- ✨ Winner shown in popup modal (center of screen)
- ✨ Bilingual interface (Arabic/English)

## 🚀 Quick Setup (3 Steps)

### 1. Add Your Logo
- Place your company logo in the same folder
- Name it `logo.png` OR `logo.jpg`
- Recommended size: 250x120 pixels or similar ratio

### 2. Edit Predetermined Winners
- Open `script.js` in Notepad (or any text editor)
- Find the section marked **⭐ PREDETERMINED WINNERS** (around line 16-40)
- Edit the list of names inside the `predeterminedWinners` array
- Names MUST match those in the `participants` array
- Currently has 20 winners, you can change to 10 or any number

Example:
```javascript
const predeterminedWinners = [
    'Ahmed',      // 1st spin winner
    'Fatima',     // 2nd spin winner
    'Sara',       // 3rd spin winner
    // ... add more names
];
```

### 3. Run It!
- **Double-click `index.html`**
- That's it! No server, no installation!

## 🎨 How It Works

**The Secret Mixed System:**
1. **Total Spins: 50**
   - 10 predetermined winners (people YOU choose)
   - 40 random winners (selected randomly from all participants)
   - All 50 winners are SHUFFLED together

2. **Nobody Knows Which is Which!**
   - The 10 predetermined winners are mixed randomly among the 50 spins
   - Spin #5 might be predetermined, spin #23 might be random
   - Even YOU won't know until you check the console (F12)

3. **How It Looks:**
   - Beautiful spinning wheel animation with Arabic names
   - Smooth 5-second spin with slow-down
   - **Winner appears in CENTER POPUP** (not at bottom!)
   - Bilingual popup: "مبروك! Congratulations!"
   - Auto-closes after 10 seconds or click "إغلاق / Close"
   - Completely appears random to viewers!

**Example:**
- You set Ahmed, Fatima, Sara as predetermined winners
- System generates 40 random winners from all participants
- All 50 are shuffled: Random, Ahmed (predetermined), Random, Random, Fatima (predetermined), Random...
- Nobody watching knows which winners were predetermined!

## ⚙️ Customization

### Change Wheel Participants (50 Arabic Names Included!)
The wheel already has 50 Arabic names. To change them:

1. Open `ARABIC_NAMES.txt` to see all 50 names
2. Edit `script.js`, find the `participants` array (around line 6)
3. Copy the names from ARABIC_NAMES.txt or create your own

Example:
```javascript
const participants = [
    'أحمد', 'فاطمة', 'محمد', 'سارة',
    'علي', 'ليلى', 'عمر', 'نور',
    // ... 50 names total
];
```

**Note:** Make sure you have exactly 50 names for the wheel to work properly!

### Change Predetermined Winners (Currently 10 Arabic Names)
Edit `script.js`, find the section marked **⭐ PREDETERMINED WINNERS** (around line 27):
```javascript
const predeterminedWinners = [
    'أحمد',     // These people WILL win
    'فاطمة',    // at random positions
    'سارة',     // among the 50 total spins
    // ... edit names here (must match participants array!)
];
```

**Important:** Names must EXACTLY match names in the participants array!

### Change Total Spins and Winner Mix
Edit `script.js`, find (around line 43):
```javascript
const TOTAL_SPINS = 50;              // Total number of spins
const PREDETERMINED_COUNT = 10;       // How many predetermined winners
const RANDOM_COUNT = 40;              // How many random winners
```

**Examples:**
- Want 100 total (20 predetermined + 80 random)? Change to:
  - `TOTAL_SPINS = 100`
  - `PREDETERMINED_COUNT = 20`
  - `RANDOM_COUNT = 80`

- Want 30 total (5 predetermined + 25 random)? Change to:
  - `TOTAL_SPINS = 30`
  - `PREDETERMINED_COUNT = 5`
  - `RANDOM_COUNT = 25`

**Important:** Make sure `TOTAL_SPINS = PREDETERMINED_COUNT + RANDOM_COUNT`!

### Change Colors
Edit `script.js`, find the colors array (around line 14):
```javascript
const colors = [
    '#FF6384', '#36A2EB', '#FFCE56', // ... etc
];
```

### Change Spin Duration
Edit `script.js`, find (around line 202):
```javascript
const duration = 5000; // Change to 3000 for 3 seconds, etc.
```

## 🎯 Important Rules

✅ **Names Must Match:**
- Names in `predeterminedWinners` array MUST exactly match names in `participants` array
- Example: If wheel shows "Ahmed", predeterminedWinners must have "Ahmed" (exact spelling)

✅ **Correct Format in script.js:**
```javascript
const predeterminedWinners = [
    'Ahmed',
    'Fatima',
    'Sara'
];
```

❌ **Don't Forget Quotes and Commas:**
```javascript
const predeterminedWinners = [
    Ahmed,        // ← Wrong! Missing quotes
    'Fatima'      // ← Wrong! Missing comma
    'Sara',
];
```

## 🔍 Testing & Verification

1. Open the website
2. Press **F12** to open browser console
3. You'll see:
   - ✅ Wheel to Win - System Ready!
   - 📊 Total Spins: 50
   - ⭐ Predetermined Winners: 10
   - 🎲 Random Winners: 40

4. During each spin, console shows:
   - 🎯 Spin #X/50
   - Next winner: [Name]
   - Type: ⭐ PREDETERMINED or 🎲 Random

This helps you verify the system and track which winners are predetermined vs random!

## 📱 Features

✨ **Arabic Language Support** - Full RTL support with 50 Arabic names
✨ **Popup Winner Display** - Winner shows in center popup, not bottom
✨ **Mixed Winner System** - 10 predetermined + 40 random = 50 total spins
✨ **Shuffled & Secret** - Nobody knows which winners are predetermined
✨ **Pure JavaScript** - No external libraries, fully offline
✨ **Responsive Design** - Works on mobile and desktop
✨ **Smooth Animations** - Professional spinning effect
✨ **Console Tracking** - See which winners are predetermined (F12)
✨ **Easy to Use** - Just double-click index.html
✨ **Bilingual** - Arabic and English text throughout

## ❓ Troubleshooting

**Problem: Wheel doesn't show**
- Check browser console (F12) for errors
- Make sure JavaScript is enabled
- Try a different browser (Chrome, Firefox, Edge)

**Problem: Logo doesn't appear**
- Check filename: must be `logo.png` or `logo.jpg`
- Make sure it's in the same folder
- The wheel will still work without logo

**Problem: Error loading winners**
- Winners are now embedded in script.js, not loaded from file
- Check that you haven't deleted the `predeterminedWinners` array
- Make sure JavaScript syntax is correct (quotes, commas)

**Problem: Wrong winner appears**
- Names in `predeterminedWinners` array must EXACTLY match `participants` array names
- Check for typos and extra spaces
- Names are case-sensitive

**Problem: Button says "ERROR"**
- This shouldn't happen with embedded winners
- Check browser console (F12) for JavaScript errors
- Make sure you didn't break the JavaScript syntax when editing

## 📂 File Structure
```
your-folder/
├── index.html          ← Double-click this!
├── style.css
├── script.js           ← Edit winners here!
├── logo.png           ← Your logo (add this)
└── README.md
```

## 🎓 Pro Tips

1. **Test First:** Run a few test spins to verify winners
2. **Console Logs:** Keep console open (F12) to monitor winners
3. **Backup:** Keep a copy of script.js before editing
4. **Names:** Use simple, clear names for best display
5. **Reset:** Refresh page to start from first winner again
6. **Syntax:** When editing script.js, don't forget quotes ('Name') and commas

## 💡 How to Edit Winners in script.js

**To Change Predetermined Winners:**
Open script.js and find the `predeterminedWinners` array (around line 27):

```javascript
const predeterminedWinners = [
    'Ahmed',      // Winner 1
    'Fatima',     // Winner 2
    'Sara',       // Winner 3
    'Ali',        // Winner 4
    'Hassan',     // Winner 5
    'Noor',       // Winner 6
    'Layla',      // Winner 7
    'Omar',       // Winner 8
    'Zainab',     // Winner 9
    'Youssef'     // Winner 10
];
```

**To Change Total Spins:**
Find these lines (around line 43):
```javascript
const TOTAL_SPINS = 50;           // Change this
const PREDETERMINED_COUNT = 10;   // Change this
const RANDOM_COUNT = 40;          // Change this
```

**Examples:**
- 20 total (5 predetermined + 15 random): Set TOTAL_SPINS=20, PREDETERMINED_COUNT=5, RANDOM_COUNT=15
- 100 total (25 predetermined + 75 random): Set TOTAL_SPINS=100, PREDETERMINED_COUNT=25, RANDOM_COUNT=75

Always make sure: TOTAL_SPINS = PREDETERMINED_COUNT + RANDOM_COUNT

## ⚡ Need Help?

- Check browser console (F12) for error messages
- Verify all files are in the same folder
- Make sure names match exactly
- Test in different browser if issues persist

---

**Created with pure JavaScript - No dependencies, fully offline, 100% local!**
