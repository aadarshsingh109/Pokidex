export type ButtonProps = {
  type: string;
  color: string;
  side?: boolean;
  isMobile?: boolean;
  setFiltertype?: (value: string | null) => void;
}