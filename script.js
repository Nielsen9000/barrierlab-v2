(function() {
  const section = document.getElementById('barrier-scroll');
  if (!section) return;

  const wrapper = section.querySelector('.barrier-scroll-wrapper');
  const textElements = section.querySelectorAll('.scroll-text');
  const imageElements = section.querySelectorAll('.scroll-image');
  const progressDots = section.querySelectorAll('.scroll-progress-dot');
  const totalStages = 5;

  let currentStage = 1;

  function updateStage(stage) {
    if (stage === currentStage) return;
    currentStage = stage;

    textElements.forEach(el => {
      el.classList.toggle('scroll-text-active',
        parseInt(el.dataset.stage) === stage);
    });

    imageElements.forEach(el => {
      el.classList.toggle('scroll-image-active',
        parseInt(el.dataset.stage) === stage);
    });

    progressDots.forEach(el => {
      el.classList.toggle('active',
        parseInt(el.dataset.stage) === stage);
    });
  }

  function handleScroll() {
    const rect = wrapper.getBoundingClientRect();
    const wrapperHeight = rect.height;
    const viewportHeight = window.innerHeight;

    // Calculate scroll progress through the wrapper
    const scrolled = -rect.top;
    const scrollable = wrapperHeight - viewportHeight;
    const progress = Math.max(0, Math.min(1, scrolled / scrollable));

    // Map progress to stage (1-5)
    const stage = Math.min(totalStages, Math.floor(progress * totalStages) + 1);

    updateStage(stage);
  }

  // Use requestAnimationFrame for smooth scroll handling
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Initial check
  handleScroll();
})();
