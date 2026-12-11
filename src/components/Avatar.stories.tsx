import type { Meta, StoryObj } from '@storybook/react-vite'
import { darkMark, lightMark, photo } from '../stories/marks'
import { Avatar } from './Avatar'
import { Image, Logo } from './Logo'

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  args: { name: 'Ada Lovelace' },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Initials: Story = {}
export const Small: Story = { args: { size: 'sm' } }
export const Photo: Story = { args: { src: photo } }
export const BrokenSource: Story = { args: { src: 'https://invalid.example/avatar.png' } }

export const BrandLogo: Story = {
  render: () => <Logo src={lightMark} srcOnDark={darkMark} alt="Adviters" width={64} height={64} />,
}

export const Picture: Story = {
  render: () => <Image src={photo} alt="Sample" width={160} height={96} />,
}
