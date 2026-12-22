// The WebGL and canvas renderers share the same 4 by 4 print screen.
export const toneOrder = [16,8,14,6, 5,12,2,10, 13,4,15,7, 1,9,3,11];

// Draw a continuous relief surface under a layer of individual ink particles.
// All geometry is projected before the screen-space thresholds are applied.
const vertex = `#version 300 es
uniform sampler2D relief;
uniform vec2 view;
uniform vec2 pointer;
uniform vec2 trail;
uniform float time;
uniform float wake;
uniform float calm;
uniform float resolution;
uniform int particleGrid;
out vec2 uv;

vec2 randomPair(vec2 p) {
  vec3 r = fract(p.xyx * vec3(.1031,.1030,.0973));
  r += dot(r,r.yzx + 33.33);
  return fract((r.xx+r.yz)*r.zy)-.5;
}

void main() {
  bool particle = particleGrid > 0;
  int cols = particle ? particleGrid : 161;
  vec2 cell = vec2(gl_VertexID % cols, gl_VertexID / cols);
  uv = cell / float(cols-1);
  float depth = textureLod(relief,uv,0.).r;
  vec2 pos = uv + view * vec2(.070,.049) * (max(depth,.6) - .70);
  float z = .8 - 1.6*depth;

  if (particle) {
    vec2 eyes = uv-vec2(.49,.38);
    float radius = length(eyes * vec2(1.06,.92));
    float agitation = 1.-smoothstep(.075,.245,radius);
    float proximity = 1.-smoothstep(.13,.245,distance(uv,pointer));
    float brush = 1.-smoothstep(.005,.162,distance(uv,trail));
    float strength = max(agitation*(1.-calm*proximity), wake*brush*.85);
    if (strength < .02) {
      gl_Position = vec4(2.,2.,2.,1.);
      gl_PointSize = 1.;
      return;
    }

    vec2 seeds = randomPair(cell);
    // Drift adjacent particles together. Distribute smaller fragments
    // independently along the current, including beyond the silhouette.
    vec2 phase = uv*29. + vec2(time*.86,-time*.67);
    vec2 flow = sin(phase + 2.3*cos(phase.yx + time*.26));
    float spin = time*(.58+seeds.x*.6);
    vec2 grain = mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*seeds;
    pos += strength*(flow*.021 + grain*.119);
    z = -.85 + .12*seeds.x;
    gl_PointSize = max(1.6, resolution/float(cols)*(1.14 + seeds.y*.6));
  }
  // Continue the shirt below the lowest corner on steep downward turns.
  float shoulder = smoothstep(.66,.95,uv.y);
  pos.x += (.5-pos.x) * shoulder*.051;
  pos.y += max(0.,pos.y-.84);
  pos.y /= 1.16;
  gl_Position = vec4((pos-.5)*vec2(2.,-2.),z,1.);
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D photo;
in vec2 uv;
out vec4 color;

void main() {
  vec4 sampleColor = textureLod(photo, uv, mix(1.05,2.7,smoothstep(.56,.78,uv.y)));
  if (sampleColor.a < .5) discard;
  float light = dot(sampleColor.rgb,vec3(.299,.587,.114));
  light = clamp(light*1.15-.045,0.,1.);
  float tone = light*(.78+.14*light);
  const int order[16] = int[16](${toneOrder.join(",")});
  ivec2 grid = ivec2(gl_FragCoord.xy*.5) % 4;
  float threshold = float(order[grid.x+grid.y*4])/17.;
  // Leave the paper visible between the ink dots.
  color = vec4(0., 0., 0., 1. - step(threshold,tone));
}`;

export type PortraitFrame = {
  x: number; y: number;
  u: number; v: number;
  trailU: number; trailV: number;
  wake: number; time: number; motion: number; calm: number;
};

export function createPrint(canvas: HTMLCanvasElement, photo: HTMLImageElement, relief: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: true, depth: true, powerPreference: "low-power" });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Portrait rendering unavailable", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return;
  }

  gl.useProgram(program);
  const uniform = (name: string) => gl.getUniformLocation(program,name);
  const view = uniform("view"), pointer = uniform("pointer"), trail = uniform("trail");
  const time = uniform("time"), wake = uniform("wake"), calm = uniform("calm");
  const particleGrid = uniform("particleGrid"), resolution = uniform("resolution");
  const textures = [photo, relief].map((image, i) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform1i(uniform(i ? "relief" : "photo"), i);
    return texture;
  });

  const indices = new Uint16Array(160 * 160 * 6);
  for (let y = 0; y < 160; y++) {
    for (let x = 0; x < 160; x++) {
      const i = y * 161 + x;
      indices.set([i, i+1, i+161, i+1, i+162, i+161], (y*160+x)*6);
    }
  }
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST);
  return {
    draw(f: PortraitFrame) {
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(view,f.x,f.y);
      gl.uniform2f(pointer,f.u,f.v);
      gl.uniform2f(trail,f.trailU,f.trailV);
      gl.uniform1f(time,f.time);
      gl.uniform1f(wake,f.wake);
      gl.uniform1f(calm,f.calm);
      gl.uniform1f(resolution,canvas.width);
      gl.uniform1i(particleGrid,0);
      gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
      if (f.motion) {
        const count = Math.min(440, Math.round(canvas.width/2));
        gl.uniform1i(particleGrid,count);
        gl.drawArrays(gl.POINTS,0,count*count);
      }
    },
    dispose() {
      textures.forEach(texture => gl.deleteTexture(texture));
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
