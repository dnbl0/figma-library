import React, {type ComponentType} from 'react';

export type RenderableRegistry = Record<string, ComponentType<any>>;

export const renderables: RenderableRegistry = {
  "components/[Old": (() => {
    const cssModule = require("../../../../components/[Old/[Old.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "[Old";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/↳  Documentation template": (() => {
    const cssModule = require("../../../../components/↳  Documentation template/↳  Documentation template.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "↳  Documentation template";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/↳ Values": (() => {
    const cssModule = require("../../../../components/↳ Values/↳ Values.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "↳ Values";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/❖ COMPONENTS": (() => {
    const cssModule = require("../../../../components/❖ COMPONENTS/❖ COMPONENTS.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "❖ COMPONENTS";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Accordion": (() => {
    const cssModule = require("../../../../components/Accordion/Accordion.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Accordion";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Accordion 🟢": (() => {
    const cssModule = require("../../../../components/Accordion 🟢/Accordion 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Accordion 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/AccordionGroup": (() => {
    const cssModule = require("../../../../components/AccordionGroup/AccordionGroup.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "AccordionGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Alert": (() => {
    const cssModule = require("../../../../components/Alert/Alert.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Alert";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Alert 🟢": (() => {
    const cssModule = require("../../../../components/Alert 🟢/Alert 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Alert 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/AnimateInView": (() => {
    const cssModule = require("../../../../components/AnimateInView/AnimateInView.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "AnimateInView";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Autocomplete": (() => {
    const cssModule = require("../../../../components/Autocomplete/Autocomplete.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Autocomplete";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Autocomplete 🟢": (() => {
    const cssModule = require("../../../../components/Autocomplete 🟢/Autocomplete 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Autocomplete 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/BackToTop": (() => {
    const cssModule = require("../../../../components/BackToTop/BackToTop.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "BackToTop";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Bar Graph 🟢": (() => {
    const cssModule = require("../../../../components/Bar Graph 🟢/Bar Graph 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Bar Graph 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/BarGraph": (() => {
    const cssModule = require("../../../../components/BarGraph/BarGraph.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "BarGraph";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/BorderRadius": (() => {
    const cssModule = require("../../../../components/BorderRadius/BorderRadius.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "BorderRadius";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Box": (() => {
    const cssModule = require("../../../../components/Box/Box.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Box";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Breadcrumbs": (() => {
    const cssModule = require("../../../../components/Breadcrumbs/Breadcrumbs.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Breadcrumbs";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Breadcrumbs, sticky nav, secondary nav (WIP)": (() => {
    const cssModule = require("../../../../components/Breadcrumbs, sticky nav, secondary nav (WIP)/Breadcrumbs, sticky nav, secondary nav (WIP).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Breadcrumbs, sticky nav, secondary nav (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Button": (() => {
    const cssModule = require("../../../../components/Button/Button.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Button";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Button  (docs change requred)🔴": (() => {
    const cssModule = require("../../../../components/Button  (docs change requred)🔴/Button  (docs change requred)🔴.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Button  (docs change requred)🔴";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Car Card": (() => {
    const cssModule = require("../../../../components/Car Card/Car Card.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Car Card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Card": (() => {
    const cssModule = require("../../../../components/Card/Card.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Card table ": (() => {
    const cssModule = require("../../../../components/Card table /Card table .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Card table ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Card with header ": (() => {
    const cssModule = require("../../../../components/Card with header /Card with header .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Card with header ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/CardTable": (() => {
    const cssModule = require("../../../../components/CardTable/CardTable.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "CardTable";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Carousel": (() => {
    const cssModule = require("../../../../components/Carousel/Carousel.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Carousel";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Carousel (copy from GX) Docu needs updating": (() => {
    const cssModule = require("../../../../components/Carousel (copy from GX) Docu needs updating/Carousel (copy from GX) Docu needs updating.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Carousel (copy from GX) Docu needs updating";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Cell": (() => {
    const cssModule = require("../../../../components/Cell/Cell.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Cell";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Checkbox & Radio 🟢": (() => {
    const cssModule = require("../../../../components/Checkbox & Radio 🟢/Checkbox & Radio 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Checkbox & Radio 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/CheckboxGroup": (() => {
    const cssModule = require("../../../../components/CheckboxGroup/CheckboxGroup.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "CheckboxGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/CheckList": (() => {
    const cssModule = require("../../../../components/CheckList/CheckList.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "CheckList";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Chip": (() => {
    const cssModule = require("../../../../components/Chip/Chip.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Chip";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Chip 🟠(DEV PRE-CHECKED)": (() => {
    const cssModule = require("../../../../components/Chip 🟠(DEV PRE-CHECKED)/Chip 🟠(DEV PRE-CHECKED).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Chip 🟠(DEV PRE-CHECKED)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Colour (Reference)": (() => {
    const cssModule = require("../../../../components/Colour (Reference)/Colour (Reference).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Colour (Reference)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/common": (() => {
    const cssModule = require("../../../../components/common/common.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "common";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Container": (() => {
    const cssModule = require("../../../../components/Container/Container.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Container";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Content layouts": (() => {
    const cssModule = require("../../../../components/Content layouts/Content layouts.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Content layouts";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ContentBlock": (() => {
    const cssModule = require("../../../../components/ContentBlock/ContentBlock.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ContentBlock";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ContentBlockInnerContainer": (() => {
    const cssModule = require("../../../../components/ContentBlockInnerContainer/ContentBlockInnerContainer.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ContentBlockInnerContainer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Date Picker": (() => {
    const cssModule = require("../../../../components/Date Picker/Date Picker.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Date Picker";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/DatePicker": (() => {
    const cssModule = require("../../../../components/DatePicker/DatePicker.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "DatePicker";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/DealerContactTile": (() => {
    const cssModule = require("../../../../components/DealerContactTile/DealerContactTile.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "DealerContactTile";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Decorative Text, Decorative Car Card ": (() => {
    const cssModule = require("../../../../components/Decorative Text, Decorative Car Card /Decorative Text, Decorative Car Card .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Decorative Text, Decorative Car Card ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/DecorativeCarCard": (() => {
    const cssModule = require("../../../../components/DecorativeCarCard/DecorativeCarCard.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "DecorativeCarCard";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/DecorativeText": (() => {
    const cssModule = require("../../../../components/DecorativeText/DecorativeText.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "DecorativeText";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Disclaimer": (() => {
    const cssModule = require("../../../../components/Disclaimer/Disclaimer.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Disclaimer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Disclaimer [Sitecore]": (() => {
    const cssModule = require("../../../../components/Disclaimer [Sitecore]/Disclaimer [Sitecore].module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Disclaimer [Sitecore]";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Discovery": (() => {
    const cssModule = require("../../../../components/Discovery/Discovery.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Discovery";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Divider": (() => {
    const cssModule = require("../../../../components/Divider/Divider.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Divider";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Divider 🟢": (() => {
    const cssModule = require("../../../../components/Divider 🟢/Divider 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Divider 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Dot stack": (() => {
    const cssModule = require("../../../../components/Dot stack/Dot stack.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Dot stack";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/DotStack": (() => {
    const cssModule = require("../../../../components/DotStack/DotStack.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "DotStack";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/DynamicMedia": (() => {
    const cssModule = require("../../../../components/DynamicMedia/DynamicMedia.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "DynamicMedia";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Filter Slide": (() => {
    const cssModule = require("../../../../components/Filter Slide/Filter Slide.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Filter Slide";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Focus Outline 🟢": (() => {
    const cssModule = require("../../../../components/Focus Outline 🟢/Focus Outline 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Focus Outline 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FocusBlocker": (() => {
    const cssModule = require("../../../../components/FocusBlocker/FocusBlocker.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "FocusBlocker";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FocusCatcher": (() => {
    const cssModule = require("../../../../components/FocusCatcher/FocusCatcher.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "FocusCatcher";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FocusOutline": (() => {
    const cssModule = require("../../../../components/FocusOutline/FocusOutline.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "FocusOutline";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Footer": (() => {
    const cssModule = require("../../../../components/Footer/Footer.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Footer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Form Section": (() => {
    const cssModule = require("../../../../components/Form Section/Form Section.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Form Section";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Form Typography (NO DOC) - under form section right now": (() => {
    const cssModule = require("../../../../components/Form Typography (NO DOC) - under form section right now/Form Typography (NO DOC) - under form section right now.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Form Typography (NO DOC) - under form section right now";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FormContainer": (() => {
    const cssModule = require("../../../../components/FormContainer/FormContainer.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "FormContainer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FormHelperText": (() => {
    const cssModule = require("../../../../components/FormHelperText/FormHelperText.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "FormHelperText";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FormSection": (() => {
    const cssModule = require("../../../../components/FormSection/FormSection.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "FormSection";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/FormTypography": (() => {
    const cssModule = require("../../../../components/FormTypography/FormTypography.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "FormTypography";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Generic Tile ": (() => {
    const cssModule = require("../../../../components/Generic Tile /Generic Tile .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Generic Tile ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/GenericLink": (() => {
    const cssModule = require("../../../../components/GenericLink/GenericLink.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "GenericLink";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Global Footer, Footer": (() => {
    const cssModule = require("../../../../components/Global Footer, Footer/Global Footer, Footer.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Global Footer, Footer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Global Menu (current components)": (() => {
    const cssModule = require("../../../../components/Global Menu (current components)/Global Menu (current components).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Global Menu (current components)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Global Menu (WIP)": (() => {
    const cssModule = require("../../../../components/Global Menu (WIP)/Global Menu (WIP).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Global Menu (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Global Nav ": (() => {
    const cssModule = require("../../../../components/Global Nav /Global Nav .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Global Nav ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/GlobalFooter": (() => {
    const cssModule = require("../../../../components/GlobalFooter/GlobalFooter.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "GlobalFooter";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/GlobalStylesScope": (() => {
    const cssModule = require("../../../../components/GlobalStylesScope/GlobalStylesScope.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "GlobalStylesScope";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Graveyard": (() => {
    const cssModule = require("../../../../components/Graveyard/Graveyard.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Graveyard";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Grid": (() => {
    const cssModule = require("../../../../components/Grid/Grid.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Grid";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Grid (copy from GX)": (() => {
    const cssModule = require("../../../../components/Grid (copy from GX)/Grid (copy from GX).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Grid (copy from GX)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Gx components": (() => {
    const cssModule = require("../../../../components/Gx components/Gx components.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Gx components";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Heading and Text 🟢": (() => {
    const cssModule = require("../../../../components/Heading and Text 🟢/Heading and Text 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Heading and Text 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/HeadingProvider": (() => {
    const cssModule = require("../../../../components/HeadingProvider/HeadingProvider.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "HeadingProvider";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Headless but not LK components": (() => {
    const cssModule = require("../../../../components/Headless but not LK components/Headless but not LK components.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Headless but not LK components";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Hero": (() => {
    const cssModule = require("../../../../components/Hero/Hero.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Hero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Horizontal Scroll Control (in dev) [don't need anymore]": (() => {
    const cssModule = require("../../../../components/Horizontal Scroll Control (in dev) [don't need anymore]/Horizontal Scroll Control (in dev) [don't need anymore].module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Horizontal Scroll Control (in dev) [don't need anymore]";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Icon Button": (() => {
    const cssModule = require("../../../../components/Icon Button/Icon Button.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Icon Button";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Icon Link 🟢": (() => {
    const cssModule = require("../../../../components/Icon Link 🟢/Icon Link 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Icon Link 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/IconButton": (() => {
    const cssModule = require("../../../../components/IconButton/IconButton.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "IconButton";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/IconLink": (() => {
    const cssModule = require("../../../../components/IconLink/IconLink.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "IconLink";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Icons": (() => {
    const cssModule = require("../../../../components/Icons/Icons.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Icons";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Image 🟢": (() => {
    const cssModule = require("../../../../components/Image 🟢/Image 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Image 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ImageWithTooltip": (() => {
    const cssModule = require("../../../../components/ImageWithTooltip/ImageWithTooltip.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ImageWithTooltip";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/InputBorder": (() => {
    const cssModule = require("../../../../components/InputBorder/InputBorder.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "InputBorder";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/InputLabel": (() => {
    const cssModule = require("../../../../components/InputLabel/InputLabel.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "InputLabel";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Item Switcher": (() => {
    const cssModule = require("../../../../components/Item Switcher/Item Switcher.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Item Switcher";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ItemSwitcher": (() => {
    const cssModule = require("../../../../components/ItemSwitcher/ItemSwitcher.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ItemSwitcher";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Label": (() => {
    const cssModule = require("../../../../components/Label/Label.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Label";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/LabelAndValues": (() => {
    const cssModule = require("../../../../components/LabelAndValues/LabelAndValues.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "LabelAndValues";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Labels and Values 🟢": (() => {
    const cssModule = require("../../../../components/Labels and Values 🟢/Labels and Values 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Labels and Values 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Layers": (() => {
    const cssModule = require("../../../../components/Layers/Layers.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Layers";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Layout (container and section) to delete": (() => {
    const cssModule = require("../../../../components/Layout (container and section) to delete/Layout (container and section) to delete.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Layout (container and section) to delete";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Layouts Content v2 test": (() => {
    const cssModule = require("../../../../components/Layouts Content v2 test/Layouts Content v2 test.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Layouts Content v2 test";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Lexus Logos": (() => {
    const cssModule = require("../../../../components/Lexus Logos/Lexus Logos.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Lexus Logos";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/LexusMap": (() => {
    const cssModule = require("../../../../components/LexusMap/LexusMap.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "LexusMap";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Link, Link List": (() => {
    const cssModule = require("../../../../components/Link, Link List/Link, Link List.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Link, Link List";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/List": (() => {
    const cssModule = require("../../../../components/List/List.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "List";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Loading Spinner ": (() => {
    const cssModule = require("../../../../components/Loading Spinner /Loading Spinner .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Loading Spinner ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/LoadingSpinner": (() => {
    const cssModule = require("../../../../components/LoadingSpinner/LoadingSpinner.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "LoadingSpinner";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Modal": (() => {
    const cssModule = require("../../../../components/Modal/Modal.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Modal";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Modal Sheet": (() => {
    const cssModule = require("../../../../components/Modal Sheet/Modal Sheet.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Modal Sheet";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ModalSheet": (() => {
    const cssModule = require("../../../../components/ModalSheet/ModalSheet.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ModalSheet";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Oriented": (() => {
    const cssModule = require("../../../../components/Oriented/Oriented.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Oriented";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Page Header 🟢": (() => {
    const cssModule = require("../../../../components/Page Header 🟢/Page Header 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Page Header 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/PageHeader": (() => {
    const cssModule = require("../../../../components/PageHeader/PageHeader.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "PageHeader";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Popover": (() => {
    const cssModule = require("../../../../components/Popover/Popover.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Popover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Popover (slot is here too)": (() => {
    const cssModule = require("../../../../components/Popover (slot is here too)/Popover (slot is here too).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Popover (slot is here too)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/PrimaryNav": (() => {
    const cssModule = require("../../../../components/PrimaryNav/PrimaryNav.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "PrimaryNav";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/PrimaryNavContainer": (() => {
    const cssModule = require("../../../../components/PrimaryNavContainer/PrimaryNavContainer.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "PrimaryNavContainer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Progress bar": (() => {
    const cssModule = require("../../../../components/Progress bar/Progress bar.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Progress bar";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Progress Stepper 🟢": (() => {
    const cssModule = require("../../../../components/Progress Stepper 🟢/Progress Stepper 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Progress Stepper 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ProgressBar": (() => {
    const cssModule = require("../../../../components/ProgressBar/ProgressBar.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ProgressBar";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ProgressStepper": (() => {
    const cssModule = require("../../../../components/ProgressStepper/ProgressStepper.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ProgressStepper";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/RadioGroup": (() => {
    const cssModule = require("../../../../components/RadioGroup/RadioGroup.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "RadioGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Responsive": (() => {
    const cssModule = require("../../../../components/Responsive/Responsive.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Responsive";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/RichText": (() => {
    const cssModule = require("../../../../components/RichText/RichText.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "RichText";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Row": (() => {
    const cssModule = require("../../../../components/Row/Row.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Row";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Row, cell, multirow, container": (() => {
    const cssModule = require("../../../../components/Row, cell, multirow, container/Row, cell, multirow, container.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Row, cell, multirow, container";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Scrollable Container 🟠 (Design input required)": (() => {
    const cssModule = require("../../../../components/Scrollable Container 🟠 (Design input required)/Scrollable Container 🟠 (Design input required).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Scrollable Container 🟠 (Design input required)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ScrollIndicator": (() => {
    const cssModule = require("../../../../components/ScrollIndicator/ScrollIndicator.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ScrollIndicator";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Search card": (() => {
    const cssModule = require("../../../../components/Search card/Search card.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Search card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Search Preview Popover": (() => {
    const cssModule = require("../../../../components/Search Preview Popover/Search Preview Popover.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Search Preview Popover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Secondary Nav": (() => {
    const cssModule = require("../../../../components/Secondary Nav/Secondary Nav.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Secondary Nav";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/SecondaryNav": (() => {
    const cssModule = require("../../../../components/SecondaryNav/SecondaryNav.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "SecondaryNav";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Section": (() => {
    const cssModule = require("../../../../components/Section/Section.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Section";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Select": (() => {
    const cssModule = require("../../../../components/Select/Select.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Select";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Shadow": (() => {
    const cssModule = require("../../../../components/Shadow/Shadow.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Shadow";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Skeleton loading": (() => {
    const cssModule = require("../../../../components/Skeleton loading/Skeleton loading.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Skeleton loading";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Slide show with hero": (() => {
    const cssModule = require("../../../../components/Slide show with hero/Slide show with hero.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Slide show with hero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/SlideShow": (() => {
    const cssModule = require("../../../../components/SlideShow/SlideShow.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "SlideShow";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Stack": (() => {
    const cssModule = require("../../../../components/Stack/Stack.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Stack";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Sticker sheet ": (() => {
    const cssModule = require("../../../../components/Sticker sheet /Sticker sheet .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Sticker sheet ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/StickyNavBar": (() => {
    const cssModule = require("../../../../components/StickyNavBar/StickyNavBar.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "StickyNavBar";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/StickyPageBanner": (() => {
    const cssModule = require("../../../../components/StickyPageBanner/StickyPageBanner.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "StickyPageBanner";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Surface": (() => {
    const cssModule = require("../../../../components/Surface/Surface.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Surface";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/SVGIcon": (() => {
    const cssModule = require("../../../../components/SVGIcon/SVGIcon.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "SVGIcon";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Tab": (() => {
    const cssModule = require("../../../../components/Tab/Tab.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tab";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Table": (() => {
    const cssModule = require("../../../../components/Table/Table.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Table";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Tabs": (() => {
    const cssModule = require("../../../../components/Tabs/Tabs.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tabs";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Tabs 🟢": (() => {
    const cssModule = require("../../../../components/Tabs 🟢/Tabs 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tabs 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Text area": (() => {
    const cssModule = require("../../../../components/Text area/Text area.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Text area";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Text field ": (() => {
    const cssModule = require("../../../../components/Text field /Text field .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Text field ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/TextField": (() => {
    const cssModule = require("../../../../components/TextField/TextField.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "TextField";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/TextFieldWithPopover": (() => {
    const cssModule = require("../../../../components/TextFieldWithPopover/TextFieldWithPopover.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "TextFieldWithPopover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/TextInput": (() => {
    const cssModule = require("../../../../components/TextInput/TextInput.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "TextInput";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/ThemeVariantScope": (() => {
    const cssModule = require("../../../../components/ThemeVariantScope/ThemeVariantScope.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ThemeVariantScope";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Tiles (WIP)": (() => {
    const cssModule = require("../../../../components/Tiles (WIP)/Tiles (WIP).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tiles (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Tool tip 🟢": (() => {
    const cssModule = require("../../../../components/Tool tip 🟢/Tool tip 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tool tip 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Tooltip": (() => {
    const cssModule = require("../../../../components/Tooltip/Tooltip.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tooltip";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/TooltipWithIcon": (() => {
    const cssModule = require("../../../../components/TooltipWithIcon/TooltipWithIcon.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "TooltipWithIcon";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Top Banner 🟢": (() => {
    const cssModule = require("../../../../components/Top Banner 🟢/Top Banner 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Top Banner 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/TopBanner": (() => {
    const cssModule = require("../../../../components/TopBanner/TopBanner.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "TopBanner";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Typography": (() => {
    const cssModule = require("../../../../components/Typography/Typography.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Typography";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/TypographyGroup": (() => {
    const cssModule = require("../../../../components/TypographyGroup/TypographyGroup.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "TypographyGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Vehicle Placeholder 🟠": (() => {
    const cssModule = require("../../../../components/Vehicle Placeholder 🟠/Vehicle Placeholder 🟠.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Vehicle Placeholder 🟠";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/VehiclePlaceholder": (() => {
    const cssModule = require("../../../../components/VehiclePlaceholder/VehiclePlaceholder.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "VehiclePlaceholder";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Vertical Scroll 🟢": (() => {
    const cssModule = require("../../../../components/Vertical Scroll 🟢/Vertical Scroll 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Vertical Scroll 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/VerticalScroll": (() => {
    const cssModule = require("../../../../components/VerticalScroll/VerticalScroll.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "VerticalScroll";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "components/Video": (() => {
    const cssModule = require("../../../../components/Video/Video.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Video";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/[Old": (() => {
    const cssModule = require("../../../../compositions/[Old/[Old.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "[Old";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/↳  Documentation template": (() => {
    const cssModule = require("../../../../compositions/↳  Documentation template/↳  Documentation template.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "↳  Documentation template";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/↳ Values": (() => {
    const cssModule = require("../../../../compositions/↳ Values/↳ Values.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "↳ Values";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/❖ COMPONENTS": (() => {
    const cssModule = require("../../../../compositions/❖ COMPONENTS/❖ COMPONENTS.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "❖ COMPONENTS";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Accordion 🟢": (() => {
    const cssModule = require("../../../../compositions/Accordion 🟢/Accordion 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Accordion 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/AdvancedCheckbox": (() => {
    const cssModule = require("../../../../compositions/AdvancedCheckbox/AdvancedCheckbox.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "AdvancedCheckbox";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/AdvancedRadio": (() => {
    const cssModule = require("../../../../compositions/AdvancedRadio/AdvancedRadio.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "AdvancedRadio";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Alert 🟢": (() => {
    const cssModule = require("../../../../compositions/Alert 🟢/Alert 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Alert 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Autocomplete 🟢": (() => {
    const cssModule = require("../../../../compositions/Autocomplete 🟢/Autocomplete 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Autocomplete 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Bar Graph 🟢": (() => {
    const cssModule = require("../../../../compositions/Bar Graph 🟢/Bar Graph 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Bar Graph 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Breadcrumbs, sticky nav, secondary nav (WIP)": (() => {
    const cssModule = require("../../../../compositions/Breadcrumbs, sticky nav, secondary nav (WIP)/Breadcrumbs, sticky nav, secondary nav (WIP).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Breadcrumbs, sticky nav, secondary nav (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Button  (docs change requred)🔴": (() => {
    const cssModule = require("../../../../compositions/Button  (docs change requred)🔴/Button  (docs change requred)🔴.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Button  (docs change requred)🔴";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/ButtonGroup": (() => {
    const cssModule = require("../../../../compositions/ButtonGroup/ButtonGroup.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ButtonGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Car Card": (() => {
    const cssModule = require("../../../../compositions/Car Card/Car Card.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Car Card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/CarCard": (() => {
    const cssModule = require("../../../../compositions/CarCard/CarCard.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "CarCard";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Card table ": (() => {
    const cssModule = require("../../../../compositions/Card table /Card table .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Card table ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Card with header ": (() => {
    const cssModule = require("../../../../compositions/Card with header /Card with header .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Card with header ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/CardWithHeader": (() => {
    const cssModule = require("../../../../compositions/CardWithHeader/CardWithHeader.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "CardWithHeader";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Carousel": (() => {
    const cssModule = require("../../../../compositions/Carousel/Carousel.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Carousel";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Carousel (copy from GX) Docu needs updating": (() => {
    const cssModule = require("../../../../compositions/Carousel (copy from GX) Docu needs updating/Carousel (copy from GX) Docu needs updating.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Carousel (copy from GX) Docu needs updating";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/CarouselWithCards": (() => {
    const cssModule = require("../../../../compositions/CarouselWithCards/CarouselWithCards.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "CarouselWithCards";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Checkbox & Radio 🟢": (() => {
    const cssModule = require("../../../../compositions/Checkbox & Radio 🟢/Checkbox & Radio 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Checkbox & Radio 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Chip 🟠(DEV PRE-CHECKED)": (() => {
    const cssModule = require("../../../../compositions/Chip 🟠(DEV PRE-CHECKED)/Chip 🟠(DEV PRE-CHECKED).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Chip 🟠(DEV PRE-CHECKED)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Colour (Reference)": (() => {
    const cssModule = require("../../../../compositions/Colour (Reference)/Colour (Reference).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Colour (Reference)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Content layouts": (() => {
    const cssModule = require("../../../../compositions/Content layouts/Content layouts.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Content layouts";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/CookieConsent": (() => {
    const cssModule = require("../../../../compositions/CookieConsent/CookieConsent.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "CookieConsent";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Date Picker": (() => {
    const cssModule = require("../../../../compositions/Date Picker/Date Picker.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Date Picker";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Decorative Text, Decorative Car Card ": (() => {
    const cssModule = require("../../../../compositions/Decorative Text, Decorative Car Card /Decorative Text, Decorative Car Card .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Decorative Text, Decorative Car Card ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Disclaimer [Sitecore]": (() => {
    const cssModule = require("../../../../compositions/Disclaimer [Sitecore]/Disclaimer [Sitecore].module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Disclaimer [Sitecore]";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Discovery": (() => {
    const cssModule = require("../../../../compositions/Discovery/Discovery.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Discovery";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Divider 🟢": (() => {
    const cssModule = require("../../../../compositions/Divider 🟢/Divider 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Divider 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Dot stack": (() => {
    const cssModule = require("../../../../compositions/Dot stack/Dot stack.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Dot stack";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Filter Slide": (() => {
    const cssModule = require("../../../../compositions/Filter Slide/Filter Slide.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Filter Slide";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/FilterSlide": (() => {
    const cssModule = require("../../../../compositions/FilterSlide/FilterSlide.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "FilterSlide";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Focus Outline 🟢": (() => {
    const cssModule = require("../../../../compositions/Focus Outline 🟢/Focus Outline 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Focus Outline 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Form Section": (() => {
    const cssModule = require("../../../../compositions/Form Section/Form Section.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Form Section";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Form Typography (NO DOC) - under form section right now": (() => {
    const cssModule = require("../../../../compositions/Form Typography (NO DOC) - under form section right now/Form Typography (NO DOC) - under form section right now.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Form Typography (NO DOC) - under form section right now";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Generic Tile ": (() => {
    const cssModule = require("../../../../compositions/Generic Tile /Generic Tile .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Generic Tile ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/GenericTile": (() => {
    const cssModule = require("../../../../compositions/GenericTile/GenericTile.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "GenericTile";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Global Footer, Footer": (() => {
    const cssModule = require("../../../../compositions/Global Footer, Footer/Global Footer, Footer.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Global Footer, Footer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Global Menu (current components)": (() => {
    const cssModule = require("../../../../compositions/Global Menu (current components)/Global Menu (current components).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Global Menu (current components)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Global Menu (WIP)": (() => {
    const cssModule = require("../../../../compositions/Global Menu (WIP)/Global Menu (WIP).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Global Menu (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Global Nav ": (() => {
    const cssModule = require("../../../../compositions/Global Nav /Global Nav .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Global Nav ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Graveyard": (() => {
    const cssModule = require("../../../../compositions/Graveyard/Graveyard.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Graveyard";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Grid (copy from GX)": (() => {
    const cssModule = require("../../../../compositions/Grid (copy from GX)/Grid (copy from GX).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Grid (copy from GX)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/GridWithCards": (() => {
    const cssModule = require("../../../../compositions/GridWithCards/GridWithCards.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "GridWithCards";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Gx components": (() => {
    const cssModule = require("../../../../compositions/Gx components/Gx components.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Gx components";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Heading and Text 🟢": (() => {
    const cssModule = require("../../../../compositions/Heading and Text 🟢/Heading and Text 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Heading and Text 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/HeadingAndText": (() => {
    const cssModule = require("../../../../compositions/HeadingAndText/HeadingAndText.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "HeadingAndText";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Headless but not LK components": (() => {
    const cssModule = require("../../../../compositions/Headless but not LK components/Headless but not LK components.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Headless but not LK components";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Hero": (() => {
    const cssModule = require("../../../../compositions/Hero/Hero.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Hero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Horizontal Scroll Control (in dev) [don't need anymore]": (() => {
    const cssModule = require("../../../../compositions/Horizontal Scroll Control (in dev) [don't need anymore]/Horizontal Scroll Control (in dev) [don't need anymore].module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Horizontal Scroll Control (in dev) [don't need anymore]";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Icon Button": (() => {
    const cssModule = require("../../../../compositions/Icon Button/Icon Button.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Icon Button";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Icon Link 🟢": (() => {
    const cssModule = require("../../../../compositions/Icon Link 🟢/Icon Link 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Icon Link 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Icons": (() => {
    const cssModule = require("../../../../compositions/Icons/Icons.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Icons";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Image 🟢": (() => {
    const cssModule = require("../../../../compositions/Image 🟢/Image 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Image 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Item Switcher": (() => {
    const cssModule = require("../../../../compositions/Item Switcher/Item Switcher.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Item Switcher";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Labels and Values 🟢": (() => {
    const cssModule = require("../../../../compositions/Labels and Values 🟢/Labels and Values 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Labels and Values 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Layout (container and section) to delete": (() => {
    const cssModule = require("../../../../compositions/Layout (container and section) to delete/Layout (container and section) to delete.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Layout (container and section) to delete";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Layouts Content v2 test": (() => {
    const cssModule = require("../../../../compositions/Layouts Content v2 test/Layouts Content v2 test.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Layouts Content v2 test";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Lexus Logos": (() => {
    const cssModule = require("../../../../compositions/Lexus Logos/Lexus Logos.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Lexus Logos";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Link, Link List": (() => {
    const cssModule = require("../../../../compositions/Link, Link List/Link, Link List.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Link, Link List";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/LinkList": (() => {
    const cssModule = require("../../../../compositions/LinkList/LinkList.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "LinkList";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Loading Spinner ": (() => {
    const cssModule = require("../../../../compositions/Loading Spinner /Loading Spinner .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Loading Spinner ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/LookupForm": (() => {
    const cssModule = require("../../../../compositions/LookupForm/LookupForm.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "LookupForm";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Modal": (() => {
    const cssModule = require("../../../../compositions/Modal/Modal.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Modal";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Modal Sheet": (() => {
    const cssModule = require("../../../../compositions/Modal Sheet/Modal Sheet.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Modal Sheet";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/ModalSheet": (() => {
    const cssModule = require("../../../../compositions/ModalSheet/ModalSheet.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ModalSheet";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/MultiRow": (() => {
    const cssModule = require("../../../../compositions/MultiRow/MultiRow.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "MultiRow";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Page Header 🟢": (() => {
    const cssModule = require("../../../../compositions/Page Header 🟢/Page Header 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Page Header 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/PageHeader": (() => {
    const cssModule = require("../../../../compositions/PageHeader/PageHeader.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "PageHeader";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Popover (slot is here too)": (() => {
    const cssModule = require("../../../../compositions/Popover (slot is here too)/Popover (slot is here too).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Popover (slot is here too)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Progress bar": (() => {
    const cssModule = require("../../../../compositions/Progress bar/Progress bar.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Progress bar";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Progress Stepper 🟢": (() => {
    const cssModule = require("../../../../compositions/Progress Stepper 🟢/Progress Stepper 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Progress Stepper 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/PWABottomNav": (() => {
    const cssModule = require("../../../../compositions/PWABottomNav/PWABottomNav.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "PWABottomNav";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Row": (() => {
    const cssModule = require("../../../../compositions/Row/Row.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Row";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Row, cell, multirow, container": (() => {
    const cssModule = require("../../../../compositions/Row, cell, multirow, container/Row, cell, multirow, container.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Row, cell, multirow, container";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Scrollable Container 🟠 (Design input required)": (() => {
    const cssModule = require("../../../../compositions/Scrollable Container 🟠 (Design input required)/Scrollable Container 🟠 (Design input required).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Scrollable Container 🟠 (Design input required)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Search card": (() => {
    const cssModule = require("../../../../compositions/Search card/Search card.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Search card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Search Preview Popover": (() => {
    const cssModule = require("../../../../compositions/Search Preview Popover/Search Preview Popover.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Search Preview Popover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/SearchCard": (() => {
    const cssModule = require("../../../../compositions/SearchCard/SearchCard.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "SearchCard";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/SearchPreviewPopover": (() => {
    const cssModule = require("../../../../compositions/SearchPreviewPopover/SearchPreviewPopover.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "SearchPreviewPopover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Secondary Nav": (() => {
    const cssModule = require("../../../../compositions/Secondary Nav/Secondary Nav.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Secondary Nav";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/SecondaryNavigationBar": (() => {
    const cssModule = require("../../../../compositions/SecondaryNavigationBar/SecondaryNavigationBar.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "SecondaryNavigationBar";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Section": (() => {
    const cssModule = require("../../../../compositions/Section/Section.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Section";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Select": (() => {
    const cssModule = require("../../../../compositions/Select/Select.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Select";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/ShadedRow": (() => {
    const cssModule = require("../../../../compositions/ShadedRow/ShadedRow.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ShadedRow";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Skeleton loading": (() => {
    const cssModule = require("../../../../compositions/Skeleton loading/Skeleton loading.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Skeleton loading";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Slide show with hero": (() => {
    const cssModule = require("../../../../compositions/Slide show with hero/Slide show with hero.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Slide show with hero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/SlideShowWithHero": (() => {
    const cssModule = require("../../../../compositions/SlideShowWithHero/SlideShowWithHero.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "SlideShowWithHero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Sticker sheet ": (() => {
    const cssModule = require("../../../../compositions/Sticker sheet /Sticker sheet .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Sticker sheet ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/TableOfContent": (() => {
    const cssModule = require("../../../../compositions/TableOfContent/TableOfContent.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "TableOfContent";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Tabs 🟢": (() => {
    const cssModule = require("../../../../compositions/Tabs 🟢/Tabs 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tabs 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Text area": (() => {
    const cssModule = require("../../../../compositions/Text area/Text area.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Text area";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Text field ": (() => {
    const cssModule = require("../../../../compositions/Text field /Text field .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Text field ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Tiles (WIP)": (() => {
    const cssModule = require("../../../../compositions/Tiles (WIP)/Tiles (WIP).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tiles (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Tool tip 🟢": (() => {
    const cssModule = require("../../../../compositions/Tool tip 🟢/Tool tip 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tool tip 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Tooltip": (() => {
    const cssModule = require("../../../../compositions/Tooltip/Tooltip.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tooltip";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Top Banner 🟢": (() => {
    const cssModule = require("../../../../compositions/Top Banner 🟢/Top Banner 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Top Banner 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Typography": (() => {
    const cssModule = require("../../../../compositions/Typography/Typography.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Typography";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Vehicle Placeholder 🟠": (() => {
    const cssModule = require("../../../../compositions/Vehicle Placeholder 🟠/Vehicle Placeholder 🟠.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Vehicle Placeholder 🟠";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "compositions/Vertical Scroll 🟢": (() => {
    const cssModule = require("../../../../compositions/Vertical Scroll 🟢/Vertical Scroll 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Vertical Scroll 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/[Old": (() => {
    const cssModule = require("../../../../layouts/[Old/[Old.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "[Old";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/↳  Documentation template": (() => {
    const cssModule = require("../../../../layouts/↳  Documentation template/↳  Documentation template.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "↳  Documentation template";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/↳ Values": (() => {
    const cssModule = require("../../../../layouts/↳ Values/↳ Values.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "↳ Values";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/❖ COMPONENTS": (() => {
    const cssModule = require("../../../../layouts/❖ COMPONENTS/❖ COMPONENTS.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "❖ COMPONENTS";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Accordion 🟢": (() => {
    const cssModule = require("../../../../layouts/Accordion 🟢/Accordion 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Accordion 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/AccordionGroup": (() => {
    const cssModule = require("../../../../layouts/AccordionGroup/AccordionGroup.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "AccordionGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Alert 🟢": (() => {
    const cssModule = require("../../../../layouts/Alert 🟢/Alert 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Alert 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/AnimateInView": (() => {
    const cssModule = require("../../../../layouts/AnimateInView/AnimateInView.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "AnimateInView";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Autocomplete 🟢": (() => {
    const cssModule = require("../../../../layouts/Autocomplete 🟢/Autocomplete 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Autocomplete 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Bar Graph 🟢": (() => {
    const cssModule = require("../../../../layouts/Bar Graph 🟢/Bar Graph 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Bar Graph 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Box": (() => {
    const cssModule = require("../../../../layouts/Box/Box.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Box";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Breadcrumbs, sticky nav, secondary nav (WIP)": (() => {
    const cssModule = require("../../../../layouts/Breadcrumbs, sticky nav, secondary nav (WIP)/Breadcrumbs, sticky nav, secondary nav (WIP).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Breadcrumbs, sticky nav, secondary nav (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Button  (docs change requred)🔴": (() => {
    const cssModule = require("../../../../layouts/Button  (docs change requred)🔴/Button  (docs change requred)🔴.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Button  (docs change requred)🔴";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Car Card": (() => {
    const cssModule = require("../../../../layouts/Car Card/Car Card.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Car Card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Card": (() => {
    const cssModule = require("../../../../layouts/Card/Card.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Card table ": (() => {
    const cssModule = require("../../../../layouts/Card table /Card table .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Card table ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Card with header ": (() => {
    const cssModule = require("../../../../layouts/Card with header /Card with header .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Card with header ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/CardTable": (() => {
    const cssModule = require("../../../../layouts/CardTable/CardTable.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "CardTable";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Carousel": (() => {
    const cssModule = require("../../../../layouts/Carousel/Carousel.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Carousel";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Carousel (copy from GX) Docu needs updating": (() => {
    const cssModule = require("../../../../layouts/Carousel (copy from GX) Docu needs updating/Carousel (copy from GX) Docu needs updating.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Carousel (copy from GX) Docu needs updating";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Checkbox & Radio 🟢": (() => {
    const cssModule = require("../../../../layouts/Checkbox & Radio 🟢/Checkbox & Radio 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Checkbox & Radio 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Chip 🟠(DEV PRE-CHECKED)": (() => {
    const cssModule = require("../../../../layouts/Chip 🟠(DEV PRE-CHECKED)/Chip 🟠(DEV PRE-CHECKED).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Chip 🟠(DEV PRE-CHECKED)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Colour (Reference)": (() => {
    const cssModule = require("../../../../layouts/Colour (Reference)/Colour (Reference).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Colour (Reference)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Container": (() => {
    const cssModule = require("../../../../layouts/Container/Container.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Container";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Content layouts": (() => {
    const cssModule = require("../../../../layouts/Content layouts/Content layouts.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Content layouts";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/ContentBlock": (() => {
    const cssModule = require("../../../../layouts/ContentBlock/ContentBlock.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ContentBlock";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/ContentBlockInnerContainer": (() => {
    const cssModule = require("../../../../layouts/ContentBlockInnerContainer/ContentBlockInnerContainer.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ContentBlockInnerContainer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Date Picker": (() => {
    const cssModule = require("../../../../layouts/Date Picker/Date Picker.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Date Picker";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Decorative Text, Decorative Car Card ": (() => {
    const cssModule = require("../../../../layouts/Decorative Text, Decorative Car Card /Decorative Text, Decorative Car Card .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Decorative Text, Decorative Car Card ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Disclaimer [Sitecore]": (() => {
    const cssModule = require("../../../../layouts/Disclaimer [Sitecore]/Disclaimer [Sitecore].module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Disclaimer [Sitecore]";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Discovery": (() => {
    const cssModule = require("../../../../layouts/Discovery/Discovery.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Discovery";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Divider 🟢": (() => {
    const cssModule = require("../../../../layouts/Divider 🟢/Divider 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Divider 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Dot stack": (() => {
    const cssModule = require("../../../../layouts/Dot stack/Dot stack.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Dot stack";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Filter Slide": (() => {
    const cssModule = require("../../../../layouts/Filter Slide/Filter Slide.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Filter Slide";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Focus Outline 🟢": (() => {
    const cssModule = require("../../../../layouts/Focus Outline 🟢/Focus Outline 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Focus Outline 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/FocusBlocker": (() => {
    const cssModule = require("../../../../layouts/FocusBlocker/FocusBlocker.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "FocusBlocker";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Form Section": (() => {
    const cssModule = require("../../../../layouts/Form Section/Form Section.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Form Section";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Form Typography (NO DOC) - under form section right now": (() => {
    const cssModule = require("../../../../layouts/Form Typography (NO DOC) - under form section right now/Form Typography (NO DOC) - under form section right now.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Form Typography (NO DOC) - under form section right now";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/FormSection": (() => {
    const cssModule = require("../../../../layouts/FormSection/FormSection.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "FormSection";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Generic Tile ": (() => {
    const cssModule = require("../../../../layouts/Generic Tile /Generic Tile .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Generic Tile ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Global Footer, Footer": (() => {
    const cssModule = require("../../../../layouts/Global Footer, Footer/Global Footer, Footer.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Global Footer, Footer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Global Menu (current components)": (() => {
    const cssModule = require("../../../../layouts/Global Menu (current components)/Global Menu (current components).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Global Menu (current components)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Global Menu (WIP)": (() => {
    const cssModule = require("../../../../layouts/Global Menu (WIP)/Global Menu (WIP).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Global Menu (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Global Nav ": (() => {
    const cssModule = require("../../../../layouts/Global Nav /Global Nav .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Global Nav ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Graveyard": (() => {
    const cssModule = require("../../../../layouts/Graveyard/Graveyard.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Graveyard";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Grid": (() => {
    const cssModule = require("../../../../layouts/Grid/Grid.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Grid";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Grid (copy from GX)": (() => {
    const cssModule = require("../../../../layouts/Grid (copy from GX)/Grid (copy from GX).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Grid (copy from GX)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Gx components": (() => {
    const cssModule = require("../../../../layouts/Gx components/Gx components.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Gx components";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Heading and Text 🟢": (() => {
    const cssModule = require("../../../../layouts/Heading and Text 🟢/Heading and Text 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Heading and Text 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Headless but not LK components": (() => {
    const cssModule = require("../../../../layouts/Headless but not LK components/Headless but not LK components.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Headless but not LK components";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Hero": (() => {
    const cssModule = require("../../../../layouts/Hero/Hero.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Hero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Horizontal Scroll Control (in dev) [don't need anymore]": (() => {
    const cssModule = require("../../../../layouts/Horizontal Scroll Control (in dev) [don't need anymore]/Horizontal Scroll Control (in dev) [don't need anymore].module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Horizontal Scroll Control (in dev) [don't need anymore]";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Icon Button": (() => {
    const cssModule = require("../../../../layouts/Icon Button/Icon Button.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Icon Button";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Icon Link 🟢": (() => {
    const cssModule = require("../../../../layouts/Icon Link 🟢/Icon Link 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Icon Link 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Icons": (() => {
    const cssModule = require("../../../../layouts/Icons/Icons.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Icons";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Image 🟢": (() => {
    const cssModule = require("../../../../layouts/Image 🟢/Image 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Image 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Item Switcher": (() => {
    const cssModule = require("../../../../layouts/Item Switcher/Item Switcher.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Item Switcher";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Labels and Values 🟢": (() => {
    const cssModule = require("../../../../layouts/Labels and Values 🟢/Labels and Values 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Labels and Values 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Layers": (() => {
    const cssModule = require("../../../../layouts/Layers/Layers.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Layers";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Layout (container and section) to delete": (() => {
    const cssModule = require("../../../../layouts/Layout (container and section) to delete/Layout (container and section) to delete.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Layout (container and section) to delete";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Layouts Content v2 test": (() => {
    const cssModule = require("../../../../layouts/Layouts Content v2 test/Layouts Content v2 test.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Layouts Content v2 test";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Lexus Logos": (() => {
    const cssModule = require("../../../../layouts/Lexus Logos/Lexus Logos.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Lexus Logos";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Link, Link List": (() => {
    const cssModule = require("../../../../layouts/Link, Link List/Link, Link List.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Link, Link List";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Loading Spinner ": (() => {
    const cssModule = require("../../../../layouts/Loading Spinner /Loading Spinner .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Loading Spinner ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Modal": (() => {
    const cssModule = require("../../../../layouts/Modal/Modal.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Modal";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Modal Sheet": (() => {
    const cssModule = require("../../../../layouts/Modal Sheet/Modal Sheet.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Modal Sheet";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/ModalSheet": (() => {
    const cssModule = require("../../../../layouts/ModalSheet/ModalSheet.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "ModalSheet";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Oriented": (() => {
    const cssModule = require("../../../../layouts/Oriented/Oriented.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Oriented";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Page Header 🟢": (() => {
    const cssModule = require("../../../../layouts/Page Header 🟢/Page Header 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Page Header 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Popover": (() => {
    const cssModule = require("../../../../layouts/Popover/Popover.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Popover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Popover (slot is here too)": (() => {
    const cssModule = require("../../../../layouts/Popover (slot is here too)/Popover (slot is here too).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Popover (slot is here too)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/PrimaryNavContainer": (() => {
    const cssModule = require("../../../../layouts/PrimaryNavContainer/PrimaryNavContainer.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "PrimaryNavContainer";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Progress bar": (() => {
    const cssModule = require("../../../../layouts/Progress bar/Progress bar.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Progress bar";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Progress Stepper 🟢": (() => {
    const cssModule = require("../../../../layouts/Progress Stepper 🟢/Progress Stepper 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Progress Stepper 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Row, cell, multirow, container": (() => {
    const cssModule = require("../../../../layouts/Row, cell, multirow, container/Row, cell, multirow, container.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Row, cell, multirow, container";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Scrollable Container 🟠 (Design input required)": (() => {
    const cssModule = require("../../../../layouts/Scrollable Container 🟠 (Design input required)/Scrollable Container 🟠 (Design input required).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Scrollable Container 🟠 (Design input required)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Search card": (() => {
    const cssModule = require("../../../../layouts/Search card/Search card.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Search card";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Search Preview Popover": (() => {
    const cssModule = require("../../../../layouts/Search Preview Popover/Search Preview Popover.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Search Preview Popover";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Secondary Nav": (() => {
    const cssModule = require("../../../../layouts/Secondary Nav/Secondary Nav.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Secondary Nav";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Section": (() => {
    const cssModule = require("../../../../layouts/Section/Section.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Section";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Select": (() => {
    const cssModule = require("../../../../layouts/Select/Select.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Select";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Skeleton loading": (() => {
    const cssModule = require("../../../../layouts/Skeleton loading/Skeleton loading.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Skeleton loading";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Slide show with hero": (() => {
    const cssModule = require("../../../../layouts/Slide show with hero/Slide show with hero.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Slide show with hero";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/SlideShow": (() => {
    const cssModule = require("../../../../layouts/SlideShow/SlideShow.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "SlideShow";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Stack": (() => {
    const cssModule = require("../../../../layouts/Stack/Stack.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Stack";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Sticker sheet ": (() => {
    const cssModule = require("../../../../layouts/Sticker sheet /Sticker sheet .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Sticker sheet ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Tab": (() => {
    const cssModule = require("../../../../layouts/Tab/Tab.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tab";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Tabs": (() => {
    const cssModule = require("../../../../layouts/Tabs/Tabs.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tabs";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Tabs 🟢": (() => {
    const cssModule = require("../../../../layouts/Tabs 🟢/Tabs 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tabs 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Text area": (() => {
    const cssModule = require("../../../../layouts/Text area/Text area.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Text area";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Text field ": (() => {
    const cssModule = require("../../../../layouts/Text field /Text field .module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Text field ";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Tiles (WIP)": (() => {
    const cssModule = require("../../../../layouts/Tiles (WIP)/Tiles (WIP).module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tiles (WIP)";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Tool tip 🟢": (() => {
    const cssModule = require("../../../../layouts/Tool tip 🟢/Tool tip 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Tool tip 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Top Banner 🟢": (() => {
    const cssModule = require("../../../../layouts/Top Banner 🟢/Top Banner 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Top Banner 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Typography": (() => {
    const cssModule = require("../../../../layouts/Typography/Typography.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Typography";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/TypographyGroup": (() => {
    const cssModule = require("../../../../layouts/TypographyGroup/TypographyGroup.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "TypographyGroup";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Vehicle Placeholder 🟠": (() => {
    const cssModule = require("../../../../layouts/Vehicle Placeholder 🟠/Vehicle Placeholder 🟠.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Vehicle Placeholder 🟠";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/Vertical Scroll 🟢": (() => {
    const cssModule = require("../../../../layouts/Vertical Scroll 🟢/Vertical Scroll 🟢.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "Vertical Scroll 🟢";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
  "layouts/VerticalScroll": (() => {
    const cssModule = require("../../../../layouts/VerticalScroll/VerticalScroll.module.css");
    const styles = cssModule?.default ?? cssModule ?? {};
    const rootClass = typeof styles.root === 'string' ? styles.root : ''; 
    const label = "VerticalScroll";
    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(
      'div',
      {className: rootClass, ...props, "data-docs-preview": "true"},
      children ?? label,
    );
    return Preview;
  })(),
};
