/**
 * kimino skin — behavioral hooks (SkinHooks contract v1alpha1).
 *
 * Delivers the parts a declarative skin cannot: composer/card wheel
 * isolation (composer focus isolation + card-chrome forwarding + in-card
 * popover ownership). Placeholder copy, logos and the wallpaper live in
 * patches.css / the manifest. As of DSH 0.3 the placeholder text is themed in
 * CSS only: rewriting the React-owned placeholder text/attribute from JS made
 * React drop the composer subtree on the next send. The 0.1.7 scroll bridges
 * (retagging .Md3f7G_scroll / relaying scroll events) are obsolete too:
 * [data-conversation-scroll] is natively the real scrollport.
 *
 * Contract constraints honored: default-exported factory, no top-level side
 * effects, no module-level mutable state, cleanup idempotent.
 */

export default function defineSkinHooks() {
  return {
    apply(ctx) {
      const { onCleanup } = ctx;

      // 1) Wheel guards: composer focus isolation + card-chrome forwarding +
      //    in-card popover ownership (model menu scrolls itself, never the
      //    chat behind it).
      const composerWheel = (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const card = target.closest('[data-composer-card]');
        const scroller = target.closest('[data-input-scroll]');
        if (!card || !(scroller instanceof HTMLElement)) return;
        const canScroll = scroller.scrollHeight > scroller.clientHeight + 1;
        if (canScroll) return;
        event.preventDefault();
        event.stopImmediatePropagation();
      };
      const cardChromeWheel = (event) => {
        if (event.deltaY === 0) return;
        const target = event.target;
        if (!(target instanceof Element)) return;
        if (target.closest('[data-input-scroll]')) return;
        const card = target.closest('[data-composer-card]');
        if (!card) return;
        let node = target;
        while (node instanceof HTMLElement && node !== card) {
          const oy = getComputedStyle(node).overflowY;
          if (oy === 'auto' || oy === 'scroll') {
            const canConsume = node.scrollHeight > node.clientHeight + 1
              && !((event.deltaY < 0 && node.scrollTop <= 0)
                || (event.deltaY > 0 && node.scrollTop + node.clientHeight >= node.scrollHeight - 1));
            if (canConsume) node.scrollTop += event.deltaY;
            event.preventDefault();
            event.stopImmediatePropagation();
            return;
          }
          node = node.parentElement;
        }
        // DSH 0.3: the conversation scroll body is the real vertical scroller.
        const real = card.closest('[data-conversation-scroll]');
        if (!(real instanceof HTMLElement)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        real.scrollTop += event.deltaY;
      };
      document.addEventListener('wheel', composerWheel, { capture: true, passive: false });
      document.addEventListener('wheel', cardChromeWheel, { capture: true, passive: false });
      onCleanup(() => {
        document.removeEventListener('wheel', composerWheel, { capture: true });
        document.removeEventListener('wheel', cardChromeWheel, { capture: true });
      });
    },
  };
}
