const c = document.querySelector('canvas'), ctx = c.getContext('2d');

function draw() {
  let w = c.clientWidth, h = c.clientHeight;
  c.width = w * 2;
  c.height = h * 2;
  ctx.scale(2, 2);

  for (let i = 0; i < 42; i++) {
    for (let x = 0; x < w; x += 5) {
      let u = x / w, t = i / 42, y = h * (.87 + .085 * Math.sin(10 * u + t * 3) + .15 * t - .59 * Math.pow(u, 4) + .08 * Math.cos(13 * u) * t);
      ctx.fillStyle = 'rgba(57,213,221,' + (.10 + .48 * Math.pow(Math.cos(t * 4 + u * 5), 2)) + ')';
      ctx.fillRect(x, y, 1.35, 1.35);
    }
  }
}

draw();
window.addEventListener('resize', draw);
