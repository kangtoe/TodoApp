const TAG_COLORS: Record<string, { bg: string; text: string }> = {
  feedback: { bg: '#ffe0e0', text: '#d32f2f' },
  asap: { bg: '#e0f7e0', text: '#2e7d32' },
  blocked: { bg: '#e0f0ff', text: '#1565c0' },
  bug: { bg: '#fff3e0', text: '#e65100' },
  feature: { bg: '#f3e5f5', text: '#7b1fa2' },
};

function getTagColor(text: string) {
  const key = text.toLowerCase();
  if (TAG_COLORS[key]) return TAG_COLORS[key];
  // 해시 기반 색상 생성
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = key.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return { bg: `hsl(${hue}, 70%, 92%)`, text: `hsl(${hue}, 70%, 30%)` };
}

export function Tag({ text }: { text: string }) {
  const color = getTagColor(text);
  return (
    <span
      className="inline-block px-2 py-0.5 rounded text-[0.7rem] font-semibold leading-[1.4]"
      style={{ backgroundColor: color.bg, color: color.text }}
    >
      {text}
    </span>
  );
}
