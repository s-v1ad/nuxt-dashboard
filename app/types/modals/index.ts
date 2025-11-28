export enum EnumModalTransition {
  Fade = 'fade',
  SlideUp = 'slide-up'
}

export interface IModalDelay {
  enter?: number;
  leave?: number;
}

export interface IModalContent {
  transition?: EnumModalTransition;
  delay?: IModalDelay;
}

export interface IModalOverlay {
  transition: EnumModalTransition;
  isShown: boolean;
}

export interface IModalState {
  component: Component | null;
  modalName: string;
  props: Record<string, unknown>;
  overlay: IModalOverlay;
  content: {
    isShown: boolean;
  } & IModalContent;
}

export interface IModalSettings<T> {
  preset?: string;
  props?: T;
}

export interface IModalPreset {
  name: string;
  overlay?: {
    transition?: EnumModalTransition;
  };
  content: IModalContent;
}

export interface IModalStoreState {
  layers: IModalState[];
  presets: readonly IModalPreset[];
}
