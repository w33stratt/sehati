export interface DjplDisnavType {
  id: number;
  type: string;
  label: string;
  color?: number;
}

export const disnavTypes: DjplDisnavType[] = [
  {
    "id": 1,
    "type": "disnav1",
    "label": "Disnav 1",
    "color": 0xCFF089
  },
  {
    "id": 2,
    "type": "disnav2",
    "label": "Disnav 2",
    "color": 0x308CFF
  }
]