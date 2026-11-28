import { useAccessibility } from '../../context/AccessibilityContext';

export function LiveRegion() {
  const { announcement } = useAccessibility();

  return (
    <>
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announcement?.politeness === 'polite' ? announcement.message : ''}
      </div>
      <div
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        className="sr-only"
      >
        {announcement?.politeness === 'assertive' ? announcement.message : ''}
      </div>
    </>
  );
}
