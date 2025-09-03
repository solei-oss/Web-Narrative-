const s3 = (p) => {
let x=150;
let y=200;
  
    p.setup = () => {
      const c = p.createCanvas(400, 400);
      c.parent('sketch3');
    };
  
    p.draw = () => {
      p.background(10, 50);
      x=x+random (-15,20);
      y=y+random(-15,20);
      p.fill(90, 100, 100);
      p.stroke(90, 100, 100);
      p.strokeWeight(2);
      p.circle(x, 500, 60);
      p.circle(x, y, 80);
      p.circle(500, y, 100);
  
      p.stroke (20, 60, 80);
      p.strokeWeight (1);
  
      p.line (-40, -40, 800, 800);
      p.line (800, 800, -4, 40);
      p.line (800, 800, -4, -40);
      p.line (800, 800, -8, 80);
      p.line (800, 800, 8, -80);
      p.line (800, 800, -16, 150);
      p.line (800, 800, 4, -200);

      p.stroke (2, 95, 95);
      p.strokeWeight (.5);
      p.line (1, 700, 700, 1);
      p.line (700,1, -80, 750);
      p.line (700, 1, 2, 730);
  
      p.fill (0,60,0);
      p.square (650, 0, 5001)
    };
  };
  
  new p5(s3);
  