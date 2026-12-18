const projectColors = {
  neeucom: 'blue',
  1: 'sage',
  2: 'ochre',
  3: 'slate',
};

export const getProjectColor = (id) => projectColors[String(id)] || 'blue';
