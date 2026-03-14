#!/bin/bash

# COMPONENTS
components=(
Accordion AccordionGroup Alert AnimateInView Autocomplete BackToTop BarGraph BorderRadius Box Breadcrumbs Button Card CardTable Carousel Cell CheckboxGroup CheckList Chip common Container ContentBlock ContentBlockInnerContainer DatePicker DealerContactTile DecorativeCarCard DecorativeText Disclaimer Divider DotStack DynamicMedia FocusBlocker FocusCatcher FocusOutline Footer FormContainer FormHelperText FormSection FormTypography GenericLink GlobalFooter GlobalStylesScope Grid HeadingProvider IconButton IconLink ImageWithTooltip InputBorder InputLabel ItemSwitcher Label LabelAndValues Layers LexusMap List LoadingSpinner Modal ModalSheet Oriented PageHeader Popover PrimaryNav PrimaryNavContainer ProgressBar ProgressStepper RadioGroup Responsive RichText Row ScrollIndicator SecondaryNav Select Shadow SlideShow Stack StickyNavBar StickyPageBanner Surface SVGIcon Tab Table Tabs TextField TextFieldWithPopover TextInput ThemeVariantScope Tooltip TooltipWithIcon TopBanner Typography TypographyGroup VehiclePlaceholder VerticalScroll Video
)

# COMPOSITIONS
compositions=(
AdvancedCheckbox AdvancedRadio ButtonGroup CarCard CardWithHeader Carousel CarouselWithCards CookieConsent FilterSlide GenericTile GridWithCards HeadingAndText Hero LinkList LookupForm ModalSheet MultiRow PageHeader PWABottomNav Row SearchCard SearchPreviewPopover SecondaryNavigationBar ShadedRow SlideShowWithHero TableOfContent Tooltip
)

# LAYOUTS
layouts=(
AccordionGroup AnimateInView Box Card CardTable Carousel Container ContentBlock ContentBlockInnerContainer FocusBlocker FormSection Grid Layers Modal ModalSheet Oriented Popover PrimaryNavContainer SlideShow Stack Tab Tabs TypographyGroup VerticalScroll
)

# Function to create folders and empty files
create_files () {
  folder_name=$1
  shift
  items=("$@")
  for item in "${items[@]}"; do
    mkdir -p "$folder_name/$item"
    touch "$folder_name/$item/$item.tsx"
  done
}

# Create all folders and files
create_files "components" "${components[@]}"
create_files "compositions" "${compositions[@]}"
create_files "layouts" "${layouts[@]}"

echo "All folders and empty .tsx files created successfully!"