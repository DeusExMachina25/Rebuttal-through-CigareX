function getBadgeTone(children) {
  const value = String(children).toLowerCase();

  if (
    value.includes('verified') ||
    value.includes('ready') ||
    value.includes('paid') ||
    value.includes('active') ||
    value.includes('scoped')
  ) {
    return 'success';
  }

  if (
    value.includes('issue') ||
    value.includes('review') ||
    value.includes('open') ||
    value.includes('due') ||
    value.includes('needs')
  ) {
    return 'warning';
  }

  if (value.includes('transit') || value.includes('draft') || value.includes('progress')) {
    return 'info';
  }

  return 'neutral';
}

function Badge({ children }) {
  return <span className={`badge badge-${getBadgeTone(children)}`}>{children}</span>;
}

export default Badge;
