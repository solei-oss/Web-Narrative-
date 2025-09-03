const s4 = (p) => {
    let x = 200, y = 200;
    let vx = 3, vy = 2.2;
    let r = 24;
  
    p.setup = () => {
      const c = p.createCanvas(400, 400);
      c.parent('sketch4');
      p.noStroke();
    };
  
    p.draw = () => {
      p.background(255, 250, 240);
  
      x += vx;
      y += vy;
      
      if (x < r || x > p.width - r) vx *= -1;
      if (y < r || y > p.height - r) vy *= -1;
  
      p.fill(40);
      p.ellipse(x, y, r * 2, r * 2);
    };
  };
  
  new p5(s4);  