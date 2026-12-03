import { setupPart1 } from './part1.js';
import { setupPart2 } from './part2.js';

function init() {
  const resetPart1 = setupPart1();
  const resetPart2 = setupPart2();

  const resetAllBtn = document.getElementById('reset-page-btn');
  resetAllBtn.addEventListener('click', () => {
    resetPart1();
    resetPart2();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
