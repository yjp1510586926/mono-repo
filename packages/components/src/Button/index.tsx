import React from 'react';
import './Button.css';

export interface ButtonProps {
  /**
   * 按钮类型
   */
  type?: 'primary' | 'default' | 'dashed' | 'text' | 'link';
  /**
   * 按钮尺寸
   */
  size?: 'small' | 'middle' | 'large';
  /**
   * 按钮文本
   */
  children?: React.ReactNode;
  /**
   * 点击事件
   */
  onClick?: () => void;
  /**
   * 是否禁用
   */
  disabled?: boolean;
  /**
   * 自定义类名
   */
  className?: string;
}

/**
 * 按钮组件
 */
export const Button: React.FC<ButtonProps> = ({
  type = 'default',
  size = 'middle',
  children,
  onClick,
  disabled = false,
  className = '',
}) => {
  const classNames = [
    'yjp-button',
    `yjp-button-${type}`,
    `yjp-button-${size}`,
    disabled && 'yjp-button-disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classNames} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};
