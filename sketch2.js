const s2 = (p) => {
    p.setup = () => {
      const c = p.createCanvas(400, 400);
      c.parent('sketch2');
      p.noStroke();
    };
  
    p.draw = () => {
      p.background(255, 230, 245, 30);
      for (let i = 0; i < 5; i++) {
        p.fill(p.random(255), p.random(255), p.random(255), 150);
        const x = p.random(p.width);
        const y = p.random(p.height);
        const r = p.random(10, 40);
        p.ellipse(x, y, r, r);
      }
    };
  };

  new p5(s2);
  