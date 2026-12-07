import { Fragment, useMemo, type FC } from 'react'
import { Box, Divider, Typography } from '@mui/material'

import { useBundle } from '../../hooks/use-bundle/use-bundle.hook'
import { useBundleSummary } from '../../hooks/use-bundle-summary/use-bundle-summary.hook'
import { Eyebrow } from '@/client/components/eyebrow/eyebrow.component'
import { getSingleSelectStepIds } from '@/client/utils/selection.utils'
import { ReviewLineItem } from '../review-line-item/review-line-item.component'
import styles from './review-groups.styles'

export const ReviewGroups: FC = () => {
  const { catalog } = useBundle()
  const { groups, isEmpty } = useBundleSummary()

  const singleSelectSteps = useMemo(
    () => getSingleSelectStepIds(catalog.steps),
    [catalog.steps],
  )

  if (isEmpty) {
    return (
      <Typography variant="body2" sx={styles.emptyMessage}>
        Your system is empty. Add a camera to get started.
      </Typography>
    )
  }

  return (
    <>
      {groups.map((group) => (
        <Fragment key={group.category}>
          <Divider sx={styles.divider} />
          <Box component="section" aria-label={group.label}>
            <Eyebrow component="h3" sx={styles.groupLabel}>
              {group.label}
            </Eyebrow>
            <Box component="ul" sx={styles.list}>
              {group.lines.map((line) => (
                <ReviewLineItem
                  key={line.key}
                  line={line}
                  adjustable={!singleSelectSteps.has(line.product.stepId)}
                />
              ))}
            </Box>
          </Box>
        </Fragment>
      ))}
    </>
  )
}
