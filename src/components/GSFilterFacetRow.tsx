import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { ActionType } from '../constants';
import { Pill } from './common/Pill';
import { PillLocation, PillVariant } from '../types/pillTypes';
import { UnifiedFacet, UnifiedValues } from '../types/filterTypes';

export type GSFilterFacetRowProps = {
  facetRow: UnifiedValues[]
  distillationFacet: UnifiedFacet
  remainingLength: number
  onSelectionChange?: (selectedItems: string[]) => void
  openDrawer?: (actionType: ActionType) => void
}

export const GSFilterFacetRow: React.FC<GSFilterFacetRowProps> = ({
  facetRow,
  distillationFacet,
  remainingLength,
  onSelectionChange,
  openDrawer
}) => {
  const [selectedPills, setSelectedPills] = useState<string[]>([])

  useEffect(() => {
    if (onSelectionChange) {
      onSelectionChange(selectedPills)
    }
  }, [selectedPills, onSelectionChange])

  const handlePillPress = (pillId: string) => {
    setSelectedPills((prevPill) => {
      if (prevPill.includes(pillId)) {
        return prevPill.filter((id) => id !== pillId)
      } else {
        return [...prevPill, pillId]
      }
    })
  }

  return (
    <View style={{ flexWrap: 'wrap' }} className="flex flex-row gap-100">
      {facetRow.map((facetValue: UnifiedValues) => {
        const pillId = facetValue?.displayName ?? ''
        const isSelected = selectedPills.includes(pillId)
        return (
          <Pill
            id={facetValue?.displayName ?? ''}
            key={facetValue?.displayName ?? ''}
            label={facetValue?.displayName ?? ''}
            pillLocation={PillLocation.CATEGORY_GET_STARTED}
            pillVariant={PillVariant.Secondary}
            selected={isSelected}
            onPress={() => {
              handlePillPress(pillId)
            }}
          />
        )
      })}
      {remainingLength > 0 && (
        <Pill
          key={'plusMore'}
          id={'plusMore'}
          label={`+ ${remainingLength}`}
          pillLocation={PillLocation.CATEGORY_GET_STARTED}
          onPress={() => openDrawer && openDrawer(ActionType.FILTER)}
        />
      )}
    </View>
  )
} 