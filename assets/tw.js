// 공통 Tailwind 설정 (DESIGN.md 색·모서리 규칙)
tailwind.config = {
  theme: {
    extend: {
      colors: {
        'pure-white': '#FFFFFF',
        'gray-50': '#F7F7F7',
        'gray-100': '#EDEDED',
        'gray-400': '#A3A3A3',
        'gray-600': '#6B6B6B',
        'gray-900': '#1A1A1A',
        'pink': '#A8616B',
        'pink-deep': '#8A4A54',
        'pink-tint': '#F5EAEC',
        'pink-soft': '#FBF4F5',
        'pink-line': '#EBD3D7'
      },
      fontFamily: {
        sans: ['Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'Roboto', 'sans-serif']
      }
    }
  }
};
