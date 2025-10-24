import React from 'react';
import useTheme from '../contexts/theme';
import './ThemeBtn.css'; 

export default function ThemeBtn() {
  const { themeMode, lightTheme, darkTheme } = useTheme();

  const onChangeBtn = (e) => {
    const darkModeStatus = e.currentTarget.checked;
    if (darkModeStatus) {
      darkTheme();
    } else {
      lightTheme();
    }
  };

  return (
    <label className="theme-toggle">
      <input
        type="checkbox"
        onChange={onChangeBtn}
        checked={themeMode === 'dark'}
        className="theme-toggle-input"
      />
      <span className="theme-toggle-slider"></span>
      <span className="theme-toggle-label">Toggle Theme</span>
    </label>
  );
}
