export interface InventoryItem {
    id: number;
    text: string;
    isChecked: boolean;
    points: number;
  }
  
  export interface Section {
    id: string;
    title: string;
    subtitle: string;
    items: InventoryItem[];
    totalPoints: number;
  }
  
  export interface ScoringRow {
    section: string;
    SH: number;
    CO: number;
    PL: number;
    RI: number;
    ME: number;
    IMP: number;
    TW: number;
    CF: number;
  }