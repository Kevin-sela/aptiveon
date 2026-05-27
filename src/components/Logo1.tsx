interface Props {
  height?: number
  textColor?: string
  dividerColor?: string
}

export default function Logo1({ height = 64, textColor = '#000000', dividerColor = 'rgba(0,0,0,0.72)' }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="300 250 4200 1100"
      height={height}
      style={{ width: 'auto', display: 'block', overflow: 'visible' }}
    >
      {/* Blue icon mark */}
      <g transform="translate(0,2000) scale(0.1,-0.1)" fill="#1A9BE0" stroke="none">
        <path d="M10035 15276 c28 -13 58 -32 67 -42 16 -18 265 -516 1062 -2115
209 -421 354 -723 350 -732 -3 -9 -11 -18 -17 -20 -7 -3 -59 -42 -117 -87
-641 -503 -1142 -1139 -1457 -1850 -30 -69 -61 -139 -69 -157 -8 -17 -14 -33
-14 -36 0 -2 -94 -195 -209 -428 -718 -1458 -704 -1433 -771 -1461 -52 -22
-181 -71 -340 -130 -91 -33 -192 -71 -225 -83 -33 -12 -134 -50 -225 -83 -91
-34 -221 -82 -290 -108 -130 -49 -172 -64 -355 -132 -60 -22 -141 -53 -180
-67 -38 -15 -119 -45 -180 -67 -60 -22 -137 -50 -170 -63 -586 -218 -560 -211
-643 -174 -85 37 -134 131 -114 219 6 25 54 135 107 245 53 110 120 247 147
305 58 121 150 311 303 625 59 121 138 283 175 360 37 77 105 217 150 310 87
179 154 318 415 860 35 72 106 220 160 330 53 110 123 254 155 320 32 66 112
232 179 369 67 137 121 250 121 251 0 2 57 119 126 262 69 142 148 303 174
358 26 55 85 177 130 270 45 94 113 233 150 310 68 142 160 332 297 615 42 85
108 223 148 305 90 186 198 408 305 630 45 94 115 238 155 320 156 324 246
501 270 528 31 35 99 67 145 67 19 0 58 -11 85 -24z" />
        <path d="M11952 11533 c185 -373 652 -1312 1038 -2088 875 -1758 871 -1750 877 -1794
11 -80 -43 -178 -114 -207 -45 -19 -128 -17 -188 5 -59 21 -329 121 -505 187
-137 51 -167 62 -410 152 -91 34 -226 84 -300 112 -74 28 -157 59 -185 69
-88 32 -375 138 -515 191 -74 28 -157 59 -185 69 -289 104 -317 118 -353 168
-10 15 -85 156 -164 313 -517 1016 -529 1040 -535 1088 -3 26 0 110 6 185
44 531 307 1160 706 1693 48 66 129 166 179 224 95 110 292 310 305 310 4 0
158 -305 343 -677z" />
      </g>

      {/* Vertical divider */}
      <line
        x1="1440" y1="330" x2="1440" y2="1270"
        stroke={dividerColor}
        strokeWidth="24"
        strokeLinecap="round"
      />

      {/* APTIVEON — vertically centered with icon */}
      <text
        x="2780" y="830"
        textAnchor="middle"
        fontFamily="Montserrat, 'Plus Jakarta Sans', Arial, sans-serif"
        fontSize="440"
        fontWeight="700"
        letterSpacing="20"
        fill={textColor}
      >APTIVEON</text>

      {/* TECHNOLOGY — centered under APTIVEON */}
      <text
        x="2780" y="1120"
        textAnchor="middle"
        fontFamily="Montserrat, 'Plus Jakarta Sans', Arial, sans-serif"
        fontSize="190"
        fontWeight="400"
        letterSpacing="52"
        fill="#1452E8"
      >TECHNOLOGY</text>
    </svg>
  )
}
