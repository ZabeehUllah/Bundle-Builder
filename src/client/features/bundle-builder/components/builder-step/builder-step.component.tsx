import type { FC } from 'react'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp'
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Typography,
} from '@mui/material'

import { Eyebrow } from '@/client/components/eyebrow/eyebrow.component'
import {
  getStepHeaderId,
  getStepPanelId,
  getStepSectionId,
} from '../../bundle-builder.constants'
import { ProductGrid } from '../product-grid/product-grid.component'
import { StepIcon } from '../step-icon/step-icon.component'
import styles from './builder-step.styles'
import { BuilderStepProps } from './builder-step.types'

export const BuilderStep: FC<BuilderStepProps> = ({
  step,
  index,
  totalSteps,
  products,
  selectedCount,
  expanded,
  nextLabel,
  onToggle,
  onNext,
  onEntered,
}) => {
  const headerId = getStepHeaderId(step.id)
  const panelId = getStepPanelId(step.id)

  return (
    <Box
      component="section"
      id={getStepSectionId(step.id)}
      aria-labelledby={headerId}
      sx={styles.section(expanded)}
    >
      <Eyebrow sx={styles.eyebrow}>
        Step {index + 1} of {totalSteps}
      </Eyebrow>

      <Accordion
        expanded={expanded}
        onChange={() => onToggle(step.id)}
        disableGutters
        square
        elevation={0}
        slotProps={{
          transition: {
            unmountOnExit: true,
            onEntered: () => onEntered?.(step.id),
          },
        }}
        sx={styles.accordion}
      >
        <AccordionSummary
          id={headerId}
          aria-controls={panelId}
          sx={styles.summary(expanded)}
        >
          <StepIcon name={step.icon} sx={styles.icon} />
          <Typography variant="stepTitle" sx={styles.title}>
            {step.title}
          </Typography>
          <Box sx={styles.indicator}>
            {expanded && (
              <Typography variant="caption2" sx={styles.selectedCount}>
                {selectedCount} selected
              </Typography>
            )}
            {expanded ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
          </Box>
        </AccordionSummary>

        <AccordionDetails id={panelId} sx={styles.details}>
          <ProductGrid products={products} selectionMode={step.selection} />
          <Box sx={styles.nextButtonWrapper}>
            <Button variant="outlined" onClick={onNext} sx={styles.nextButton}>
              {nextLabel}
            </Button>
          </Box>
        </AccordionDetails>
      </Accordion>
    </Box>
  )
}
