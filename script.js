const drumPads = document.getElementsByClassName('drum-pad');
const display = document.getElementById('display');

Array.from(drumPads).forEach((pad) => {
  pad.addEventListener('click', () => {
    const audio = pad.getElementsByClassName('clip')[0];
    display.innerText = audio.parentElement.getAttribute('id');
    audio.play();
  });
});

// keyboard support
document.addEventListener('keydown', (event) => {
  const key = event.key.toUpperCase();

  const audio = document.getElementById(key);
  if (audio) {
    display.innerText = audio.parentElement.getAttribute('id');
    audio.play();
  } else {
    display.innerText = 'wrong choice';
  }
});
