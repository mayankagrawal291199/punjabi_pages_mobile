import React, { useMemo, useState, useRef } from 'react';
import { View } from 'react-native';
import { ActionType, Strings } from '../constants';
import { BodyText } from './common/BodyText';
import { Button } from './common/Button';
import { GSFilterFacetRow } from './GSFilterFacetRow';
import { BottomDrawer } from './BottomDrawer';
import { CategoryBottomSheetSelector } from './CategoryBottomSheetSelector';
import { useAvailableFiltersStore } from '../hooks/useAvailableFiltersStore';
import { getDistillationFacet, getFirstSevenFacets } from '../utils/filterUtils';
import { UnifiedFacet, UnifiedValues } from '../types/filterTypes';
import { BottomSheetModalRef } from '../types/bottomSheetTypes';
import { FooterOptions } from '../types/footerTypes';

interface GetStartedFilteringProps {
  facets: UnifiedFacet[];
  categoryId: string;
}

export const GetStartedFiltering: React.FC<GetStartedFilteringProps> = ({ facets, categoryId }) => {
  const { actions } = useAvailableFiltersStore.getState()
  actions.updateCategoryId(categoryId)
  actions.addCategoryFacets(categoryId, facets)

  const availableFacets = useAvailableFiltersStore.getState().availableFacets
  const { distillationFacet, slicedFacets, remainingLength } = useMemo(() => {
    const distillationFacet = getDistillationFacet(availableFacets as UnifiedFacet[])
    const slicedFacets = getFirstSevenFacets(facets)
    const remainingLength = availableFacets?.length - slicedFacets.flat().length
    return {
      distillationFacet,
      slicedFacets,
      remainingLength
    }
  }, [availableFacets, facets])

  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const handleSelectionChange = (selectedItems: string[]) => {
    setSelectedItems(selectedItems)
  }
  const hasSelectedItems = selectedItems.length > 0
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [searchActionType, setSearchActionType] = useState<ActionType>(ActionType.DEFAULT)
  const ref = useRef<BottomSheetModalRef>(null)
  
  const handleDrawerClose = () => {
    setIsDrawerOpen(false)
  }
  
  const handleFooterAction = () => {
    console.log('handleFooterAction')
  }

  const handleFooterLeftAction = () => {
    console.log('handleFooterLeftAction')
  }
  
  const handleOpenDrawer = (actionType: ActionType) => {
    console.log('actionType', actionType)
    setSearchActionType(actionType)
    setIsDrawerOpen(true)
  }
  
  const headerTitle = searchActionType === ActionType.FILTER ? Strings.filterBy : Strings.sortBy

  return (
    <View className="relative z-110 flex-1 bottom-200">
      <View className="mx-200 -mt-600 rounded-lg rounded-lg bg-default-fixed box-shadow ">
        <View className="pt-300">
          <BodyText size="md" weight={400} className="mt-200 px-200 text-default-fixed">
            Shop by common customer review topics
          </BodyText>
        </View>
        <View className="w-full p-200">
          <GSFilterFacetRow
            facetRow={slicedFacets}
            distillationFacet={distillationFacet as UnifiedFacet}
            remainingLength={remainingLength}
            onSelectionChange={handleSelectionChange}
            openDrawer={handleOpenDrawer}
          />
          <Button
            label="See results"
            size="lg"
            disabled={!hasSelectedItems}
            accessibilityRole="button"
            variant="primary"
            className="mt-300 mb-100"
            onPress={() => {
              handleOpenDrawer(ActionType.FILTER)
            }}
          />
        </View>
      </View>
      <BottomDrawer
        bottomSheetRef={ref}
        handleClose={handleDrawerClose}
        bottomSheetContent={<CategoryBottomSheetSelector componentSelector={searchActionType} isHidden={false} />}
        headerTitle={headerTitle}
        footerLeftText={Strings.clearAll}
        handleFooterLeftAction={handleFooterLeftAction}
        showFooter={true}
        handleFooterRightAction={handleFooterAction}
        footerOptions={{} as FooterOptions}
        isOpen={isDrawerOpen}
      />
    </View>
  )
} 