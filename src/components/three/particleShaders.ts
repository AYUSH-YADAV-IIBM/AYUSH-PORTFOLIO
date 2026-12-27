export const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uPixelRatio;
  uniform float uPointSize;
  uniform vec3 uMouse3D;
  uniform float uMouseActive;
  uniform float uIntro;
  uniform float uPulse;
  uniform float uReducedMotion;

  attribute vec3 aPosTorus;
  attribute vec3 aPosShield;
  attribute vec3 aPosLattice;
  attribute float aScale;
  attribute float aSeed;
  attribute float aColorMix;

  varying float vColorMix;
  varying float vAlpha;
  varying float vHoverGlow;

  // Smooth morph between 4 distinct 3D geometries based on scroll progress [0..1]
  vec3 getMorphedPosition(float m) {
    if (m < 0.333) {
      float t = smoothstep(0.0, 0.333, m);
      return mix(position, aPosTorus, t);
    } else if (m < 0.666) {
      float t = smoothstep(0.333, 0.666, m);
      return mix(aPosTorus, aPosShield, t);
    } else {
      float t = smoothstep(0.666, 1.0, m);
      return mix(aPosShield, aPosLattice, t);
    }
  }

  void main() {
    vec3 pos = getMorphedPosition(uMorph);

    float motionAmp = mix(1.0, 0.12, uReducedMotion);

    // Subtle organic breathing & digital drift
    float wave = sin(uTime * 0.9 + aSeed * 6.2831 + pos.y * 1.4) * 0.045 * motionAmp;
    float waveX = cos(uTime * 0.7 + aSeed * 9.1 + pos.z * 1.2) * 0.03 * motionAmp;
    pos += normalize(pos + vec3(0.0001)) * wave;
    pos.x += waveX;

    // Intro activation expansion
    float introScale = mix(0.35, 1.0, smoothstep(0.0, 1.0, uIntro));
    pos *= introScale;

    // Interactive click explosion & reconstruction pulse
    vec3 explodeDir = normalize(pos + vec3((aSeed - 0.5) * 0.5, (aColorMix - 0.5) * 0.5, 0.12));
    pos += explodeDir * uPulse * (0.85 + aSeed * 1.45) * motionAmp;

    // Interactive cursor repulsion in 3D space
    vec3 toParticle = pos - uMouse3D;
    float dist = length(toParticle);
    float radius = 1.35;
    float influence = smoothstep(radius, 0.0, dist) * uMouseActive;
    vec3 disperseDir = normalize(toParticle + vec3(0.0, 0.0, 0.001));
    pos += disperseDir * influence * 0.62;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depthFade = clamp(1.25 - (-mvPosition.z - 2.8) * 0.13, 0.25, 1.0);
    float size = uPointSize * aScale * (1.0 + influence * 0.55 + uPulse * 0.45) * uPixelRatio;
    gl_PointSize = clamp(size * (5.2 / max(-mvPosition.z, 1.2)), 1.0, 26.0);

    vColorMix = aColorMix;
    vHoverGlow = max(influence, uPulse * 0.65);
    vAlpha = depthFade * (0.55 + 0.45 * smoothstep(0.0, 0.6, uIntro));
  }
`;

export const particleFragmentShader = /* glsl */ `
  varying float vColorMix;
  varying float vAlpha;
  varying float vHoverGlow;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Soft glowing core with crisp center
    float core = smoothstep(0.5, 0.02, d);
    float hotCenter = smoothstep(0.24, 0.0, d);

    vec3 whiteCol = vec3(0.96, 0.98, 1.0);
    vec3 electricBlue = vec3(0.23, 0.51, 0.96);
    vec3 cyanAccent = vec3(0.22, 0.74, 0.97);

    vec3 baseColor = mix(whiteCol, electricBlue, smoothstep(0.18, 0.78, vColorMix));
    baseColor = mix(baseColor, cyanAccent, smoothstep(0.75, 1.0, vColorMix) * 0.85);
    baseColor = mix(baseColor, cyanAccent + vec3(0.15), vHoverGlow * 0.75);
    baseColor = mix(baseColor, vec3(1.0), hotCenter * 0.45);

    float alpha = (core * 0.8 + hotCenter * 0.25) * vAlpha;
    gl_FragColor = vec4(baseColor, alpha);
  }
`;
