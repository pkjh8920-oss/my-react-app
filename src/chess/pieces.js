// \uFE0E 는 기호가 이모지로 바뀌지 않게 합니다.
const GLYPHS = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' }

export const NAMES = { K: '킹', Q: '퀸', R: '룩', B: '비숍', N: '나이트', P: '폰' }
export const COLORS = { w: '백', b: '흑' }
export const glyph = (type) => GLYPHS[type] + '\uFE0E'
