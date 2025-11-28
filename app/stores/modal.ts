import { disablePageScroll, enablePageScroll } from '@fluejs/noscroll';
import {
  type IModalPreset,
  type IModalSettings,
  type IModalState,
  type IModalStoreState,
  EnumModalTransition
} from '@/types/modals';

import BaseLoader from '@/components/base/BaseLoader.vue';
export const useModalStore = defineStore('modal', {
  state: (): IModalStoreState => ({
    // Array to hold all modals currently open
    // This allows for easy management of multiple modals
    layers: [],

    // Presets for modal transitions
    // This allows for easy configuration of modal transitions without hardcoding them in the openModal method
    presets: [
      {
        name: 'variant_1',
        overlay: { transition: EnumModalTransition.Fade },
        content: { transition: EnumModalTransition.SlideUp, delay: { enter: 300, leave: 400 } }
      }
    ]
  }),
  actions: {
    async openModal<T>(modalName: string, settings: IModalSettings<T>): Promise<void> {
      if (!this.presets[0]) throw new Error('No modal presets are defined');
      let preset: IModalPreset = this.presets[0]; // Set default preset immediately

      // Find the preset by name if specified in settings
      if (settings.preset) {
        const foundPreset = this.presets.find(p => p.name === settings.preset);
        // If preset is not found, throw an error
        // This ensures that the modal cannot be opened with an invalid preset
        if (!foundPreset) throw new Error(`Preset "${settings.preset}" not found`);

        // Use the found preset
        preset = foundPreset;
      }

      // Dynamically import the modal component
      const componentModal = defineAsyncComponent({
        loader: () => import(`@/components/modal/${modalName}.vue`),
        loadingComponent: BaseLoader
      });

      // Ensure the component is a valid Vue component
      const modal: IModalState = reactive({
        modalName,
        component: shallowRef(componentModal),
        props: settings.props || {},
        overlay: {
          transition: preset.overlay?.transition || EnumModalTransition.Fade,
          isShown: false
        },
        content: {
          transition: preset.content?.transition || EnumModalTransition.SlideUp,
          delay: preset.content?.delay || { enter: 0, leave: 0 },
          isShown: false
        }
      });

      // Add the modal to the state
      this.layers.push(modal);

      // Wait for the next tick to ensure the modal is added to the DOM
      await nextTick();

      // Show the modal after it has been added to the state
      const currentModal = this.layers.at(-1);

      if (currentModal) {
        currentModal.overlay.isShown = true;

        // Use setTimeout to delay showing the content
        setTimeout(() => {
          currentModal.content.isShown = true;
          disablePageScroll();
        }, currentModal.content.delay?.enter || 0);
      }
    },

    async closeModal(): Promise<void> {
      const currentModal = this.layers.at(-1);

      if (!currentModal) return;

      // Hide content first
      currentModal.content.isShown = false;

      // Wait for content animation
      await new Promise(resolve => setTimeout(resolve, currentModal.content.delay?.leave || 0));
      await nextTick();

      // Hide overlay
      currentModal.overlay.isShown = false;

      // Wait for overlay animation
      await new Promise(resolve => setTimeout(resolve, 300));
      await nextTick();

      // Remove modal and restore scroll if needed

      this.layers.pop();

      if (!this.layers.length) {
        enablePageScroll();
      }
    }
  }
});
