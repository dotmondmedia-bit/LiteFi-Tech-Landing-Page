import { useEffect, useId, useState } from 'react';

const ROAD_PATH =
  'M4.24828 201.783C105.145 201.783 117.89 55.8783 243.214 55.8783C338.8 55.8783 362.166 162.461 476.869 162.461C526.786 162.461 565.021 137.626 611.752 98.3043';

export function AnimatedRoadTrack() {
  const clipId = useId();
  const glowId = useId();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 616 238"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="size-full overflow-visible"
    >
      <defs>
        <clipPath id={clipId}>
          <rect width="616" height="238" fill="white" />
        </clipPath>

        <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Base Road Surface */}
        <path
          d={ROAD_PATH}
          stroke="#2D5947"
          strokeWidth="67.0936"
          strokeLinecap="butt"
        />

        {/* Subtle Inner Lane Edge Highlight */}
        <path
          d={ROAD_PATH}
          stroke="#366A55"
          strokeWidth="46"
          strokeOpacity="0.35"
        />

        {/* Progressive Centerline Dashes */}
        <path
          d={ROAD_PATH}
          stroke="#7DB966"
          strokeWidth="2.09667"
          strokeDasharray="9 9"
          strokeLinecap="round"
          className={reducedMotion ? '' : 'litefi-road-dashes'}
        />

        {/* Progressive Lime Telemetry Beam Sweeping Along the Road */}
        {!reducedMotion && (
          <path
            d={ROAD_PATH}
            stroke="#B5FE81"
            strokeWidth="3.2"
            strokeLinecap="round"
            pathLength={1000}
            strokeDasharray="190 1000"
            filter={`url(#${glowId})`}
            className="litefi-road-beam"
          />
        )}

        {/* Waypoint 1: Monitoring / Protection Hub (243.214, 55.8783) */}
        <g>
          {!reducedMotion && (
            <circle
              cx="243.214"
              cy="55.8783"
              r="21.24"
              stroke="#B5FE81"
              strokeWidth="1.5"
              className="litefi-waypoint-ping-1"
            />
          )}
          <circle
            cx="243.214"
            cy="55.8783"
            r="21.24"
            fill="#103E2D"
            stroke="#B5FE81"
            strokeWidth="1.57251"
          />
          <circle cx="243.214" cy="55.8783" r="6.37" fill="#B5FE81" />
        </g>

        {/* Waypoint 2: Service Action Node (477.931, 162.461) */}
        <g>
          {!reducedMotion && (
            <circle
              cx="477.931"
              cy="162.461"
              r="14.5"
              stroke="#B5FE81"
              strokeWidth="1.5"
              className="litefi-waypoint-ping-2"
            />
          )}
          <circle cx="477.931" cy="162.461" r="13.807" fill="#B5FE81" />
          <path
            d="M473.683 166.6L482.179 158.322M482.179 163.496V158.322H476.869"
            stroke="#103E2D"
            strokeWidth="1.88701"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Moving Connected Vehicle Beacon Gliding Along the Road Spline */}
        {!reducedMotion && (
          <g className="litefi-vehicle-beacon" filter={`url(#${glowId})`}>
            <animateMotion
              dur="5.6s"
              repeatCount="indefinite"
              rotate="auto"
              path={ROAD_PATH}
              calcMode="linear"
            />
            {/* Soft outer radar halo */}
            <circle r="13" fill="#B5FE81" fillOpacity="0.22" />
            {/* Sleek vehicle capsule oriented along road tangent */}
            <rect
              x="-11"
              y="-6.5"
              width="22"
              height="13"
              rx="6.5"
              fill="#092D21"
              stroke="#B5FE81"
              strokeWidth="2"
            />
            {/* Headlight / forward telemetry indicator */}
            <circle cx="5" cy="0" r="2.6" fill="#B5FE81" />
          </g>
        )}
      </g>
    </svg>
  );
}
