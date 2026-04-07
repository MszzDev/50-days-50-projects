// Array contendo os IDs dos elementos de áudio definidos no HTML
const sounds = ["applause", "boo", "gasp", "tada", "victory", "wrong"];

sounds.forEach((sound) => {
  // Cria um elemento de botão dinamicamente para cada som
  const btn = document.createElement("button");
  btn.classList.add("btn");

  btn.innerText = sound;

  btn.addEventListener("click", () => {
    /**
     * Chamar stopSongs() antes de .play() é crucial para que
     * os sons não se sobreponham caso o usuário clique rápido.
     */
    stopSongs();

    document.getElementById(sound).play();
  });

  document.getElementById("buttons").appendChild(btn);
});

function stopSongs() {
  sounds.forEach((sound) => {
    const song = document.getElementById(sound);

    /**
     * A API de áudio não possui um método .stop().
     * O padrão de engenharia é pausar o áudio e resetar
     * o tempo de reprodução (currentTime) para zero.
     */
    song.pause();
    song.currentTime = 0;
  });
}
