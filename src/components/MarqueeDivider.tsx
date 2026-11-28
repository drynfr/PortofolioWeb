import React from 'react';

interface MarqueeDividerProps {
  label: string;
  reverse?: boolean;
  size?: 'default' | 'giant';
}

export const MarqueeDivider: React.FC<MarqueeDividerProps> = ({
  label,
  reverse = false,
  size = 'default',
}) => {
  const items = Array.from({ length: 12 }, (_, idx) => idx);

  if (size === 'giant') {
    return (
      <div
        className="overflow-hidden border-y border-white/20 bg-black py-4 select-none"
        aria-hidden="true"
      >
        <div className={reverse ? 'animate-marquee-reverse' : 'animate-marquee-slow'}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {items.slice(0, 6).map((i) => (
                <span
                  key={`${dup}-${i}`}
                  className="mx-6 text-6xl font-bold tracking-[0.06em] uppercase text-white sm:text-8xl md:text-[7.5rem] leading-none"
                >
                  {label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="overflow-hidden border-y border-white/20 bg-black py-3.5 select-none"
      aria-hidden="true"
    >
      <div className={reverse ? 'animate-marquee-reverse' : 'animate-marquee'}>
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {items.map((i) => (
              <span
                key={`${dup}-${i}`}
                className="mx-5 text-lg font-normal tracking-[0.18em] uppercase text-white/90 sm:text-xl"
              >
                {label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
