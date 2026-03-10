() => {
  const body = document.body;
  const html = document.documentElement;

  const width = Math.max(
    body.scrollWidth,
    body.offsetWidth,
    body.clientWidth,
    html.scrollWidth,
  );
  const height = Math.max(
    body.scrollHeight,
    body.offsetHeight,
    body.clientHeight,
    html.scrollHeight,
  );

  // Measure slide container directly (matches webapp's measureContentDimensions)
  const slideContainer = document.querySelector('.slide-container')
    || body.firstElementChild
    || body;
  const containerWidth = slideContainer.offsetWidth;
  const containerHeight = slideContainer.offsetHeight;

  return { width, height, containerWidth, containerHeight };
}

