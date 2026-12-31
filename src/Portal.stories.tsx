import { createPortal } from 'react-dom';
import { expect, within } from 'storybook/test';
import preview from '../.storybook/preview';

function PortalDemo() {
  return (
    <div>
      <div data-testid="inside-canvas">Inside canvas</div>
      {createPortal(
        <div data-testid="inside-portal">Inside portal</div>,
        document.body,
      )}
    </div>
  );
}

const meta = preview.meta({ component: PortalDemo });

export const RtlPortal = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const inside = canvas.getByTestId('inside-canvas');
    const portal = document.querySelector('[data-testid="inside-portal"]') as HTMLElement;
    await expect(getComputedStyle(inside).direction).toBe('rtl');
    await expect(getComputedStyle(portal).direction).toBe('rtl');
  },
});
