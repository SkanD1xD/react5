import styles from "./Input.module.css";

type InputProps = {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
};

export function Input({ placeholder, value = "", onChange }: InputProps) {
  return (
    <input
      className={styles.input}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
    />
  );
}
