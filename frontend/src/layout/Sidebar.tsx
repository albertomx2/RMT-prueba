export default function Sidebar() {
  return (
    <aside
      style={{
        width: '220px',
        background: 'var(--theme-color-surface-inv)',
        color: 'var(--theme-color-inv-contrast-text)',
        paddingTop: '1rem',
      }}
    >
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        <li style={{ padding: '0.5rem 1rem' }}>Overview</li>
        <li style={{ padding: '0.5rem 1rem' }}>Alarms</li>
        <li style={{ padding: '0.5rem 1rem' }}>TRUs</li>
      </ul>
    </aside>
  );
}
