import { graphql } from 'msw'
import { GetSpotlightProductsQuery, GetSpotlightProductsQueryVariables } from '__generated__/graphql'

import galleryViewMockData from '../mockGraphQLClient/data/spotlight-products/galleryView'
import topTenMockData from '../mockGraphQLClient/data/spotlight-products/topTen'
import constellationParentMockData from '../mockGraphQLClient/data/spotlight-products/constellationParent'
import constellationBrandMockData from '../mockGraphQLClient/data/spotlight-products/constellationBrand'

const mockMap: Record<GetSpotlightProductsQueryVariables['storyType'], GetSpotlightProductsQuery> = {
  galleryView: galleryViewMockData,
  topTen: topTenMockData,
  constellationParent: constellationParentMockData,
  constellationBrand: constellationBrandMockData
}

export const spotlightProductsHandler = graphql.query<GetSpotlightProductsQuery, GetSpotlightProductsQueryVariables>(
  'GetSpotlightProducts',
  (req, res, ctx) => {
    const { storyType } = req.variables
    const mock = mockMap[storyType]
    
    if (!mock) {
      return res(
        ctx.errors([{ message: `No mock defined for storyType "${storyType}"` }])
      )
    }

    return res(ctx.data(mock))
  }
) 