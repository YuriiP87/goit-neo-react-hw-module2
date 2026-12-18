import styles from './Notification.module.css';

export default function Notification() {
  return (
    <p className={styles.message} role="status">
      No feedback yet
    </p>
  );
}
