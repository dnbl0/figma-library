import React, {type ComponentType} from 'react';

export type RenderableRegistry = Record<string, ComponentType<any>>;

export const renderables: RenderableRegistry = {
  "components/[Old": (() => {
    const rootClass = "";
    const label = "[Old";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/↳  Documentation template": (() => {
    const rootClass = "";
    const label = "↳  Documentation template";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/↳ Values": (() => {
    const rootClass = "";
    const label = "↳ Values";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/❖ COMPONENTS": (() => {
    const rootClass = "";
    const label = "❖ COMPONENTS";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Accordion": (() => {
    const rootClass = "";
    const label = "Accordion";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Accordion 🟢": (() => {
    const rootClass = "";
    const label = "Accordion 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/AccordionGroup": (() => {
    const rootClass = "";
    const label = "AccordionGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Alert": (() => {
    const rootClass = "";
    const label = "Alert";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Alert 🟢": (() => {
    const rootClass = "";
    const label = "Alert 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/AnimateInView": (() => {
    const rootClass = "";
    const label = "AnimateInView";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Autocomplete": (() => {
    const rootClass = "";
    const label = "Autocomplete";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Autocomplete 🟢": (() => {
    const rootClass = "";
    const label = "Autocomplete 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/BackToTop": (() => {
    const rootClass = "";
    const label = "BackToTop";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Bar Graph 🟢": (() => {
    const rootClass = "";
    const label = "Bar Graph 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/BarGraph": (() => {
    const rootClass = "";
    const label = "BarGraph";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/BorderRadius": (() => {
    const rootClass = "";
    const label = "BorderRadius";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Box": (() => {
    const rootClass = "";
    const label = "Box";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Breadcrumbs": (() => {
    const rootClass = "";
    const label = "Breadcrumbs";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Breadcrumbs, sticky nav, secondary nav (WIP)": (() => {
    const rootClass = "";
    const label = "Breadcrumbs, sticky nav, secondary nav (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Button": (() => {
    const rootClass = "";
    const label = "Button";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Button  (docs change requred)🔴": (() => {
    const rootClass = "";
    const label = "Button  (docs change requred)🔴";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Car Card": (() => {
    const rootClass = "";
    const label = "Car Card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Card": (() => {
    const rootClass = "";
    const label = "Card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Card table ": (() => {
    const rootClass = "";
    const label = "Card table ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Card with header ": (() => {
    const rootClass = "";
    const label = "Card with header ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/CardTable": (() => {
    const rootClass = "";
    const label = "CardTable";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Carousel": (() => {
    const rootClass = "";
    const label = "Carousel";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Carousel (copy from GX) Docu needs updating": (() => {
    const rootClass = "";
    const label = "Carousel (copy from GX) Docu needs updating";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Cell": (() => {
    const rootClass = "";
    const label = "Cell";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Checkbox & Radio 🟢": (() => {
    const rootClass = "";
    const label = "Checkbox & Radio 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/CheckboxGroup": (() => {
    const rootClass = "";
    const label = "CheckboxGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/CheckList": (() => {
    const rootClass = "";
    const label = "CheckList";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Chip": (() => {
    const rootClass = "";
    const label = "Chip";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Chip 🟠(DEV PRE-CHECKED)": (() => {
    const rootClass = "";
    const label = "Chip 🟠(DEV PRE-CHECKED)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Colour (Reference)": (() => {
    const rootClass = "";
    const label = "Colour (Reference)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/common": (() => {
    const rootClass = "";
    const label = "common";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Container": (() => {
    const rootClass = "";
    const label = "Container";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Content layouts": (() => {
    const rootClass = "";
    const label = "Content layouts";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ContentBlock": (() => {
    const rootClass = "";
    const label = "ContentBlock";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ContentBlockInnerContainer": (() => {
    const rootClass = "";
    const label = "ContentBlockInnerContainer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Date Picker": (() => {
    const rootClass = "";
    const label = "Date Picker";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/DatePicker": (() => {
    const rootClass = "";
    const label = "DatePicker";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/DealerContactTile": (() => {
    const rootClass = "";
    const label = "DealerContactTile";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Decorative Text, Decorative Car Card ": (() => {
    const rootClass = "";
    const label = "Decorative Text, Decorative Car Card ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/DecorativeCarCard": (() => {
    const rootClass = "";
    const label = "DecorativeCarCard";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/DecorativeText": (() => {
    const rootClass = "";
    const label = "DecorativeText";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Disclaimer": (() => {
    const rootClass = "";
    const label = "Disclaimer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Disclaimer [Sitecore]": (() => {
    const rootClass = "";
    const label = "Disclaimer [Sitecore]";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Discovery": (() => {
    const rootClass = "";
    const label = "Discovery";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Divider": (() => {
    const rootClass = "";
    const label = "Divider";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Divider 🟢": (() => {
    const rootClass = "";
    const label = "Divider 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Dot stack": (() => {
    const rootClass = "";
    const label = "Dot stack";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/DotStack": (() => {
    const rootClass = "";
    const label = "DotStack";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/DynamicMedia": (() => {
    const rootClass = "";
    const label = "DynamicMedia";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Filter Slide": (() => {
    const rootClass = "";
    const label = "Filter Slide";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Focus Outline 🟢": (() => {
    const rootClass = "";
    const label = "Focus Outline 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FocusBlocker": (() => {
    const rootClass = "";
    const label = "FocusBlocker";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FocusCatcher": (() => {
    const rootClass = "";
    const label = "FocusCatcher";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FocusOutline": (() => {
    const rootClass = "";
    const label = "FocusOutline";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Footer": (() => {
    const rootClass = "";
    const label = "Footer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Form Section": (() => {
    const rootClass = "";
    const label = "Form Section";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Form Typography (NO DOC) - under form section right now": (() => {
    const rootClass = "";
    const label = "Form Typography (NO DOC) - under form section right now";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FormContainer": (() => {
    const rootClass = "";
    const label = "FormContainer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FormHelperText": (() => {
    const rootClass = "";
    const label = "FormHelperText";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FormSection": (() => {
    const rootClass = "";
    const label = "FormSection";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FormTypography": (() => {
    const rootClass = "";
    const label = "FormTypography";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Generic Tile ": (() => {
    const rootClass = "";
    const label = "Generic Tile ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/GenericLink": (() => {
    const rootClass = "";
    const label = "GenericLink";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Global Footer, Footer": (() => {
    const rootClass = "";
    const label = "Global Footer, Footer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Global Menu (current components)": (() => {
    const rootClass = "";
    const label = "Global Menu (current components)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Global Menu (WIP)": (() => {
    const rootClass = "";
    const label = "Global Menu (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Global Nav ": (() => {
    const rootClass = "";
    const label = "Global Nav ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/GlobalFooter": (() => {
    const rootClass = "";
    const label = "GlobalFooter";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/GlobalStylesScope": (() => {
    const rootClass = "";
    const label = "GlobalStylesScope";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Graveyard": (() => {
    const rootClass = "";
    const label = "Graveyard";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Grid": (() => {
    const rootClass = "";
    const label = "Grid";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Grid (copy from GX)": (() => {
    const rootClass = "";
    const label = "Grid (copy from GX)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Gx components": (() => {
    const rootClass = "";
    const label = "Gx components";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Heading and Text 🟢": (() => {
    const rootClass = "";
    const label = "Heading and Text 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/HeadingProvider": (() => {
    const rootClass = "";
    const label = "HeadingProvider";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Headless but not LK components": (() => {
    const rootClass = "";
    const label = "Headless but not LK components";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Hero": (() => {
    const rootClass = "";
    const label = "Hero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Horizontal Scroll Control (in dev) [don't need anymore]": (() => {
    const rootClass = "";
    const label = "Horizontal Scroll Control (in dev) [don't need anymore]";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Icon Button": (() => {
    const rootClass = "";
    const label = "Icon Button";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Icon Link 🟢": (() => {
    const rootClass = "";
    const label = "Icon Link 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/IconButton": (() => {
    const rootClass = "";
    const label = "IconButton";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/IconLink": (() => {
    const rootClass = "";
    const label = "IconLink";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Icons": (() => {
    const rootClass = "";
    const label = "Icons";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Image 🟢": (() => {
    const rootClass = "";
    const label = "Image 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ImageWithTooltip": (() => {
    const rootClass = "";
    const label = "ImageWithTooltip";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/InputBorder": (() => {
    const rootClass = "";
    const label = "InputBorder";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/InputLabel": (() => {
    const rootClass = "";
    const label = "InputLabel";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Item Switcher": (() => {
    const rootClass = "";
    const label = "Item Switcher";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ItemSwitcher": (() => {
    const rootClass = "";
    const label = "ItemSwitcher";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Label": (() => {
    const rootClass = "";
    const label = "Label";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/LabelAndValues": (() => {
    const rootClass = "";
    const label = "LabelAndValues";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Labels and Values 🟢": (() => {
    const rootClass = "";
    const label = "Labels and Values 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Layers": (() => {
    const rootClass = "";
    const label = "Layers";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Layout (container and section) to delete": (() => {
    const rootClass = "";
    const label = "Layout (container and section) to delete";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Layouts Content v2 test": (() => {
    const rootClass = "";
    const label = "Layouts Content v2 test";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Lexus Logos": (() => {
    const rootClass = "";
    const label = "Lexus Logos";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/LexusMap": (() => {
    const rootClass = "";
    const label = "LexusMap";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Link, Link List": (() => {
    const rootClass = "";
    const label = "Link, Link List";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/List": (() => {
    const rootClass = "";
    const label = "List";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Loading Spinner ": (() => {
    const rootClass = "";
    const label = "Loading Spinner ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/LoadingSpinner": (() => {
    const rootClass = "";
    const label = "LoadingSpinner";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Modal": (() => {
    const rootClass = "";
    const label = "Modal";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Modal Sheet": (() => {
    const rootClass = "";
    const label = "Modal Sheet";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ModalSheet": (() => {
    const rootClass = "";
    const label = "ModalSheet";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Oriented": (() => {
    const rootClass = "";
    const label = "Oriented";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Page Header 🟢": (() => {
    const rootClass = "";
    const label = "Page Header 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/PageHeader": (() => {
    const rootClass = "";
    const label = "PageHeader";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Popover": (() => {
    const rootClass = "";
    const label = "Popover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Popover (slot is here too)": (() => {
    const rootClass = "";
    const label = "Popover (slot is here too)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/PrimaryNav": (() => {
    const rootClass = "";
    const label = "PrimaryNav";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/PrimaryNavContainer": (() => {
    const rootClass = "";
    const label = "PrimaryNavContainer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Progress bar": (() => {
    const rootClass = "";
    const label = "Progress bar";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Progress Stepper 🟢": (() => {
    const rootClass = "";
    const label = "Progress Stepper 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ProgressBar": (() => {
    const rootClass = "";
    const label = "ProgressBar";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ProgressStepper": (() => {
    const rootClass = "";
    const label = "ProgressStepper";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/RadioGroup": (() => {
    const rootClass = "";
    const label = "RadioGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Responsive": (() => {
    const rootClass = "";
    const label = "Responsive";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/RichText": (() => {
    const rootClass = "";
    const label = "RichText";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Row": (() => {
    const rootClass = "";
    const label = "Row";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Row, cell, multirow, container": (() => {
    const rootClass = "";
    const label = "Row, cell, multirow, container";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Scrollable Container 🟠 (Design input required)": (() => {
    const rootClass = "";
    const label = "Scrollable Container 🟠 (Design input required)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ScrollIndicator": (() => {
    const rootClass = "";
    const label = "ScrollIndicator";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Search card": (() => {
    const rootClass = "";
    const label = "Search card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Search Preview Popover": (() => {
    const rootClass = "";
    const label = "Search Preview Popover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Secondary Nav": (() => {
    const rootClass = "";
    const label = "Secondary Nav";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/SecondaryNav": (() => {
    const rootClass = "";
    const label = "SecondaryNav";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Section": (() => {
    const rootClass = "";
    const label = "Section";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Select": (() => {
    const rootClass = "";
    const label = "Select";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Shadow": (() => {
    const rootClass = "";
    const label = "Shadow";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Skeleton loading": (() => {
    const rootClass = "";
    const label = "Skeleton loading";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Slide show with hero": (() => {
    const rootClass = "";
    const label = "Slide show with hero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/SlideShow": (() => {
    const rootClass = "";
    const label = "SlideShow";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Stack": (() => {
    const rootClass = "";
    const label = "Stack";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Sticker sheet ": (() => {
    const rootClass = "";
    const label = "Sticker sheet ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/StickyNavBar": (() => {
    const rootClass = "";
    const label = "StickyNavBar";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/StickyPageBanner": (() => {
    const rootClass = "";
    const label = "StickyPageBanner";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Surface": (() => {
    const rootClass = "";
    const label = "Surface";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/SVGIcon": (() => {
    const rootClass = "";
    const label = "SVGIcon";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Tab": (() => {
    const rootClass = "";
    const label = "Tab";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Table": (() => {
    const rootClass = "";
    const label = "Table";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Tabs": (() => {
    const rootClass = "";
    const label = "Tabs";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Tabs 🟢": (() => {
    const rootClass = "";
    const label = "Tabs 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Text area": (() => {
    const rootClass = "";
    const label = "Text area";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Text field ": (() => {
    const rootClass = "";
    const label = "Text field ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/TextField": (() => {
    const rootClass = "";
    const label = "TextField";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/TextFieldWithPopover": (() => {
    const rootClass = "";
    const label = "TextFieldWithPopover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/TextInput": (() => {
    const rootClass = "";
    const label = "TextInput";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ThemeVariantScope": (() => {
    const rootClass = "";
    const label = "ThemeVariantScope";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Tiles (WIP)": (() => {
    const rootClass = "";
    const label = "Tiles (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Tool tip 🟢": (() => {
    const rootClass = "";
    const label = "Tool tip 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Tooltip": (() => {
    const rootClass = "";
    const label = "Tooltip";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/TooltipWithIcon": (() => {
    const rootClass = "";
    const label = "TooltipWithIcon";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Top Banner 🟢": (() => {
    const rootClass = "";
    const label = "Top Banner 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/TopBanner": (() => {
    const rootClass = "";
    const label = "TopBanner";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Typography": (() => {
    const rootClass = "";
    const label = "Typography";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/TypographyGroup": (() => {
    const rootClass = "";
    const label = "TypographyGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Vehicle Placeholder 🟠": (() => {
    const rootClass = "";
    const label = "Vehicle Placeholder 🟠";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/VehiclePlaceholder": (() => {
    const rootClass = "";
    const label = "VehiclePlaceholder";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Vertical Scroll 🟢": (() => {
    const rootClass = "";
    const label = "Vertical Scroll 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/VerticalScroll": (() => {
    const rootClass = "";
    const label = "VerticalScroll";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Video": (() => {
    const rootClass = "";
    const label = "Video";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/[Old": (() => {
    const rootClass = "";
    const label = "[Old";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/↳  Documentation template": (() => {
    const rootClass = "";
    const label = "↳  Documentation template";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/↳ Values": (() => {
    const rootClass = "";
    const label = "↳ Values";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Accordion 🟢": (() => {
    const rootClass = "";
    const label = "Accordion 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/AdvancedCheckbox": (() => {
    const rootClass = "";
    const label = "AdvancedCheckbox";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/AdvancedRadio": (() => {
    const rootClass = "";
    const label = "AdvancedRadio";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Alert 🟢": (() => {
    const rootClass = "";
    const label = "Alert 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Autocomplete 🟢": (() => {
    const rootClass = "";
    const label = "Autocomplete 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Bar Graph 🟢": (() => {
    const rootClass = "";
    const label = "Bar Graph 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Breadcrumbs, sticky nav, secondary nav (WIP)": (() => {
    const rootClass = "";
    const label = "Breadcrumbs, sticky nav, secondary nav (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Button  (docs change requred)🔴": (() => {
    const rootClass = "";
    const label = "Button  (docs change requred)🔴";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/ButtonGroup": (() => {
    const rootClass = "";
    const label = "ButtonGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Car Card": (() => {
    const rootClass = "";
    const label = "Car Card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/CarCard": (() => {
    const rootClass = "";
    const label = "CarCard";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Card table ": (() => {
    const rootClass = "";
    const label = "Card table ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Card with header ": (() => {
    const rootClass = "";
    const label = "Card with header ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/CardWithHeader": (() => {
    const rootClass = "";
    const label = "CardWithHeader";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Carousel": (() => {
    const rootClass = "";
    const label = "Carousel";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Carousel (copy from GX) Docu needs updating": (() => {
    const rootClass = "";
    const label = "Carousel (copy from GX) Docu needs updating";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/CarouselWithCards": (() => {
    const rootClass = "";
    const label = "CarouselWithCards";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Checkbox & Radio 🟢": (() => {
    const rootClass = "";
    const label = "Checkbox & Radio 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Chip 🟠(DEV PRE-CHECKED)": (() => {
    const rootClass = "";
    const label = "Chip 🟠(DEV PRE-CHECKED)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Colour (Reference)": (() => {
    const rootClass = "";
    const label = "Colour (Reference)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Content layouts": (() => {
    const rootClass = "";
    const label = "Content layouts";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/CookieConsent": (() => {
    const rootClass = "";
    const label = "CookieConsent";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Date Picker": (() => {
    const rootClass = "";
    const label = "Date Picker";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Decorative Text, Decorative Car Card ": (() => {
    const rootClass = "";
    const label = "Decorative Text, Decorative Car Card ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Disclaimer [Sitecore]": (() => {
    const rootClass = "";
    const label = "Disclaimer [Sitecore]";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Discovery": (() => {
    const rootClass = "";
    const label = "Discovery";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Divider 🟢": (() => {
    const rootClass = "";
    const label = "Divider 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Dot stack": (() => {
    const rootClass = "";
    const label = "Dot stack";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Filter Slide": (() => {
    const rootClass = "";
    const label = "Filter Slide";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/FilterSlide": (() => {
    const rootClass = "";
    const label = "FilterSlide";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Focus Outline 🟢": (() => {
    const rootClass = "";
    const label = "Focus Outline 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Form Section": (() => {
    const rootClass = "";
    const label = "Form Section";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Form Typography (NO DOC) - under form section right now": (() => {
    const rootClass = "";
    const label = "Form Typography (NO DOC) - under form section right now";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Generic Tile ": (() => {
    const rootClass = "";
    const label = "Generic Tile ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/GenericTile": (() => {
    const rootClass = "";
    const label = "GenericTile";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Global Footer, Footer": (() => {
    const rootClass = "";
    const label = "Global Footer, Footer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Global Menu (current components)": (() => {
    const rootClass = "";
    const label = "Global Menu (current components)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Global Menu (WIP)": (() => {
    const rootClass = "";
    const label = "Global Menu (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Global Nav ": (() => {
    const rootClass = "";
    const label = "Global Nav ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Graveyard": (() => {
    const rootClass = "";
    const label = "Graveyard";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Grid (copy from GX)": (() => {
    const rootClass = "";
    const label = "Grid (copy from GX)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/GridWithCards": (() => {
    const rootClass = "";
    const label = "GridWithCards";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Gx components": (() => {
    const rootClass = "";
    const label = "Gx components";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Heading and Text 🟢": (() => {
    const rootClass = "";
    const label = "Heading and Text 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/HeadingAndText": (() => {
    const rootClass = "";
    const label = "HeadingAndText";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Headless but not LK components": (() => {
    const rootClass = "";
    const label = "Headless but not LK components";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Hero": (() => {
    const rootClass = "";
    const label = "Hero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Horizontal Scroll Control (in dev) [don't need anymore]": (() => {
    const rootClass = "";
    const label = "Horizontal Scroll Control (in dev) [don't need anymore]";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Icon Button": (() => {
    const rootClass = "";
    const label = "Icon Button";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Icon Link 🟢": (() => {
    const rootClass = "";
    const label = "Icon Link 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Icons": (() => {
    const rootClass = "";
    const label = "Icons";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Image 🟢": (() => {
    const rootClass = "";
    const label = "Image 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Item Switcher": (() => {
    const rootClass = "";
    const label = "Item Switcher";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Labels and Values 🟢": (() => {
    const rootClass = "";
    const label = "Labels and Values 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Layout (container and section) to delete": (() => {
    const rootClass = "";
    const label = "Layout (container and section) to delete";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Layouts Content v2 test": (() => {
    const rootClass = "";
    const label = "Layouts Content v2 test";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Lexus Logos": (() => {
    const rootClass = "";
    const label = "Lexus Logos";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Link, Link List": (() => {
    const rootClass = "";
    const label = "Link, Link List";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/LinkList": (() => {
    const rootClass = "";
    const label = "LinkList";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Loading Spinner ": (() => {
    const rootClass = "";
    const label = "Loading Spinner ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/LookupForm": (() => {
    const rootClass = "";
    const label = "LookupForm";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Modal": (() => {
    const rootClass = "";
    const label = "Modal";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Modal Sheet": (() => {
    const rootClass = "";
    const label = "Modal Sheet";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/ModalSheet": (() => {
    const rootClass = "";
    const label = "ModalSheet";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/MultiRow": (() => {
    const rootClass = "";
    const label = "MultiRow";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Page Header 🟢": (() => {
    const rootClass = "";
    const label = "Page Header 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/PageHeader": (() => {
    const rootClass = "";
    const label = "PageHeader";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Popover (slot is here too)": (() => {
    const rootClass = "";
    const label = "Popover (slot is here too)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Progress bar": (() => {
    const rootClass = "";
    const label = "Progress bar";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Progress Stepper 🟢": (() => {
    const rootClass = "";
    const label = "Progress Stepper 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/PWABottomNav": (() => {
    const rootClass = "";
    const label = "PWABottomNav";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Row": (() => {
    const rootClass = "";
    const label = "Row";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Row, cell, multirow, container": (() => {
    const rootClass = "";
    const label = "Row, cell, multirow, container";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Scrollable Container 🟠 (Design input required)": (() => {
    const rootClass = "";
    const label = "Scrollable Container 🟠 (Design input required)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Search card": (() => {
    const rootClass = "";
    const label = "Search card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Search Preview Popover": (() => {
    const rootClass = "";
    const label = "Search Preview Popover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/SearchCard": (() => {
    const rootClass = "";
    const label = "SearchCard";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/SearchPreviewPopover": (() => {
    const rootClass = "";
    const label = "SearchPreviewPopover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Secondary Nav": (() => {
    const rootClass = "";
    const label = "Secondary Nav";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/SecondaryNavigationBar": (() => {
    const rootClass = "";
    const label = "SecondaryNavigationBar";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Section": (() => {
    const rootClass = "";
    const label = "Section";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Select": (() => {
    const rootClass = "";
    const label = "Select";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/ShadedRow": (() => {
    const rootClass = "";
    const label = "ShadedRow";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Skeleton loading": (() => {
    const rootClass = "";
    const label = "Skeleton loading";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Slide show with hero": (() => {
    const rootClass = "";
    const label = "Slide show with hero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/SlideShowWithHero": (() => {
    const rootClass = "";
    const label = "SlideShowWithHero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Sticker sheet ": (() => {
    const rootClass = "";
    const label = "Sticker sheet ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/TableOfContent": (() => {
    const rootClass = "";
    const label = "TableOfContent";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Tabs 🟢": (() => {
    const rootClass = "";
    const label = "Tabs 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Text area": (() => {
    const rootClass = "";
    const label = "Text area";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Text field ": (() => {
    const rootClass = "";
    const label = "Text field ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Tiles (WIP)": (() => {
    const rootClass = "";
    const label = "Tiles (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Tool tip 🟢": (() => {
    const rootClass = "";
    const label = "Tool tip 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Tooltip": (() => {
    const rootClass = "";
    const label = "Tooltip";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Top Banner 🟢": (() => {
    const rootClass = "";
    const label = "Top Banner 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Typography": (() => {
    const rootClass = "";
    const label = "Typography";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Vehicle Placeholder 🟠": (() => {
    const rootClass = "";
    const label = "Vehicle Placeholder 🟠";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Vertical Scroll 🟢": (() => {
    const rootClass = "";
    const label = "Vertical Scroll 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/[Old": (() => {
    const rootClass = "";
    const label = "[Old";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/↳  Documentation template": (() => {
    const rootClass = "";
    const label = "↳  Documentation template";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/↳ Values": (() => {
    const rootClass = "";
    const label = "↳ Values";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/❖ COMPONENTS": (() => {
    const rootClass = "";
    const label = "❖ COMPONENTS";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Accordion 🟢": (() => {
    const rootClass = "";
    const label = "Accordion 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/AccordionGroup": (() => {
    const rootClass = "";
    const label = "AccordionGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Alert 🟢": (() => {
    const rootClass = "";
    const label = "Alert 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/AnimateInView": (() => {
    const rootClass = "";
    const label = "AnimateInView";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Autocomplete 🟢": (() => {
    const rootClass = "";
    const label = "Autocomplete 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Bar Graph 🟢": (() => {
    const rootClass = "";
    const label = "Bar Graph 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Box": (() => {
    const rootClass = "";
    const label = "Box";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Breadcrumbs, sticky nav, secondary nav (WIP)": (() => {
    const rootClass = "";
    const label = "Breadcrumbs, sticky nav, secondary nav (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Button  (docs change requred)🔴": (() => {
    const rootClass = "";
    const label = "Button  (docs change requred)🔴";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Car Card": (() => {
    const rootClass = "";
    const label = "Car Card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Card": (() => {
    const rootClass = "";
    const label = "Card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Card table ": (() => {
    const rootClass = "";
    const label = "Card table ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Card with header ": (() => {
    const rootClass = "";
    const label = "Card with header ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/CardTable": (() => {
    const rootClass = "";
    const label = "CardTable";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Carousel": (() => {
    const rootClass = "";
    const label = "Carousel";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Carousel (copy from GX) Docu needs updating": (() => {
    const rootClass = "";
    const label = "Carousel (copy from GX) Docu needs updating";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Checkbox & Radio 🟢": (() => {
    const rootClass = "";
    const label = "Checkbox & Radio 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Chip 🟠(DEV PRE-CHECKED)": (() => {
    const rootClass = "";
    const label = "Chip 🟠(DEV PRE-CHECKED)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Colour (Reference)": (() => {
    const rootClass = "";
    const label = "Colour (Reference)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Container": (() => {
    const rootClass = "";
    const label = "Container";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Content layouts": (() => {
    const rootClass = "";
    const label = "Content layouts";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/ContentBlock": (() => {
    const rootClass = "";
    const label = "ContentBlock";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/ContentBlockInnerContainer": (() => {
    const rootClass = "";
    const label = "ContentBlockInnerContainer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Date Picker": (() => {
    const rootClass = "";
    const label = "Date Picker";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Decorative Text, Decorative Car Card ": (() => {
    const rootClass = "";
    const label = "Decorative Text, Decorative Car Card ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Disclaimer [Sitecore]": (() => {
    const rootClass = "";
    const label = "Disclaimer [Sitecore]";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Discovery": (() => {
    const rootClass = "";
    const label = "Discovery";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Divider 🟢": (() => {
    const rootClass = "";
    const label = "Divider 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Dot stack": (() => {
    const rootClass = "";
    const label = "Dot stack";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Filter Slide": (() => {
    const rootClass = "";
    const label = "Filter Slide";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Focus Outline 🟢": (() => {
    const rootClass = "";
    const label = "Focus Outline 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/FocusBlocker": (() => {
    const rootClass = "";
    const label = "FocusBlocker";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Form Section": (() => {
    const rootClass = "";
    const label = "Form Section";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Form Typography (NO DOC) - under form section right now": (() => {
    const rootClass = "";
    const label = "Form Typography (NO DOC) - under form section right now";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/FormSection": (() => {
    const rootClass = "";
    const label = "FormSection";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Generic Tile ": (() => {
    const rootClass = "";
    const label = "Generic Tile ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Global Footer, Footer": (() => {
    const rootClass = "";
    const label = "Global Footer, Footer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Global Menu (current components)": (() => {
    const rootClass = "";
    const label = "Global Menu (current components)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Global Menu (WIP)": (() => {
    const rootClass = "";
    const label = "Global Menu (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Global Nav ": (() => {
    const rootClass = "";
    const label = "Global Nav ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Graveyard": (() => {
    const rootClass = "";
    const label = "Graveyard";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Grid": (() => {
    const rootClass = "";
    const label = "Grid";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Grid (copy from GX)": (() => {
    const rootClass = "";
    const label = "Grid (copy from GX)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Gx components": (() => {
    const rootClass = "";
    const label = "Gx components";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Heading and Text 🟢": (() => {
    const rootClass = "";
    const label = "Heading and Text 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Headless but not LK components": (() => {
    const rootClass = "";
    const label = "Headless but not LK components";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Hero": (() => {
    const rootClass = "";
    const label = "Hero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Horizontal Scroll Control (in dev) [don't need anymore]": (() => {
    const rootClass = "";
    const label = "Horizontal Scroll Control (in dev) [don't need anymore]";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Icon Button": (() => {
    const rootClass = "";
    const label = "Icon Button";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Icon Link 🟢": (() => {
    const rootClass = "";
    const label = "Icon Link 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Icons": (() => {
    const rootClass = "";
    const label = "Icons";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Image 🟢": (() => {
    const rootClass = "";
    const label = "Image 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Item Switcher": (() => {
    const rootClass = "";
    const label = "Item Switcher";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Labels and Values 🟢": (() => {
    const rootClass = "";
    const label = "Labels and Values 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Layers": (() => {
    const rootClass = "";
    const label = "Layers";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Layout (container and section) to delete": (() => {
    const rootClass = "";
    const label = "Layout (container and section) to delete";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Layouts Content v2 test": (() => {
    const rootClass = "";
    const label = "Layouts Content v2 test";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Lexus Logos": (() => {
    const rootClass = "";
    const label = "Lexus Logos";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Link, Link List": (() => {
    const rootClass = "";
    const label = "Link, Link List";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Loading Spinner ": (() => {
    const rootClass = "";
    const label = "Loading Spinner ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Modal": (() => {
    const rootClass = "";
    const label = "Modal";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Modal Sheet": (() => {
    const rootClass = "";
    const label = "Modal Sheet";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/ModalSheet": (() => {
    const rootClass = "";
    const label = "ModalSheet";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Oriented": (() => {
    const rootClass = "";
    const label = "Oriented";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Page Header 🟢": (() => {
    const rootClass = "";
    const label = "Page Header 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Popover": (() => {
    const rootClass = "";
    const label = "Popover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Popover (slot is here too)": (() => {
    const rootClass = "";
    const label = "Popover (slot is here too)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/PrimaryNavContainer": (() => {
    const rootClass = "";
    const label = "PrimaryNavContainer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Progress bar": (() => {
    const rootClass = "";
    const label = "Progress bar";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Progress Stepper 🟢": (() => {
    const rootClass = "";
    const label = "Progress Stepper 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Row, cell, multirow, container": (() => {
    const rootClass = "";
    const label = "Row, cell, multirow, container";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Scrollable Container 🟠 (Design input required)": (() => {
    const rootClass = "";
    const label = "Scrollable Container 🟠 (Design input required)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Search card": (() => {
    const rootClass = "";
    const label = "Search card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Search Preview Popover": (() => {
    const rootClass = "";
    const label = "Search Preview Popover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Secondary Nav": (() => {
    const rootClass = "";
    const label = "Secondary Nav";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Section": (() => {
    const rootClass = "";
    const label = "Section";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Select": (() => {
    const rootClass = "";
    const label = "Select";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Skeleton loading": (() => {
    const rootClass = "";
    const label = "Skeleton loading";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Slide show with hero": (() => {
    const rootClass = "";
    const label = "Slide show with hero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/SlideShow": (() => {
    const rootClass = "";
    const label = "SlideShow";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Stack": (() => {
    const rootClass = "";
    const label = "Stack";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Sticker sheet ": (() => {
    const rootClass = "";
    const label = "Sticker sheet ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Tab": (() => {
    const rootClass = "";
    const label = "Tab";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Tabs": (() => {
    const rootClass = "";
    const label = "Tabs";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Tabs 🟢": (() => {
    const rootClass = "";
    const label = "Tabs 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Text area": (() => {
    const rootClass = "";
    const label = "Text area";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Text field ": (() => {
    const rootClass = "";
    const label = "Text field ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Tiles (WIP)": (() => {
    const rootClass = "";
    const label = "Tiles (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Tool tip 🟢": (() => {
    const rootClass = "";
    const label = "Tool tip 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Top Banner 🟢": (() => {
    const rootClass = "";
    const label = "Top Banner 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Typography": (() => {
    const rootClass = "";
    const label = "Typography";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/TypographyGroup": (() => {
    const rootClass = "";
    const label = "TypographyGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Vehicle Placeholder 🟠": (() => {
    const rootClass = "";
    const label = "Vehicle Placeholder 🟠";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Vertical Scroll 🟢": (() => {
    const rootClass = "";
    const label = "Vertical Scroll 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/VerticalScroll": (() => {
    const rootClass = "";
    const label = "VerticalScroll";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
};
