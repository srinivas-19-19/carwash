export default function VehicleSilhouette({ type = 'sedan', className = 'h-7 w-14' }) {
  const normalized = type.toLowerCase();

  if (normalized === 'suv') {
    return (
      <svg viewBox="0 0 80 34" fill="none" className={className} aria-hidden="true">
        <path
          d="M8 22.5V16.5C8 15 9.2 14 11 13.5L21 12L28 6.5C29.2 5.6 30.8 5 32.5 5H55C57.5 5 59.5 6.3 61 8.5L65 14L70.5 15.2C72.3 15.6 73.5 17 73.5 18.8V22.5H68.5M53.5 22.5H27.5M12.5 22.5H8"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="23.5" r="5" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="61" cy="23.5" r="5" stroke="currentColor" strokeWidth="2.2" />
        <path d="M29 12.5H57" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
      </svg>
    );
  }

  if (normalized === 'truck') {
    return (
      <svg viewBox="0 0 80 34" fill="none" className={className} aria-hidden="true">
        <path
          d="M6 22.5V14.5H31V6.5C31 5.7 31.7 5 32.5 5H50.5C52 5 53.3 5.8 54.2 7L59.5 13.5L70.5 15C72.2 15.2 73.5 16.7 73.5 18.4V22.5H68.5M53.5 22.5H25.5M11.5 22.5H6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18.5" cy="23.5" r="5" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="61" cy="23.5" r="5" stroke="currentColor" strokeWidth="2.2" />
        <path d="M36 13H54" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
      </svg>
    );
  }

  if (normalized === 'coupe') {
    return (
      <svg viewBox="0 0 80 34" fill="none" className={className} aria-hidden="true">
        <path
          d="M8 23V18C8 16.5 9.2 15.2 11 14.8L22 13L31 7.2C32.5 6.2 34.2 5.8 36 5.8H49.5C52 5.8 54.4 6.8 56.2 8.5L63.5 14L70.5 15.5C72.2 15.9 73.5 17.3 73.5 19V23H68M53 23H27.5M12.5 23H8"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="23.5" r="4.8" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="60.5" cy="23.5" r="4.8" stroke="currentColor" strokeWidth="2.2" />
        <path d="M31.5 13H55" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
      </svg>
    );
  }

  // Default Sedan
  return (
    <svg viewBox="0 0 80 34" fill="none" className={className} aria-hidden="true">
      <path
        d="M7.5 23V17.5C7.5 16 8.6 14.8 10.5 14.4L20 13L28.5 7C29.8 6 31.4 5.5 33 5.5H49.5C51.6 5.5 53.6 6.3 55.1 7.8L62 13.8L70.2 15.2C72 15.5 73.5 17 73.5 18.8V23H68M53 23H27.5M12.5 23H7.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="23.5" r="4.8" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="60.5" cy="23.5" r="4.8" stroke="currentColor" strokeWidth="2.2" />
      <path d="M29 13H56" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}
