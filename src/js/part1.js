// Exercises 1 to 6: Basic DOM & Click Interactions

export function setupPart1() {
  // 1. Respond to button clicks
  const btnClick = document.getElementById('btn-click');
  const clickCountText = document.getElementById('click-count');
  let clicks = 0;

  btnClick.addEventListener('click', () => {
    clicks += 1;
    clickCountText.textContent = String(clicks);
  });

  // 2. Display messages using JavaScript
  const btnShowMsg = document.getElementById('btn-show-msg');
  const btnClearMsg = document.getElementById('btn-clear-msg');
  const msgOutput = document.getElementById('msg-output');

  btnShowMsg.addEventListener('click', () => {
    msgOutput.textContent = 'Hello! This message was displayed using JavaScript.';
  });

  btnClearMsg.addEventListener('click', () => {
    msgOutput.textContent = 'Message will appear here.';
  });

  // 3. Change text displayed on a webpage
  const changeableText = document.getElementById('changeable-text');
  const btnChangeText = document.getElementById('btn-change-text');
  const btnResetText = document.getElementById('btn-reset-text');

  btnChangeText.addEventListener('click', () => {
    changeableText.textContent = 'The text has now been changed by JavaScript!';
  });

  btnResetText.addEventListener('click', () => {
    changeableText.textContent = 'This is the original paragraph text.';
  });

  // 4. Change the background colour of a webpage
  const bgButtons = document.querySelectorAll('.bg-btn');
  const bgLabel = document.getElementById('bg-label');

  bgButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const color = button.getAttribute('data-color') || '#f3f4f6';
      document.body.style.backgroundColor = color;
      bgLabel.textContent = color;
    });
  });

  // 5. Show and hide webpage content
  const btnToggleContent = document.getElementById('btn-toggle-content');
  const hiddenBox = document.getElementById('hidden-box');

  btnToggleContent.addEventListener('click', () => {
    const isHidden = hiddenBox.classList.toggle('hidden');
    btnToggleContent.textContent = isHidden ? 'Show Content' : 'Hide Content';
  });

  // 6. Display and hide passwords
  const passwordField = document.getElementById('password-field');
  const btnTogglePassword = document.getElementById('btn-toggle-password');

  btnTogglePassword.addEventListener('click', () => {
    if (passwordField.type === 'password') {
      passwordField.type = 'text';
      btnTogglePassword.textContent = 'Hide';
    } else {
      passwordField.type = 'password';
      btnTogglePassword.textContent = 'Show';
    }
  });

  return function resetPart1() {
    clicks = 0;
    clickCountText.textContent = '0';
    msgOutput.textContent = 'Message will appear here.';
    changeableText.textContent = 'This is the original paragraph text.';
    document.body.style.backgroundColor = '#f3f4f6';
    bgLabel.textContent = '#f3f4f6';
    hiddenBox.classList.add('hidden');
    btnToggleContent.textContent = 'Show Content';
    passwordField.type = 'password';
    passwordField.value = 'Student123';
    btnTogglePassword.textContent = 'Show';
  };
}
