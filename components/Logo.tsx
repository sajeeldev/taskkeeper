// The Taskkeeper mark, traced from design/brand/taskkeeper-logo-source.jpg (same drawing as public/logo.svg and app/icon.svg).
// The box is logo navy on light grounds and white on dark ones (--logo-box, set in app/globals.css).
export default function Logo() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path
        fill="var(--logo-box)"
        d="M68.4 15.9H22.3A21.4 21.4 0 0 0 0.9 37.3V74.6A21.4 21.4 0 0 0 22.3 95.9H62.6A21.4 21.4 0 0 0 84 74.6V35.5Q84 33.9 83 35.2L72.6 49.3Q71.8 50.5 71.8 52V73.5A9.4 9.4 0 0 1 62.4 82.9H22.6A9.4 9.4 0 0 1 13.2 73.5V37.8A9.4 9.4 0 0 1 22.6 28.4H54Q55 28.4 55.8 27.8L68.8 17Q70.1 15.9 68.4 15.9Z"
      />
      <path
        fill="var(--logo-tick)"
        d="M94 5.3C96.1 3.6 100 4.5 98.6 7.2C79.5 28.3 62.3 51 46.9 75.1C46 76.8 44.8 77.5 43 77.5C41.2 77.5 40 76.8 39.2 75.6L20.4 49.7C19 48 18.8 45.7 20.2 44.6C21.7 43.4 24 43.5 26 44.9L40.6 54.7C55.7 35.3 72.5 17.8 94 5.3Z"
      />
    </svg>
  );
}
