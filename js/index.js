const fortune = [ "大吉", "  吉", "中吉", "小吉", "末吉" ]
const canvas = document.getElementById('Sky');
const Canvas = canvas.getContext("2d");
let roulette = 5;

function Sun(x, y) {
  Canvas.fillStyle = "#ff8838";
  Canvas.beginPath();
  Canvas.arc(x, y, 100, 0, Math.PI * 2);
  Canvas.fill()
}
//Sun(150,150)

function Roulette() {
  const value = Math.floor(Math.random() * 100)
  let index = 0
  if (value < 9) {
    index = 0
  }
  else if (value < 29) {
    index = 1
  }
  else if (value < 59) {
    index = 2
  }
  else if (value < 99) {
    index = 3
  }
  else {
    index = 4
  };
  return index
};

function writing(text, x, y, Color) {
  Canvas.fillStyle = Color;
  Canvas.font = "96pt Arial";
  Canvas.fillText(text, x - 130, y + 50);
};
//x 150 y 150

function check() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  canvas.height = H;
  canvas.width = W;
  if (H > W) {
    Canvas.clearRect(0, 0, canvas.width, canvas.height);
    canvas.style.backgroundColor = "";
    Canvas.fillStyle = "black";
    Canvas.font = "20pt Arial";
    Canvas.fillText("画面を横向きにしてください", W / 10, H / 2);
    return false;
  }
  else {
    Canvas.clearRect(0, 0, canvas.width, canvas.height);
    canvas.style.backgroundColor = "#57f1f68d";
    return true;
  };
};

async function AllExecution() {
  let CanStart = check();
  if (CanStart) {
    if (roulette !== 5) {
      for (let Y = canvas.height; Y > canvas.height / 2; Y -= 1) {
        Canvas.clearRect(0, 0, canvas.width, canvas.height);
        Sun(canvas.width / 2, Y);
        await new Promise(resolve => setTimeout(resolve, 10));
      };
      writing(fortune[ roulette ], canvas.width / 2, canvas.height / 2, "black")
    }
    else {

      writing("Click!", window.innerWidth / 2, window.innerHeight / 2, "red");
    };
  };
};

AllExecution()
window.addEventListener('orientationchange', AllExecution);
window.addEventListener('resize', AllExecution);
canvas.addEventListener('pointerdown', () => {
  if (window.innerWidth > window.innerHeight && roulette == 5) {
    roulette = Roulette();
  };
  AllExecution();
});
