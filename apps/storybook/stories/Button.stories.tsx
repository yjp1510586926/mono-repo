import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@yjp/components';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['primary', 'default', 'dashed', 'text', 'link'],
      description: '按钮类型',
    },
    size: {
      control: 'select',
      options: ['small', 'middle', 'large'],
      description: '按钮尺寸',
    },
    disabled: {
      control: 'boolean',
      description: '是否禁用',
    },
    children: {
      control: 'text',
      description: '按钮文本',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// 默认按钮
export const Default: Story = {
  args: {
    children: 'Default Button',
    type: 'default',
  },
};

// 主要按钮
export const Primary: Story = {
  args: {
    children: 'Primary Button',
    type: 'primary',
  },
};

// 虚线按钮
export const Dashed: Story = {
  args: {
    children: 'Dashed Button',
    type: 'dashed',
  },
};

// 文本按钮
export const Text: Story = {
  args: {
    children: 'Text Button',
    type: 'text',
  },
};

// 链接按钮
export const Link: Story = {
  args: {
    children: 'Link Button',
    type: 'link',
  },
};

// 大尺寸
export const Large: Story = {
  args: {
    children: 'Large Button',
    type: 'primary',
    size: 'large',
  },
};

// 小尺寸
export const Small: Story = {
  args: {
    children: 'Small Button',
    type: 'primary',
    size: 'small',
  },
};

// 禁用状态
export const Disabled: Story = {
  args: {
    children: 'Disabled Button',
    type: 'primary',
    disabled: true,
  },
};

// 所有类型展示
export const AllTypes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button type="primary">Primary</Button>
      <Button type="default">Default</Button>
      <Button type="dashed">Dashed</Button>
      <Button type="text">Text</Button>
      <Button type="link">Link</Button>
    </div>
  ),
};

// 所有尺寸展示
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Button type="primary" size="large">
        Large
      </Button>
      <Button type="primary" size="middle">
        Middle
      </Button>
      <Button type="primary" size="small">
        Small
      </Button>
    </div>
  ),
};
