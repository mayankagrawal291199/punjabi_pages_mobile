export interface UnifiedFacet {
  id: string;
  displayName: string;
  values: UnifiedValues[];
}

export interface UnifiedValues {
  id: string;
  displayName: string;
  count?: number;
} 