// Shared, dependency-free types for the project-request form definition.
export type Locale = 'fa' | 'en';
export type L = Record<Locale, string>;

export const OTHER = 'other';

export interface Option { id: string; label: L }

export type ChoiceKey = 'category' | 'features' | 'audience' | 'designType' | 'userMode' | 'uiStyle';
export type OtherKey = 'categoryOther' | 'featuresOther' | 'audienceOther';

export interface ChoiceField {
  key: ChoiceKey;
  /** select and radio hold one value, checkbox holds several. */
  control: 'select' | 'radio' | 'checkbox';
  legend: L;
  required?: boolean;
  options: Option[];
  /** Present when the options include `other`; the matching free-text key is sent only while `other` is chosen. */
  otherKey?: OtherKey;
  otherLabel?: L;
}

export interface ProjectTypeDef {
  id: 'website' | 'windows' | 'android';
  label: L;
  summary: L;
  fields: ChoiceField[];
}

/** What the browser script needs: ids and behaviour only, no display text. */
export interface SchemaType {
  id: string;
  fields: { key: string; control: 'select' | 'radio' | 'checkbox'; required?: boolean; options: { id: string }[]; otherKey?: string }[];
}
