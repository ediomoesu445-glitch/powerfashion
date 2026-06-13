"use client";

import React from "react";
import { useShaderBackground } from "./use-shader-background";
import { Button } from "./Button";

interface BrandHeroProps {
  eyebrow?: string;
  headline: {
    line1: string;
    /** Rendered in italic gold as the accent line. */
    line2: string;
  };
  subtitle: string;
  primary?: { text: string; href: string };
  secondary?: { text: string; href: string };
  className?: string;
}

/**
 * PowerFashion-branded variant of the animated shader hero.
 * Espresso + gold WebGL shader, Cormorant/Montserrat type, brand CTAs.
 */
const BrandShaderHero: React.FC<BrandHeroProps> = ({
  eyebrow,
  headline,
  subtitle,
  primary,
  secondary,
  className = "",
}) => {
  const canvasRef = useShaderBackground(brandShaderSource);

  return (
    <section
      className={`relative w-full h-screen min-h-[620px] overflow-hidden bg-ink text-ivory ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover touch-none"
        style={{ background: "#15110f" }}
      />

      {/* Contrast overlays for legible text */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-transparent to-transparent" />

      <div className="absolute inset-0 z-10 flex items-center">
        <div className="wrap">
          <div className="max-w-3xl">
            {eyebrow && (
              <p className="eyebrow flex items-center gap-3 text-gold-soft animate-fade-in-down">
                <span className="h-px w-8 bg-gold-bright" />
                {eyebrow}
              </p>
            )}

            <h1 className="mt-6 font-display text-[clamp(3rem,8vw,6.5rem)] font-medium leading-[0.95]">
              <span className="block animate-fade-in-up animation-delay-200">
                {headline.line1}
              </span>
              <span className="block italic text-gold-bright animate-fade-in-up animation-delay-400">
                {headline.line2}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/75 animate-fade-in-up animation-delay-600 sm:text-lg">
              {subtitle}
            </p>

            {(primary || secondary) && (
              <div className="mt-9 flex flex-wrap items-center gap-4 animate-fade-in-up animation-delay-800">
                {primary && (
                  <Button href={primary.href} variant="gold" arrow>
                    {primary.text}
                  </Button>
                )}
                {secondary && (
                  <Button href={secondary.href} variant="outlineLight">
                    {secondary.text}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const brandShaderSource = `#version 300 es
/*********
* Shader by Matthias Hurrle (@atzedent), recoloured to the
* PowerFashion palette (espresso base, brass-gold filaments).
*/
precision highp float;
out vec4 O;
uniform vec2 resolution;
uniform float time;
#define FC gl_FragCoord.xy
#define T time
#define R resolution
#define MN min(R.x,R.y)
float rnd(vec2 p) {
  p=fract(p*vec2(12.9898,78.233));
  p+=dot(p,p+34.56);
  return fract(p.x*p.y);
}
float noise(in vec2 p) {
  vec2 i=floor(p), f=fract(p), u=f*f*(3.-2.*f);
  float
  a=rnd(i),
  b=rnd(i+vec2(1,0)),
  c=rnd(i+vec2(0,1)),
  d=rnd(i+1.);
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}
float fbm(vec2 p) {
  float t=.0, a=1.; mat2 m=mat2(1.,-.5,.2,1.2);
  for (int i=0; i<5; i++) {
    t+=a*noise(p);
    p*=2.*m;
    a*=.5;
  }
  return t;
}
float clouds(vec2 p) {
	float d=1., t=.0;
	for (float i=.0; i<3.; i++) {
		float a=d*fbm(i*10.+p.x*.2+.2*(1.+i)*p.y+d+i*i+p);
		t=mix(t,d,a);
		d=a;
		p*=2./(i+1.);
	}
	return t;
}
void main(void) {
	vec2 uv=(FC-.5*R)/MN,st=uv*vec2(2,1);
	vec3 col=vec3(0);
	float bg=clouds(vec2(st.x+T*.4,-st.y));
	uv*=1.-.3*(sin(T*.2)*.5+.5);
	// brass-gold accents over a deep espresso haze
	vec3 gold=vec3(1.0,0.78,0.42);
	vec3 brass=vec3(0.95,0.72,0.36);
	for (float i=1.; i<12.; i++) {
		uv+=.1*cos(i*vec2(.1+.01*i, .8)+i*i+T*.45+.1*uv.x);
		vec2 p=uv;
		float d=length(p);
		col+=.0015/d*gold;
		float b=noise(i+p+bg*1.731);
		col+=.0022*b/length(max(p,vec2(b*p.x*.02,p.y)))*brass;
		col=mix(col,vec3(bg*.11,bg*.085,bg*.055),d);
	}
	O=vec4(col,1);
}`;

export default BrandShaderHero;
