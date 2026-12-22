type Point = [number, number];

// A turn can bring any of the back edges past the front face. The convex
// hull of all eight projected corners is the visible outline of the box.
function silhouette(points: Point[]) {
  const sorted = [...points].sort(([x,y],[u,v]) => x-u || y-v);
  function chain(vertices: Point[]) {
    const result: Point[] = [];
    for (const p of vertices) {
      while (result.length > 1) {
        const a = result[result.length-2], b = result[result.length-1];
        if ((b[0]-a[0])*(p[1]-a[1]) > (b[1]-a[1])*(p[0]-a[0])) break;
        result.pop();
      }
      result.push(p);
    }
    result.pop();
    return result;
  }
  return [...chain(sorted), ...chain(sorted.reverse())];
}

export function projectFrame(w: number, h: number, yaw: number, pitch: number) {
  const portrait = h > w;
  const [halfWidth,halfHeight,depth] = portrait ? [1.25,1.9,1] : [1.8,1.05,1.25];
  const distance = (w < 768 ? 13.5 : 8) - .18;
  const focal = h / (2 * Math.tan(Math.PI/12));
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const cx = Math.cos(pitch), sx = Math.sin(pitch);

  function project(x: number, y: number, z: number): Point {
    const rotatedZ = z*cy - x*sy;
    const scale = focal / (distance - rotatedZ*cx + y*sx);
    return [w/2 + (x*cy + z*sy)*scale, h/2 + (.1 + y*cx + rotatedZ*sx)*scale];
  }
  const face = (z: number) => [
    project(-halfWidth,-halfHeight,z), project(halfWidth,-halfHeight,z),
    project(halfWidth,halfHeight,z), project(-halfWidth,halfHeight,z),
  ];
  const front = face(depth), back = face(-depth);
  const outline = [front,back].map(points => "M" + points.join("L") + "Z").join("");
  const wire = outline + front.map((pt,i) => "M" + pt + "L" + back[i]).join("");
  const clip = silhouette([...front,...back]).map(([x,y]) => x + "px " + y + "px").join(",");

  // Attach the nameplate to the upper left corner in the same projection.
  const [x,y] = front[0];
  const [rightX,rightY] = project(.34 - halfWidth,-halfHeight,depth);
  const [upX,upY] = project(-halfWidth,-halfHeight - .078,depth);
  const matrix = [(rightX-x)/100, (rightY-y)/100, (x-upX)/23, (y-upY)/23, x, y];
  return { wire, clip: "polygon(" + clip + ")", label: "matrix(" + matrix.join(",") + ")" };
}
