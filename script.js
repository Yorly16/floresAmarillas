onload = () => {
  document.body.classList.remove("container");
  
  // Añadir funcionalidad al botón de reproducción
  const playButton = document.getElementById('playButton');
  const audio = document.getElementById('musicaFondo');
  
  playButton.addEventListener('click', () => {
    if (audio.paused) {
      audio.play();
      playButton.textContent = 'Pause ';
    } else {
      audio.pause();
      playButton.textContent = ' Play ♫';
    }
  });
};