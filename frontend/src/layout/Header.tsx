import { IxContentHeader } from '@siemens/ix-react';

export default function Header() {
  return (
    <IxContentHeader
      header-title="TRU Dashboard"
      header-subtitle="Monitoring portal"
      variant="primary"
    >
      {/* debajo podría ir IxButton o info de usuario */}
      <span slot="actions" style={{ marginRight: '1rem', color: 'var(--theme-color-inv-contrast-text)' }}>
        Tom User
      </span>
    </IxContentHeader>
  );
}
