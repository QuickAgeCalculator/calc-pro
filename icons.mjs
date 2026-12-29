// icons.mjs
const iconData = {
  'chevron-down': "M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z",
  'check': "M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7l233.4-233.3c12.5-12.5 32.8-12.5 45.3 0z",
  'angle-right': "M278.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L210.7 256L73.4 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160z",
};

export default function myIconPlugin({ matchUtilities }) {
  matchUtilities(
    {
      'icon': (pathData) => {
        // Clean URL encoded SVG skeleton
        const svg = `%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Cpath fill='currentColor' d='${pathData}'/%3E%3C/svg%3E`;
        return {
          display: 'inline-block',
          width: '1em',
          height: '1em',
          'background-color': 'currentColor',
          'mask-repeat': 'no-repeat',
          'mask-size': '100% 100%',
          'mask-position': 'center',
          'mask-image': `url("data:image/svg+xml,${svg}")`,
          '-webkit-mask-image': `url("data:image/svg+xml,${svg}")`, // For iOS Safari compression support
        };
      },
    },
    {
      values: iconData
    }
  );
}