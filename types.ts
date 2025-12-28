import { Question } from "../../questions";

export interface Topic {
  id: string;
  title?: string;
  name?: string;
  description?: string;
  category?: string;
  isVip?: boolean;
  questions?: Question[];
  lisans?: Question[];
  onlisans?: Question[];
  ortaogretim?: Question[];
}
