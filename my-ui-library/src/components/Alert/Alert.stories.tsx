import type { Meta, StoryObj } from "@storybook/react";
import { Alert } from "./Alert";

const meta: Meta<typeof Alert> = {
  title: "Alert",
  component: Alert,
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    message: "Это информационное сообщение",
    type: "info",
  },
};

export const Success: Story = {
  args: {
    message: "Операция выполнена успешно!",
    type: "success",
  },
};
