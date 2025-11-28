type TUseClickOutside = {
  elementRef: Ref<HTMLElement | null>;
  callback: () => void;
  options?: { ignore?: string[] };
};

export function useClickOutside({ elementRef, callback, options = {} }: TUseClickOutside) {
  const { ignore = [] } = options;

  function isClickOutside(event: MouseEvent) {
    if (!elementRef.value) return;

    const clickedElement = event.target as HTMLElement;

    const isInsideIgnore = ignore.some(selector => {
      const ignoredElements = Array.from(document.querySelectorAll(selector));
      return ignoredElements.some(ignoredEl => ignoredEl.contains(clickedElement));
    });

    if (isInsideIgnore) return;

    if (!elementRef.value.contains(clickedElement)) {
      callback();
    }
  }

  onMounted(() => {
    document.addEventListener('click', isClickOutside);
  });

  onUnmounted(() => {
    document.removeEventListener('click', isClickOutside);
  });
}
