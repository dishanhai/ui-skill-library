// Plain script for file:// previews. Render a complete frame from elapsed seconds.
const EditorialMotion = (() => {
  const {sin, cos, PI} = Math;
  const tau = 2 * PI;
  const clamp = x => Math.max(0, Math.min(1, x));
  function ease(a, b, t) {
    const u = clamp((t - a) / (b - a));
    return u * u * (3 - 2 * u);
  }
  const pulse = (t, a, peak, b) => ease(a, peak, t) * (1 - ease(peak, b, t));

  // Twelve held drawings per half cycle. Never sample a random number per paint.
  function redraw(t, seed) {
    const f = Math.floor(t * 10 + 1e-8) * tau / 24;
    return .65 * sin(f * 5 + seed) + .35 * sin(f * 7 + 3 * seed);
  }

  // Sweep a variable-width nib along a centreline. Endpoints remain rounded.
  function pen(c, color, width, point, start = 0, end = 1, steps = 24) {
    if (end <= start) return;
    const path = new Path2D();
    const reverse = [];
    for (let i = 0; i <= steps; i++) {
      const u = start + (end - start) * i / steps;
      const [x,y] = point(u);
      const [a,b] = point(Math.max(0, u - .002));
      const [d,e] = point(Math.min(1, u + .002));
      const r = width * (.45 + .065 * sin(PI * u) + .025 * sin(tau * u));
      const normal = r / (Math.hypot(d-a, e-b) || 1);
      const dx = (b-e)*normal, dy = (d-a)*normal;
      path.lineTo(x+dx, y+dy);
      reverse.push([x-dx, y-dy]);
      if (i === 0 || i === steps) dot(c, color, x, y, r);
    }
    for (const p of reverse.reverse()) path.lineTo(...p);
    c.fillStyle = color;
    c.fill(path);
  }

  function dot(c, color, x, y, r) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fill();
  }

  // The four tips have independent lengths, off-axis bends and blunt nib ends.
  function glint(c, color, x, y, tips, tilt = 0, bend = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    c.fillStyle = color;
    c.beginPath();
    const lean = [.05 + bend, -.025, .038 - bend, -.032];
    for (let i = 0; i < 4; i++) {
      const r = tips[i], next = tips[(i + 1) % 4];
      const skew = lean[i] * r;
      if (!i) c.moveTo(skew - r*.029, -r*.97);
      c.quadraticCurveTo(skew, -r*1.065, skew + r*.029, -r*.97);
      c.bezierCurveTo(skew + r*.125, -r*.27, next*.27, -next*(.12 + lean[(i+1)%4]),
                      next*.97, next*(lean[(i+1)%4]-.029));
      c.rotate(PI / 2);
    }
    c.fill();
    c.restore();
  }
  function spark(c, color, x, y, r, amount) {
    const h = r * (1 + .14*amount), w = .78*r * (1 - .09*amount);
    glint(c, color, x, y, [h,w,h*.94,w*.92], amount*.08);
  }

  function thinking(c, t, {ink, clay}) {
    // A broad horizontal beat, a stronger vertical answer, then a quiet return.
    const beat = u => .32*pulse(u,0,.13,.27) - pulse(u,.11,.48,.88)
                    + .95*pulse(u,.65,1.03,1.52) - .68*pulse(u,1.38,1.72,2.15);
    const b = beat(t), held = ease(0,.19,t)*(1-ease(2.08,2.31,t));
    const line = seed => held*redraw(t,seed);
    const tip = (base,delay,k) => base*(1 + k*beat(t-delay)) + .55*line(delay*97);
    glint(c, clay, 0, 1 - b*1.35,
          [tip(48,0,.157),tip(43,.056,-.137),tip(47,.092,.15),tip(44,.031,-.124)],
          .063*b, .016*line(1));
    const rays = [
      [-33,-33,-8,-7],[-33,-21,-10,-4],[21,-32,5,-9],[29,-25,9,-8],
      [33,20,8,4],[23,32,10,13],[-31,27,-11,11],[-34,16,-9,4]
    ];
    rays.forEach(([x,y,dx,dy], i) => {
      const u = t - [0,.075,.105,.05,.04,.11,.085,.015][i];
      const first = (i%2 === 0);
      const erase = first ? [.21,.49,1.30,1.68] : [.78,1.04,1.77,2.11];
      const from = ease(erase[0],erase[1],u);
      const to = ease(erase[2],erase[3],u);
      const w = 3 + .22*line(i);
      const curve = s => [x*(1-.07*b) + dx*s + .6*line(i+2)*s,
                          y*(1+.07*b) + dy*s + .65*sin(PI*s)*line(i)];
      if (from < 1) pen(c, ink, w*(1-from**4), curve, from, 1, 8);
      if (to > 0) pen(c, ink, w*(1-(1-to)**4), curve, 0, to, 8);
    });
    spark(c, ink, 48,-48,10,beat(t-.085));
    spark(c, clay,-51,47,8,-beat(t-.11));
  }

  function flower(c, t, {clay}) {
    // Length and width trade places so the ink mass stays steady.
    const tips = [51,45,50,48,46,52,47,50,46,53,45,48];
    const widths = [12,14,10,13,12,11,10,13,10,14,13,14];
    const angles = [-3,24,56,84,113,144,179,205,235,263,292,325];
    const active = ease(0,.24,t)*(1-ease(1.91,2.30,t));
    const wave = u => -.35*pulse(u,0,.14,.33) + pulse(u,.14,.53,.97)
                    - .86*pulse(u,.7,1.19,1.61) + .43*pulse(u,1.37,1.72,2.09);
    c.rotate(.071*wave(t));
    dot(c,clay,0,0,16);
    angles.forEach((angle,i) => {
      const beat = wave(t - .038*(i%4));
      const k = 1 + .14*beat*cos(i*2.48) + .009*active*redraw(t,i);
      const h = tips[i]*k, w = widths[i]/(2*k);
      const cut = [1.4,-1.1,.9,-.6][i%4];
      c.save();
      c.rotate(angle*PI/180 + .041*beat*sin(i*2));
      c.beginPath();
      c.moveTo(-w*.69,-6);
      c.quadraticCurveTo(-w*.84,-h*.64,-w,-h-cut+1.8);
      c.quadraticCurveTo(-w-.05,-h-cut,-w+1.6,-h-cut);
      c.lineTo(w-1.4,-h+cut);
      c.quadraticCurveTo(w,-h+cut,w,-h+cut+1.7);
      c.quadraticCurveTo(w*.97,-h*.62,w*.7,-6);
      c.fill();
      c.restore();
    });
  }

  function syncing(c, t, {ink, clay, paper}) {
    const phase = tau*t/4.8;
    const angle = phase - .19*sin(phase) + .067*sin(2*phase);
    const drift = .7*sin(phase) + .3*sin(2*phase);
    const radius = 37.2 + .56*drift;
    spark(c, ink,-34,-43,10,sin(phase+.45));
    spark(c, clay,37,39,12,-drift);
    dot(c,ink,51,24,1.8);
    c.translate(0, .7 - 1.3*drift);
    c.rotate(-.433 + .039*drift);
    const orbit = a => [57.3*cos(a), 17.8*sin(a) + .6*cos(2*a)];
    const satellite = () => {
      const [x,y] = orbit(angle);
      dot(c, ink, x, y, 6.55 + 1.22*sin(angle));
    };
    const arc = u => orbit(PI*u);
    pen(c, ink, 2.85, u => orbit(PI*(1+u)),0,1,64);
    if (angle > PI) satellite();

    c.save();
    c.rotate(.03*sin(phase-.32));
    c.beginPath();
    for (let i=0; i<=96; i++) {
      const a = tau*i/96;
      const r = radius + .44*sin(3*a+.7) + .25*redraw(t,1)*cos(5*a);
      c.lineTo(r*cos(a), r*sin(a)*.998);
    }
    c.fillStyle = clay;
    c.fill();
    // Arced cuts sit in the planet, underneath the ink of the front ring.
    const cuts = [[-19,3,-26,4],[-26,15,-18,5.4],[-30,24,-9.5,5.4],[-27,29,-1,5]];
    cuts.forEach(([a,b,y,h],i) => {
      const shift = 1.3*sin(phase-.12*i) + .32*redraw(t,i);
      pen(c,paper,2.24+.14*redraw(t,i+1), u =>
        [a+(b-a)*u + shift, y - h*4*u*(1-u) - 1.6*u + .35*shift]);
    });
    c.restore();
    // Only clear where the ring crosses the disk. Its two joins must stay inked.
    pen(c, paper, 7, arc, .105, .895, 52);
    pen(c, ink, 3, arc, 0, 1, 64);
    if (angle <= PI) satellite();
  }

  function page(c, t, {ink,clay,paper}) {
    // s runs outwards from the spine, v down the leaf. The upper corner leads.
    const lift = ease(.115,.855,t);
    const recoil = pulse(t,.74,.89,1.11) - .19*pulse(t,1,1.13,1.32);
    const prep = pulse(t,0,.113,.25);
    const moving = sin(PI*lift);
    const line = seed => redraw(t,seed)*(moving+.55*recoil);
    const bend = (s,v) => -15 + 53*v - (14.4-2*v)*s*(2-s) + 1.3*s**4;
    const rest = (side,s,v) => [
      side*s*(45.4-.8*v + .38*line(side)),
      bend(s,v)+.45*s*line(v) - (side<0 ? 1.6*s**3*pulse(t,.84,.945,1.19) : 0)
    ];
    c.translate(-.75*moving,1 + .91*prep + 1.05*recoil);
    c.rotate(.021*prep - .029*moving + .013*recoil);
    function sheet(point, color, fill, weight) {
      const edges = [s=>point(s,0),v=>point(1,v),s=>point(1-s,1),v=>point(0,1-v)];
      if (fill) {
        c.beginPath();
        for (const edge of edges) for (let i=0;i<=24;i++) c.lineTo(...edge(i/24));
        c.fillStyle = fill;
        c.fill();
      }
      for (const edge of edges) pen(c,color,weight,edge);
    }
    function writing(point, color, reveal) {
      [.32,.54,.753].forEach((v,i) => {
        const part = ease(i*.065,.8+i*.065,reveal);
        if (!part) return;
        pen(c,color,2.52+.14*line(i),s=>point(.219+s*(.56-.018*(i%2)),v),0,part);
      });
    }
    for (const side of [-1,1]) {
      const base = s => [side*52.8*s, 45.4 - 12*s*(2-s) + 3.5*s**4 + .58*recoil*s];
      pen(c, ink, 3.7, base);
      pen(c, ink, 3.75, u=>[side*(52.8+1.35*u),base(1)[1]-55.4*u]);
      const point = (s,v) => rest(side,s,v);
      sheet(point,ink,null,3.42);
      writing(point, ink, 1);
    }
    if (lift>0 && lift<1) {
      const leaf = (s,v) => {
        const a = PI*lift + moving*(.20*s - .23*v);
        const [w,y] = rest(1,s,v);
        return [w*cos(a), y - sin(a)*s*(24-6*v+6*(1-s))];
      };
      // Keep the sheet opaque through the crossing. Retrace the ink on landing.
      const color = Math.min(ease(.0,.115,lift),1-ease(.896,1,lift));
      sheet(leaf,ink,paper,3.42);
      c.save();
      c.globalAlpha = color;
      sheet(leaf,clay,clay,3.42);
      c.restore();
      writing(leaf,ink,1-ease(.02,.34,lift)+ease(.68,1,lift));
    }
    spark(c,clay,-15-13*moving,-43 - 14*moving,8.1, moving-recoil);
    spark(c,ink,30,-54-5*moving,5.1, pulse(t,.21,.55,.91));
  }

  const renderers = {thinking, flower, syncing, page};
  function draw(ctx, name, seconds, palette) {
    const {width,height} = ctx.canvas;
    const scale = Math.min(width,height)/144;
    const period = name === 'syncing' ? 4.8 : 2.4;
    ctx.save();
    ctx.setTransform(scale,0,0,scale,width/2,height/2);
    ctx.fillStyle = palette.paper;
    ctx.fillRect(-width/(2*scale), -height/(2*scale), width/scale, height/scale);
    renderers[name](ctx, (seconds%period + period)%period, palette);
    ctx.restore();
  }
  return {draw};
})();
