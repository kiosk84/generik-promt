import React from 'react';
import type { Settings, SettingCategory } from '../types';
import { LIGHTING_OPTIONS, CAMERA_ANGLE_OPTIONS, MOOD_OPTIONS } from '../constants';

interface SettingsPanelProps {
  settings: Settings;
  onSettingChange: <K extends SettingCategory>(category: K, value: Settings[K]) => void;
  disabled: boolean;
}

const SettingSelect: React.FC<{
  label: string;
  value: string;
  options: string[];
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  disabled: boolean;
}> = ({ label, value, options, onChange, disabled }) => (
    <div>
        <label className="block text-sm font-medium text-gray-400 mb-2">{label}</label>
        <select
            value={value}
            onChange={onChange}
            disabled={disabled}
            className="w-full bg-gray-900/70 border border-gray-600 text-white rounded-md p-2.5 appearance-none bg-no-repeat bg-[url('data:image/svg+xml,%3csvg%20xmlns%3d%22http%3a//www.w3.org/2000/svg%22%20fill%3d%22none%22%20viewBox%3d%220%200%2020%2020%22%3e%3cpath%20stroke%3d%22%236b7280%22%20stroke-linecap%3d%22round%22%20stroke-linejoin%3d%22round%22%20stroke-width%3d%221.5%22%20d%3d%22M6%208l4%204%204-4%22/%3e%3c/svg%3e')] bg-[right_0.7rem_center] bg-[length:1.2em_1.2em] focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500 focus:border-purple-500 transition duration-200 disabled:opacity-50"
        >
            {options.map(option => <option key={option} value={option}>{option}</option>)}
        </select>
    </div>
);


const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onSettingChange, disabled }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SettingSelect
            label="Освещение"
            value={settings.lighting}
            options={LIGHTING_OPTIONS}
            onChange={(e) => onSettingChange('lighting', e.target.value)}
            disabled={disabled}
        />
        <SettingSelect
            label="Ракурс камеры"
            value={settings.cameraAngle}
            options={CAMERA_ANGLE_OPTIONS}
            onChange={(e) => onSettingChange('cameraAngle', e.target.value)}
            disabled={disabled}
        />
        <SettingSelect
            label="Настроение"
            value={settings.mood}
            options={MOOD_OPTIONS}
            onChange={(e) => onSettingChange('mood', e.target.value)}
            disabled={disabled}
        />
    </div>
  );
};

export default SettingsPanel;