// SVG filter definitions for the 3D Liquid-Glass / Clear Chrome Embossed typography
// inspired by Reference Image 2 ("ON THE GO") over Reference Image 1's sky backdrop.
export default function LiquidGlassFilters({ className }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <defs>
        {/* Sculpted 3D clear liquid-glass bevel with specular chrome edge highlights */}
        <filter
          id="liquid-glass-bevel"
          x="-18%"
          y="-22%"
          width="136%"
          height="148%"
          colorInterpolationFilters="sRGB"
        >
          {/* Soft elevation map from alpha channel */}
          <feGaussianBlur in="SourceAlpha" stdDeviation="3.4" result="blurAlpha" />

          {/* Crisp bright top-left specular glass ridge */}
          <feSpecularLighting
            in="blurAlpha"
            surfaceScale="6.5"
            specularConstant="1.35"
            specularExponent="28"
            lightingColor="#FFFFFF"
            result="specTop"
          >
            <fePointLight x="-260" y="-320" z="260" />
          </feSpecularLighting>
          <feComposite in="specTop" in2="SourceAlpha" operator="in" result="specTopClipped" />

          {/* Secondary cool sky-cyan & sakura rim bounce from lower right */}
          <feSpecularLighting
            in="blurAlpha"
            surfaceScale="4.2"
            specularConstant="0.8"
            specularExponent="20"
            lightingColor="#C4EBFF"
            result="specRim"
          >
            <fePointLight x="640" y="340" z="180" />
          </feSpecularLighting>
          <feComposite in="specRim" in2="SourceAlpha" operator="in" result="specRimClipped" />

          {/* Subtle frosted inner glass volume */}
          <feComposite
            in="SourceGraphic"
            in2="specTopClipped"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="0.92"
            k4="0"
            result="glassLit"
          />
          <feComposite
            in="glassLit"
            in2="specRimClipped"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="0.48"
            k4="0"
            result="glassFinal"
          />

          {/* Soft atmospheric sky-cyan drop shadow */}
          <feDropShadow
            dx="0"
            dy="10"
            stdDeviation="9"
            floodColor="#2B7AC9"
            floodOpacity="0.22"
          />
        </filter>
      </defs>
    </svg>
  );
}
