export type ClassName = 'Class 6' | 'Class 7' | 'Class 8' | 'Class 9';

export interface Student {
  id: number;
  name: string;
  className: ClassName;
  gender: 'Male' | 'Female';
  hasHobby: boolean;
  hobby?: string;
  favoriteSubject?: string;
}
