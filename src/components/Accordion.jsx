/**
 * Accordion Component
 * Reusable accordion for collapsible sections
 */
import { useState } from 'preact/hooks';

export function Accordion({ title, icon, children, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div class="accordion">
      <button
        class={`accordion-header ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <h2>
          {icon && <span dangerouslySetInnerHTML={{ __html: icon }} />}
          <span>{title}</span>
        </h2>
        <span class="accordion-toggle">▼</span>
      </button>

      <div class={`accordion-content ${isOpen ? 'active' : ''}`}>
        <div class="form-content">{children}</div>
      </div>
    </div>
  );
}
