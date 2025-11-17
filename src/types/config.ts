export interface ModalConfig {
  widgetId?: string;
  title: string;
  message: string;
  buttonText: string;
  position: "center" | "top" | "bottom" | "bottom-right";
  displayDelay: number;
  displayFrequency: "once" | "everytime" | "daily";
  targetPages: "all" | "specific";
  specificUrl: string;
  backgroundColor: string;
  textColor: string;
  buttonColor: string;
}
