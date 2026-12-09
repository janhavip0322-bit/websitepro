const palettes = {
  sunny: [
    { name: 'Peach fizz', colors: ['#FF8A65', '#FFC857', '#F6E27F', '#A8D5A2', '#72B7B2'] },
    { name: 'Market day', colors: ['#F45B69', '#F9A03F', '#F9D56E', '#8FCB9B', '#4D9DE0'] },
    { name: 'Citrus club', colors: ['#FF6B6B', '#FFA62B', '#FFD93D', '#6BCB77', '#4D96FF'] }
  ],
  dreamy: [
    { name: 'Cloud nine', colors: ['#F7A8B8', '#E6B8E8', '#B8B8F3', '#A8DADC', '#C9E4DE'] },
    { name: 'Soft focus', colors: ['#EFAAC4', '#D6B5E8', '#A8A4E6', '#A6C8E8', '#B8E0D2'] },
    { name: 'Moon milk', colors: ['#F4B6C2', '#DCC6E0', '#B8C0FF', '#A9DEF9', '#D0F4DE'] }
  ],
  bold: [
    { name: 'Big energy', colors: ['#E84855', '#FF8C42', '#FFD166', '#06D6A0', '#118AB2'] },
    { name: 'Electric feel', colors: ['#FF4D6D', '#FF9F1C', '#FCEE09', '#70E000', '#4361EE'] },
    { name: 'Loud & lovely', colors: ['#FF006E', '#FB5607', '#FFBE0B', '#3A86FF', '#8338EC'] }
  ],
  earthy: [
    { name: 'Slow Sunday', colors: ['#C97B63', '#DDA15E', '#E9C46A', '#8A9A5B', '#526A5E'] },
    { name: 'Garden walk', colors: ['#B56576', '#E09F7D', '#F2CC8F', '#81A684', '#486A5D'] },
    { name: 'Clay & Clover', colors: ['#A44A3F', '#C98B5F', '#E2C275', '#8BA888', '#47746B'] }
  ]
};

const labels = { sunny: 'A little sunshine', dreamy: 'Floating on a cloud', bold: 'Turn the volume up', earthy: 'A slower kind of lovely', random: 'A happy little surprise' };
const swatches = document.querySelector('#swatches');
const paletteLabel = document.querySelector('#palette-label');
const paletteNumber = document.querySelector('#palette-number');
const statusMessage = document.querySelector('#status-message');
const moodButtons = [...document.querySelectorAll('.mood-chip')];
let mood = 'sunny';
let previousIndex = -1;
let number = 0;
let statusTimeout;

function renderPalette() {
  const options = mood === 'random'
    ? Object.values(palettes).flat()
    : palettes[mood];
  let index;
  do { index = Math.floor(Math.random() * options.length); } while (options.length > 1 && index === previousIndex);
  previousIndex = index;
  const palette = options[index];
  number += 1;
  paletteLabel.textContent = palette.name || labels[mood];
  paletteNumber.textContent = String(number).padStart(2, '0');
  swatches.replaceChildren(...palette.colors.map((color, i) => {
    const button = document.createElement('button');
    button.className = 'swatch';
    button.type = 'button';
    button.setAttribute('aria-label', `Copy ${color}, ${palette.name || labels[mood]} color ${i + 1}`);
    button.innerHTML = `<span class="swatch-color" style="background:${color}"></span><span class="swatch-meta"><span>${color}</span><small>↗ copy</small></span>`;
    button.addEventListener('click', () => copyColor(color));
    return button;
  }));
}

function setMood(nextMood) {
  mood = nextMood;
  previousIndex = -1;
  moodButtons.forEach((button) => {
    const selected = button.dataset.mood === mood;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderPalette();
}

async function copyColor(color) {
  try {
    await navigator.clipboard.writeText(color);
    announce(`${color} copied to clipboard!`);
  } catch {
    const input = document.createElement('textarea');
    input.value = color;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.append(input);
    input.select();
    const copied = document.execCommand('copy');
    input.remove();
    announce(copied ? `${color} copied to clipboard!` : `Your color is ${color}`);
  }
}

function announce(message) {
  statusMessage.textContent = message;
  window.clearTimeout(statusTimeout);
  statusTimeout = window.setTimeout(() => { statusMessage.textContent = ''; }, 2500);
}

moodButtons.forEach((button) => button.addEventListener('click', () => setMood(button.dataset.mood)));
document.querySelector('#shuffle-button').addEventListener('click', renderPalette);
renderPalette();
