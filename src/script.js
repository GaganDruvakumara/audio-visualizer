const file = document.getElementById("file");
const audio = document.getElementById("audio");
const canvas = document.getElementById("canvas");
const sandCanvas = document.getElementById("sandCanvas");
const ctx = canvas.getContext("2d");
const ctxSand = document.getElementById("sandCanvas").getContext("2d");

let audioCtx;
let data;
let analyser;

canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;
ctx.fillStyle = "#e2b57a";
ctxSand.fillStyle = "#e2b57a";
ctxSand.fillRect(0, 0, sandCanvas.width, sandCanvas.height);

file.onchange = () => {
    if (!file.files.length) return;
    audio.src = URL.createObjectURL(file.files[0]);
};

audio.onplay = () => {
    if (!audioCtx) {
        audioCtx = new AudioContext();
        const source = audioCtx.createMediaElementSource(audio);
        analyser = audioCtx.createAnalyser();
        source.connect(analyser);
        analyser.connect(audioCtx.destination);
        analyser.fftSize = 16384;
        data = new Uint8Array(analyser.frequencyBinCount);
        draw();
    }
    audioCtx.resume();
};

function draw() {
    analyser.getByteFrequencyData(data);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const barWidth = canvas.width / data.length;

    for (let i = 0; i < data.length; i++) {
        const height = data[i];
        ctx.fillRect(i * barWidth, canvas.height - height, Math.ceil(barWidth), 2);
    }
    requestAnimationFrame(draw);
}
