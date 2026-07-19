import React from "react";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "w-12 h-12" }: LogoProps) {
  const redColor = "#E53935"; // Vibrant red from original logo
  const boxFill = "#FFFFFF";
  const letterColor = "#000000";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 220"
      className={className}
      fill="none"
    >
      {/* Black background matching original image */}
      <rect width="220" height="220" rx="16" fill="#000000" />

      {/* Inner White Box - centered inside the red square */}
      <rect
        x="55"
        y="55"
        width="110"
        height="110"
        fill={boxFill}
        stroke="none"
      />

      {/* The Letter 'G' inside the white box */}
      <text
        x="110"
        y="140"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="100"
        fill={letterColor}
        textAnchor="middle"
        dominantBaseline="middle"
      >
        G
      </text>

      {/* Red outer indicator frame line representing the 'I' on the left */}
      {/* Left vertical line: extends from y=180 up to the circle at y=30 */}
      <line
        x1="40"
        y1="30"
        x2="40"
        y2="180"
        stroke={redColor}
        strokeWidth="10"
        strokeLinecap="square"
      />
      
      {/* Bottom line: from x=40 to x=180 */}
      <line
        x1="40"
        y1="180"
        x2="180"
        y2="180"
        stroke={redColor}
        strokeWidth="10"
        strokeLinecap="square"
      />

      {/* Right line: from y=180 to y=40 */}
      <line
        x1="180"
        y1="180"
        x2="180"
        y2="40"
        stroke={redColor}
        strokeWidth="10"
        strokeLinecap="square"
      />

      {/* Top line: from x=180 to x=40 */}
      <line
        x1="180"
        y1="40"
        x2="40"
        y2="40"
        stroke={redColor}
        strokeWidth="10"
        strokeLinecap="square"
      />

      {/* Red circle (dot of the 'I') at the top of the left vertical line */}
      <circle
        cx="40"
        cy="30"
        r="14"
        fill="#000000"
        stroke={redColor}
        strokeWidth="10"
      />
    </svg>
  );
}
