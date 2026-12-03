// Exercises 7 to 12: Mouse Events, Inputs, Forms & Image Switcher

const IMAGES = [
  {
    src: '/src/assets/images/lab_botanical_study_1796260257205.jpg',
    alt: 'Botanical glass conservatory with ferns',
    caption: 'Image 1: Botanical Conservatory'
  },
  {
    src: '/src/assets/images/lab_coastal_horizon_1796260261288.jpg',
    alt: 'Misty ocean coastline with dark stones',
    caption: 'Image 2: Coastal Horizon'
  },
  {
    src: '/src/assets/images/lab_modern_library_1796260258692.jpg',
    alt: 'Modern university library atrium',
    caption: 'Image 3: University Atrium'
  }
];

export function setupPart2() {
  // 7. Respond to mouse events
  const mouseArea = document.getElementById('mouse-area');

  mouseArea.addEventListener('mouseover', () => {
    mouseArea.classList.add('is-hovered');
    mouseArea.textContent = 'Mouse is hovering over the box';
  });

  mouseArea.addEventListener('mouseout', () => {
    mouseArea.classList.remove('is-hovered', 'is-pressed');
    mouseArea.textContent = 'Move your mouse over or click this box';
  });

  mouseArea.addEventListener('mousedown', () => {
    mouseArea.classList.add('is-pressed');
    mouseArea.textContent = 'Mouse button pressed down!';
  });

  mouseArea.addEventListener('mouseup', () => {
    mouseArea.classList.remove('is-pressed');
    mouseArea.textContent = 'Mouse button released';
  });

  // 8. Retrieve information entered into text boxes
  const nameInput = document.getElementById('name-input');
  const btnReadName = document.getElementById('btn-read-name');
  const nameOutput = document.getElementById('name-output');

  btnReadName.addEventListener('click', () => {
    const value = nameInput.value.trim();
    if (value === '') {
      nameOutput.textContent = 'Please enter a name first.';
    } else {
      nameOutput.textContent = `Hello, ${value}!`;
    }
  });

  // 9. Display selected options from drop-down lists
  const courseSelect = document.getElementById('course-select');
  const selectOutput = document.getElementById('select-output');

  courseSelect.addEventListener('change', () => {
    if (courseSelect.value === '') {
      selectOutput.textContent = 'Selected option: None';
    } else {
      const selectedText = courseSelect.options[courseSelect.selectedIndex].text;
      selectOutput.textContent = `Selected option: ${selectedText} (${courseSelect.value})`;
    }
  });

  // 10. Validate simple form entries
  const validationForm = document.getElementById('validation-form');
  const formUsername = document.getElementById('form-username');
  const formEmail = document.getElementById('form-email');
  const formFeedback = document.getElementById('form-feedback');

  validationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = formUsername.value.trim();
    const email = formEmail.value.trim();

    if (name === '') {
      formFeedback.textContent = 'Error: Name is required.';
      formFeedback.className = 'text-sm font-medium text-red-600';
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      formFeedback.textContent = 'Error: Please enter a valid email address.';
      formFeedback.className = 'text-sm font-medium text-red-600';
      return;
    }

    formFeedback.textContent = `Success! Form validated for ${name} (${email}).`;
    formFeedback.className = 'text-sm font-medium text-green-700';
  });

  // 11. Display information dynamically without reloading the webpage
  const dynamicForm = document.getElementById('dynamic-form');
  const taskInput = document.getElementById('task-input');
  const dynamicList = document.getElementById('dynamic-list');

  dynamicForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = taskInput.value.trim();
    if (text === '') return;

    const li = document.createElement('li');
    li.textContent = text;
    dynamicList.appendChild(li);
    taskInput.value = '';
  });

  // 12. Create a simple image-changing interaction
  const galleryImg = document.getElementById('gallery-img');
  const galleryCaption = document.getElementById('gallery-caption');
  const btnPrevImg = document.getElementById('btn-prev-img');
  const btnNextImg = document.getElementById('btn-next-img');
  let imageIndex = 0;

  function updateImage(index) {
    imageIndex = (index + IMAGES.length) % IMAGES.length;
    galleryImg.src = IMAGES[imageIndex].src;
    galleryImg.alt = IMAGES[imageIndex].alt;
    galleryCaption.textContent = IMAGES[imageIndex].caption;
  }

  btnPrevImg.addEventListener('click', () => {
    updateImage(imageIndex - 1);
  });

  btnNextImg.addEventListener('click', () => {
    updateImage(imageIndex + 1);
  });

  return function resetPart2() {
    mouseArea.classList.remove('is-hovered', 'is-pressed');
    mouseArea.textContent = 'Move your mouse over or click this box';
    nameInput.value = '';
    nameOutput.textContent = 'Your entered text will appear here.';
    courseSelect.value = '';
    selectOutput.textContent = 'Selected option: None';
    validationForm.reset();
    formFeedback.textContent = '';
    taskInput.value = '';
    dynamicList.innerHTML = '<li>Sample dynamic item</li>';
    updateImage(0);
  };
}
