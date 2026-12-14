// Three arrangements of one beveled plate, with a shared indexed mesh.
(() => {
  const canvas = document.querySelector('#kinetic');
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, powerPreference: 'low-power' });
  if (!gl) return;

  const vertex = `
    attribute vec3 point;
    attribute vec3 normal;
    attribute float plate;
    uniform vec3 turns;
    uniform float time; uniform mediump float spread;
    uniform mediump int model;
    varying vec3 N, P;
    varying float ao, facet, depth;
    const float tau = 6.2831853;
    mat2 rot(float v) {
      float c=cos(v), s=sin(v);
      return mat2(c,s,-s,c);
    }
    vec3 knot(float t) {
      float r = 0.62 + .21*cos(t*3.);
      return vec3(r*cos(t*2.), r*sin(t*2.), .36*sin(t*3.));
    }
    void main() {
      float t = tau * plate;
      vec3 x, y, z, center, size;
      if(model == 0) {
        float a = t + time*.14;
        float twist = t*1.5 + time*.49 + .7;
        center = vec3(.72*cos(a), .72*sin(a), .215*sin(3.*a + time*.55));
        x = vec3(cos(a),sin(a),0.);
        z = normalize(vec3(-.72*sin(a),.72*cos(a),.645*cos(3.*a + time*.55)));
        y = cross(z,x);
        vec3 u = x*cos(twist) + y*sin(twist);
        y = cross(z,u);
        x = u;
        size = vec3(.475,.244,.020);
      } else if (model == 1) {
        float a = t + time*.17;
        center = knot(a);
        z = normalize(knot(a+.01)-knot(a-.01));
        x = normalize(cross(z,vec3(0.,0.,1.)));
        y = cross(z,x);
        size = vec3(.243,.246,.034);
      } else {
        float h = plate * 2. - .98958;
        float a = 3.6*h + time*.47;
        center = vec3(0.,h*.96,0.);
        x = vec3(cos(a),0.,sin(a));
        z = vec3(0.,1.,0.);
        y = cross(z,x);
        size = vec3(1.12,.71,.008)*vec3(vec2(sqrt(1.-h*h)),1.);
      }
      float gap = smoothstep(0.,1.,spread);
      vec3 pos = center*(1.+.46*gap) + mat3(x,y,z)*(size*point)*(1.-gap);
      vec3 n = mat3(x,y,z)*normal;
      depth=length(point.xy);
      facet = abs(normal.z);
      ao = (1.-.54*facet)*(.69+.31*dot(normalize(pos),n));
      pos.yz *= rot(turns.x);
      n.yz *= rot(turns.x);
      pos.xz *= rot(turns.y);
      n.xz *= rot(turns.y);
      pos.xy *= rot(turns.z);
      n.xy *= rot(turns.z);
      P = pos;
      N = n;
      float w = 1.-pos.z*.106;
      gl_Position = vec4(pos.xy*.77, -.35*pos.z, w);
    }`;
  const fragment = `
    precision mediump float;
    uniform mediump int model;
    varying vec3 N, P;
    varying float ao, facet, depth;
    uniform float spread;
    float stripe(float d, float w) {
      return 1.-smoothstep(w*.42,w,abs(d));
    }
    void main() {
      vec3 n = normalize(N);
      vec3 view = normalize(vec3(0.,0.,9.5)-P);
      vec3 r = reflect(-view,n);
      float f = pow(1.-abs(dot(view,n)),3.);
      float key = max(0.,dot(n,normalize(vec3(-.5,.93,.55))));
      float back = max(0.,dot(n,normalize(vec3(.85,.62,-.3))));
      float light = ao*mix(1.,smoothstep(.28,1.,depth),facet)*(.53+key*.56+back*.47+P.y*.21+P.z*.17);
      vec3 color = mix(vec3(.09,.012,.009),vec3(1.,.217,.034),smoothstep(.04,.47,light));
      color = mix(color,vec3(1.,.35,.098),smoothstep(.45,1.12,light));
      float panel = stripe(r.y+r.x*.33-.59,.22)*smoothstep(-.1,.6,-r.x);
      float rim = stripe(r.x-r.y*.32-.77,.15)*smoothstep(-.8,.3,r.y);
      float edge = stripe(r.y-.85,.055);
      float soft = pow(max(0.,dot(r,normalize(vec3(-.6,.5,1.)))),12.);
      color += (vec3(1.,.87,.69)*(.7*panel+.69*rim+.46*edge+.45*soft)+vec3(1.,.4,.05)*f*.93)*ao;
      color += vec3(.14,.03,0.)*smoothstep(.2,1.,P.z) * (1.-facet);
      if (model == 1) color = vec3(.17*color.r+.55*color.b, .24*color.r+.66*color.g, color.r);
      if (model == 2) color = vec3(.015*color.r+.65*color.b, .53*color.r+.53*color.g, .31*color.r+.77*color.g);
      gl_FragColor = vec4(color,1.)*(1.-spread*spread);
    }`;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  const program = gl.createProgram();
  compile(gl.VERTEX_SHADER, vertex);
  compile(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const vertices = [], indices = [];
  const count = 96, edges = 48;
  // Cross-section from the back face around the rim to the front face.
  const profile = [[0,-1,0,-1],[.96,-1,0,-1],[.988,-.9,.7,-.71],[1,-.63,1,0],
    [1,.63,1,0],[.988,.9,.7,.71],[.96,1,0,1],[0,1,0,1]];
  for (let i=0; i<count; i++) {
    profile.forEach(([radius,height,n,h], j) => {
      for (let k=0; k<edges; k++) {
        const a=k*2*Math.PI/edges;
        const c=Math.cos(a), s=Math.sin(a);
        const index=vertices.length/7;
        vertices.push(radius*c,radius*s,height,n*c,n*s,h,i/count);
        if (j>0) {
          const next = k===edges-1 ? index-edges+1 : index+1;
          indices.push(index-edges,next-edges,next,index-edges,next,index);
        }
      }
    });
  }
  function buffer(type, data) {
    gl.bindBuffer(type,gl.createBuffer());
    gl.bufferData(type,data,gl.STATIC_DRAW);
  }
  buffer(gl.ARRAY_BUFFER,new Float32Array(vertices));
  buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices));
  ['point','normal','plate'].forEach((name,i) => {
    const loc = gl.getAttribLocation(program,name);
    gl.vertexAttribPointer(loc, i===2 ? 1 : 3,gl.FLOAT,false,28,i*12);
    gl.enableVertexAttribArray(loc);
  });
  gl.enable(gl.DEPTH_TEST);
  const uniform = name => gl.getUniformLocation(program,name);
  const turns=uniform('turns'), time=uniform('time'), model=uniform('model'), spread=uniform('spread');
  const stage = canvas.closest('.cover');
  let seconds=0, pitch=0, yaw=0, index=Number(stage.dataset.slide), transition=0;
  function draw() {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(turns,.41+pitch+.12*Math.sin(seconds*.67),.31+yaw+.16*Math.sin(seconds*.43),-.43);
    gl.uniform1f(time,seconds);
    gl.uniform1i(model,index);
    gl.uniform1f(spread,transition);
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
  }
  new ResizeObserver(() => {
    const size=Math.min(1280,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)));
    canvas.width=canvas.height=size;
    gl.viewport(0,0,size,size);
    draw();
    canvas.classList.add('ready');
    canvas.parentNode.classList.add('enhanced');
  }).observe(canvas);

  const pause = stage.querySelector('#pause');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let rotating = !reduce.matches, visible = false, frame, last = 0;
  let drag, speed = 0, next = index, switching = false;

  function animate(now) {
    if (!visible || document.hidden || gl.isContextLost()) return;
    const dt = Math.min((now - last) / 1000, .06);
    if (dt > .03) {
      last = now;
      if (rotating && !drag) {
        seconds += dt;
        yaw += speed * dt;
        speed *= Math.exp(-3.6*dt);
      }
      if (switching) {
        transition += (index === next ? -1 : 1) * dt * 4;
        if (transition >= 1) {
          transition = 1;
          index = next;
          yaw = pitch = seconds = speed = 0;
        } else if (transition <= 0) {
          transition = 0;
          switching = false;
        }
      }
      draw();
    }
    if (rotating || switching) frame = requestAnimationFrame(animate);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) {
      draw();
      if (rotating || switching) frame = requestAnimationFrame(animate);
    }
  }
  function play(value) {
    rotating = value;
    pause.setAttribute('aria-pressed', !rotating);
    stage.classList.toggle('paused', !rotating);
    refresh();
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(canvas);
  pause.hidden = false;
  stage.querySelector('.drag').hidden = false;
  pause.addEventListener('click', () => play(!rotating));
  reduce.addEventListener('change', () => play(!reduce.matches));
  document.addEventListener('visibilitychange', refresh);
  canvas.addEventListener('webglcontextlost', () => {
    canvas.classList.remove('ready');
    canvas.parentNode.classList.remove('enhanced');
    pause.hidden = stage.querySelector('.drag').hidden = true;
  });
  stage.addEventListener('sculpture', event => {
    next = event.detail;
    if (rotating) switching = true;
    else {
      index = next;
      switching = false;
      yaw = pitch = speed = transition = seconds = 0;
    }
    refresh();
  });
  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    drag = event;
    speed = 0;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const scale = 5 / canvas.clientWidth;
    const delta = (event.clientX - drag.clientX) * scale;
    speed = Math.max(-5,Math.min(5,delta * 1000 / Math.max(8,event.timeStamp - drag.timeStamp)));
    yaw -= delta;
    pitch += (event.clientY - drag.clientY) * scale;
    drag = event;
    if (!rotating) draw();
  });
  canvas.addEventListener('lostpointercapture', () => { drag = null; speed *= -1; });
  play(!reduce.matches);
})();
