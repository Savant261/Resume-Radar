import React from 'react';
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';

export default function HeroBackground() {
  return (
    // The canvas wraps the entire viewport and sits behind the content
    <ShaderGradientCanvas
      style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}
      pixelDensity={1.5}
      fov={45}
    >
      <ShaderGradient
        animate="on"
        axesHelper="off" 
        bgColor1="#000000"
        bgColor2="#000000"
        brightness={1.1}
        cAzimuthAngle={-2159}
        cDistance={7.1}
        cPolarAngle={180}
        cameraZoom={15.3}
        color1="#00C9CC" // Cyan
        color2="#07538E" // Primary Navy
        color3="#ffc53d" // Primary Light (Replaced the yellow)
        destination="onCanvas"
        embedMode="off"
        envPreset="lobby"
        format="gif"
        frameRate={10}
        gizmoHelper="hide"
        grain="off" // Turned on for premium texture
        lightType="3d"
        pixelDensity={1}
        positionX={0}
        positionY={-0.15}
        positionZ={0}
        range="disabled"
        rangeEnd={40}
        rangeStart={0}
        reflection={0.1}
        rotationX={0}
        rotationY={0}
        rotationZ={0}
        shader="defaults"
        type="sphere"
        uAmplitude={1.4}
        uDensity={1.1}
        uFrequency={5.5}
        uSpeed={0.1}
        uStrength={0.4}
        uTime={0}
        wireframe={false}
      />
    </ShaderGradientCanvas>
  );
}