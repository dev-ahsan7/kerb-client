type SliderProps = {
  label: string;
  // What a screen reader says instead of only the number
  valueText: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

// A thick bar with a handle to drag, for use on a light color
export function Slider({ label, valueText, value, min, max, onChange }: SliderProps) {
  // The dark part ends in the middle of the handle
  const fill = `calc(${(value - min) / (max - min)} * (100% - 24px) + 12px)`;

  return (
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      aria-label={label}
      aria-valuetext={valueText}
      className="mt-5 h-12 w-full shrink-0 cursor-grab appearance-none rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-forest/40 active:cursor-grabbing [&::-moz-range-thumb]:h-12 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:rounded-2xl [&::-moz-range-thumb]:border-x-10 [&::-moz-range-thumb]:border-y-14 [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-forest [&::-moz-range-thumb]:bg-signal [&::-webkit-slider-thumb]:h-12 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-2xl [&::-webkit-slider-thumb]:border-x-10 [&::-webkit-slider-thumb]:border-y-14 [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-forest [&::-webkit-slider-thumb]:bg-signal"
      style={{
        background: `linear-gradient(to right, var(--forest) ${fill}, rgba(11, 38, 25, 0.14) ${fill})`,
      }}
    />
  );
}
