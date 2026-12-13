import { Icon } from './Icon';

export function Header() {
  return (
    <header>
      <div className="brand">
        <Icon name="cloud" />
        Weather App
      </div>
      <span>
        <Icon name="calendar" />
        {new Date().toLocaleDateString('en-GB', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })}
      </span>
    </header>
  );
}
