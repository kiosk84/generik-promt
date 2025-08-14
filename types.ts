
export interface StyleOption {
  id: string;
  name: string;
  icon: React.ReactNode;
}

export interface Settings {
  lighting: string;
  cameraAngle: string;
  mood: string;
}

export type SettingCategory = keyof Settings;
