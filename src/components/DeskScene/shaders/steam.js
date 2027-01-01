export const steamVertex = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 bent = position;
    bent.x += sin(uv.y * 5.0 - uTime * 1.6) * 0.14 * uv.y;

    // Billboard: keep the plane facing the camera.
    vec4 centre = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    gl_Position = projectionMatrix * (centre + vec4(bent.xy, 0.0, 0.0));
  }
`;

export const steamFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0)), f.x),
      f.y
    );
  }

  void main() {
    vec2 flow = vec2(vUv.x * 3.0, vUv.y * 3.5 - uTime * 0.8);
    float smoke = noise(flow) * 0.65 + noise(flow * 2.3) * 0.35;
    float column = smoothstep(0.5, 0.1, abs(vUv.x - 0.5));
    float fade = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.45, vUv.y);
    gl_FragColor = vec4(uColor, smoothstep(0.35, 0.85, smoke) * column * fade * 0.55);
    #include <colorspace_fragment>
  }
`;
