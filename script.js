/* ============================================================
   DevToolkit — script.js

   JavaScript is like the "brain" of the website.
   HTML = structure, CSS = style, JS = behavior/logic.

   If you know C++, you'll recognize: variables, functions,
   if/else, loops — JS has all of them. Syntax is a bit different.
============================================================ */


/* ============================================================
   SECTION 1: TAB SWITCHING
   When user clicks a tab, show the right tool panel.
   
   In C++ you might use a switch-case.
   Here we use DOM manipulation (changing HTML from JS).
============================================================ */

// "document.querySelectorAll" = find ALL elements matching a selector
// It's like iterating over a list of objects in C++
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tool-panel');

// "addEventListener" = set up a function to run when an event happens
// Like registering a callback / function pointer in C++
tabs.forEach(function(tab) {
  tab.addEventListener('click', function() {
    
    // Step 1: Remove "active" from ALL tabs and panels
    tabs.forEach(function(t) { t.classList.remove('active'); });
    panels.forEach(function(p) { p.classList.remove('active'); });

    // Step 2: Add "active" to the clicked tab
    tab.classList.add('active');

    // Step 3: Find and show the matching panel
    // data-tool="text-case" in HTML → tab.dataset.tool in JS
    const toolId = tab.dataset.tool;
    document.getElementById(toolId).classList.add('active');
  });
});


/* ============================================================
   SECTION 2: TEXT CASE CONVERTER
   Reads text from a textarea, transforms it, shows result.
============================================================ */

function convertCase(type) {
  // Get the text the user typed
  // In C++: std::string text = input.getText();
  const input = document.getElementById('case-input').value;

  if (!input.trim()) {
    // .trim() removes spaces at start/end
    document.getElementById('case-output').textContent = 'Please enter some text first!';
    return;
  }

  let result = '';   // let = variable that CAN change (like a regular variable in C++)

  if (type === 'upper') {
    result = input.toUpperCase();

  } else if (type === 'lower') {
    result = input.toLowerCase();

  } else if (type === 'title') {
    // Title Case: Capitalize First Letter Of Every Word
    // .split(' ') breaks string into array by spaces → ["hello", "world"]
    // .map() loops over each item and transforms it (like transform() in C++)
    // .join(' ') merges array back into string
    result = input
      .toLowerCase()
      .split(' ')
      .map(function(word) {
        // word[0] = first character, .slice(1) = rest of string
        return word.charAt(0).toUpperCase() + word.slice(1);
      })
      .join(' ');

  } else if (type === 'sentence') {
    // Sentence case: Only capitalize first letter of each sentence
    result = input
      .toLowerCase()
      .replace(/(^\s*\w|[.!?]\s+\w)/g, function(c) {
        // This is a "regex" (regular expression) — pattern matching
        // Like regex in many languages — finds sentence starts
        return c.toUpperCase();
      });
  }

  // Show the result in the output box
  document.getElementById('case-output').textContent = result;
}


/* ============================================================
   SECTION 3: WORD & CHARACTER COUNTER
   Runs every time the user types (oninput in HTML calls this)
============================================================ */

function countWords() {
  const text = document.getElementById('wc-input').value;

  // WORDS: split by spaces/newlines, filter out empty strings
  // In C++ you might use stringstream to count words
  const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  // /\s+/ is a regex meaning "one or more whitespace characters"

  // CHARACTERS (total)
  const chars = text.length;

  // CHARACTERS without spaces
  const charsNoSpace = text.replace(/\s/g, '').length;
  // /\s/g means "all whitespace" — g = global (replace ALL, not just first)

  // SENTENCES: count periods, question marks, exclamation marks
  const sentences = text.split(/[.!?]+/).filter(function(s) {
    return s.trim().length > 0;
  }).length;

  // LINES: count newline characters
  const lines = text === '' ? 0 : text.split('\n').length;

  // READ TIME: average reading speed is 200 words/minute
  const readSec = Math.round((words / 200) * 60);
  const readTime = readSec < 60
    ? readSec + ' sec'
    : Math.ceil(readSec / 60) + ' min';

  // Update the UI — set each number in its "card"
  document.getElementById('stat-words').textContent = words;
  document.getElementById('stat-chars').textContent = chars;
  document.getElementById('stat-chars-no-space').textContent = charsNoSpace;
  document.getElementById('stat-sentences').textContent = sentences;
  document.getElementById('stat-lines').textContent = lines;
  document.getElementById('stat-read-time').textContent = readTime;
}


/* ============================================================
   SECTION 4: COLOR CONVERTER
   Converts between HEX, RGB, and HSL color formats.
============================================================ */

function updateColor() {
  // Get selected color from the <input type="color"> element
  const hex = document.getElementById('color-input').value;
  // hex looks like "#6C63FF"

  // Update the big color swatch (the square showing the color)
  document.getElementById('color-swatch').style.background = hex;

  // Show HEX value
  document.getElementById('hex-val').textContent = hex.toUpperCase();

  // Convert HEX → RGB
  const rgb = hexToRgb(hex);
  document.getElementById('rgb-val').textContent =
    `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  // ` ` backtick strings = template literals, like printf in C

  // Convert RGB → HSL
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  document.getElementById('hsl-val').textContent =
    `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
}

// Helper: Convert HEX string to {r, g, b} object
// Hex colors store Red, Green, Blue each as 2 hex digits: #RRGGBB
function hexToRgb(hex) {
  // parseInt(string, base) — base 16 = hexadecimal, just like in C++
  const r = parseInt(hex.slice(1, 3), 16);  // chars 1-2
  const g = parseInt(hex.slice(3, 5), 16);  // chars 3-4
  const b = parseInt(hex.slice(5, 7), 16);  // chars 5-6
  return { r, g, b };
  // { r, g, b } is shorthand for { r: r, g: g, b: b }
  // It's like returning a struct in C++!
}

// Helper: Convert RGB to HSL
// HSL = Hue (0-360°), Saturation (0-100%), Lightness (0-100%)
function rgbToHsl(r, g, b) {
  // Normalize to 0.0 - 1.0 range
  r /= 255; g /= 255; b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s;
  const l = (max + min) / 2;   // Lightness = average of max and min

  if (max === min) {
    h = s = 0;  // achromatic (grey)
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

// When user clicks a preset color swatch
function setPreset(hex) {
  document.getElementById('color-input').value = hex;
  updateColor();  // trigger update as if user changed the picker
}

// Copy text from a color value box
function copyText(elementId) {
  const text = document.getElementById(elementId).textContent;
  navigator.clipboard.writeText(text).then(function() {
    showCopiedFeedback(elementId);
  });
}

function showCopiedFeedback(elementId) {
  const el = document.getElementById(elementId);
  const original = el.textContent;
  el.textContent = '✓ Copied!';
  setTimeout(function() {
    el.textContent = original;
  }, 1500);
  // setTimeout = run function after N milliseconds
  // Like a delayed callback — similar to timer in games
}

// Initialize color tool on page load
updateColor();


/* ============================================================
   SECTION 5: JSON FORMATTER
   Parses and prettifies JSON text.
   JSON = JavaScript Object Notation — like a struct/map in text form.
============================================================ */

function formatJSON() {
  const input = document.getElementById('json-input').value;
  const status = document.getElementById('json-status');
  const output = document.getElementById('json-output');

  if (!input.trim()) {
    status.textContent = 'Please paste some JSON first.';
    status.className = 'json-status err';
    return;
  }

  try {
    // JSON.parse() = read JSON string into a JS object (like deserialization)
    const parsed = JSON.parse(input);
    // JSON.stringify(obj, null, 2) = convert back to string, indented by 2 spaces
    output.textContent = JSON.stringify(parsed, null, 2);
    status.textContent = '✓ Valid JSON — formatted successfully!';
    status.className = 'json-status ok';
  } catch (error) {
    // catch = like catch in C++ exceptions
    // error.message tells us what went wrong
    status.textContent = '✗ Invalid JSON: ' + error.message;
    status.className = 'json-status err';
    output.textContent = 'Fix the error above and try again.';
  }
}

function minifyJSON() {
  const input = document.getElementById('json-input').value;
  const status = document.getElementById('json-status');
  const output = document.getElementById('json-output');

  try {
    const parsed = JSON.parse(input);
    // null, 0 = no indentation = compact/minified
    output.textContent = JSON.stringify(parsed);
    status.textContent = '✓ Minified!';
    status.className = 'json-status ok';
  } catch (error) {
    status.textContent = '✗ Invalid JSON: ' + error.message;
    status.className = 'json-status err';
  }
}

function clearJSON() {
  document.getElementById('json-input').value = '';
  document.getElementById('json-output').textContent = 'Formatted JSON will appear here.';
  document.getElementById('json-status').textContent = '';
  document.getElementById('json-status').className = 'json-status';
}


/* ============================================================
   SECTION 6: PASSWORD GENERATOR
   Generates cryptographically random passwords.
============================================================ */

// Character sets — like arrays/strings in C++
const CHARS_UPPER   = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const CHARS_LOWER   = 'abcdefghijklmnopqrstuvwxyz';
const CHARS_NUMBERS = '0123456789';
const CHARS_SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?';

function updateLengthDisplay() {
  const len = document.getElementById('pass-length').value;
  document.getElementById('length-display').textContent = len;
}

function generatePassword() {
  // Collect which character types are checked
  const useUpper   = document.getElementById('inc-upper').checked;
  const useLower   = document.getElementById('inc-lower').checked;
  const useNumbers = document.getElementById('inc-numbers').checked;
  const useSymbols = document.getElementById('inc-symbols').checked;
  const length     = parseInt(document.getElementById('pass-length').value);

  // Build the "pool" of characters to pick from
  let pool = '';
  if (useUpper)   pool += CHARS_UPPER;
  if (useLower)   pool += CHARS_LOWER;
  if (useNumbers) pool += CHARS_NUMBERS;
  if (useSymbols) pool += CHARS_SYMBOLS;

  if (pool === '') {
    document.getElementById('password-display').textContent = 'Select at least one character type!';
    return;
  }

  // Generate the password character by character
  // crypto.getRandomValues() = SECURE random (unlike Math.random which is predictable)
  // This is like using /dev/urandom in Linux
  let password = '';
  const array = new Uint32Array(length);  // array of length random numbers
  crypto.getRandomValues(array);          // fill with secure random values

  for (let i = 0; i < length; i++) {
    // % pool.length = modulo — keeps index within bounds (like in C++)
    password += pool[array[i] % pool.length];
  }

  document.getElementById('password-display').textContent = password;

  // Calculate and show password strength
  showStrength(password, useUpper, useLower, useNumbers, useSymbols, length);
}

function showStrength(password, upper, lower, numbers, symbols, length) {
  // Score the password based on rules (like a simple scoring system)
  let score = 0;
  if (upper)   score++;
  if (lower)   score++;
  if (numbers) score++;
  if (symbols) score++;
  if (length >= 12) score++;
  if (length >= 20) score++;

  const bar   = document.getElementById('strength-bar');
  const label = document.getElementById('strength-label');

  // Map score to visual feedback
  // score 0-1 = weak, 2-3 = fair, 4-5 = strong, 6 = very strong
  const levels = [
    { pct: '15%',  color: '#E74C3C', text: 'Very Weak'  },
    { pct: '30%',  color: '#E74C3C', text: 'Weak'       },
    { pct: '45%',  color: '#F39C12', text: 'Fair'       },
    { pct: '60%',  color: '#F39C12', text: 'Moderate'   },
    { pct: '78%',  color: '#2ECC71', text: 'Strong'     },
    { pct: '90%',  color: '#2ECC71', text: 'Very Strong'},
    { pct: '100%', color: '#00D2FF', text: '🔒 Fortress' }
  ];

  const level = levels[Math.min(score, levels.length - 1)];
  bar.style.width      = level.pct;
  bar.style.background = level.color;
  label.textContent    = 'Strength: ' + level.text;
}


/* ============================================================
   UTILITY FUNCTIONS
   Reusable helpers — like utility functions in C++
============================================================ */

// Copy the text content of an output box to clipboard
function copyOutput(elementId) {
  const text = document.getElementById(elementId).textContent;
  
  if (text === 'Your converted text will appear here.' ||
      text === 'Formatted JSON will appear here.') {
    return;  // nothing to copy
  }

  // navigator.clipboard is the browser's clipboard API
  // .then() runs AFTER the copy is done (async/promise — like a future in C++)
  navigator.clipboard.writeText(text).then(function() {
    // Give visual feedback
    const el = document.getElementById(elementId);
    const original = el.textContent;
    el.textContent = '✓ Copied to clipboard!';
    setTimeout(function() {
      el.textContent = original;
    }, 1500);
  }).catch(function() {
    alert('Could not copy. Please select and copy manually.');
  });
}
